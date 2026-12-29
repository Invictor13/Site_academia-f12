// Missão 04 — O botão proibido (modo: altere)
// Flag de validação em Base64: não é segurança, é só não entregar num Ctrl+F (Missão 10 explica).
export default {
  "id": "m4",
  "modo": "altere",
  "numero": "04",
  "titulo": "O botão proibido",
  "aba": "Elements",
  "pontos": 15,
  "auto": true,
  "flag": "T0tBTUl7ZGlzYWJsZWRfbmFvX2VfY2FkZWFkb30=",
  "enunciado": "Este botão está desabilitado para você. Destrave e clique nele.",
  "dicas": [
    "Inspecione o botão no Elements.",
    "Apague o atributo disabled da tag.",
    "Agora clique no botão."
  ],
  "explicacao": "disabled é só uma sugestão visual. Defesa: quem pode ou não pode fazer uma ação é decidido no servidor, a cada requisição — esconder ou desabilitar na tela não protege nada.",
  "bancada": "<button id=\"botao-m4\" type=\"button\" class=\"btn\" disabled>🔒 Área restrita — não clique</button>"
,
  montar(raiz, concluir) {
    raiz.querySelector("#botao-m4").addEventListener("click", concluir);
  }
};
