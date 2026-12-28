-- =====================================================================
-- Estoque de produtos automático por nota fiscal, a partir de 01/01/2027.
--
-- * NF de entrada concluída soma ao estoque; NF de venda concluída baixa.
-- * NF de venda não conclui sem produto vinculado e com saldo suficiente
--   (a nota de entrada precisa ser lançada antes).
-- * Uma única origem por movimento: recebimento de compra e expedição de
--   remessa deixam de mexer no saldo a partir da mesma data.
-- * NF de entrada vinculada ao pedido de compra atualiza o recebido.
--
-- Corrige junto:
-- * saldo_anterior/saldo_atual tinham DEFAULT 0, e o gatilho do saldo corrido
--   entendia "já preenchido": toda nota zerava o produto em vez de somar ou
--   baixar (99 de 99 movimentos por nota gravados com saldo 0);
-- * estorno/cancelamento gravava documento_tipo 'fiscal_estorno', recusado
--   por chk_estoque_mov_documento_tipo;
-- * vincular_nf_pedido_compra gravava 'recebido_total'/'recebido_parcial',
--   recusados por chk_pedidos_compra_status;
-- * mesmo produto em duas linhas da nota podia deixar o saldo errado.
--
-- Notas emitidas antes da data de início seguem como estavam.
-- =====================================================================

ALTER TABLE public.estoque_movimentos
  ALTER COLUMN saldo_anterior DROP DEFAULT,
  ALTER COLUMN saldo_atual DROP DEFAULT;

-- Data de início. A mesma data está em src/lib/estoqueAutomatico.ts.
CREATE OR REPLACE FUNCTION public.estoque_automatico_vigente(p_data date)
RETURNS boolean
LANGUAGE sql
IMMUTABLE
SET search_path TO 'public'
AS $$ SELECT COALESCE(p_data >= DATE '2027-01-01', false) $$;

GRANT EXECUTE ON FUNCTION public.estoque_automatico_vigente(date) TO authenticated, service_role;

