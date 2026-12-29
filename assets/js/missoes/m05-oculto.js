// Missão 05 — O dado invisível (modo: roube)
// Flag de validação em Base64: não é segurança, é só não entregar num Ctrl+F (Missão 10 explica).
export default {
  "id": "m5",
  "modo": "roube",
  "numero": "05",
  "titulo": "O dado invisível",
  "aba": "Elements",
  "pontos": 15,
  "auto": false,
  "flag": "T0tBTUl7b2N1bHRvX25hX3RlbGFfdmlzaXZlbF9ub19jb2RpZ299",
  "enunciado": "Há uma flag nesta página que você não consegue ver na tela. Encontre e cole abaixo.",
  "dicas": [
    "display:none esconde da tela, não do código.",
    "No Elements, use Ctrl+F dentro da árvore e procure por segredo-m5.",
    "Ou no Console: document.getElementById('segredo-m5').textContent"
  ],
  "explicacao": "Tudo que o navegador recebe, o visitante pode ler — visível ou não. Defesa: dado que o usuário não pode ver não deve nem ser enviado para o navegador dele.",
  "bancada": "<p>Promoção encerrada. Volte amanhã!</p><div style=\"display:none\" id=\"segredo-m5\">OKAMI{oculto_na_tela_visivel_no_codigo}</div>"
};
