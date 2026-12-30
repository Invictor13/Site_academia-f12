const { ligarAmbiente, desligarAmbiente } = (() => {
"use strict";
// Ambientação: parede escura de terminal de vigilância — grade de
// fósforo bem sutil, linhas de log desfocadas subindo devagar ao
// fundo e uma faixa de scanline ambiente atravessando a sala.
// Nada de estrela/poeira brilhando: o brilho é só das telas.
// Leve: ~12 fps, pausa com a aba oculta, respeita reduced-motion.
let canvas = null, ctx = null, timer = null, linhas = [], faixaY = 0;

const reduzMovimento = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// fragmentos de log de terminal (textura, não leitura)
const LOG = [
  "GET /index.html 200", "dom: 1.284 nos", "cookie role=user",
  "net: 12 req - 3 falhas", "console: 0 erros", "localStorage 4 chaves",
  "fetch dados.json 200", "elements: inspecionando", "src trocado",
  "disabled removido", "flag OKAMI{...}", "ch-03 sem sinal",
  "sintonizando...", "application: cookies", "network: payload ok",
  "sources: 6 arquivos", "performance: 60fps", "memory: estavel",
];

function dimensionar() {
  canvas.width = Math.floor(innerWidth / 2);
  canvas.height = Math.floor(innerHeight / 2);
  const colunas = Math.max(2, Math.floor(canvas.width / 260));
  linhas = Array.from({ length: 46 }, (_, i) => ({
    col: i % colunas,
    y: Math.random() * canvas.height,
    vel: .12 + Math.random() * .22,
    texto: LOG[(Math.random() * LOG.length) | 0],
    alfa: .025 + Math.random() * .04,
  }));
  faixaY = Math.random() * canvas.height;
}

function quadro() {
  const { width: W, height: H } = canvas;
  ctx.fillStyle = "#03070e";
  ctx.fillRect(0, 0, W, H);

  // grade de fósforo: pontos discretos de tela CRT
  ctx.fillStyle = "rgba(94,234,212,.032)";
  for (let x = 14; x < W; x += 26)
    for (let y = 14; y < H; y += 26) ctx.fillRect(x, y, 1.3, 1.3);

  // linhas de log desfocadas subindo devagar (terminal ao fundo)
  ctx.font = "8px ui-monospace, Consolas, monospace";
  const larguraCol = W / Math.max(2, Math.floor(W / 260));
  for (const l of linhas) {
    ctx.fillStyle = `rgba(110,220,190,${(l.alfa * .72).toFixed(3)})`;
    ctx.fillText(l.texto, 18 + l.col * larguraCol, l.y);
    l.y -= l.vel;
    if (l.y < -12) {
      l.y = H + 12;
      l.texto = LOG[(Math.random() * LOG.length) | 0];
    }
  }

  // faixa de scanline ambiente atravessando a sala
  const g = ctx.createLinearGradient(0, faixaY - 46, 0, faixaY + 46);
  g.addColorStop(0, "rgba(94,234,212,0)");
  g.addColorStop(.5, "rgba(94,234,212,.05)");
  g.addColorStop(1, "rgba(94,234,212,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, faixaY - 46, W, 92);
  faixaY += .55;
  if (faixaY > H + 60) faixaY = -60;
}

function ligarAmbiente(el) {
  desligarAmbiente();
  if (!el) return;
  canvas = el; ctx = canvas.getContext("2d");
  dimensionar();
  quadro();
  if (!reduzMovimento() && !Central.config.quieto) {
    timer = setInterval(() => { if (!document.hidden) quadro(); }, 80);
  }
  addEventListener("resize", dimensionar);
}

function desligarAmbiente() {
  if (timer) clearInterval(timer);
  timer = null;
  removeEventListener("resize", dimensionar);
  canvas = null; ctx = null;
}
return { ligarAmbiente, desligarAmbiente };
})();
