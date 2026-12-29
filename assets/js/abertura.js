// Abertura: a tela inteira em chiado, como uma TV sintonizando.
// A estática vai se resolvendo até revelar a marca; clique ou tecla pula.
// Leve (canvas pequeno esticado) e curta (~2,4 s).
const LARGURA = 192, ALTURA = 120, DURACAO = 2400;

export function tocarAbertura(canvas, marca, aoTerminar) {
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let raf = null, encerrado = false;
  const inicio = performance.now();
  canvas.width = LARGURA; canvas.height = ALTURA;
  const ctx = canvas.getContext("2d");

  function encerrar() {
    if (encerrado) return;
    encerrado = true;
    cancelAnimationFrame(raf);
    removeEventListener("pointerdown", encerrar);
    removeEventListener("keydown", encerrar);
    aoTerminar();
  }
  addEventListener("pointerdown", encerrar);
  addEventListener("keydown", encerrar);

  if (reduz) { marca.style.opacity = 1; setTimeout(encerrar, 350); return encerrar; }

  function quadro(agora) {
    const t = Math.min(1, (agora - inicio) / DURACAO);
    // sintonia: forte no começo, resolvendo no fim (ease-out)
    const forca = Math.pow(1 - t, 1.6);
    const img = ctx.createImageData(LARGURA, ALTURA);
    const d = img.data;
    const faixa = ((agora / 7) % (ALTURA + 30)) - 15;
    for (let y = 0; y < ALTURA; y++) {
      // rasgo horizontal que diminui conforme sintoniza
      const rasgo = Math.sin(y * .55 + agora / 90) * 14 * forca;
      for (let x = 0; x < LARGURA; x++) {
        const i = (y * LARGURA + x) * 4;
        const ruido = Math.random() * 255;
        const base = 8 + (y / ALTURA) * 22;           // fundo azulado da sala
        const v = base + (ruido - base) * forca;
        const ganhoFaixa = Math.max(0, 8 - Math.abs(y - faixa)) * 7 * forca;
        d[i] = v * .82 + ganhoFaixa;
        d[i + 1] = v * .95 + ganhoFaixa;
        d[i + 2] = v * 1.12 + 14 * (1 - forca) + ganhoFaixa;
        d[i + 3] = 255;
        void rasgo;
      }
    }
    ctx.putImageData(img, 0, 0);
    // a marca emerge do chiado na segunda metade
    marca.style.opacity = Math.max(0, (t - .45) / .4).toFixed(3);
    marca.style.filter = `blur(${((1 - t) * 7).toFixed(1)}px)`;
    marca.style.transform = `translateY(${((1 - t) * 10).toFixed(1)}px)`;
    if (t < 1) raf = requestAnimationFrame(quadro);
    else setTimeout(encerrar, 260);
  }
  raf = requestAnimationFrame(quadro);
  return encerrar;
}
