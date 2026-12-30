const { ligarOkamiVideo, desligarOkami } = (() => {
"use strict";
// Remove o fundo branco EXTERNO do vídeo okami.mp4 em tempo real via flood-fill
// a partir das 4 bordas, preservando o branco/prata interno da armadura e os olhos.
// Em http/https usa assets/okami.mp4 diretamente; em file:// carrega sob demanda
// assets/js/okami-data.js (Blob URL) para contornar o taint CORS do protocolo file://.
let raf = null, ativo = false, videoRef = null, blobCache = null, carregandoData = null;

function carregarBundleLocal() {
  if (blobCache) return Promise.resolve(blobCache);
  if (carregandoData) return carregandoData;
  carregandoData = new Promise((resolve, reject) => {
    const montarBlob = () => {
      try {
        const dataUrl = window.OKAMI_MP4;
        if (!dataUrl || typeof dataUrl !== "string") return reject(new Error("sem dados"));
        const base64 = dataUrl.split(",")[1];
        const bin = atob(base64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        blobCache = URL.createObjectURL(new Blob([bytes], { type: "video/mp4" }));
        resolve(blobCache);
      } catch (e) { reject(e); }
    };
    if (window.OKAMI_MP4) return montarBlob();
    const s = document.createElement("script");
    s.src = "assets/js/okami-data.js?v=14";
    s.onload = montarBlob;
    s.onerror = () => reject(new Error("falha ao carregar okami-data.js"));
    document.head.appendChild(s);
  });
  return carregandoData;
}

function ligarOkamiVideo(canvas, videoSrc, fallbackImgSrc) {
  desligarOkami();
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ativo = true;
  const sessaoAtual = {};
  const reduz = () =>
    (typeof Central !== "undefined" && Central.config.quieto) ||
    matchMedia("(prefers-reduced-motion: reduce)").matches;

  const video = document.createElement("video");
  video.loop = true;
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";
  videoRef = video;

  const work = document.createElement("canvas");
  const wctx = work.getContext("2d", { willReadFrequently: true });
  let bloqueadoCORS = false;
  let fallbackImg = null;

  function usarFallback() {
    if (bloqueadoCORS) return;
    bloqueadoCORS = true;
    try { video.pause(); } catch {}
    fallbackImg = new Image();
    fallbackImg.src = fallbackImgSrc;
  }

  function desenharFallback(agora) {
    if (!fallbackImg || !fallbackImg.complete || !fallbackImg.naturalWidth) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    const cw = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const ch = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
    ctx.clearRect(0, 0, cw, ch);
    const t = agora / 1000;
    const zoom = reduz() ? 1.05 : 1.05 + Math.sin(t * 1.1) * .02;
    const scale = Math.max(cw / fallbackImg.naturalWidth, ch / fallbackImg.naturalHeight) * zoom;
    const dw = fallbackImg.naturalWidth * scale, dh = fallbackImg.naturalHeight * scale;
    ctx.save();
    ctx.drawImage(fallbackImg, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    ctx.globalCompositeOperation = "destination-in";
    const r = Math.min(cw, ch) * .48;
    const g = ctx.createRadialGradient(cw / 2, ch / 2, r * .4, cw / 2, ch / 2, r);
    g.addColorStop(0, "rgba(0,0,0,1)");
    g.addColorStop(.72, "rgba(0,0,0,.85)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, cw, ch);
    ctx.restore();
  }

  function recortarFundoBranco(w, h) {
    const img = wctx.getImageData(0, 0, w, h);
    const d = img.data;
    const n = w * h;
    const vis = new Uint8Array(n);
    const fila = new Int32Array(n);
    let head = 0, tail = 0;

    const ehFundo = idx => {
      const i = idx * 4;
      const r = d[i], g = d[i + 1], b = d[i + 2];
      const max = r > g ? (r > b ? r : b) : (g > b ? g : b);
      const min = r < g ? (r < b ? r : b) : (g < b ? g : b);
      const lum = r * 0.299 + g * 0.587 + b * 0.114;
      const sat = max - min;
      return (lum > 188 && sat < 34) || (lum > 224 && sat < 58);
    };

    for (let x = 0; x < w; x++) {
      const t = x, b = (h - 1) * w + x;
      if (!vis[t] && ehFundo(t)) { vis[t] = 1; fila[tail++] = t; }
      if (!vis[b] && ehFundo(b)) { vis[b] = 1; fila[tail++] = b; }
    }
    for (let y = 1; y < h - 1; y++) {
      const l = y * w, r = y * w + (w - 1);
      if (!vis[l] && ehFundo(l)) { vis[l] = 1; fila[tail++] = l; }
      if (!vis[r] && ehFundo(r)) { vis[r] = 1; fila[tail++] = r; }
    }

    while (head < tail) {
      const p = fila[head++];
      d[p * 4 + 3] = 0;
      const x = p % w, y = (p - x) / w;
      if (x > 0) { const q = p - 1; if (!vis[q] && ehFundo(q)) { vis[q] = 1; fila[tail++] = q; } }
      if (x < w - 1) { const q = p + 1; if (!vis[q] && ehFundo(q)) { vis[q] = 1; fila[tail++] = q; } }
      if (y > 0) { const q = p - w; if (!vis[q] && ehFundo(q)) { vis[q] = 1; fila[tail++] = q; } }
      if (y < h - 1) { const q = p + w; if (!vis[q] && ehFundo(q)) { vis[q] = 1; fila[tail++] = q; } }
    }

    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const p = y * w + x;
        if (vis[p]) continue;
        if (vis[p - 1] || vis[p + 1] || vis[p - w] || vis[p + w]) {
          const i = p * 4;
          const r = d[i], g = d[i + 1], b = d[i + 2];
          const max = r > g ? (r > b ? r : b) : (g > b ? g : b);
          const min = r < g ? (r < b ? r : b) : (g < b ? g : b);
          const lum = r * 0.299 + g * 0.587 + b * 0.114;
          const sat = max - min;
          if (sat < 42 && lum > 135) {
            const fator = Math.max(0, Math.min(1, (215 - lum) / 80));
            d[i + 3] = Math.round(d[i + 3] * fator);
          } else if (sat < 85 && lum > 165) {
            d[i + 3] = Math.round(d[i + 3] * 0.65);
          }
          if (lum > 180 && sat < 45) {
            d[i] = Math.round(r * 0.55);
            d[i + 1] = Math.round(g * 0.65);
            d[i + 2] = Math.round(b * 0.72);
          }
        }
      }
    }
    wctx.putImageData(img, 0, 0);
  }

  function frame(agora) {
    if (!ativo || videoRef !== video) return;
    if (bloqueadoCORS) {
      desenharFallback(agora);
      if (!reduz()) raf = requestAnimationFrame(frame);
      return;
    }

    if (video.readyState >= 2 && video.videoWidth > 0) {
      const targetW = Math.min(440, video.videoWidth);
      const targetH = Math.max(1, Math.round(video.videoHeight * (targetW / video.videoWidth)));
      if (work.width !== targetW || work.height !== targetH) {
        work.width = targetW;
        work.height = targetH;
      }
      wctx.drawImage(video, 0, 0, targetW, targetH);
      try {
        recortarFundoBranco(targetW, targetH);
      } catch {
        usarFallback();
        raf = requestAnimationFrame(frame);
        return;
      }

      const dpr = Math.min(2, devicePixelRatio || 1);
      const cw = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const ch = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      ctx.clearRect(0, 0, cw, ch);

      const s = Math.min(cw / targetW, ch / targetH);
      const dw = targetW * s, dh = targetH * s;
      const ox = (cw - dw) / 2, oy = (ch - dh) / 2;
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(work, ox, oy, dw, dh);
      ctx.restore();
    }

    if (ativo && videoRef === video) raf = requestAnimationFrame(frame);
  }

  function iniciarComSrc(src) {
    if (!ativo || videoRef !== video) return;
    video.src = src;
    video.addEventListener("canplay", () => {
      if (!ativo || videoRef !== video) return;
      if (!reduz()) video.play().catch(() => {});
    }, { once: true });
    if (!reduz()) video.play().catch(() => {});
    raf = requestAnimationFrame(frame);
  }

  void sessaoAtual;
  if (location.protocol === "file:") {
    carregarBundleLocal()
      .then(url => iniciarComSrc(url))
      .catch(() => { usarFallback(); raf = requestAnimationFrame(frame); });
  } else {
    iniciarComSrc(videoSrc);
  }
}

function desligarOkami() {
  ativo = false;
  if (raf) cancelAnimationFrame(raf);
  raf = null;
  if (videoRef) {
    try { videoRef.pause(); videoRef.removeAttribute("src"); videoRef.load(); } catch {}
    videoRef = null;
  }
}

return { ligarOkamiVideo, desligarOkami };
})();
