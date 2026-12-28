import { describe, expect, it } from "vitest";
import { calcularDescontoItem, formatPercentual, somarDescontoItens } from "../orcamentoDesconto";
import { recalcItemsWithSpecialPrices } from "@/pages/comercial/orcamento-form/clienteHelpers";
import { mapItemsToPayload } from "@/pages/comercial/orcamento-form/saveHelpers";
import type { OrcamentoItem } from "@/components/Orcamento/OrcamentoItemsGrid";

describe("desconto por item", () => {
  it("mostra bruto, desconto, unitário líquido e total que fecham", () => {
    const r = calcularDescontoItem({ quantidade: 20, valor_unitario: 236.47, desconto_percentual: 14 });
    expect(r).toMatchObject({ bruto: 4729.4, desconto: 662.12, total: 4067.28, temDesconto: true });
    expect(r.unitarioLiquido).toBeCloseTo(203.3642, 4);
    expect(r.bruto - r.desconto).toBeCloseTo(r.total, 2);
  });

  it("limita entre 0 e 100 e trata item sem desconto", () => {
    expect(calcularDescontoItem({ quantidade: 1, valor_unitario: 10, desconto_percentual: 150 }).total).toBe(0);
    expect(calcularDescontoItem({ quantidade: 2, valor_unitario: 10 })).toMatchObject({ temDesconto: false, desconto: 0, total: 20 });
  });

  it("soma os descontos dos itens e formata o percentual", () => {
    expect(somarDescontoItens([
      { quantidade: 20, valor_unitario: 236.47, desconto_percentual: 14 },
      { quantidade: 1, valor_unitario: 100, desconto_percentual: 5.5 },
      { quantidade: 1, valor_unitario: 50 },
    ])).toBe(667.62);
    expect(formatPercentual(5.5)).toBe("5,5%");
  });

  it("mantém o desconto quando o preço especial do cliente é aplicado", () => {
    const item = { produto_id: "p1", quantidade: 2, valor_unitario: 100, desconto_percentual: 10, valor_total: 180 } as OrcamentoItem;
    const { items } = recalcItemsWithSpecialPrices([item], [{ produto_id: "p1", preco_especial: 80 }]);
    expect(items[0]).toMatchObject({ valor_unitario: 80, desconto_percentual: 10, valor_total: 144 });
  });

  it("envia o percentual ao salvar o orçamento", () => {
    const item = { produto_id: "p1", quantidade: 20, valor_unitario: 236.44, desconto_percentual: 14, valor_total: 4066.77 } as OrcamentoItem;
    expect(mapItemsToPayload([item])[0]).toMatchObject({ valor_unitario: 236.44, desconto_percentual: 14, valor_total: 4066.77 });
    expect(mapItemsToPayload([{ ...item, desconto_percentual: undefined }])[0].desconto_percentual).toBe(0);
  });
});
