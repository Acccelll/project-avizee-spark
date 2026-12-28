-- Desconto percentual por item do orçamento.
--
-- O percentual era digitado na tela, mas nunca gravado: só o total líquido
-- ficava salvo. Ao reabrir, o campo voltava a 0 e qualquer edição recalculava
-- o item pelo preço cheio. PDF e link público mostravam unitário cheio com
-- total menor, sem explicação.
--
-- No pedido (ordens_venda_itens), que não tem coluna de desconto, o unitário
-- passa a ser o líquido, para a nota fiscal sair com o valor combinado.

ALTER TABLE public.orcamentos_itens
  ADD COLUMN IF NOT EXISTS desconto_percentual numeric(7,4) NOT NULL DEFAULT 0;

ALTER TABLE public.orcamentos_itens
  DROP CONSTRAINT IF EXISTS chk_orcamentos_itens_desconto;
ALTER TABLE public.orcamentos_itens
  ADD CONSTRAINT chk_orcamentos_itens_desconto CHECK (desconto_percentual BETWEEN 0 AND 100);

COMMENT ON COLUMN public.orcamentos_itens.desconto_percentual IS
  'Desconto do item em %. valor_unitario é o preço cheio; valor_total já é líquido.';

DO $mig$
DECLARE
  r record; d text;
BEGIN
  FOR r IN SELECT * FROM (VALUES
    (1,'salvar_orcamento', $a$quantidade, unidade, valor_unitario, valor_total,$a$,
       $b$quantidade, unidade, valor_unitario, desconto_percentual, valor_total,$b$),
    (2,'salvar_orcamento', $a$      COALESCE((item->>'valor_total')::numeric,0),$a$,
       $b$      LEAST(100, GREATEST(0, COALESCE(NULLIF(item->>'desconto_percentual','')::numeric,0))),
      COALESCE((item->>'valor_total')::numeric,0),$b$),
    (3,'duplicar_orcamento', $a$quantidade, unidade, valor_unitario, valor_total,$a$,
       $b$quantidade, unidade, valor_unitario, desconto_percentual, valor_total,$b$),
    (4,'criar_revisao_orcamento', $a$quantidade, unidade, valor_unitario, valor_total,$a$,
       $b$quantidade, unidade, valor_unitario, desconto_percentual, valor_total,$b$),
    (5,'get_orcamento_publico', $a$oi.valor_unitario, oi.valor_total,$a$,
       $b$oi.valor_unitario, oi.desconto_percentual, oi.valor_total,$b$),
    (6,'converter_orcamento_em_ov', $a$oi.quantidade, oi.unidade, oi.valor_unitario, oi.valor_total,$a$,
       $b$oi.quantidade, oi.unidade, round(oi.valor_unitario * (1 - oi.desconto_percentual / 100), 4), oi.valor_total,$b$)
  ) x(ord, fn, de, para) ORDER BY ord
  LOOP
    SELECT replace(pg_get_functiondef(p.oid), chr(13), '') INTO STRICT d
      FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
     WHERE n.nspname = 'public' AND p.proname = r.fn;
    IF strpos(d, 'desconto_percentual') > 0 AND r.ord <> 2 THEN CONTINUE; END IF;
    IF strpos(d, r.para) > 0 THEN CONTINUE; END IF;
    IF strpos(d, r.de) = 0 THEN RAISE EXCEPTION 'trecho não encontrado: % %', r.ord, r.fn; END IF;
    EXECUTE replace(d, r.de, r.para);
  END LOOP;
END;
$mig$;
