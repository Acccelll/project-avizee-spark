import { describe,it,expect } from "vitest";
import { mapearFinanceiroDetalhe,resumirFinanceiroDetalhe } from "../financeiroDetalhes";
import { filtrarPorStatus } from "@/utils/relatorios";
const raw=(id:string,status:string,valor:number,pago:number,saldo:number,nota:string,idNota:string,vencimento:string)=>({id,tipo:"receber",status,valor,valor_pago:pago,saldo_restante:saldo,nota_fiscal_id:idNota,
  notas_fiscais:{numero:nota,serie:"1",valor_total:valor,data_emissao:"2026-12-01"},data_emissao:"2026-12-02",data_vencimento:vencimento,clientes:{nome_razao_social:"Cliente "+id},parcela_numero:1,parcela_total:1});
describe("detalhamento financeiro",()=>{
 it("inclui quitada, parcial e aberta, preservando os agregados e emissão fiscal",()=>{
  const rows=[raw("a","pago",1000,1000,0,"101","n1","2026-12-10"),raw("b","parcial",2500,1000,1500,"102","n2","2026-12-10"),raw("c","aberto",1800,0,1800,"103","n3","2026-12-20")].map(x=>mapearFinanceiroDetalhe(x,"2026-12-14"));
  expect(rows.map(x=>x.situacaoFinanceira)).toEqual(["Quitada","Parcial · vencida","Em aberto"]);
  expect(rows[0].emissao).toBe("2026-12-01");
  expect(filtrarPorStatus(rows,"parcial")).toHaveLength(1);
  expect(filtrarPorStatus(rows,"vencido")).toHaveLength(1);
  expect(resumirFinanceiroDetalhe(rows)).toMatchObject({totalTitulos:3,notasDistintas:3,totalValor:5300,totalPago:2000,totalEmAberto:3300,totalFiscal:5300});
 });
 it("não duplica valor fiscal de nota parcelada e não zera quitação sem histórico",()=>{
  const r=raw("a","pago",500,500,0,"104","n4","2026-12-10");
  const a=mapearFinanceiroDetalhe({...r,notas_fiscais:{...r.notas_fiscais,valor_total:1000},parcela_total:2},"2026-12-14");
  const b=mapearFinanceiroDetalhe({...r,id:"b",status:"aberto",valor_pago:0,saldo_restante:500,notas_fiscais:{...r.notas_fiscais,valor_total:1000},parcela_numero:2,parcela_total:2},"2026-12-14");
  expect(resumirFinanceiroDetalhe([a,b])).toMatchObject({totalFiscal:1000,totalValor:1000,totalPago:500,totalEmAberto:500,notasDistintas:1});
  expect(()=>resumirFinanceiroDetalhe([a,a])).toThrow();
  expect(()=>mapearFinanceiroDetalhe({...r,valor_pago:null},"2026-12-14")).toThrow();
 });
 it("mantém títulos sem NF e fornecedor nas contas a pagar",()=>{
  const r=mapearFinanceiroDetalhe({...raw("p","parcial",1200,500.04,699.96,"","n","2026-12-20"),tipo:"pagar",nota_fiscal_id:null,notas_fiscais:null,fornecedores:{nome_razao_social:"Fornecedor teste"}},"2026-12-14");
  expect(r.parceiro).toBe("Fornecedor teste");expect(r.valorPago).toBe(500.04);expect(resumirFinanceiroDetalhe([r]).totalFiscal).toBeNull();
 });
});
