// Missão 02 — Edite o preço (modo: altere)
// Flag de validação em Base64: não é segurança, é só não entregar num Ctrl+F (Missão 10 explica).
export default {
  "id": "m2",
  "modo": "altere",
  "numero": "02",
  "titulo": "Edite o preço",
  "aba": "Elements",
  "pontos": 10,
  "auto": true,
  "flag": "T0tBTUl7cHJlY29fZWRpdGFkb19uYW9fZV9wcmVjb19yZWFsfQ==",
  "enunciado": "Abaixo está uma moto à venda. Usando o Elements, edite o preço exibido para R$ 1. A página percebe a alteração sozinha.",
  "dicas": [
    "Ctrl+Shift+C e clique no preço para inspecionar.",
    "Dê dois cliques no texto do preço dentro do Elements e digite R$ 1.",
    "Aperte Enter. A missão se completa sozinha."
  ],
  "explicacao": "Você mudou só a sua cópia da página — o servidor nem ficou sabendo. Defesa: preço, desconto e total têm que ser recalculados e conferidos no servidor na hora da compra. Nunca confie no valor que vem do navegador.",
  "bancada": "<div>🏍️ Yamaha R3 — seminova, perfeita</div><div class=\"preco\" id=\"preco-m2\">R$ 34.190</div>"
,
  montar(raiz, concluir) {
    const preco = raiz.querySelector("#preco-m2");
    new MutationObserver(() => {
      const t = preco.textContent.replace(/\s/g, "");
      if (t.includes("R$1") && !t.includes("34")) concluir();
    }).observe(preco, { childList: true, characterData: true, subtree: true });
  }
};
