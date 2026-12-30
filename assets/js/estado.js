const { carregar, salvar, limpar } = (() => {
"use strict";
// Progresso salvo só no navegador do aluno.
const CHAVE = "academia-f12-progresso-v3";
function carregar(){ try{ return JSON.parse(localStorage.getItem(CHAVE)) || {}; }catch{ return {}; } }
function salvar(p){
  try { localStorage.setItem(CHAVE, JSON.stringify(p)); }
  catch { console.warn("Progresso disponível apenas nesta aba."); }
}
function limpar(){
  try { localStorage.removeItem(CHAVE); }
  catch { console.warn("Armazenamento local indisponível."); }
}
return { carregar, salvar, limpar };
})();
