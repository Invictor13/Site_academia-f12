const { saltarBits } = (() => {
"use strict";
// Transição rápida entre telas: viagem por estrelas laterais e bits 0/1.
// Leve (~560 ms), não bloqueia cliques e respeita reduced-motion / modo quieto.
let raf = null;

function saltarBits(direcao = "centro") {
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduz || (typeof Central !== "undefined" && Central.config.quieto)) return;
  const cv = document.getElementById("salto-bits");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  if (!ctx) return;

  if (raf) cancelAnimationFrame(raf);
  const W = (cv.width = innerWidth);
  const H = (cv.height = innerHeight);
  const cx = W / 2, cy = H / 2;
  const DURACAO = 580;
  const inicio = performance.now();
  const cores = ["#5eead4", "#a8f7eb", "#6fb8f5", "#e2f3ff"];

  const particulas = Array.from({ length: 78 }, (_, i) => {
    const bit = i % 3 !== 0; // 2/3 bits 0/1, 1/3 traços de estrela
    const dirX = direcao === "dir" ? -1 : direcao === "esq" ? 1 : (Math.random() < .5 ? -1 : 1);
    const y = Math.random() * H;
    const x = direcao === "centro"
      ? cx + (Math.random() - .5) * W * .35
      : (direcao === "dir" ? Math.random() * W * 1.15 : Math.random() * W * 1.15 - W * .15);
    const distY = Math.abs(y - cy) / (H / 2);
    return {
      x, y,
      vx: dirX * (10 + Math.random() * 24) * (1 + distY * .45),
      vy: direcao === "centro" ? ((y - cy) / H) * (6 + Math.random() * 14) : (Math.random() - .5) * 1.8,
      tam: 10 + Math.random() * 11,
      char: Math.random() < .5 ? "0" : "1",
      cor: cores[(Math.random() * cores.length) | 0],
      bit,
      alfaBase: .35 + Math.random() * .55,
      rastro: 18 + Math.random() * 44,
    };
  });

  cv.classList.add("ativo");

  function frame(agora) {
    const t = Math.min(1, (agora - inicio) / DURACAO);
    // curva: acelera no começo e dissolve suavemente no fim
    const envelope = Math.sin(t * Math.PI);
    ctx.clearRect(0, 0, W, H);

    // vinheta sutil de salto
    const fundoAlfa = (envelope * .18).toFixed(3);
    ctx.fillStyle = `rgba(4,12,24,${fundoAlfa})`;
    ctx.fillRect(0, 0, W, H);

    for (const p of particulas) {
      p.x += p.vx * (1 + t * .6);
      p.y += p.vy * (1 + t * .4);
      const a = Math.max(0, p.alfaBase * envelope);
      if (a <= 0.01) continue;

      // rastro lateral de estrela
      ctx.strokeStyle = p.cor;
      ctx.globalAlpha = a * .55;
      ctx.lineWidth = p.bit ? 1.1 : 1.7;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - Math.sign(p.vx || 1) * p.rastro * (.6 + envelope * .8), p.y - p.vy * 1.4);
      ctx.stroke();

      if (p.bit) {
        ctx.font = `700 ${p.tam.toFixed(0)}px "JetBrains Mono", ui-monospace, Consolas, monospace`;
        ctx.fillStyle = p.cor;
        ctx.globalAlpha = a;
        ctx.fillText(p.char, p.x, p.y + 4);
      } else {
        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = a * .9;
        ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
      }
    }
    ctx.globalAlpha = 1;

    if (t < 1) {
      raf = requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, W, H);
      cv.classList.remove("ativo");
      raf = null;
    }
  }
  raf = requestAnimationFrame(frame);
}

return { saltarBits };
})();
