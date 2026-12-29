// Progresso salvo só no navegador do aluno.
const CHAVE = "academia-f12-progresso-v3";
export function carregar(){ try{ return JSON.parse(localStorage.getItem(CHAVE)) || {}; }catch{ return {}; } }
export function salvar(p){ localStorage.setItem(CHAVE, JSON.stringify(p)); }
export function limpar(){ localStorage.removeItem(CHAVE); }
