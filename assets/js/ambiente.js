// Ambientação visual da sala de vigilância: chuva de código Matrix
// bem sutil + poeira flutuando na luz dos terminais. Só textura e luz,
// nenhum texto decorativo. Leve: ~20 fps, pausa com a aba oculta e
// respeita prefers-reduced-motion (quadro parado).
let canvas = null, ctx = null, timer = null, colunas = [], poeira = [];

const GLIFOS = "01<>/\\{}[]#$%&*+=;:ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾍ";
const reduzMovimento = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function dimensionar() {
  canvas.width = Math.floor(innerWidth / 2);
  canvas.height = Math.floor(innerHeight / 2);
  const passo = 16;
  colunas = Array.from({ length: Math.ceil(canvas.width / passo) }, (_, i) => ({
    x: i * passo + 4,
    y: Math.random() * canvas.height,
    vel: 1.1 + Math.random() * 2.2,
    glifo: GLIFOS[(Math.random() * GLIFOS.length) | 0],
  }));
  poeira = Array.from({ length: 90 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: .35 + Math.random() * .95,
    vx: (Math.random() - .5) * .12,
    vy: -.04 - Math.random() * .14,
    brilho: .08 + Math.random() * .34,
    fase: Math.random() * Math.PI * 2,
  }));
}

function quadro() {
  const { width: W, height: H } = canvas;
  // véu escuro: apaga o rastro e mantém tudo em segundo plano
  ctx.fillStyle = "rgba(7,14,26,.16)";
  ctx.fillRect(0, 0, W, H);

  ctx.font = "11px ui-monospace, Consolas, monospace";
  for (const c of colunas) {
    if (Math.random() < .12) c.glifo = GLIFOS[(Math.random() * GLIFOS.length) | 0];
    ctx.fillStyle = Math.random() < .06 ? "rgba(150,240,220,.5)" : "rgba(64,190,170,.30)";
    ctx.fillText(c.glifo, c.x, c.y);
    c.y += c.vel;
    if (c.y > H + 14) { c.y = -14; c.vel = 1.1 + Math.random() * 2.2; }
  }

  const t = Date.now() / 1400;
  for (const p of poeira) {
    p.x += p.vx + Math.sin(t + p.fase) * .05;
    p.y += p.vy;
    if (p.y < -3) { p.y = H + 3; p.x = Math.random() * W; }
    if (p.x < -3) p.x = W + 3; else if (p.x > W + 3) p.x = -3;
    const a = p.brilho * (.55 + .45 * Math.sin(t * 1.7 + p.fase));
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(205,228,255,${a.toFixed(3)})`;
    ctx.fill();
  }
}

export function ligarAmbiente(el) {
  desligarAmbiente();
  if (!el) return;
  canvas = el; ctx = canvas.getContext("2d");
  dimensionar();
  ctx.fillStyle = "#070e1a";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  quadro();
  if (!reduzMovimento()) {
    timer = setInterval(() => { if (!document.hidden) quadro(); }, 50);
  }
  addEventListener("resize", dimensionar);
}

export function desligarAmbiente() {
  if (timer) clearInterval(timer);
  timer = null;
  removeEventListener("resize", dimensionar);
  canvas = null; ctx = null;
}
