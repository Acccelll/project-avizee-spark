/** Detalhe financeiro compartilhado entre relatório e PDF.
 * Valor pago e saldo são agregados canônicos do título, incluindo baixas parciais.
 * Não recomputar a partir de ausência de histórico (há quitações legadas).
 */
import { financeiroStatusMap, resolveStatus } from "./statusMap";

const texto=(v:unknown)=>typeof v==="string"&&v.trim()?v.trim():null;
const objeto=(v:unknown):Record<string,unknown>|null=>v&&typeof v==="object"&&!Array.isArray(v)?v as Record<string,unknown>:null;
function centavos(v:unknown):number|null{
 if(v==null||typeof v!=="number"&&(typeof v!=="string"||!v.trim()))return null;
 const n=Number(v),c=Math.round(n*100);
 return Number.isFinite(n)&&Number.isSafeInteger(c)&&Math.abs(n-c/100)<0.000001?c:null;
}
function moedaObrigatoria(v:unknown,campo:string):number{
 const n=centavos(v);
 if(n===null)throw new Error("Valor financeiro indisponível ou inválido: "+campo+".");
 return n/100;
}
function dataCivil(v:unknown):string|null{
 if(typeof v!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(v))return null;
 const d=new Date(v+"T00:00:00Z");
 return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===v?v:null;
}
export function hojeFinanceiro():string{
 const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
 const get=(t:string)=>parts.find(p=>p.type===t)?.value??"";
 return get("year")+"-"+get("month")+"-"+get("day");
}
export function mapearFinanceiroDetalhe(item:Record<string,unknown>,hoje:string){
 const id=texto(item.id);
 if(!id||!dataCivil(hoje)||(item.tipo!=="receber"&&item.tipo!=="pagar"))throw new Error("Título financeiro sem identidade ou direção válida.");
 const valor=moedaObrigatoria(item.valor,"valor");
 const valorPago=moedaObrigatoria(item.valor_pago,"valor_pago");
 const valorEmAberto=moedaObrigatoria(item.saldo_restante,"saldo_restante");
 const nf=objeto(item.notas_fiscais);
 const notaFiscalId=texto(item.nota_fiscal_id);
 const numero=texto(nf?.numero);
 const serie=texto(nf?.serie);
 const parcelaNumero=Number(item.parcela_numero),parcelaTotal=Number(item.parcela_total);
 const parcela=Number.isInteger(parcelaNumero)&&parcelaNumero>0?String(parcelaNumero)+(Number.isInteger(parcelaTotal)&&parcelaTotal>=parcelaNumero?"/"+parcelaTotal:""):"";
 const titulo=texto(item.titulo),descricao=texto(item.descricao)??"-";
 const referenciaNota=numero?["NF "+numero,serie?"Série "+serie:null,parcela?"Parc. "+parcela:null].filter(Boolean).join(" · "):[notaFiscalId?"NF sem número disponível":"Sem NF vinculada",titulo??(descricao!=="-"?descricao:null),parcela?"Parc. "+parcela:null].filter(Boolean).join(" · ");
 const nfCentavos=centavos(nf?.valor_total);
 const vencimento=dataCivil(item.data_vencimento);
 const status=texto(item.status)??"desconhecido";
 const isOpen=status==="aberto"||status==="parcial";
 const atraso=vencimento&&isOpen&&vencimento<hoje?Math.round((Date.parse(hoje+"T00:00:00Z")-Date.parse(vencimento+"T00:00:00Z"))/86400000):0;
 const effectiveStatus=atraso>0?"vencido":status;
 const meta=resolveStatus(financeiroStatusMap,effectiveStatus);
 const situacaoFinanceira=status==="pago"?"Quitada":status==="parcial"?(atraso>0?"Parcial · vencida":"Parcialmente baixada"):effectiveStatus==="vencido"?"Vencida":status==="aberto"?"Em aberto":status;
 const parceiro=texto(objeto(item.tipo==="receber"?item.clientes:item.fornecedores)?.nome_razao_social)??"-";
 return {
  lancamentoId:id,clienteId:texto(item.cliente_id)??undefined,fornecedorId:texto(item.fornecedor_id)??undefined,
  tipo:item.tipo==="receber"?"Receber":"Pagar",parceiro,descricao,notaFiscalId,
  numeroNota:numero??"-",serieNota:serie,parcela,referenciaNota,
  emissao:dataCivil(nf?.data_emissao)??dataCivil(item.data_emissao),vencimento,pagamento:dataCivil(item.data_pagamento),
  valorNota:nfCentavos===null?null:nfCentavos/100,valor,valorPago,valorEmAberto,atraso,
  status:effectiveStatus,statusKey:meta.key,statusKind:meta.kind,
  statusKeys:[...new Set([meta.key,status])],situacaoFinanceira,
  banco:texto(item.banco)??"-",formaPagamento:texto(item.forma_pagamento)??"-",
 };
}

export function resumirFinanceiroDetalhe(rows:readonly Record<string,unknown>[]){
 const ids=new Set<string>(),notas=new Map<string,number|null>();
 let valor=0,pago=0,aberto=0,semNota=0;
 const somar=(s:number,v:number)=>{const n=s+v;if(!Number.isSafeInteger(n))throw new Error("Total financeiro fora da precisão suportada.");return n;};
 for(const r of rows){
  const id=texto(r.lancamentoId);
  if(!id||ids.has(id))throw new Error("Identidade duplicada ou ausente no relatório financeiro.");
  ids.add(id);
  for(const campo of ["valor","valorPago","valorEmAberto"] as const){
   const n=centavos(r[campo]);if(n===null)throw new Error("Valor financeiro indisponível: "+campo);
   if(campo==="valor")valor=somar(valor,n);else if(campo==="valorPago")pago=somar(pago,n);else aberto=somar(aberto,n);
  }
  const nota=texto(r.notaFiscalId);
  if(!nota){semNota++;continue;}
  const v=centavos(r.valorNota);
  if(notas.has(nota)&&notas.get(nota)!==v)notas.set(nota,null);
  else notas.set(nota,v);
 }
 let totalNota=0,notaCompleta=true;
 for(const v of notas.values()){if(v===null)notaCompleta=false;else totalNota=somar(totalNota,v);}
 return {totalTitulos:rows.length,notasDistintas:notas.size,semNota,
  totalValor:valor/100,totalPago:pago/100,totalEmAberto:aberto/100,
  totalFiscal:notas.size>0&&notaCompleta?totalNota/100:null};
}
