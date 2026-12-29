// Aula + atividade a05 — edite aqui; a academia renderiza sozinha.
export default {
  "id": "a05",
  "modulo": "coleta",
  "titulo": "Oculto na tela, visível no código",
  "alvo": "alvo/promocao.html",
  "flag": "T0tBTUl7b2N1bHRvX25hX3RlbGFfdmlzaXZlbF9ub19jb2RpZ299",
  "pontos": 15,
  "aula": "<p><code>display:none</code> esconde um elemento da tela — mas ele continua no DOM, com todo o conteúdo, esperando quem abrir o F12. Cupom \"secreto\", preço antigo, dado de outro usuário: se foi enviado ao navegador, foi entregue.</p>\n<p>Na aba Elements, elementos ocultos aparecem esmaecidos na árvore. E com <kbd>Ctrl</kbd>+<kbd>F</kbd> você procura texto dentro do código inteiro, visível ou não.</p>\n<div class=\"destaque\"><strong>Como caçar:</strong> abra o Elements e procure por <code>display:none</code> ou pelo texto que você imagina estar escondido.</div>\n<div class=\"defesa\"><strong>Como se proteger:</strong> dado que o visitante não pode ver <strong>não pode ser enviado</strong> ao navegador dele. Filtre no servidor, antes de responder.</div>",
  "enunciado": "A página de promoção espantalho esconde algo dos visitantes. Encontre o que está oculto na tela e traga a flag.",
  "dicas": [
    "A tela diz que a promoção acabou. O código discorda.",
    "Procure display:none no Elements.",
    "O elemento oculto guarda a flag."
  ],
  "defesa": "display:none esconde dos olhos, não do navegador. Defesa: só envie ao cliente o que ele pode ver."
};
