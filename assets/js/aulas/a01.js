// Aula + atividade a01 — edite aqui; a academia renderiza sozinha.
export default {
  "id": "a01",
  "modulo": "fundamentos",
  "titulo": "O código-fonte conta tudo",
  "alvo": "alvo/empresa.html",
  "flag": "T0tBTUl7Y29tZW50YXJpb19uYW9fZV9lc2NvbmRlcmlqb30=",
  "pontos": 10,
  "aula": "<p>Todo site que você abre é um pacote de arquivos que o navegador baixa: HTML, CSS e JavaScript. A tela mostra o resultado montado — mas o <strong>código-fonte</strong> é o pacote inteiro, e ele viaja para <em>todo</em> visitante.</p>\n<p>Desenvolvedores deixam comentários no HTML para se organizar (<code>&lt;!-- anotação --&gt;</code>). Comentário não aparece na tela, mas <strong>continua no arquivo</strong> que qualquer pessoa baixa. Senha esquecida, link interno, anotação de \"depois eu arrumo\": tudo isso já vazou assim no mundo real.</p>\n<div class=\"destaque\"><strong>Como olhar:</strong> <kbd>Ctrl</kbd>+<kbd>U</kbd> abre o código-fonte original. <kbd>F12</kbd> abre o DevTools; na aba <strong>Elements</strong> você vê a árvore viva da página (o DOM). Com <kbd>Ctrl</kbd>+<kbd>F</kbd> dentro do código, procure por <code>&lt;!--</code>.</div>\n<div class=\"defesa\"><strong>Como se proteger:</strong> comentário não é esconderijo. Nada sensível pode ir para o HTML — nem comentado, nem \"temporariamente\". O que vai para o navegador é público, ponto.</div>",
  "enunciado": "Uma empresa publicou o site novo e deixou algo esquecido num comentário do código. Abra o site espantalho, encontre a flag escondida e cole abaixo.",
  "dicas": [
    "A flag não está na tela. Está no código que a tela esconde.",
    "Ctrl+U abre o código-fonte. Procure por comentários: eles começam com &lt;!--",
    "A flag tem o formato OKAMI{...} e está perto do topo do arquivo."
  ],
  "defesa": "Comentário HTML viaja para todo visitante. Defesa: revisão de código antes de publicar e zero segredo no front-end."
};
