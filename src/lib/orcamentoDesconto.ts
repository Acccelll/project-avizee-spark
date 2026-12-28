/** Desconto por item do orçamento. `valor_unitario` é sempre o preço cheio. */
export interface ItemComDesconto {
  quantidade?: number | null;
  valor_unitario?: number | null;
  desconto_percentual?: number | null;
}

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

export function calcularDescontoItem(item: ItemComDesconto) {
  const quantidade = Math.max(0, Number(item.quantidade) || 0);
  const unitario = Math.max(0, Number(item.valor_unitario) || 0);
  const percentual = Math.min(100, Math.max(0, Number(item.desconto_percentual) || 0));
  const bruto = round2(quantidade * unitario);
  const total = round2(quantidade * unitario * (1 - percentual / 100));
  return {
    percentual,
    temDesconto: percentual > 0,
    unitarioLiquido: unitario * (1 - percentual / 100),
    bruto,
    /** Valor descontado na linha, em R$. */
    desconto: round2(bruto - total),
    total,
  };
}

/** Soma dos descontos dados nos itens, em R$. */
export function somarDescontoItens(itens: ItemComDesconto[]): number {
  return round2(itens.reduce((acc, i) => acc + calcularDescontoItem(i).desconto, 0));
}

export function formatPercentual(n: number): string {
  return `${n.toLocaleString("pt-BR", { maximumFractionDigits: 4 })}%`;
}
