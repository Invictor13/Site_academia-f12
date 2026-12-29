// Missão 07 — O token no localStorage (modo: roube)
// Flag de validação em Base64: não é segurança, é só não entregar num Ctrl+F (Missão 10 explica).
export default {
  "id": "m7",
  "modo": "roube",
  "numero": "07",
  "titulo": "O token no localStorage",
  "aba": "Application › Local Storage",
  "pontos": 15,
  "auto": false,
  "flag": "T0tBTUl7bG9jYWxzdG9yYWdlX25hb19lX2NvZnJlfQ==",
  "enunciado": "A página guardou um token no localStorage do seu navegador. Encontre o valor e cole abaixo.",
  "dicas": [
    "F12 › Application › Local Storage › este site.",
    "Procure a chave academia_token.",
    "Ou no Console: localStorage.getItem('academia_token')"
  ],
  "explicacao": "localStorage é legível por qualquer script da página — um XSS rouba tudo que estiver lá. Defesa: token de sessão sensível vai em cookie HttpOnly (invisível ao JavaScript), não em localStorage."
};
