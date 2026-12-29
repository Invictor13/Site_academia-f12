// Missão 03 — Troque a foto (modo: altere)
// Flag de validação em Base64: não é segurança, é só não entregar num Ctrl+F (Missão 10 explica).
export default {
  "id": "m3",
  "modo": "altere",
  "numero": "03",
  "titulo": "Troque a foto",
  "aba": "Elements",
  "pontos": 10,
  "auto": true,
  "flag": "T0tBTUl7c3JjX3Ryb2NhZG9fZm90b190cm9jYWRhfQ==",
  "enunciado": "Troque a imagem abaixo por qualquer outra, editando o atributo src no Elements. Use o endereço (URL) de uma imagem pública da internet.",
  "dicas": [
    "Inspecione a imagem e ache o atributo src.",
    "Troque o valor por outra URL de imagem, ex.: https://picsum.photos/id/1015/640/360",
    "Caminho do seu disco (C:\\...) é bloqueado: página da internet não pode ler seus arquivos. É proteção, não erro."
  ],
  "explicacao": "O src é só um endereço que o navegador busca. Quem controla o DOM troca a foto na própria tela. Defesa: print de tela não é prova de nada; e o bloqueio de arquivos locais existe para um site não vasculhar seu computador.",
  "bancada": "<img id=\"foto-m3\" alt=\"Foto original da academia\" src=\"https://picsum.photos/id/237/640/360\">"
,
  montar(raiz, concluir) {
    const foto = raiz.querySelector("#foto-m3");
    const original = foto.src;
    new MutationObserver(() => { if (foto.src !== original) concluir(); })
      .observe(foto, { attributes: true, attributeFilter: ["src"] });
  }
};
