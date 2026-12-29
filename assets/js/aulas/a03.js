// Aula + atividade a03 — edite aqui; a academia renderiza sozinha.
export default {
  "id": "a03",
  "modulo": "fundamentos",
  "titulo": "Trocar a foto pelo src",
  "alvo": "alvo/galeria.html",
  "flag": "T0tBTUl7c3JjX3Ryb2NhZG9fZm90b190cm9jYWRhfQ==",
  "pontos": 15,
  "aula": "<p>Uma imagem na página é uma etiqueta <code>&lt;img src=\"endereço\"&gt;</code>. Trocar o <code>src</code> no Elements troca a foto na hora — é assim que nascem muitos prints falsos de \"notícia\" e \"promoção\" que circulam por aí.</p>\n<p>Um detalhe que você já viveu: apontar o <code>src</code> para um arquivo do seu disco (<code>C:\\Users\\...</code>) <strong>não funciona</strong> — o navegador bloqueia, porque uma página da internet não pode ler arquivos da sua máquina. Já uma URL pública de imagem carrega normalmente.</p>\n<div class=\"destaque\"><strong>Como trocar:</strong> inspecione a imagem, dê dois cliques no valor do <code>src</code> e cole o endereço de outra imagem pública.</div>\n<div class=\"defesa\"><strong>Como se proteger:</strong> print de tela não é prova de nada. Para o seu sistema, imagem e arquivo enviados pelo usuário precisam de validação de tipo e tamanho no servidor.</div>",
  "enunciado": "A galeria espantalho mostra a foto errada do produto. Troque o src da imagem por outra foto pública e capture a flag que aparece.",
  "dicas": [
    "Inspecione a imagem e ache o atributo src.",
    "Use uma URL pública de imagem (caminho C:\\ é bloqueado pelo navegador).",
    "Ao trocar, a página revela a flag."
  ],
  "defesa": "Print se falsifica em segundos editando o DOM. Defesa: nunca confie em imagem de tela como evidência; valide uploads no servidor."
};