-- Aplica o estoque de uma nota. Uso interno (confirmar_nota_fiscal).
CREATE OR REPLACE FUNCTION public.nf_aplicar_estoque(p_nf_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  v_nf public.notas_fiscais%ROWTYPE;
  v_auto boolean;
  v_item record;
  v_saldo numeric;
  v_sem int;
  v_faltas text[] := '{}';
BEGIN
  SELECT * INTO v_nf FROM public.notas_fiscais WHERE id = p_nf_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'Nota fiscal não encontrada.'; END IF;
  v_auto := public.estoque_automatico_vigente(v_nf.data_emissao);

  SELECT count(*) INTO v_sem FROM public.notas_fiscais_itens
   WHERE nota_fiscal_id = p_nf_id AND produto_id IS NULL;
  IF v_sem > 0 THEN
    RAISE EXCEPTION 'NF %: % item(ns) sem produto vinculado. Vincule os itens para movimentar o estoque.', v_nf.numero, v_sem;
  END IF;

  -- Mesma trava usada pelo gatilho do saldo, sempre na mesma ordem.
  FOR v_item IN
    SELECT i.produto_id, p.sku, p.tipo_item, SUM(i.quantidade) AS quantidade
      FROM public.notas_fiscais_itens i
      JOIN public.produtos p ON p.id = i.produto_id
     WHERE i.nota_fiscal_id = p_nf_id
     GROUP BY i.produto_id, p.sku, p.tipo_item
    HAVING SUM(i.quantidade) > 0
     ORDER BY i.produto_id
  LOOP
    -- No automático só entra "produto"; insumo e serviço seguem manuais.
    IF v_auto AND COALESCE(v_item.tipo_item, 'produto') <> 'produto' THEN CONTINUE; END IF;

    PERFORM pg_advisory_xact_lock(hashtext(v_item.produto_id::text));

    IF v_auto AND v_nf.tipo = 'saida' THEN
      SELECT COALESCE(estoque_atual, 0) INTO v_saldo FROM public.produtos WHERE id = v_item.produto_id;
      IF v_saldo < v_item.quantidade THEN
        v_faltas := v_faltas || format('%s (tem %s, precisa %s)', v_item.sku,
          trim_scale(v_saldo), trim_scale(v_item.quantidade));
        CONTINUE;
      END IF;
    END IF;

    INSERT INTO public.estoque_movimentos
      (produto_id, tipo, quantidade, documento_tipo, documento_id, motivo, usuario_id, empresa_id)
    VALUES
      (v_item.produto_id, CASE WHEN v_nf.tipo = 'entrada' THEN 'entrada' ELSE 'saida' END,
       v_item.quantidade, 'nota_fiscal', p_nf_id, 'NF ' || v_nf.numero, auth.uid(), v_nf.empresa_id);
  END LOOP;

  IF cardinality(v_faltas) > 0 THEN
    RAISE EXCEPTION '%', 'Estoque insuficiente na NF ' || v_nf.numero || ': '
      || array_to_string(v_faltas[1:2], '; ')
      || CASE WHEN cardinality(v_faltas) > 2 THEN ' e mais ' || (cardinality(v_faltas) - 2) ELSE '' END
      || '. Lance antes a nota de entrada.';
  END IF;
END;
$$;

-- Desfaz o que a nota realmente movimentou (saldo líquido por produto).
CREATE OR REPLACE FUNCTION public.nf_reverter_estoque(p_nf_id uuid, p_motivo text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  INSERT INTO public.estoque_movimentos
    (produto_id, tipo, quantidade, documento_tipo, documento_id, motivo, usuario_id, empresa_id)
  SELECT m.produto_id,
         CASE WHEN SUM(m.delta) > 0 THEN 'saida' ELSE 'entrada' END,
         ABS(SUM(m.delta)), 'estorno_fiscal', p_nf_id, p_motivo, auth.uid(),
         (SELECT empresa_id FROM public.notas_fiscais WHERE id = p_nf_id)
    FROM (SELECT produto_id,
                 CASE WHEN tipo = 'saida' THEN -quantidade ELSE quantidade END AS delta
            FROM public.estoque_movimentos
           WHERE documento_id = p_nf_id
             AND documento_tipo IN ('nota_fiscal', 'estorno_fiscal')
             AND tipo IN ('entrada', 'saida')) m
   GROUP BY m.produto_id
  HAVING SUM(m.delta) <> 0
   ORDER BY m.produto_id;
END;
$$;

-- Recebido do pedido de compra = maior entre notas concluídas e recebimentos
-- registrados, por produto (a mesma mercadoria pode estar nos dois).
CREATE OR REPLACE FUNCTION public.recalcular_recebimento_pedido_compra(p_pedido_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  v_status text;
  v_novo text;
  v_linhas int;
  v_completas int;
  v_recebido numeric;
BEGIN
  SELECT status INTO v_status FROM public.pedidos_compra WHERE id = p_pedido_id FOR UPDATE;
  IF NOT FOUND OR v_status = 'cancelado' THEN RETURN; END IF;

  WITH nf AS (
    SELECT i.produto_id, SUM(i.quantidade) AS q
      FROM public.notas_fiscais n
      JOIN public.notas_fiscais_itens i ON i.nota_fiscal_id = n.id
     WHERE n.pedido_compra_id = p_pedido_id AND n.tipo = 'entrada'
       AND n.status = 'confirmada' AND COALESCE(n.status_sefaz,'') <> 'cancelada_sefaz'
     GROUP BY 1
  ), rec AS (
    SELECT ci.produto_id, SUM(ci.quantidade) AS q
      FROM public.compras c JOIN public.compras_itens ci ON ci.compra_id = c.id
     WHERE c.pedido_compra_id = p_pedido_id AND c.status <> 'cancelada'
     GROUP BY 1
  ), linhas AS (
    SELECT pci.id, pci.quantidade,
           GREATEST(COALESCE(nf.q, 0), COALESCE(rec.q, 0)) AS total,
           COALESCE(SUM(pci.quantidade) OVER (PARTITION BY pci.produto_id ORDER BY pci.created_at, pci.id
             ROWS BETWEEN UNBOUNDED PRECEDING AND 1 PRECEDING), 0) AS antes
      FROM public.pedidos_compra_itens pci
      LEFT JOIN nf  ON nf.produto_id  = pci.produto_id
      LEFT JOIN rec ON rec.produto_id = pci.produto_id
     WHERE pci.pedido_compra_id = p_pedido_id
  )
  UPDATE public.pedidos_compra_itens pci
     SET quantidade_recebida = LEAST(l.quantidade, GREATEST(l.total - l.antes, 0))
    FROM linhas l
   WHERE pci.id = l.id;

  SELECT count(*), count(*) FILTER (WHERE COALESCE(quantidade_recebida,0) >= quantidade),
         COALESCE(SUM(quantidade_recebida), 0)
    INTO v_linhas, v_completas, v_recebido
    FROM public.pedidos_compra_itens WHERE pedido_compra_id = p_pedido_id;

  v_novo := CASE
    WHEN v_linhas > 0 AND v_completas = v_linhas THEN 'recebido'
    WHEN v_recebido > 0 THEN 'parcialmente_recebido'
    WHEN v_status IN ('recebido','parcialmente_recebido') THEN 'aprovado'
    ELSE v_status END;

  IF v_novo IS DISTINCT FROM v_status THEN
    PERFORM set_config('app.pc_recalculo', '1', true);
    UPDATE public.pedidos_compra
       SET status = v_novo,
           data_entrega_real = CASE WHEN v_recebido > 0 THEN COALESCE(data_entrega_real, CURRENT_DATE) END,
           updated_at = now()
     WHERE id = p_pedido_id;
    PERFORM set_config('app.pc_recalculo', '', true);
  END IF;
END;
$$;

CREATE OR REPLACE FUNCTION public.trg_nf_recalcula_pedido_compra()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  IF OLD.pedido_compra_id IS NOT NULL AND OLD.pedido_compra_id IS DISTINCT FROM NEW.pedido_compra_id THEN
    PERFORM public.recalcular_recebimento_pedido_compra(OLD.pedido_compra_id);
  END IF;
  IF NEW.pedido_compra_id IS NOT NULL
     AND (OLD.pedido_compra_id IS DISTINCT FROM NEW.pedido_compra_id
          OR OLD.status IS DISTINCT FROM NEW.status
          OR OLD.status_sefaz IS DISTINCT FROM NEW.status_sefaz) THEN
    PERFORM public.recalcular_recebimento_pedido_compra(NEW.pedido_compra_id);
  END IF;
  RETURN NULL;
END;
$$;

DROP TRIGGER IF EXISTS trg_nf_recalcula_pedido_compra ON public.notas_fiscais;
CREATE TRIGGER trg_nf_recalcula_pedido_compra
  AFTER UPDATE OF pedido_compra_id, status, status_sefaz ON public.notas_fiscais
  FOR EACH ROW EXECUTE FUNCTION public.trg_nf_recalcula_pedido_compra();

CREATE OR REPLACE FUNCTION public.vincular_nf_pedido_compra(p_nf_id uuid, p_pedido_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  v_status text;
  v_total numeric;
  v_nfs numeric;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.notas_fiscais WHERE id = p_nf_id AND tipo = 'entrada') THEN
    RAISE EXCEPTION 'Nota de entrada não encontrada.' USING ERRCODE = 'P0002';
  END IF;
  SELECT status, COALESCE(valor_total, 0) INTO v_status, v_total
    FROM public.pedidos_compra WHERE id = p_pedido_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Pedido de compra não encontrado.' USING ERRCODE = 'P0002';
  END IF;
  IF v_status IN ('rascunho', 'aguardando_aprovacao', 'cancelado') THEN
    RAISE EXCEPTION 'Aprove o pedido de compra antes de vincular a nota (situação atual: %).', replace(v_status, '_', ' ');
  END IF;

  -- O gatilho recalcula recebido e situação; a nota só conta depois de concluída.
  UPDATE public.notas_fiscais SET pedido_compra_id = p_pedido_id, updated_at = now() WHERE id = p_nf_id;

  SELECT status INTO v_status FROM public.pedidos_compra WHERE id = p_pedido_id;
  SELECT COALESCE(SUM(valor_total), 0) INTO v_nfs FROM public.notas_fiscais
   WHERE pedido_compra_id = p_pedido_id AND COALESCE(status, '') <> 'cancelada';

  RETURN jsonb_build_object('nf_id', p_nf_id, 'pedido_id', p_pedido_id,
    'pedido_total', v_total, 'total_nfs', v_nfs, 'novo_status', v_status);
END;
$$;

REVOKE ALL ON FUNCTION public.nf_aplicar_estoque(uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.nf_reverter_estoque(uuid, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.recalcular_recebimento_pedido_compra(uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.trg_nf_recalcula_pedido_compra() FROM PUBLIC, anon, authenticated;

-- ---- Funções existentes, alteradas só no trecho de estoque ----
CREATE OR REPLACE FUNCTION public.confirmar_nota_fiscal(p_nf_id uuid)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_nf       public.notas_fiscais%rowtype;
  v_tipo_fin text;
  v_data_base date;
  v_fornecedor_id uuid;
  v_cliente_id    uuid;
  v_parcela jsonb;
  v_qtd_parcelas int;
  v_intervalo int := 30;
  i int;
BEGIN
  PERFORM set_config('app.nf_internal_op','1',true);

  SELECT * INTO v_nf FROM public.notas_fiscais WHERE id = p_nf_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'NF % não encontrada', p_nf_id;
  END IF;
  IF v_nf.status = 'confirmada' THEN
    RETURN;
  END IF;

  UPDATE public.notas_fiscais
     SET status = 'confirmada', confirmada_em = now(), updated_at = now()
   WHERE id = p_nf_id;

  -- Estoque: agrupa por produto, valida saldo e vínculo a partir de 01/01/2027.
  IF v_nf.movimenta_estoque THEN
    PERFORM public.nf_aplicar_estoque(p_nf_id);
  END IF;

  IF v_nf.gera_financeiro
     AND v_nf.recorrencia_id IS NULL
     AND NOT EXISTS (SELECT 1 FROM public.financeiro_lancamentos WHERE nota_fiscal_id = p_nf_id) THEN
    v_tipo_fin := CASE WHEN v_nf.tipo = 'entrada' THEN 'pagar' ELSE 'receber' END;
    v_data_base := COALESCE(v_nf.data_emissao, CURRENT_DATE);
    v_fornecedor_id := CASE WHEN v_nf.tipo = 'entrada' THEN v_nf.fornecedor_id ELSE NULL END;
    v_cliente_id    := CASE WHEN v_nf.tipo = 'saida'   THEN v_nf.cliente_id    ELSE NULL END;

    IF v_nf.condicao_pagamento = 'a_vista' THEN
      INSERT INTO public.financeiro_lancamentos
        (tipo, descricao, valor, valor_pago, saldo_restante,
         data_emissao, data_vencimento, status,
         fornecedor_id, cliente_id, nota_fiscal_id, forma_pagamento, origem_tipo, empresa_id)
      VALUES
        (v_tipo_fin, 'NF ' || v_nf.numero,
         v_nf.valor_total, 0, v_nf.valor_total,
         v_data_base, v_data_base, 'aberto',
         v_fornecedor_id, v_cliente_id, p_nf_id, v_nf.forma_pagamento, 'fiscal_nota', v_nf.empresa_id);

    ELSIF jsonb_typeof(v_nf.parcelas) = 'array' AND jsonb_array_length(v_nf.parcelas) > 0 THEN
      v_qtd_parcelas := jsonb_array_length(v_nf.parcelas);
      i := 1;
      FOR v_parcela IN SELECT value FROM jsonb_array_elements(v_nf.parcelas) LOOP
        INSERT INTO public.financeiro_lancamentos
          (tipo, descricao, valor, valor_pago, saldo_restante,
           data_emissao, data_vencimento, status,
           fornecedor_id, cliente_id, nota_fiscal_id, forma_pagamento,
           parcela_numero, parcela_total, origem_tipo, empresa_id)
        VALUES
          (v_tipo_fin,
           'NF ' || v_nf.numero || ' - Parc. ' || COALESCE((v_parcela->>'numero')::int, i) || '/' || v_qtd_parcelas,
           COALESCE((v_parcela->>'valor')::numeric, v_nf.valor_total / v_qtd_parcelas),
           0,
           COALESCE((v_parcela->>'valor')::numeric, v_nf.valor_total / v_qtd_parcelas),
           v_data_base,
           COALESCE((v_parcela->>'vencimento')::date, v_data_base + (v_intervalo * i)),
           'aberto',
           v_fornecedor_id, v_cliente_id, p_nf_id, v_nf.forma_pagamento,
           COALESCE((v_parcela->>'numero')::int, i), v_qtd_parcelas, 'fiscal_nota', v_nf.empresa_id);
        i := i + 1;
      END LOOP;
    ELSE
      INSERT INTO public.financeiro_lancamentos
        (tipo, descricao, valor, valor_pago, saldo_restante,
         data_emissao, data_vencimento, status,
         fornecedor_id, cliente_id, nota_fiscal_id, forma_pagamento, origem_tipo, empresa_id)
      VALUES
        (v_tipo_fin, 'NF ' || v_nf.numero,
         v_nf.valor_total, 0, v_nf.valor_total,
         v_data_base, v_data_base + v_intervalo, 'aberto',
         v_fornecedor_id, v_cliente_id, p_nf_id, v_nf.forma_pagamento, 'fiscal_nota', v_nf.empresa_id);
    END IF;
  END IF;

  INSERT INTO public.nota_fiscal_eventos (nota_fiscal_id, tipo_evento, status_anterior, status_novo, descricao, usuario_id)
  VALUES (
    p_nf_id, 'confirmacao', v_nf.status, 'confirmada',
    CASE WHEN v_nf.recorrencia_id IS NOT NULL
      THEN 'NF confirmada — financeiro será gerado pela recorrência'
      ELSE 'NF confirmada com impacto operacional'
    END,
    auth.uid()
  );

  PERFORM set_config('app.nf_internal_op','',true);
END;
$function$;

CREATE OR REPLACE FUNCTION public.estornar_nota_fiscal(p_nf_id uuid, p_motivo text DEFAULT NULL::text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE v_nf public.notas_fiscais%ROWTYPE; v_lanc record; v_rateio record;
BEGIN PERFORM pg_advisory_xact_lock(hashtext('nf:'||p_nf_id::text)); SELECT * INTO v_nf FROM public.notas_fiscais WHERE id=p_nf_id FOR UPDATE; IF NOT FOUND THEN RAISE EXCEPTION 'NF % não encontrada.',p_nf_id; END IF; IF v_nf.status<>'confirmada' THEN RAISE EXCEPTION 'Só é possível estornar NF confirmada (status atual=%).',v_nf.status; END IF; IF v_nf.status_sefaz IN ('autorizada','em_processamento') THEN RAISE EXCEPTION 'NF autorizada na SEFAZ. Cancele via cancelar_nota_fiscal_sefaz primeiro.'; END IF; PERFORM set_config('app.nf_internal_op','1',true);
 IF v_nf.tipo_documento IN ('cte','cte_os') THEN FOR v_rateio IN SELECT * FROM public.cte_rateios WHERE cte_id=v_nf.id AND status='ativo' FOR UPDATE LOOP UPDATE public.notas_fiscais SET frete_valor=GREATEST(COALESCE(frete_valor,0)-v_rateio.valor_rateado,0),updated_at=now() WHERE id=v_rateio.nfe_id; UPDATE public.cte_rateios SET status='estornado',estornado_em=now(),updated_at=now() WHERE id=v_rateio.id; END LOOP; END IF;
 IF v_nf.tipo_documento='nfse' THEN UPDATE public.nfse_retencoes SET status='estornada',updated_at=now() WHERE nota_fiscal_id=v_nf.id AND status='confirmada'; END IF;
 PERFORM public.nf_reverter_estoque(v_nf.id,'Estorno NF '||COALESCE(v_nf.numero,v_nf.id::text)||COALESCE(' — '||p_motivo,''));
 IF EXISTS(SELECT 1 FROM public.financeiro_lancamentos fl JOIN public.financeiro_baixas fb ON fb.lancamento_id=fl.id WHERE fl.nota_fiscal_id=v_nf.id AND fl.status<>'cancelado' AND fb.estornada_em IS NULL) THEN RAISE EXCEPTION 'Estorne as baixas financeiras ativas antes de estornar o documento fiscal.'; END IF;
 FOR v_lanc IN SELECT id FROM public.financeiro_lancamentos WHERE nota_fiscal_id=v_nf.id AND status NOT IN ('cancelado') LOOP PERFORM public.financeiro_cancelar_lancamento(v_lanc.id,COALESCE(NULLIF(trim(p_motivo),''),'Estorno documento fiscal '||COALESCE(v_nf.numero,'s/n'))); END LOOP;
 IF v_nf.ordem_venda_id IS NOT NULL THEN UPDATE public.ordens_venda_itens ovi SET quantidade_faturada=GREATEST(COALESCE(ovi.quantidade_faturada,0)-nfi.quantidade,0) FROM public.notas_fiscais_itens nfi WHERE nfi.nota_fiscal_id=v_nf.id AND ovi.ordem_venda_id=v_nf.ordem_venda_id AND ovi.produto_id=nfi.produto_id; END IF;
 UPDATE public.notas_fiscais SET status='pendente',confirmada_em=NULL,updated_at=now() WHERE id=v_nf.id; INSERT INTO public.nota_fiscal_eventos(nota_fiscal_id,tipo_evento,status_anterior,status_novo,descricao,usuario_id) VALUES(v_nf.id,'estorno','confirmada','pendente',COALESCE(p_motivo,'Estorno de NF'),auth.uid()); INSERT INTO public.auditoria_logs(acao,tabela,registro_id,usuario_id,dados_novos) VALUES('estornar_nf','notas_fiscais',v_nf.id,auth.uid(),jsonb_build_object('motivo',p_motivo,'tipo_documento',v_nf.tipo_documento)); PERFORM set_config('app.nf_internal_op','',true); END;$function$;

CREATE OR REPLACE FUNCTION public.cancelar_nota_fiscal_sefaz(p_nf_id uuid, p_protocolo text, p_motivo text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_nf public.notas_fiscais%ROWTYPE;
  v_lanc record;
BEGIN
  IF auth.uid() IS NOT NULL
     AND NOT (public.has_fiscal_permission('cancelar_sefaz') OR public.has_fiscal_permission('admin_fiscal')) THEN
    RAISE EXCEPTION 'Permissão negada: cancelamento SEFAZ requer faturamento_fiscal:cancelar_sefaz ou :admin_fiscal.'
      USING ERRCODE = 'insufficient_privilege';
  END IF;

  IF p_motivo IS NULL OR length(trim(p_motivo)) < 15 THEN
    RAISE EXCEPTION 'Motivo de cancelamento SEFAZ exige mínimo 15 caracteres.';
  END IF;

  PERFORM pg_advisory_xact_lock(hashtext('nf:'||p_nf_id::text));
  SELECT * INTO v_nf FROM public.notas_fiscais WHERE id=p_nf_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'NF % não encontrada.', p_nf_id;
  END IF;
  IF v_nf.status_sefaz <> 'autorizada' THEN
    RAISE EXCEPTION 'Cancelamento SEFAZ só permitido em NFs autorizadas (atual=%).', v_nf.status_sefaz;
  END IF;

  PERFORM set_config('app.nf_internal_op','1',true);

  IF v_nf.status = 'confirmada' THEN
    PERFORM public.nf_reverter_estoque(v_nf.id, 'Cancelamento SEFAZ NF '||COALESCE(v_nf.numero,v_nf.id::text));
  END IF;

  IF v_nf.status = 'confirmada' THEN
    FOR v_lanc IN
      SELECT id FROM public.financeiro_lancamentos
       WHERE nota_fiscal_id = v_nf.id AND status NOT IN ('cancelado')
    LOOP
      BEGIN
        PERFORM public.financeiro_cancelar_lancamento(
          v_lanc.id,
          'Cancelamento SEFAZ NF '||COALESCE(v_nf.numero,'')||' — '||p_motivo
        );
      EXCEPTION WHEN OTHERS THEN
        INSERT INTO public.auditoria_logs (acao, tabela, registro_id, usuario_id, dados_novos)
        VALUES ('cancelar_nf_sefaz_lancamento_bloqueado','financeiro_lancamentos', v_lanc.id, auth.uid(),
                jsonb_build_object('motivo', SQLERRM, 'nf_id', v_nf.id));
      END;
    END LOOP;
  END IF;

  UPDATE public.notas_fiscais
     SET status_sefaz='cancelada_sefaz',
         protocolo_autorizacao = COALESCE(p_protocolo, protocolo_autorizacao),
         updated_at = now()
   WHERE id = p_nf_id;

  INSERT INTO public.nota_fiscal_eventos (nota_fiscal_id, tipo_evento, status_novo, descricao, payload_resumido, usuario_id)
  VALUES (p_nf_id,'cancelamento_sefaz','cancelada_sefaz', p_motivo,
          jsonb_build_object('protocolo', p_protocolo, 'estorno_aplicado', v_nf.status='confirmada'), auth.uid());

  INSERT INTO public.auditoria_logs (acao, tabela, registro_id, usuario_id, dados_novos)
  VALUES ('cancelar_nf_sefaz','notas_fiscais', p_nf_id, auth.uid(),
          jsonb_build_object('motivo', p_motivo, 'protocolo', p_protocolo, 'estorno_aplicado', v_nf.status='confirmada'));

  PERFORM set_config('app.nf_internal_op','',true);
END;
$function$;

CREATE OR REPLACE FUNCTION public.receber_compra(p_pedido_id uuid, p_data_recebimento date, p_itens jsonb, p_observacoes text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_pedido RECORD; v_compra_id uuid; v_numero text; v_item jsonb;
  v_qtd_pedida numeric; v_qtd_recebida numeric; v_qtd_nova numeric;
  v_status text; v_valor_total numeric := 0; v_saldo_ant numeric;
  v_produto_id uuid; v_qtd_pedido numeric; v_qtd_ja_rec numeric;
BEGIN
  PERFORM pg_advisory_xact_lock(hashtext(p_pedido_id::text));

  SELECT * INTO v_pedido FROM public.pedidos_compra WHERE id = p_pedido_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Pedido % não encontrado', p_pedido_id; END IF;
  IF v_pedido.status NOT IN ('aprovado','enviado_ao_fornecedor','aguardando_recebimento','parcialmente_recebido') THEN
    RAISE EXCEPTION 'Pedido em status inválido para recebimento: %', v_pedido.status;
  END IF;

  -- Validação de quantidades
  FOR v_item IN SELECT * FROM jsonb_array_elements(p_itens) LOOP
    v_produto_id := NULLIF(v_item->>'produto_id','')::uuid;
    v_qtd_nova := COALESCE((v_item->>'quantidade_recebida')::numeric, 0);
    IF v_qtd_nova <= 0 OR v_produto_id IS NULL THEN CONTINUE; END IF;
    SELECT quantidade, COALESCE(quantidade_recebida,0) INTO v_qtd_pedido, v_qtd_ja_rec
      FROM public.pedidos_compra_itens
     WHERE pedido_compra_id = p_pedido_id AND produto_id = v_produto_id LIMIT 1;
    IF FOUND AND v_qtd_nova > (v_qtd_pedido - v_qtd_ja_rec) THEN
      RAISE EXCEPTION 'Quantidade recebida (%) excede saldo pendente (%) do produto %',
        v_qtd_nova, (v_qtd_pedido - v_qtd_ja_rec), v_produto_id;
    END IF;
  END LOOP;

  v_numero := 'CMP-' || to_char(now(),'YYYYMMDDHH24MISS');
  INSERT INTO public.compras (numero, fornecedor_id, data_compra, data_entrega_real, pedido_compra_id, status, observacoes, valor_total)
  VALUES (v_numero, v_pedido.fornecedor_id, p_data_recebimento, p_data_recebimento, p_pedido_id, 'confirmada', p_observacoes, 0)
  RETURNING id INTO v_compra_id;

  FOR v_item IN SELECT * FROM jsonb_array_elements(p_itens) LOOP
    v_produto_id := NULLIF(v_item->>'produto_id','')::uuid;
    v_qtd_nova := COALESCE((v_item->>'quantidade_recebida')::numeric, 0);
    IF v_qtd_nova <= 0 THEN CONTINUE; END IF;

    INSERT INTO public.compras_itens (compra_id, produto_id, descricao, quantidade, valor_unitario, valor_total)
    VALUES (v_compra_id, v_produto_id, v_item->>'descricao', v_qtd_nova,
            COALESCE((v_item->>'valor_unitario')::numeric,0),
            v_qtd_nova * COALESCE((v_item->>'valor_unitario')::numeric,0));

    v_valor_total := v_valor_total + v_qtd_nova * COALESCE((v_item->>'valor_unitario')::numeric,0);

    IF v_produto_id IS NOT NULL THEN
      -- Com o estoque automático, quem dá entrada no saldo é a nota fiscal.
      IF NOT public.estoque_automatico_vigente(COALESCE(p_data_recebimento, CURRENT_DATE)) THEN
        SELECT COALESCE(estoque_atual,0) INTO v_saldo_ant FROM public.produtos WHERE id = v_produto_id;
        INSERT INTO public.estoque_movimentos (produto_id, tipo, quantidade, saldo_anterior, saldo_atual, documento_id, documento_tipo, motivo)
        VALUES (v_produto_id, 'entrada', v_qtd_nova, v_saldo_ant, v_saldo_ant + v_qtd_nova, v_compra_id, 'compra', 'Recebimento de compra ' || v_numero);
      END IF;

      UPDATE public.pedidos_compra_itens
         SET quantidade_recebida = COALESCE(quantidade_recebida,0) + v_qtd_nova
       WHERE pedido_compra_id = p_pedido_id AND produto_id = v_produto_id;
    END IF;
  END LOOP;

  UPDATE public.compras SET valor_total = v_valor_total WHERE id = v_compra_id;

  SELECT COALESCE(SUM(quantidade),0), COALESCE(SUM(quantidade_recebida),0)
    INTO v_qtd_pedida, v_qtd_recebida
    FROM public.pedidos_compra_itens WHERE pedido_compra_id = p_pedido_id;

  IF v_qtd_recebida >= v_qtd_pedida AND v_qtd_pedida > 0 THEN v_status := 'recebido';
  ELSIF v_qtd_recebida > 0 THEN v_status := 'parcialmente_recebido';
  ELSE v_status := v_pedido.status; END IF;

  UPDATE public.pedidos_compra SET status = v_status, data_entrega_real = p_data_recebimento, updated_at = now() WHERE id = p_pedido_id;

  INSERT INTO public.auditoria_logs (tabela, acao, registro_id, usuario_id, dados_novos)
  VALUES ('pedidos_compra','receber_compra',p_pedido_id::text,auth.uid(),
          jsonb_build_object('compra_id',v_compra_id,'numero',v_numero,'status_pedido',v_status,'valor_total',v_valor_total));

  RETURN jsonb_build_object('compra_id',v_compra_id,'numero',v_numero,'status_pedido',v_status,'valor_total',v_valor_total);
END; $function$;

CREATE OR REPLACE FUNCTION public.estornar_recebimento_compra(p_compra_id uuid, p_motivo text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_compra RECORD; v_pedido_id uuid; v_item RECORD; v_saldo_ant numeric;
  v_qtd_pedida numeric; v_qtd_recebida numeric; v_status text;
  v_moveu boolean;
BEGIN
  SELECT * INTO v_compra FROM public.compras WHERE id = p_compra_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Compra % não encontrada', p_compra_id; END IF;
  IF v_compra.status = 'cancelada' THEN RAISE EXCEPTION 'Compra já está cancelada'; END IF;

  v_pedido_id := v_compra.pedido_compra_id;
  IF v_pedido_id IS NOT NULL THEN PERFORM pg_advisory_xact_lock(hashtext(v_pedido_id::text)); END IF;
  -- Recebimento feito com o estoque automático não movimentou saldo: nada a devolver.
  v_moveu := EXISTS (SELECT 1 FROM public.estoque_movimentos WHERE documento_tipo = 'compra' AND documento_id = p_compra_id AND tipo = 'entrada');

  FOR v_item IN SELECT produto_id, quantidade FROM public.compras_itens WHERE compra_id = p_compra_id LOOP
    IF v_item.produto_id IS NOT NULL THEN
      -- CA-05: lock da linha do produto antes de ler estoque_atual
      IF v_moveu THEN
        SELECT COALESCE(estoque_atual,0) INTO v_saldo_ant FROM public.produtos WHERE id = v_item.produto_id FOR UPDATE;
        INSERT INTO public.estoque_movimentos (produto_id, tipo, quantidade, saldo_anterior, saldo_atual, documento_id, documento_tipo, motivo)
        VALUES (v_item.produto_id, 'saida', v_item.quantidade, v_saldo_ant, v_saldo_ant - v_item.quantidade,
                p_compra_id, 'compra', COALESCE('Estorno: ' || p_motivo, 'Estorno de recebimento'));
      END IF;
      IF v_pedido_id IS NOT NULL THEN
        UPDATE public.pedidos_compra_itens
           SET quantidade_recebida = GREATEST(COALESCE(quantidade_recebida,0) - v_item.quantidade, 0)
         WHERE pedido_compra_id = v_pedido_id AND produto_id = v_item.produto_id;
      END IF;
    END IF;
  END LOOP;

  UPDATE public.compras SET status = 'cancelada',
         observacoes = COALESCE(observacoes,'') || CASE WHEN p_motivo IS NOT NULL THEN E'\n[ESTORNO] ' || p_motivo ELSE '' END,
         updated_at = now() WHERE id = p_compra_id;

  IF v_pedido_id IS NOT NULL THEN
    SELECT COALESCE(SUM(quantidade),0), COALESCE(SUM(quantidade_recebida),0)
      INTO v_qtd_pedida, v_qtd_recebida
      FROM public.pedidos_compra_itens WHERE pedido_compra_id = v_pedido_id;
    IF v_qtd_recebida <= 0 THEN v_status := 'aprovado';
    ELSIF v_qtd_recebida >= v_qtd_pedida THEN v_status := 'recebido';
    ELSE v_status := 'parcialmente_recebido'; END IF;
    PERFORM set_config('app.pc_recalculo','1',true);
    UPDATE public.pedidos_compra SET status = v_status, updated_at = now() WHERE id = v_pedido_id;
    PERFORM set_config('app.pc_recalculo','',true);
    PERFORM public.recalcular_recebimento_pedido_compra(v_pedido_id);
    SELECT status INTO v_status FROM public.pedidos_compra WHERE id = v_pedido_id;
  END IF;

  INSERT INTO public.auditoria_logs (tabela, acao, registro_id, usuario_id, dados_novos)
  VALUES ('compras','estornar_recebimento_compra',p_compra_id::text,auth.uid(),
          jsonb_build_object('motivo',p_motivo,'pedido_id',v_pedido_id,'status_pedido',v_status));

  RETURN jsonb_build_object('compra_id',p_compra_id,'pedido_id',v_pedido_id,'status_pedido',v_status);
END; $function$;

CREATE OR REPLACE FUNCTION public.expedir_remessa(p_remessa_id uuid, p_data_expedicao timestamp with time zone DEFAULT now())
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE r_item RECORD; v_status TEXT; v_saldo NUMERIC;
BEGIN
  SELECT status_transporte INTO v_status FROM public.remessas
   WHERE id = p_remessa_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'remessa % nao encontrada', p_remessa_id; END IF;
  IF v_status NOT IN ('aguardando_separacao','separado') THEN
    RAISE EXCEPTION 'remessa nao pode ser expedida no status %', v_status;
  END IF;
  -- Com o estoque automático, quem baixa o saldo é a nota de venda.
  IF NOT public.estoque_automatico_vigente(COALESCE(p_data_expedicao, now())::date) THEN
  FOR r_item IN SELECT produto_id, quantidade FROM public.remessa_itens
                 WHERE remessa_id = p_remessa_id LOOP
    SELECT COALESCE(estoque_atual,0) INTO v_saldo FROM public.produtos
     WHERE id = r_item.produto_id FOR UPDATE;
    INSERT INTO public.estoque_movimentos
      (produto_id, tipo, quantidade, saldo_anterior, saldo_atual,
       motivo, documento_tipo, documento_id, usuario_id)
    VALUES (r_item.produto_id, 'saida', r_item.quantidade, v_saldo,
            v_saldo - r_item.quantidade, 'Expedicao de remessa',
            'remessa', p_remessa_id, auth.uid());
    UPDATE public.produtos SET estoque_atual = v_saldo - r_item.quantidade,
                                updated_at = now()
     WHERE id = r_item.produto_id;
  END LOOP;
  END IF;
  UPDATE public.remessas
     SET status_transporte = 'expedido',
         data_expedicao = p_data_expedicao,
         data_postagem = COALESCE(data_postagem, p_data_expedicao::date),
         updated_at = now()
   WHERE id = p_remessa_id;
END; $function$;

CREATE OR REPLACE FUNCTION public.fn_pedido_compra_transicao()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
DECLARE v_old text := COALESCE(OLD.status,'rascunho'); v_new text := NEW.status; v_ok boolean := false;
BEGIN
  IF v_old = v_new THEN RETURN NEW; END IF;
  -- Recalculo pelo sistema (nota vinculada, estornada ou desvinculada) pode reabrir o pedido.
  IF current_setting('app.pc_recalculo', true) = '1' AND v_old <> 'cancelado' THEN RETURN NEW; END IF;
  IF v_old IN ('recebido','cancelado') THEN
    RAISE EXCEPTION 'Pedido em status terminal (%): transição para % não permitida', v_old, v_new;
  END IF;
  v_ok := CASE
    WHEN v_old = 'rascunho'                AND v_new IN ('aguardando_aprovacao','aprovado','cancelado') THEN true
    WHEN v_old = 'aguardando_aprovacao'    AND v_new IN ('aprovado','rascunho','cancelado') THEN true
    WHEN v_old = 'aprovado'                AND v_new IN ('enviado_ao_fornecedor','aguardando_recebimento','parcialmente_recebido','recebido','cancelado') THEN true
    WHEN v_old = 'enviado_ao_fornecedor'   AND v_new IN ('aguardando_recebimento','parcialmente_recebido','recebido','cancelado') THEN true
    WHEN v_old = 'aguardando_recebimento'  AND v_new IN ('parcialmente_recebido','recebido','cancelado') THEN true
    WHEN v_old = 'parcialmente_recebido'   AND v_new IN ('recebido','aprovado') THEN true
    ELSE false END;
  IF NOT v_ok THEN RAISE EXCEPTION 'Transição inválida de status de pedido: % -> %', v_old, v_new; END IF;
  RETURN NEW;
END; $function$;

CREATE OR REPLACE FUNCTION public.importar_nfe_entrada(p_payload jsonb, p_empresa_id uuid DEFAULT NULL::uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_emit          jsonb := p_payload->'emitente';
  v_nota          jsonb := p_payload->'nota';
  v_itens         jsonb := coalesce(p_payload->'itens', '[]'::jsonb);
  v_cnpj          text;
  v_chave         text;
  v_numero        text;
  v_serie         text;
  v_modelo        text;
  v_fornecedor_id uuid;
  v_fornecedor_criado boolean := false;
  v_nota_id       uuid;
  v_nota_atualizada boolean := false;
  v_itens_inseridos int := 0;
  v_item          jsonb;
  v_empresa       uuid;
  v_origem        text;
BEGIN
  PERFORM set_config('app.nf_internal_op', '1', true);

  v_empresa := coalesce(
    p_empresa_id,
    (SELECT public.current_empresa_id()),
    (SELECT id FROM public.empresas ORDER BY created_at LIMIT 1)
  );
  IF v_empresa IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'erro', 'Nenhuma empresa configurada');
  END IF;

  v_numero := nullif(trim(v_nota->>'numero'), '');
  IF v_numero IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'erro', 'Número da nota obrigatório');
  END IF;

  v_serie  := coalesce(nullif(trim(v_nota->>'serie'), ''), '1');
  v_modelo := coalesce(nullif(trim(v_nota->>'modelo_documento'), ''), '55');
  v_chave  := nullif(regexp_replace(coalesce(v_nota->>'chave_acesso',''), '\D', '', 'g'), '');
  IF v_chave IS NOT NULL AND length(v_chave) <> 44 THEN
    v_chave := NULL;
  END IF;
  v_origem := coalesce(nullif(trim(v_nota->>'origem'),''), 'xml_importado');
  IF v_origem NOT IN ('manual','xml_importado','pedido','devolucao','importacao_historica','sefaz_externa') THEN
    v_origem := 'xml_importado';
  END IF;

  v_cnpj := nullif(regexp_replace(coalesce(v_emit->>'cnpj',''), '\D', '', 'g'), '');

  IF v_cnpj IS NOT NULL AND length(v_cnpj) IN (11,14) THEN
    SELECT id INTO v_fornecedor_id
    FROM public.fornecedores
    WHERE regexp_replace(coalesce(cpf_cnpj,''), '\D', '', 'g') = v_cnpj
    LIMIT 1;

    IF v_fornecedor_id IS NULL THEN
      INSERT INTO public.fornecedores (
        empresa_id, tipo_pessoa, nome_razao_social, nome_fantasia, cpf_cnpj,
        inscricao_estadual, uf, cidade, ativo, origem
      ) VALUES (
        v_empresa,
        CASE WHEN length(v_cnpj) = 14 THEN 'J' ELSE 'F' END,
        coalesce(nullif(trim(v_emit->>'razao_social'), ''), 'FORNECEDOR ' || v_cnpj),
        nullif(trim(v_emit->>'nome_fantasia'), ''),
        v_cnpj,
        nullif(trim(v_emit->>'inscricao_estadual'), ''),
        nullif(trim(v_emit->>'uf'), ''),
        nullif(trim(v_emit->>'cidade'), ''),
        true,
        'import_xml_entrada'
      )
      RETURNING id INTO v_fornecedor_id;
      v_fornecedor_criado := true;
    END IF;
  ELSE
    SELECT id INTO v_fornecedor_id
    FROM public.fornecedores
    WHERE nome_razao_social = 'FORNECEDOR DESCONHECIDO (importação)'
    LIMIT 1;

    IF v_fornecedor_id IS NULL THEN
      INSERT INTO public.fornecedores (
        empresa_id, tipo_pessoa, nome_razao_social, ativo, origem, observacoes
      ) VALUES (
        v_empresa, 'J', 'FORNECEDOR DESCONHECIDO (importação)', true, 'import_xml_entrada',
        'Auto-criado para notas de entrada sem CNPJ identificável'
      )
      RETURNING id INTO v_fornecedor_id;
      v_fornecedor_criado := true;
    END IF;
  END IF;

  IF v_chave IS NOT NULL THEN
    SELECT id INTO v_nota_id FROM public.notas_fiscais WHERE chave_acesso = v_chave LIMIT 1;
  ELSE
    SELECT id INTO v_nota_id FROM public.notas_fiscais
    WHERE numero = v_numero AND serie = v_serie
      AND fornecedor_id = v_fornecedor_id
      AND modelo_documento = v_modelo
      AND coalesce(tipo_operacao,'entrada') = 'entrada'
    LIMIT 1;
  END IF;

  IF v_nota_id IS NULL THEN
    INSERT INTO public.notas_fiscais (
      empresa_id, tipo, tipo_operacao, modelo_documento, numero, serie, chave_acesso,
      data_emissao, fornecedor_id, natureza_operacao,
      valor_total, valor_produtos, frete_valor, desconto_valor, outras_despesas,
      icms_valor, ipi_valor, pis_valor, cofins_valor, icms_st_valor, valor_seguro,
      status, status_sefaz, ambiente_emissao, finalidade_nfe,
      movimenta_estoque, gera_financeiro, origem, observacoes
    ) VALUES (
      v_empresa, 'entrada', 'entrada', v_modelo, v_numero, v_serie, v_chave,
      coalesce((v_nota->>'data_emissao')::date, CURRENT_DATE),
      v_fornecedor_id,
      nullif(trim(v_nota->>'natureza_operacao'), ''),
      coalesce((v_nota->>'valor_total')::numeric, 0),
      coalesce((v_nota->>'valor_produtos')::numeric, 0),
      coalesce((v_nota->>'frete_valor')::numeric, 0),
      coalesce((v_nota->>'desconto_valor')::numeric, 0),
      coalesce((v_nota->>'outras_despesas')::numeric, 0),
      coalesce((v_nota->>'icms_valor')::numeric, 0),
      coalesce((v_nota->>'ipi_valor')::numeric, 0),
      coalesce((v_nota->>'pis_valor')::numeric, 0),
      coalesce((v_nota->>'cofins_valor')::numeric, 0),
      coalesce((v_nota->>'icms_st_valor')::numeric, 0),
      coalesce((v_nota->>'valor_seguro')::numeric, 0),
      coalesce(nullif(trim(v_nota->>'status'),''), 'importada'),
      'importada_externa', 'producao', 'normal',
      coalesce((v_nota->>'movimenta_estoque')::boolean,
               public.estoque_automatico_vigente(coalesce((v_nota->>'data_emissao')::date, CURRENT_DATE))),
      coalesce((v_nota->>'gera_financeiro')::boolean, false),
      v_origem,
      nullif(trim(v_nota->>'observacoes'), '')
    )
    RETURNING id INTO v_nota_id;
  ELSE
    UPDATE public.notas_fiscais SET
      tipo              = coalesce(tipo, 'entrada'),
      tipo_operacao     = 'entrada',
      fornecedor_id     = coalesce(fornecedor_id, v_fornecedor_id),
      modelo_documento  = coalesce(modelo_documento, v_modelo),
      data_emissao      = coalesce(data_emissao, (v_nota->>'data_emissao')::date),
      natureza_operacao = coalesce(nullif(natureza_operacao,''), nullif(trim(v_nota->>'natureza_operacao'),'')),
      valor_total       = CASE WHEN coalesce(valor_total,0)=0 THEN coalesce((v_nota->>'valor_total')::numeric, valor_total) ELSE valor_total END,
      valor_produtos    = CASE WHEN coalesce(valor_produtos,0)=0 THEN coalesce((v_nota->>'valor_produtos')::numeric, valor_produtos) ELSE valor_produtos END,
      frete_valor       = CASE WHEN coalesce(frete_valor,0)=0 THEN coalesce((v_nota->>'frete_valor')::numeric, frete_valor) ELSE frete_valor END,
      desconto_valor    = CASE WHEN coalesce(desconto_valor,0)=0 THEN coalesce((v_nota->>'desconto_valor')::numeric, desconto_valor) ELSE desconto_valor END,
      icms_valor        = CASE WHEN coalesce(icms_valor,0)=0 THEN coalesce((v_nota->>'icms_valor')::numeric, icms_valor) ELSE icms_valor END,
      ipi_valor         = CASE WHEN coalesce(ipi_valor,0)=0 THEN coalesce((v_nota->>'ipi_valor')::numeric, ipi_valor) ELSE ipi_valor END,
      pis_valor         = CASE WHEN coalesce(pis_valor,0)=0 THEN coalesce((v_nota->>'pis_valor')::numeric, pis_valor) ELSE pis_valor END,
      cofins_valor      = CASE WHEN coalesce(cofins_valor,0)=0 THEN coalesce((v_nota->>'cofins_valor')::numeric, cofins_valor) ELSE cofins_valor END,
      icms_st_valor     = CASE WHEN coalesce(icms_st_valor,0)=0 THEN coalesce((v_nota->>'icms_st_valor')::numeric, icms_st_valor) ELSE icms_st_valor END,
      chave_acesso      = coalesce(chave_acesso, v_chave),
      origem            = coalesce(nullif(origem,''), v_origem),
      empresa_id        = coalesce(empresa_id, v_empresa),
      status_sefaz      = CASE WHEN status='importada' AND coalesce(status_sefaz,'') <> 'importada_externa' THEN 'importada_externa' ELSE status_sefaz END,
      updated_at        = now()
    WHERE id = v_nota_id;
    v_nota_atualizada := true;
  END IF;

  IF jsonb_array_length(v_itens) > 0 AND NOT EXISTS (
    SELECT 1 FROM public.notas_fiscais_itens WHERE nota_fiscal_id = v_nota_id
  ) THEN
    FOR v_item IN SELECT * FROM jsonb_array_elements(v_itens) LOOP
      INSERT INTO public.notas_fiscais_itens (
        nota_fiscal_id, codigo_produto, descricao, ncm, cfop, unidade,
        quantidade, valor_unitario, valor_total,
        cest, cst, origem_migracao
      ) VALUES (
        v_nota_id,
        nullif(trim(v_item->>'codigo'), ''),
        nullif(trim(v_item->>'descricao'), ''),
        nullif(trim(v_item->>'ncm'), ''),
        nullif(trim(v_item->>'cfop'), ''),
        nullif(trim(v_item->>'unidade'), ''),
        coalesce((v_item->>'quantidade')::numeric, 0),
        coalesce((v_item->>'valor_unitario')::numeric, 0),
        coalesce((v_item->>'valor_total')::numeric, 0),
        nullif(trim(v_item->>'cest'), ''),
        nullif(trim(v_item->>'cst'), ''),
        'xml_entrada'
      );
      v_itens_inseridos := v_itens_inseridos + 1;
    END LOOP;
  END IF;

  RETURN jsonb_build_object(
    'ok', true,
    'nota_id', v_nota_id,
    'fornecedor_id', v_fornecedor_id,
    'fornecedor_criado', v_fornecedor_criado,
    'nota_atualizada', v_nota_atualizada,
    'itens_inseridos', v_itens_inseridos,
    'chave_acesso', v_chave
  );
END;
$function$;

