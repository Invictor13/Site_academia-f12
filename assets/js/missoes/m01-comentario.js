// Missão 01 — A flag no comentário (modo: roube)
// Flag de validação em Base64: não é segurança, é só não entregar num Ctrl+F (Missão 10 explica).
export default {
  "id": "m1",
  "modo": "roube",
  "numero": "01",
  "titulo": "A flag no comentário",
  "aba": "Elements / Ctrl+U",
  "pontos": 10,
  "auto": false,
  "flag": "T0tBTUl7Y29tZW50YXJpb19uYW9fZV9lc2NvbmRlcmlqb30=",
  "enunciado": "Desenvolvedores esquecem coisas em comentários HTML. Encontre a flag escondida num comentário desta página e cole abaixo.",
  "dicas": [
    "Aperte Ctrl+U para ver o código-fonte original da página.",
    "Ctrl+F e procure por <!-- (início de comentário HTML).",
    "A flag tem o formato OKAMI{...} e está perto do topo do código."
  ],
  "explicacao": "Comentário HTML não aparece na tela, mas viaja no código para todo visitante. Defesa: nunca deixe senha, chave ou dado sensível em comentário — e revise o que vai para produção."
};
