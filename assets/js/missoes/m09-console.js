// Missão 09 — A função escondida (modo: console)
// Flag de validação em Base64: não é segurança, é só não entregar num Ctrl+F (Missão 10 explica).
export default {
  "id": "m9",
  "modo": "console",
  "numero": "09",
  "titulo": "A função escondida",
  "aba": "Console",
  "pontos": 15,
  "auto": false,
  "flag": "T0tBTUl7Y29uc29sZV9lX3BvcnRhX2FiZXJ0YX0=",
  "enunciado": "Existe uma função escondida nesta página esperando ser chamada no Console. Descubra e traga a flag que ela devolve.",
  "dicas": [
    "Abra o Console e digite: academia",
    "Explore o objeto: academia.ajuda()",
    "Chame a função que ela indicar."
  ],
  "explicacao": "Todo JavaScript da página é público e executável pelo visitante. Defesa: regra de negócio e segredo moram no servidor; o que vai para o navegador, considere publicado."
};
