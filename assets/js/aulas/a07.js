// Aula + atividade a07 — edite aqui; a academia renderiza sozinha.
export default {
  "id": "a07",
  "modulo": "sessao",
  "titulo": "Token no localStorage",
  "alvo": "alvo/cofre.html",
  "flag": "T0tBTUl7bG9jYWxzdG9yYWdlX25hb19lX2NvZnJlfQ==",
  "pontos": 20,
  "aula": "<p>O <code>localStorage</code> guarda dados no navegador de forma permanente — e qualquer JavaScript da página lê tudo que está lá. Guardar token de sessão ou dado sensível ali é deixar a chave embaixo do tapete: um único script malicioso injetado (XSS) leva tudo embora.</p>\n<p>Na aba <strong>Application → Local Storage</strong> você vê cada chave e valor guardados pelo site.</p>\n<div class=\"destaque\"><strong>Como olhar:</strong> F12 → Application → Local Storage → selecione o endereço do site.</div>\n<div class=\"defesa\"><strong>Como se proteger:</strong> token de sessão vai em cookie <code>HttpOnly</code> (invisível ao JavaScript). No localStorage, só preferência inocente: tema, idioma, rascunho.</div>",
  "enunciado": "O cofre espantalho guarda um token no navegador. Encontre onde ele está guardado e traga a flag.",
  "dicas": [
    "F12 → Application → Local Storage.",
    "Procure chaves com nome de token ou segredo.",
    "Um dos valores é a flag."
  ],
  "defesa": "localStorage é legível por qualquer script da página. Defesa: sessão em cookie HttpOnly; nada sensível no armazenamento local."
};
