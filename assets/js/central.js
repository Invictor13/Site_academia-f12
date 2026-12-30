const Central = (() => {
"use strict";
const q = s => document.querySelector(s);
const dialog = q("#painel");
const config = { som: false, quieto: false };
let animando = false;

try {
  const salvo = JSON.parse(localStorage.getItem("f12-opcoes"));
  config.som = salvo?.som === true;
  config.quieto = salvo?.quieto === true;
} catch {}

function ajustar() {
  document.documentElement.classList.toggle("quieto", config.quieto);
  try { localStorage.setItem("f12-opcoes", JSON.stringify(config)); } catch {}
}
ajustar();

let audio;
function bip() {
  if (!config.som || !window.AudioContext) return;
  try {
    audio ||= new AudioContext();
    audio.resume();
    const fonte = audio.createOscillator(), volume = audio.createGain(), t = audio.currentTime;
    fonte.frequency.setValueAtTime(640, t);
    fonte.frequency.exponentialRampToValueAtTime(1120, t + .07);
    volume.gain.setValueAtTime(.035, t);
    volume.gain.exponentialRampToValueAtTime(.0001, t + .11);
    fonte.connect(volume).connect(audio.destination);
    fonte.start(); fonte.stop(t + .12);
  } catch {}
}

const patentes = [[0,"Recruta"],[100,"Observador"],[250,"Investigador"],[500,"Analista"],[1000,"Especialista"],[2000,"Guardião"],[4500,"Mestre F12"]];
const patente = p => patentes.filter(([min]) => p >= min).pop()[1];

function normalizar(p) {
  if (!p || typeof p !== "object" || Array.isArray(p)) throw Error();
  const dados = {};
  let bloqueado = false;
  for (const a of AULAS) {
    if (p[a.id] === true) {
      if (bloqueado) throw Error();
      dados[a.id] = true;
      if (p["tempo" + a.id] === true) dados["tempo" + a.id] = true;
    } else bloqueado = true;
    const dicas = p["dicas" + a.id];
    if (Number.isInteger(dicas) && dicas > 0 && dicas <= a.dicas.length) dados["dicas" + a.id] = dicas;
  }
  if (p.extra === true && dados.a10) dados.extra = true;
  return dados;
}

const reduzMov = () => config.quieto || matchMedia("(prefers-reduced-motion: reduce)").matches;

function piscarTela() {
  const fl = q("#flash-tela");
  if (!fl || reduzMov()) return;
  fl.classList.remove("piscar"); void fl.offsetWidth;
  fl.classList.add("piscar");
}

function voarOrbe(origemEl, abrindo, aoTerminar) {
  if (reduzMov() || !origemEl) { aoTerminar(); return; }
  const r = origemEl.getBoundingClientRect();
  const ox = r.left + r.width / 2 - 39;
  const oy = r.top + r.height / 2 - 39;
  const cx = innerWidth / 2 - 39;
  const cy = innerHeight / 2 - 39;

  const orbe = document.createElement("div");
  orbe.className = "orbe-painel";
  orbe.style.left = "0px";
  orbe.style.top = "0px";
  document.body.appendChild(orbe);

  const keyframes = abrindo
    ? [
        { transform: `translate(${ox}px, ${oy}px) scale(1) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${cx}px, ${cy}px) scale(1.45) rotate(540deg)`, opacity: 1, offset: .72 },
        { transform: `translate(${cx}px, ${cy}px) scale(3.2) rotate(720deg)`, opacity: 0 },
      ]
    : [
        { transform: `translate(${cx}px, ${cy}px) scale(2.8) rotate(720deg)`, opacity: 0 },
        { transform: `translate(${cx}px, ${cy}px) scale(1.35) rotate(480deg)`, opacity: 1, offset: .26 },
        { transform: `translate(${ox}px, ${oy}px) scale(1) rotate(0deg)`, opacity: .95 },
      ];

  const anim = orbe.animate(keyframes, {
    duration: abrindo ? 520 : 480,
    easing: "cubic-bezier(.22,1,.36,1)",
    fill: "forwards",
  });
  anim.onfinish = () => { orbe.remove(); aoTerminar(); };
}

function preencher(p, total, pts, substituir, fecharComAnim) {
  const completo = total === AULAS.length;
  const velocidade = AULAS.filter(a => p["tempo" + a.id]).length;
  const modsFeitos = MODULOS.filter(m => AULAS.filter(a => a.modulo === m.id).every(a => p[a.id])).length;
  const pct = Math.round((total / AULAS.length) * 100);
  const listaSelos = [
    ["Primeiro sinal", total >= 1],
    ["Trilha original", total >= 10],
    ["Meia maratona", total >= 25],
    ["Todos os canais", completo],
    ["Contra o relógio", velocidade > 0],
    ["Canal secreto", !!p.extra],
  ];

  dialog.innerHTML = `
    <header>
      <div class="painel-head-esq">
        <span class="painel-head-tag">PAINEL DO ALUNO</span>
        <span class="painel-patente-chip">${patente(pts)}</span>
      </div>
      <button type="button" class="painel-fechar" id="fechar">Fechar ×</button>
    </header>
    <div class="painel-kpis">
      <div class="kpi kpi-destaque"><span>Aulas</span><strong>${total}/${AULAS.length}</strong></div>
      <div class="kpi"><span>Módulos</span><strong>${modsFeitos}/${MODULOS.length}</strong></div>
      <div class="kpi"><span>Pontos</span><strong>${pts}</strong></div>
      <div class="kpi"><span>No tempo</span><strong>${velocidade}</strong></div>
    </div>
    <div class="painel-barra-wrap">
      <div class="painel-barra"><i style="width:${pct}%"></i></div>
      <span class="painel-pct">${pct}%</span>
    </div>
    <div class="painel-secao-titulo">Conquistas</div>
    <div class="painel-selos-grid">
      ${listaSelos.map(([nome, ok]) => `<span class="selo-chip${ok ? " on" : ""}">${ok ? "✓" : "○"} ${nome}</span>`).join("")}
    </div>
    <details>
      <summary>Progresso por módulo</summary>
      <div class="painel-modulos-grid">
        ${MODULOS.map((m, i) => {
          const lista = AULAS.filter(a => a.modulo === m.id);
          const f = lista.filter(a => p[a.id]).length;
          const mp = Math.round((f / lista.length) * 100);
          const nome = m.titulo.replace(/^Módulo \d+ · /, "");
          return `<div class="pmod${f === lista.length ? " ok" : ""}">
            <div class="pmod-top"><span>M${String(i + 1).padStart(2, "0")}</span><strong>${f}/${lista.length}</strong></div>
            <div class="pmod-nome">${nome}</div>
            <div class="pmod-bar"><i style="width:${mp}%"></i></div>
          </div>`;
        }).join("")}
      </div>
    </details>
    <details>
      <summary>Glossário rápido</summary>
      <div class="glossario-grid">
        <div class="glossario-item"><b>DOM</b>Árvore viva de elementos mantida em memória pelo navegador.</div>
        <div class="glossario-item"><b>Flag</b>Código de validação exibido ao concluir o desafio.</div>
        <div class="glossario-item"><b>HTTP / TLS</b>Requisições e respostas; HTTPS protege o tráfego em trânsito.</div>
        <div class="glossario-item"><b>API / JSON</b>Interface entre sistemas e formato textual estruturado.</div>
        <div class="glossario-item"><b>Origem / CORS</b>Esquema, host e porta; CORS controla leitura entre origens.</div>
        <div class="glossario-item"><b>CSP / Breakpoint</b>Política de fontes permitidas e pausa para depurar código.</div>
      </div>
    </details>
    ${total >= 10 ? `<details><summary>CH-X · Frequência secreta</summary>
      <p data-frequencia="108">Inspecione este parágrafo e encontre a frequência no DOM.</p>
      <form id="extra"><input aria-label="Frequência" placeholder="Frequência" required><button>Sintonizar</button></form>
      <p id="sinal" role="status">${p.extra ? "Canal sintonizado ✓" : ""}</p></details>` : ""}
    <details>
      <summary>Certificado de conclusão</summary>
      ${completo ? '<form id="emitir"><input required maxlength="70" aria-label="Nome" placeholder="Seu nome"><button>Imprimir ou salvar em PDF</button></form>' : "<p>Conclua os 50 canais para liberar o certificado.</p>"}
    </details>
    <div class="painel-base">
      <div class="painel-switches">
        <label class="switch-label"><input id="som" type="checkbox"><span>Som</span></label>
        <label class="switch-label"><input id="quieto" type="checkbox"><span>Reduzir movimento</span></label>
      </div>
      <div class="painel-acoes">
        <button type="button" id="exportar">Exportar</button>
        <button type="button" id="importar">Importar</button>
        <input type="file" id="arquivo" hidden accept=".json">
        <button type="button" id="resetar">Resetar</button>
      </div>
    </div>
    <p role="status" id="statusPainel"></p>`;

  q("#fechar").onclick = fecharComAnim;
  for (const chave of ["som", "quieto"]) {
    q("#" + chave).checked = config[chave];
    q("#" + chave).onchange = e => {
      config[chave] = e.target.checked; ajustar();
      if (chave === "som") bip();
      if (chave === "quieto") {
        desligarAmbiente(); desligarChiado();
        if (q("#ambiente")) {
          ligarAmbiente(q("#ambiente")); ligarChiado(document.querySelectorAll("canvas.chiado"));
        }
      }
    };
  }
  if (q("#extra")) q("#extra").onsubmit = e => {
    e.preventDefault();
    if (e.target.querySelector("input").value.trim() !== "108") {
      q("#sinal").textContent = "Sem sinal. Procure data-frequencia."; return;
    }
    p.extra = true; salvar(p); bip();
    preencher(p, total, pts, substituir, fecharComAnim);
  };
  q("#exportar").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ academia: 1, progresso: p })], { type: "application/json" }));
    a.download = "academia-f12.json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  };
  q("#importar").onclick = () => q("#arquivo").click();
  q("#arquivo").onchange = async e => {
    const arquivo = e.target.files[0]; if (!arquivo) return;
    try {
      if (arquivo.size > 50000) throw Error();
      const copia = JSON.parse(await arquivo.text());
      if (copia.academia !== 1) throw Error();
      const dados = normalizar(copia.progresso);
      if (confirm("Substituir o progresso atual pelo arquivo selecionado?")) {
        dialog.classList.remove("visivel", "saindo");
        dialog.close();
        substituir(dados);
      }
    } catch { q("#statusPainel").textContent = "Arquivo de progresso inválido."; }
  };
  q("#resetar").onclick = () => {
    if (confirm("Apagar todo o progresso neste navegador?")) {
      dialog.classList.remove("visivel", "saindo");
      dialog.close();
      substituir({});
    }
  };
  if (completo) q("#emitir").onsubmit = e => {
    e.preventDefault();
    const nome = e.target.querySelector("input").value.trim();
    if (!nome) return;
    const folha = q("#certificado");
    folha.innerHTML = `<b>ACADEMIA F12 / DEVTOOLS NA PRÁTICA</b><h1>Certificado de conclusão</h1><h2></h2><p>Concluiu 50 atividades em 12 módulos de DevTools, segurança web e privacidade.</p><p>${pts} pontos · ${new Date().toLocaleDateString("pt-BR")}</p><small>Registro pessoal de estudos · emitido localmente</small>`;
    folha.querySelector("h2").textContent = nome;
    dialog.classList.remove("visivel", "saindo");
    dialog.close(); folha.hidden = false; window.print(); folha.hidden = true;
  };
}

function abrir(p, total, pts, substituir, origemEl) {
  if (animando || dialog.open) return;
  animando = true;
  const alvoOrigem = origemEl || q("#stat-aulas") || q("#stat-modulos");

  const fecharComAnim = () => {
    if (animando || !dialog.open) return;
    animando = true;
    dialog.classList.remove("visivel");
    dialog.classList.add("saindo");
    piscarTela();
    bip();
    setTimeout(() => {
      dialog.close();
      dialog.classList.remove("saindo");
      voarOrbe(alvoOrigem, false, () => { animando = false; });
    }, reduzMov() ? 0 : 170);
  };

  dialog.oncancel = ev => { ev.preventDefault(); fecharComAnim(); };
  dialog.onclick = ev => { if (ev.target === dialog) fecharComAnim(); };

  preencher(p, total, pts, substituir, fecharComAnim);
  bip();
  piscarTela();
  voarOrbe(alvoOrigem, true, () => {
    dialog.showModal();
    requestAnimationFrame(() => dialog.classList.add("visivel"));
    animando = false;
  });
}

return { abrir, patente, bip, config, normalizar };
})();
