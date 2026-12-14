/** PDF específico da carteira financeira. Usa as dependências existentes;
 * não herda o limite de 200 linhas nem a seleção de colunas da exportação genérica.
 */
import type { EmpresaInfo } from "@/services/export.service";
import { buildExportFilename } from "@/lib/utils";
import { formatCurrency } from "@/lib/format";
import { resumirFinanceiroDetalhe } from "./lib/financeiroDetalhes";

export interface FinanceiroPdfOptions{
 rows:Record<string,unknown>[];
 empresa?:EmpresaInfo|null;
 dataInicio?:string;dataFim?:string;
}
const txt=(v:unknown)=>v==null||v===""?"-":String(v);
const dt=(v:unknown)=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v)?v.split("-").reverse().join("/"):txt(v);
const moeda=(v:unknown)=>typeof v==="number"&&Number.isFinite(v)?formatCurrency(v):"Não informado";
export async function buildFinanceiroPdf({rows,empresa,dataInicio,dataFim}:FinanceiroPdfOptions){
 if(!rows.length)throw new Error("Nenhum título financeiro para exportar.");
 // Uma identidade de título apenas uma vez, inclusive quando há várias parcelas da mesma NF.
 resumirFinanceiroDetalhe(rows);
 if(rows.some(r=>r.tipo!=="Receber"&&r.tipo!=="Pagar"))throw new Error("Direção financeira inválida.");
 const [{default:jsPDF},{default:autoTable}]=await Promise.all([import("jspdf"),import("jspdf-autotable")]);
 const doc=new jsPDF({orientation:"landscape",unit:"mm",format:"a4"});
 const w=doc.internal.pageSize.getWidth(),h=doc.internal.pageSize.getHeight();
 const margem=12;
 const periodo=dataInicio||dataFim?"Vencimento: "+(dataInicio?dt(dataInicio):"sem início")+" a "+(dataFim?dt(dataFim):"sem fim"):"Vencimentos: todos";
 const gerado=new Date().toLocaleString("pt-BR",{timeZone:"America/Sao_Paulo"});
 const direcoes=(["Receber","Pagar"] as const).filter(d=>rows.some(r=>r.tipo===d));
 for(let s=0;s<direcoes.length;s++){
  const tipo=direcoes[s],linhas=rows.filter(r=>r.tipo===tipo),total=resumirFinanceiroDetalhe(linhas);
  if(s>0)doc.addPage();
  const liquidado=tipo==="Receber"?"Recebido":"Pago";
  const title=tipo==="Receber"?"Contas a receber — notas e títulos":"Contas a pagar — notas e títulos";
  autoTable(doc,{
   startY:39,margin:{top:39,left:margem,right:margem,bottom:14},
   head:[["Nota / série / parcela",tipo==="Receber"?"Cliente":"Fornecedor","Emissão","Vencimento","Valor NF (ref.)","Valor título",liquidado,"Em aberto","Status"]],
   body:linhas.map(r=>[txt(r.referenciaNota),txt(r.parceiro),dt(r.emissao),dt(r.vencimento),moeda(r.valorNota),moeda(r.valor),moeda(r.valorPago),moeda(r.valorEmAberto),txt(r.situacaoFinanceira)]),
   foot:[[{content:"TOTAIS DO RECORTE",colSpan:4},total.totalFiscal===null?"Não apurado":moeda(total.totalFiscal),moeda(total.totalValor),moeda(total.totalPago),moeda(total.totalEmAberto),""]],
   showHead:"everyPage",showFoot:"lastPage",rowPageBreak:"avoid",theme:"grid",
   styles:{font:"helvetica",fontSize:8,cellPadding:2,overflow:"linebreak",valign:"middle",lineColor:[225,225,225],lineWidth:0.1},
   headStyles:{fillColor:[105,5,0],textColor:255,fontStyle:"bold",fontSize:8},
   footStyles:{fillColor:[235,235,235],textColor:[25,25,25],fontStyle:"bold",fontSize:8},
   alternateRowStyles:{fillColor:[249,249,247]},
   columnStyles:{0:{cellWidth:34},1:{cellWidth:44},2:{cellWidth:21},3:{cellWidth:21},4:{cellWidth:29,halign:"right"},5:{cellWidth:29,halign:"right"},6:{cellWidth:29,halign:"right"},7:{cellWidth:29,halign:"right"},8:{cellWidth:37}},
   willDrawPage:()=>{
    doc.setTextColor(30,30,30);doc.setFont("helvetica","bold");doc.setFontSize(10);
    doc.text(empresa?.razao_social||empresa?.nome_fantasia||"AviZee",margem,10);
    doc.setFontSize(15);doc.text(title,margem,18);
    doc.setFont("helvetica","normal");doc.setFontSize(8);
    doc.text(periodo+" | Gerado em: "+gerado,margem,24);
    doc.text(total.totalTitulos+" títulos/parcela(s) · "+total.notasDistintas+" NF(s) distintas · "+total.semNota+" sem NF vinculada",margem,29);
    doc.text("Valor NF é referência integral por nota; total fiscal conta cada NF uma vez. Demais valores somam os títulos do recorte.",margem,33);
    doc.text(liquidado+" = agregado registrado de baixas do título, incluindo parciais; não é extrato bancário. Saldo atual.",margem,37);
   },
  });
 }
 const paginas=doc.getNumberOfPages();
 for(let p=1;p<=paginas;p++){
  doc.setPage(p);doc.setFont("helvetica","normal");doc.setFontSize(8);doc.setTextColor(100,100,100);
  doc.text("AviZee · Financeiro",margem,h-7);doc.text("Página "+p+" de "+paginas,w-margem,h-7,{align:"right"});
 }
 return doc;
}
export async function exportarFinanceiroPdf(options:FinanceiroPdfOptions){
 const doc=await buildFinanceiroPdf(options);
 doc.save(buildExportFilename("contas-a-pagar-e-receber-detalhadas","pdf"));
}
