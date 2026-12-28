/**
 * Início do estoque de produtos automático por nota fiscal.
 *
 * A mesma data está em `public.estoque_automatico_vigente(date)`, que aplica as
 * regras (saldo suficiente na venda, recebimento sem movimento duplicado).
 */
export const ESTOQUE_AUTOMATICO_INICIO = "2027-01-01";

/** Padrão de "Movimenta Estoque" para uma NF-e pela data de emissão (YYYY-MM-DD). */
export function movimentaEstoquePadrao(dataEmissao: string | null | undefined): boolean {
  return !!dataEmissao && dataEmissao.slice(0, 10) >= ESTOQUE_AUTOMATICO_INICIO;
}
