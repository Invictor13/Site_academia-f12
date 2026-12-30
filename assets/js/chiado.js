const { ligarChiado, desligarChiado } = (() => {
"use strict";
// Chiado de TV fora do ar — um único gerador de ruído alimenta
// todos os terminais bloqueados (leve: canvas pequeno, ~12 fps).
const LARGURA = 112, ALTURA = 84, INTERVALO = 84; // ms entre quadros

let fonte = null, telas = [], timer = null;
const reduzMovimento = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function gerarQuadro() {
  if (!fonte) {
    fonte = document.createElement("canvas");
    fonte.width = LARGURA; fonte.height = ALTURA;
  }
  const ctx = fonte.getContext("2d");
  const img = ctx.createImageData(LARGURA, ALTURA);
  const dados = img.data;
  for (let i = 0; i < dados.length; i += 4) {
    const v = (Math.random() * 255) | 0;
    dados[i] = v; dados[i + 1] = v; dados[i + 2] = v + 12; dados[i + 3] = 255;
  }
  // faixa de rolagem vertical, clássica do CRT sem sinal
  const faixa = ((Date.now() / 9) % (ALTURA + 24)) - 12;
  for (let y = 0; y < ALTURA; y++) {
    const d = Math.abs(y - faixa);
    if (d < 7) {
      const ganho = (7 - d) * 9;
      for (let x = 0; x < LARGURA; x++) {
        const i = (y * LARGURA + x) * 4;
        dados[i] = Math.min(255, dados[i] + ganho);
        dados[i + 1] = Math.min(255, dados[i + 1] + ganho);
        dados[i + 2] = Math.min(255, dados[i + 2] + ganho);
      }
    }
  }
  ctx.putImageData(img, 0, 0);
  for (const tela of telas) {
    tela.getContext("2d").drawImage(fonte, 0, 0);
  }
}

// Liga o chiado nos canvas dados; devolve função para desligar.
function ligarChiado(canvases) {
  desligarChiado();
  telas = [...canvases];
  if (!telas.length) return desligarChiado;
  gerarQuadro();
  if (!reduzMovimento() && !Central.config.quieto) {
    timer = setInterval(() => { if (!document.hidden) gerarQuadro(); }, INTERVALO);
  }
  return desligarChiado;
}

function desligarChiado() {
  if (timer) clearInterval(timer);
  timer = null; telas = [];
}
return { ligarChiado, desligarChiado };
})();
