(() => {
"use strict";
const numero = Number(location.hash.slice(1));
window.addEventListener("hashchange", () => location.reload());
const ficha = OFICINAS[numero-11];
if (!ficha) return;
const [tipo,titulo,,tarefa,amostra,resposta,pergunta,certa,...outras] = ficha;
const q = s => document.querySelector(s);
const fonte = q("#fonte");
function item(tag,texto,pai=fonte){
  const el=document.createElement(tag);
  el.textContent=texto;
  pai.append(el);
  return el;
}
q("#canal").textContent="CH-"+numero;
document.title=q("h1").textContent=titulo;
q("#tarefa").textContent=tarefa;
item("b",tipo==="registro" ? "Registro simulado" : amostra);
function acao(nome,fn){const btn=item("button",nome); btn.onclick=fn; return btn;}
function alternativa(){console.table({resultado:resposta}); item("p","Armazenamento indisponível. Consulte a tabela do Console.");}

switch(tipo){
case "vitrine":
case "saldo": {
  const loja=tipo==="vitrine";
  const preco=item("strong",loja?"R$ 32,00":"R$ 240,00");
  const total=item("p",loja?"Carrinho · 2 unidades":"Extrato · entrada de R$ 300,00 e saída de R$ 60,00");
  acao(loja?"Conferir pedido":"Conciliar saldo",()=>{
    total.textContent=loja?"Catálogo simulado · 2 × R$ 32,00 = R$ 64,00":"Extrato simulado · saldo de R$ 240,00";
    if(preco.textContent.replace(/^\s*R\$\s*/,"").trim()===resposta) validar(resposta);
    else item("p","Edite primeiro o valor em destaque no Elements.");
  });
  q("form").hidden=true;
  q("#aviso").textContent="Após editar o valor, use o botão de conferência acima.";
  break;
}
case "meta": {
  const meta=document.createElement("meta");
  meta.name="ambiente";meta.content=resposta;document.head.append(meta);break;
}
case "css": item("strong",resposta).style.opacity="0";break;
case "atributo": fonte.querySelector("b").dataset.sku=resposta;break;
case "console": acao("Consultar evento",()=>console.info(amostra,resposta));break;
case "tabela": acao("Consultar fila",()=>console.table([
  {id:"P-38",estado:"concluído"},{id:resposta,estado:"pendente"},{id:"P-19",estado:"cancelado"}
]));break;
case "pausa": acao("Iniciar rotina",()=>{
  const loteAtual=resposta;
  debugger;
  console.info("Rotina concluída",loteAtual.length,"caracteres");
});break;
case "evento": {
  const cartao=item("div","");
  item("button","Selo de embarque",cartao).id=resposta;
  cartao.id="cartao";
  cartao.onclick=e=>console.info("target",e.target.id,"currentTarget",e.currentTarget.id);break;
}
case "erro": acao("Gerar falha",function montarRecibo(){
  console.error(new Error("Falha de treino · campo ausente"));
});break;
case "rota": {
  item("p","Percurso simulado · selecione cada etapa");
  const detalhe=document.createElement("pre");
  const etapas=["Navegador · inicia o pedido","DNS · resolve o nome para um endereço IP","TLS · autentica o destino e protege o tráfego","Servidor · recebe o pedido HTTP","API · verifica permissões e seleciona os dados","Banco · consulta o acervo","Resposta · o navegador exibe o resultado"];
  etapas.forEach((etapa,i)=>acao((i+1)+" › "+etapa.split(" ·")[0],e=>{
    fonte.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b===e.target)));
    detalhe.textContent=etapa;
  }));
  fonte.append(detalhe);fonte.querySelector("button").click();break;
}
case "sessao":
  try {sessionStorage.setItem("f12.rascunho",resposta);item("p","Rascunho salvo nesta aba.");}
  catch {alternativa();}break;
case "banco":
  try {
    const req=indexedDB.open("F12-Treino",1);
    req.onupgradeneeded=()=>req.result.createObjectStore("livros");
    req.onerror=req.onblocked=alternativa;
    req.onsuccess=()=>{
      const db=req.result;
      const tx=db.transaction("livros","readwrite");
      tx.objectStore("livros").put({secao:resposta},7);
      tx.oncomplete=()=>{item("p","Catálogo pronto para inspeção.");db.close();};
      tx.onabort=alternativa;
    };
  } catch {alternativa();}break;
case "final":
  fonte.dataset.pedido="PED-204";
  acao("Consultar recibo",()=>{console.info("Evento TR-806");item("pre","Resposta simulada · 200 OK · estado: pago");});break;
case "registro": {
  const linhas=amostra.split("|");
  const painel=item("div","");
  const filtro=item("input","",painel);
  filtro.type="search";
  filtro.placeholder="Filtrar linhas";
  filtro.setAttribute("aria-label","Filtrar linhas do registro");
  const texto=item("pre","");
  const atualizar=()=>{
    const termo=filtro.value.trim().toLowerCase();
    texto.textContent=linhas.filter(l=>l.toLowerCase().includes(termo)).join("\n") || "Nenhuma linha encontrada";
  };
  filtro.oninput=atualizar;
  atualizar();
  acao("Analisar no Console",()=>{
    console.table(linhas.map((linha,i)=>({linha:i+1,conteudo:linha})));
    if(!q("form").hidden) q("#valor").focus();
  });
  break;
}
}
// Permite comparar a versão publicada e a minimizada, sem enviar dados.
const revisoes={
  32:"Cache-Control: no-store",
  35:'{ "apelido": "Lua" }',
  38:"S-01 → revogada | S-02 → revogada | S-03 → revogada",
  40:"/busca?tema=chuva",
  42:"versao=2.3 | erro=E07",
  43:"R1 · 7 dias | R3 · 12 dias",
  44:"Formulário: boletim | email: obrigatório",
  49:"Interface · Pagamento em processamento"
};
function validar(valor){
  let entrada=valor.trim();
  if(tipo==="erro") entrada=entrada.replace(/^HTMLButtonElement\./,"");
  if(entrada!==resposta){q("#aviso").textContent="Confira a evidência e respeite maiúsculas e símbolos.";return;}
  q("#aviso").textContent="Evidência confirmada.";
  q("form").hidden=true;
  q("#decisao").hidden=false;
  q("#decisao").scrollIntoView({block:"nearest"});
}
q("form").onsubmit=e=>{e.preventDefault();validar(q("#valor").value);};
q("h2").textContent=pergunta;
outras.splice(Math.floor(Math.random()*3),0,certa);
for(const escolha of outras){
  const b=item("button",escolha,q("#decisao"));
  b.onclick=()=>{
    if(escolha!==certa){q("#feedback").textContent="Reveja a evidência e tente outra decisão.";b.disabled=true;return;}
    q("#feedback").textContent="Decisão correta. Copie a flag e volte à academia.";
    if(revisoes[numero]){
      item("p","Resultado da correção simulada",q("#feedback"));
      item("code",revisoes[numero],q("#feedback"));
    }
    q("#flag").textContent=flagOficina(numero);
    q("#decisao").hidden=true;
    q("#flag").scrollIntoView({block:"nearest"});
  };
}
})();
