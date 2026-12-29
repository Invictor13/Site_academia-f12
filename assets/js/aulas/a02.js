// Aula + atividade a02 — edite aqui; a academia renderiza sozinha.
export default {
  "id": "a02",
  "modulo": "fundamentos",
  "titulo": "O DOM é seu (só na sua tela)",
  "alvo": "alvo/loja.html",
  "flag": "T0tBTUl7cHJlY29fZWRpdGFkb19uYW9fZV9wcmVjb19yZWFsfQ==",
  "pontos": 15,
  "aula": "<p>Quando a página carrega, o navegador monta o <strong>DOM</strong>: a árvore viva de elementos. Na aba <strong>Elements</strong> do F12, você pode clicar em qualquer texto e <strong>editar na hora</strong> — preço, título, nome. A página muda diante dos seus olhos.</p>\n<p>Mas atenção à lição central desta academia: essa edição acontece <strong>só na sua máquina</strong>. O servidor não fica sabendo, ninguém é notificado, e ao recarregar a página tudo volta. Editar o DOM não muda o site — muda a sua cópia.</p>\n<div class=\"destaque\"><strong>Como editar:</strong> <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd> ativa o seletor; clique no elemento, e no painel Elements dê dois cliques no texto para alterar. Enter confirma.</div>\n<div class=\"defesa\"><strong>Como se proteger:</strong> se a sua loja aceitasse o preço que vem do navegador, qualquer um compraria por R$ 1. Preço, desconto e total têm que ser recalculados <strong>no servidor</strong>, sempre.</div>",
  "enunciado": "A loja espantalho vende uma moto por um preço absurdo. Edite o preço no DOM para qualquer valor menor e veja o que a página revela. Traga a flag.",
  "dicas": [
    "Use Ctrl+Shift+C e clique no preço.",
    "Dois cliques no texto do preço dentro do Elements permitem editar.",
    "A própria página percebe a alteração e mostra a flag."
  ],
  "defesa": "DOM editado é só local. Defesa: servidor recalcula preço e valida todo valor que recebe do cliente."
};
