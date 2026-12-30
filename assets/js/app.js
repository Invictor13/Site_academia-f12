(() => {
"use strict";
// Academia F12 — fluxo: abertura (tela sintonizando) → seleção de
// módulo → parede de terminais do módulo → aula. Lição futura é
// chiado; concluir sintoniza a próxima. A missão acontece no site
// espantalho (outra aba); aqui só se aprende, valida e sintoniza.

let progresso;
try { progresso = Central.normalizar(carregar()); } catch { progresso = {}; }
let cronometro;
let recemSintonizada = null; // id da aula que acabou de sair do chiado
let moduloAberto = null;
let paginaModulos = 0; // 0 = Introdução (Okami); 1..3 = módulos (4 por página)
const POR_PAGINA = 4;

const $ = s => document.querySelector(s);
const feitas = () => AULAS.filter(a => progresso[a.id]).length;
const valorCanal = a => a.pontos - (progresso["dicas"+a.id] || 0);
const pontos = () => AULAS.filter(a => progresso[a.id]).reduce((s, a) => s + valorCanal(a), 0);
const atual = () => AULAS.find(a => !progresso[a.id]) || null;
const canal = a => "CH-" + a.id.slice(1).padStart(2, "0");
const aulasDo = m => AULAS.filter(a => a.modulo === m.id);
const nomeModulo = m => m.titulo.replace(/^Módulo \d+ · /, "");
const numeroModulo = m => String(MODULOS.indexOf(m) + 1).padStart(2, "0");
const totalPaginasModulos = () => Math.max(1, Math.ceil(MODULOS.length / POR_PAGINA));
const totalTelas = () => 1 + totalPaginasModulos(); // página 0 = Introdução + 3 páginas de módulos
const faixaCanais = aulas => {
  if (!aulas.length) return "";
  return aulas.length === 1 ? canal(aulas[0]) : `${canal(aulas[0])} – ${canal(aulas[aulas.length - 1])}`;
};

function estadoDe(aula) {
  if (progresso[aula.id]) return "concluida";
  if (atual()?.id === aula.id) return "atual";
  return "bloqueado";
}
// módulo acessível quando alguma lição dele já sintonizou
const moduloLiberado = m => aulasDo(m).some(a => estadoDe(a) !== "bloqueado");
const moduloFeito = m => aulasDo(m).every(a => progresso[a.id]);
const telaDoModulo = m => 1 + Math.floor(Math.max(0, MODULOS.indexOf(m)) / POR_PAGINA);

function mostrarOSD(texto) {
  Central.bip();
  const osd = $("#osd"); if (!osd) return;
  osd.textContent = texto;
  osd.classList.remove("visivel"); void osd.offsetWidth;
  osd.classList.add("visivel");
}

const CIRC = 2 * Math.PI * 34;
function atualizarRodape() {
  const modFeitos = MODULOS.filter(moduloFeito).length;
  const modTotal = MODULOS.length;
  const aulaFeitas = feitas();
  const aulaTotal = AULAS.length;
  const qm = $("#qtd-modulos"), qa = $("#qtd-aulas");
  const am = $("#arco-modulos"), aa = $("#arco-aulas");
  if (qm) qm.textContent = `${modFeitos}/${modTotal}`;
  if (qa) qa.textContent = `${aulaFeitas}/${aulaTotal}`;
  if (am) am.style.strokeDashoffset = (CIRC * (1 - (modTotal ? modFeitos / modTotal : 0))).toFixed(2);
  if (aa) aa.style.strokeDashoffset = (CIRC * (1 - (aulaTotal ? aulaFeitas / aulaTotal : 0))).toFixed(2);
  const sm = $("#stat-modulos"), sa = $("#stat-aulas");
  if (sm) sm.setAttribute("aria-label", `${modFeitos} de ${modTotal} módulos concluídos — abrir painel`);
  if (sa) sa.setAttribute("aria-label", `${aulaFeitas} de ${aulaTotal} aulas concluídas — abrir painel`);
}

function vista(classe) {
  clearInterval(cronometro);
  window.scrollTo(0, 0);
  desligarChiado(); desligarAmbiente(); desligarOkami();
  document.body.className = classe;
  atualizarRodape();
}

/* ---------- abertura: a tela inteira sintonizando ---------- */
function renderAbertura() {
  vista("vista-abertura");
  paginaModulos = 0;
  $("#app").innerHTML = `
  <div class="abertura" role="img" aria-label="Academia F12 sintonizando">
    <canvas id="chiado-abertura" aria-hidden="true"></canvas>
    <div class="abertura-marca" id="abertura-marca">
      <span class="abertura-emblema" aria-hidden="true">&lt;/&gt;</span>
      <span class="abertura-nome">Academia F12</span>
    </div>
  </div>`;
  tocarAbertura($("#chiado-abertura"), $("#abertura-marca"), () => renderSelecao());
}

/* ---------- seleção: página 0 (Introdução Okami) + 3 páginas de módulos ---------- */
function moduloHTML(m) {
  const aulas = aulasDo(m);
  const feitasM = aulas.filter(a => progresso[a.id]).length;
  const liberado = moduloLiberado(m);
  const feito = moduloFeito(m);
  const estado = feito ? "concluida" : liberado ? "atual" : "bloqueado";
  const badge = feito
    ? '<span class="selo selo-ok" aria-hidden="true">✓ CONCLUÍDO</span>'
    : liberado
      ? '<span class="selo no-ar" aria-hidden="true">● ATIVO</span>'
      : '<span class="selo selo-off" aria-hidden="true">BLOQUEADO</span>';
  const desc = m.descricao ? `<span class="desc-tela">${m.descricao}</span>` : "";
  const pct = aulas.length ? Math.round((feitasM / aulas.length) * 100) : 0;
  const conteudo = `
    <span class="tela">
      ${liberado ? "" : '<canvas class="chiado" width="112" height="84" aria-hidden="true"></canvas>'}
      <span class="tela-topo">
        <span class="canal">MÓDULO ${numeroModulo(m)}</span>
        ${badge}
      </span>
      <span class="conteudo-tela">
        <span class="tema">${nomeModulo(m)}</span>
        ${desc}
        <span class="progresso-linha">
          <span class="progresso" aria-hidden="true">${aulas.map(a =>
            `<i class="${progresso[a.id] ? "on" : ""}"></i>`).join("")}</span>
          <span class="progresso-num">${feitasM}/${aulas.length}</span>
        </span>
      </span>
    </span>
    <span class="base">
      <span class="base-esq"><span class="led"></span><span class="base-faixa">${faixaCanais(aulas)}</span></span>
      <span class="base-pct">${liberado ? `${pct}%` : "OFFLINE"}</span>
    </span>`;
  if (!liberado) {
    return `<div class="terminal modulo-tela bloqueado" role="img"
      aria-label="Módulo ${numeroModulo(m)}: ${nomeModulo(m)}, ainda bloqueado">${conteudo}</div>`;
  }
  return `<button type="button" class="terminal modulo-tela ${estado}" data-modulo="${m.id}"
    aria-label="Módulo ${numeroModulo(m)}: ${nomeModulo(m)}, ${feitasM} de ${aulas.length} lições concluídas">${conteudo}</button>`;
}

function introHTML(animClasse) {
  return `
  <div class="intro-palco${animClasse}">
    <canvas class="okami-canvas" id="okami-canvas" role="img" aria-label="Okami animado"></canvas>
    <p class="intro-frase">Veja o que o navegador esconde.</p>
  </div>`;
}

let aoTeclaSelecao = null;
function limparTeclaSelecao() {
  if (aoTeclaSelecao) {
    document.removeEventListener("keydown", aoTeclaSelecao);
    aoTeclaSelecao = null;
  }
}

function renderSelecao(direcao) {
  vista("vista-parede vista-selecao");
  limparTeclaSelecao();
  moduloAberto = null;
  const total = totalTelas();
  if (paginaModulos === null) paginaModulos = 0;
  paginaModulos = Math.max(0, Math.min(total - 1, paginaModulos));
  const animClasse = direcao === "prox" ? " entra-dir" : direcao === "ant" ? " entra-esq" : "";

  const isIntro = paginaModulos === 0;
  let palcoConteudo = "";
  let rotuloPagina = "INTRODUÇÃO";

  if (isIntro) {
    palcoConteudo = introHTML(animClasse);
  } else {
    const idxMod = (paginaModulos - 1) * POR_PAGINA;
    const visiveis = MODULOS.slice(idxMod, idxMod + POR_PAGINA);
    palcoConteudo = `<div class="grade-modulos-tela${animClasse}">${visiveis.map(moduloHTML).join("")}</div>`;
    rotuloPagina = `MÓDULOS ${String(idxMod + 1).padStart(2, "0")}–${String(idxMod + visiveis.length).padStart(2, "0")}`;
  }

  $("#app").innerHTML = `
  <canvas id="ambiente" aria-hidden="true"></canvas>
  <section class="selecao" aria-label="${isIntro ? "Introdução" : "Seleção de módulos"}">
    <div class="carrossel-palco${isIntro ? " palco-intro" : ""}">
      <button type="button" class="seta-pagina" id="pag-ant" ${paginaModulos === 0 ? "disabled" : ""}
        aria-label="Tela anterior">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      ${palcoConteudo}
      <button type="button" class="seta-pagina" id="pag-prox" ${paginaModulos >= total - 1 ? "disabled" : ""}
        aria-label="Próxima tela">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
      </button>
    </div>
    <nav class="paginacao" aria-label="Navegação entre telas">
      <span class="pag-info">${rotuloPagina}</span>
      <div class="pag-pontos">
        ${Array.from({ length: total }, (_, i) =>
          `<button type="button" class="pag-ponto${i === paginaModulos ? " ativo" : ""}" data-pag="${i}"
            aria-label="${i === 0 ? "Ir para Introdução" : `Ir para página de módulos ${i}`}" ${i === paginaModulos ? 'aria-current="page"' : ""}></button>`
        ).join("")}
      </div>
      <span class="pag-info">${paginaModulos + 1} / ${total}</span>
    </nav>
  </section>`;

  ligarChiado(document.querySelectorAll("canvas.chiado"));
  ligarAmbiente($("#ambiente"));
  if (isIntro) {
    ligarOkamiVideo($("#okami-canvas"), "assets/okami.mp4?v=12", "assets/okami.jpg?v=12");
  }
  if (direcao) {
    saltarBits(direcao === "prox" ? "dir" : "esq");
    Central.bip();
  } else {
    mostrarOSD(isIntro ? "OKAMI · INÍCIO" : "AV1 · MÓDULOS");
  }
  document.title = isIntro ? "Academia F12 — Introdução" : `Academia F12 — ${rotuloPagina.toLowerCase()} (${paginaModulos + 1}/${total})`;

  const irPara = (novaPag, dir) => {
    if (novaPag < 0 || novaPag >= total || novaPag === paginaModulos) return;
    paginaModulos = novaPag;
    renderSelecao(dir);
  };

  $("#pag-ant").addEventListener("click", () => irPara(paginaModulos - 1, "ant"));
  $("#pag-prox").addEventListener("click", () => irPara(paginaModulos + 1, "prox"));
  document.querySelectorAll("[data-pag]").forEach(b =>
    b.addEventListener("click", () => {
      const alvo = Number(b.dataset.pag);
      irPara(alvo, alvo > paginaModulos ? "prox" : "ant");
    }));
  document.querySelectorAll("[data-modulo]").forEach(b =>
    b.addEventListener("click", () => {
      limparTeclaSelecao();
      saltarBits("centro");
      renderModulo(MODULOS.find(m => m.id === b.dataset.modulo));
    }));

  aoTeclaSelecao = ev => {
    if ($("#painel")?.open) return;
    if (ev.key === "ArrowLeft") irPara(paginaModulos - 1, "ant");
    if (ev.key === "ArrowRight") irPara(paginaModulos + 1, "prox");
  };
  document.addEventListener("keydown", aoTeclaSelecao);
}

/* ---------- parede do módulo: canais grandes e status visual claro ---------- */
function terminalHTML(aula) {
  const estado = estadoDe(aula);
  const sintonizando = aula.id === recemSintonizada ? " sintonizando" : "";
  if (estado === "bloqueado") {
    return `
    <div class="terminal canal-tela bloqueado" role="img"
         aria-label="${canal(aula)}: lição ainda fora do ar">
      <div class="tela">
        <canvas class="chiado" width="112" height="84" aria-hidden="true"></canvas>
        <span class="tela-topo">
          <span class="canal">${canal(aula)}</span>
          <span class="selo selo-off" aria-hidden="true">FORA DO AR</span>
        </span>
        <span class="conteudo-tela"><span class="tema tema-bloqueado">Sinal criptografado</span></span>
      </div>
      <div class="base">
        <span class="base-esq"><span class="led"></span><span class="base-faixa">AGUARDANDO</span></span>
        <span class="base-pct">—</span>
      </div>
    </div>`;
  }
  const feito = estado === "concluida";
  return `
  <button type="button" class="terminal canal-tela ${estado}${sintonizando}" data-aula="${aula.id}"
          aria-label="${canal(aula)}: ${aula.titulo} (${feito ? "concluída" : "no ar"})">
    <span class="tela">
      ${sintonizando ? '<canvas class="chiado" width="112" height="84" aria-hidden="true"></canvas>' : ""}
      <span class="tela-topo">
        <span class="canal">${canal(aula)}</span>
        ${feito ? '<span class="selo selo-ok" aria-hidden="true">✓ CONCLUÍDA</span>' : '<span class="selo no-ar" aria-hidden="true">● NO AR</span>'}
      </span>
      <span class="conteudo-tela"><span class="tema">${aula.titulo}</span></span>
    </span>
    <span class="base">
      <span class="base-esq"><span class="led"></span><span class="base-faixa">${feito ? "CONCLUÍDA" : "DISPONÍVEL"}</span></span>
      <span class="base-pct">${valorCanal(aula)} PTS</span>
    </span>
  </button>`;
}

function renderModulo(modulo) {
  vista("vista-parede vista-modulo");
  limparTeclaSelecao();
  moduloAberto = modulo;
  paginaModulos = telaDoModulo(modulo);
  const aulas = aulasDo(modulo);
  $("#app").innerHTML = `
  <canvas id="ambiente" aria-hidden="true"></canvas>
  <section class="parede">
    <div class="parede-topo">
      <button type="button" class="tecla-canal" id="voltar-modulos" aria-label="Voltar à seleção de módulos">
        <span aria-hidden="true">←</span><span>MÓDULOS</span>
      </button>
      <span class="parede-modulo">MÓDULO ${numeroModulo(modulo)} · ${nomeModulo(modulo).toUpperCase()}<span class="cursor-bloco" aria-hidden="true"></span></span>
    </div>
    <div class="grade-terminais" data-quantidade="${aulas.length}">
      ${aulas.map(terminalHTML).join("")}
    </div>
  </section>`;
  ligarChiado(document.querySelectorAll("canvas.chiado"));
  ligarAmbiente($("#ambiente"));
  mostrarOSD("MÓDULO " + numeroModulo(modulo));
  document.title = `Academia F12 — Módulo ${numeroModulo(modulo)}`;
  $("#voltar-modulos").addEventListener("click", () => {
    saltarBits("esq");
    renderSelecao();
  });
  document.querySelectorAll("[data-aula]").forEach(b =>
    b.addEventListener("click", () => {
      saltarBits("centro");
      renderAula(AULAS.find(a => a.id === b.dataset.aula));
    }));
  recemSintonizada = null;
}

/* ---------- helpers da vista da aula (Opção A + C) ---------- */
function decodificarEntidades(texto) {
  const t = document.createElement("textarea");
  t.innerHTML = String(texto ?? "");
  return t.value;
}

function capitalizar(html) {
  return String(html || "").replace(/^(\s*(?:<[^>]+>\s*)*)([a-zà-öø-ÿ])/, (_, pre, ch) => pre + ch.toUpperCase());
}

function extrairPartesAula(html, defesaFinal, feita) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  const olhares = [...tmp.querySelectorAll(".destaque")].map(el => {
    const s = el.querySelector(":scope > strong");
    if (s) s.remove();
    const h = capitalizar(el.innerHTML.replace(/^\s*:\s*/, "").trim());
    el.remove();
    return h;
  });
  const defesas = [...tmp.querySelectorAll(".defesa")].map(el => {
    const s = el.querySelector(":scope > strong");
    if (s) s.remove();
    const h = capitalizar(el.innerHTML.replace(/^\s*:\s*/, "").trim());
    el.remove();
    return h;
  });
  const conceito = tmp.innerHTML.trim();
  return {
    conceito,
    olhar: olhares.map(h => `<p>${h}</p>`).join(""),
    defesa: defesas.map(h => `<p>${h}</p>`).join(""),
    licao: feita ? capitalizar(defesaFinal) : "",
  };
}

/* ---------- vista da aula: Bancada Widescreen Dark Terminal ---------- */
function renderAula(aula) {
  vista("vista-aula");
  limparTeclaSelecao();
  const feita = !!progresso[aula.id];
  const modulo = MODULOS.find(m => m.id === aula.modulo);
  moduloAberto = modulo;
  paginaModulos = telaDoModulo(modulo);
  const listaMod = aulasDo(modulo);
  const idx = listaMod.indexOf(aula);
  const anterior = idx > 0 ? listaMod[idx - 1] : null;
  const seguinte = idx < listaMod.length - 1 && estadoDe(listaMod[idx + 1]) !== "bloqueado" ? listaMod[idx + 1] : null;
  const partes = extrairPartesAula(aula.aula, aula.defesa, feita);

  $("#app").innerHTML = `
  <div class="aula-pagina">
    <div class="aula-topo">
      <div class="aula-topo-esq">
        <button type="button" class="voltar-aula" id="voltar" aria-label="Voltar à parede do módulo">
          <span aria-hidden="true">←</span>
          <span>Módulo ${numeroModulo(modulo)}</span>
        </button>
        <span class="aula-topo-div" aria-hidden="true"></span>
        <h1 class="aula-titulo">${aula.titulo}</h1>
      </div>
    </div>

    <div class="aula-palco">
      <section class="estudo-painel" aria-label="Conteúdo da aula">
        <div class="estudo-abas" role="tablist">
          <button type="button" class="estudo-aba ativa" role="tab" aria-selected="true" data-aba="conceito">Conceito</button>
          ${partes.olhar ? '<button type="button" class="estudo-aba" role="tab" aria-selected="false" data-aba="olhar">Como olhar</button>' : ""}
          ${(partes.defesa || partes.licao) ? '<button type="button" class="estudo-aba" role="tab" aria-selected="false" data-aba="defesa">Proteger</button>' : ""}
        </div>
        <div class="estudo-corpo">
          <div class="aba-pane ativa" data-pane="conceito">${partes.conceito}</div>
          ${partes.olhar ? `<div class="aba-pane" data-pane="olhar">${partes.olhar}</div>` : ""}
          ${(partes.defesa || partes.licao) ? `<div class="aba-pane" data-pane="defesa" id="pane-defesa">
            ${partes.defesa}
            ${partes.licao ? `<p class="pane-licao"><strong>Lição da atividade:</strong> ${partes.licao}</p>` : ""}
          </div>` : ""}
        </div>
      </section>

      <aside class="missao-painel ${feita ? "concluida" : ""}" aria-label="Missão prática">
        <div class="missao-topo">
          <span class="missao-tag">Missão</span>
          <span class="selo-pontos" id="selo-pts">${feita ? "✓ Concluída" : `<span id="valor">${valorCanal(aula)}</span> pts`}</span>
        </div>
        <div class="missao-corpo">
          <p class="missao-texto">${aula.enunciado}</p>
        </div>
        <div class="missao-acoes">
          <a class="btn-lab" id="btn-lab" href="${aula.alvo}" target="_blank" rel="noopener">Abrir laboratório ↗</a>
          <button type="button" class="btn-tempo" id="tempo" title="Iniciar desafio opcional de 3 minutos">⏱ 3m</button>
        </div>
      </aside>
    </div>

    <div class="dock-wrap">
      <div class="dock-toast" id="dicas-slot" hidden>
        <div class="dock-toast-topo">
          <span class="dock-toast-label">💡 Dica</span>
          <div class="dock-toast-controles">
            <div id="dicas-tabs"></div>
            <button type="button" class="dica-fechar" id="dica-fechar" aria-label="Fechar dica">×</button>
          </div>
        </div>
        <p class="dock-toast-texto" id="dicas-texto"></p>
      </div>
      <div class="dock-retorno" id="retorno" role="status"></div>
      <div class="aula-dock ${feita ? "ok" : ""}" id="aula-dock">
        <button type="button" class="dock-dica" id="btn-dica">💡 Dica</button>
        <form class="dock-form" id="form-flag">
          <div class="dock-campo">
            <span class="dock-prompt" aria-hidden="true">&gt;</span>
            <input class="dock-input" id="campo-flag" type="text" placeholder="OKAMI{...}"
                   autocomplete="off" spellcheck="false" aria-label="Cole a flag encontrada">
          </div>
          <button class="dock-validar" type="submit">Validar →</button>
        </form>
        <button type="button" class="dock-proximo" id="proximo-canal"></button>
      </div>
    </div>
  </div>`;

  window.scrollTo(0, 0);
  document.title = `${canal(aula)} · ${aula.titulo} — Academia F12`;

  // troca de abas da área de estudo
  const abas = document.querySelectorAll(".estudo-aba");
  const panes = document.querySelectorAll(".aba-pane");
  const ativarAba = nome => {
    abas.forEach(a => {
      const ok = a.dataset.aba === nome;
      a.classList.toggle("ativa", ok);
      a.setAttribute("aria-selected", String(ok));
    });
    panes.forEach(p => p.classList.toggle("ativa", p.dataset.pane === nome));
  };
  abas.forEach(a => a.addEventListener("click", () => ativarAba(a.dataset.aba)));

  $("#voltar").addEventListener("click", () => { saltarBits("esq"); renderModulo(modulo); });
  void anterior; void seguinte;

  $("#btn-lab").addEventListener("click", () => {});

  // cronômetro compacto
  let prazo = 0;
  $("#tempo").onclick = () => {
    prazo = Date.now() + 180000;
    const bt = $("#tempo");
    bt.disabled = true;
    bt.classList.add("correndo");
    const tick = () => {
      const s = Math.max(0, Math.ceil((prazo - Date.now()) / 1000));
      const mm = String(Math.floor(s / 60)).padStart(2, "0");
      const ss = String(s % 60).padStart(2, "0");
      bt.textContent = s ? `⏱ ${mm}:${ss}` : "⏱ 00:00";
      if (!s) { clearInterval(cronometro); bt.classList.remove("correndo"); }
    };
    tick(); cronometro = setInterval(tick, 500);
  };

  // dicas em popover flutuante acima da dock (zero deslocamento / zero scroll)
  let dicasMostradas = Math.min(aula.dicas.length, progresso["dicas" + aula.id] || 0);
  let dicaAtiva = Math.max(0, dicasMostradas - 1);
  const chave = "dicas" + aula.id;
  const btnDica = $("#btn-dica");
  const slot = $("#dicas-slot");
  const tabs = $("#dicas-tabs");
  const textoDica = $("#dicas-texto");

  function renderDicas() {
    if (dicasMostradas === 0) { slot.hidden = true; return; }
    textoDica.textContent = decodificarEntidades(aula.dicas[dicaAtiva]);
    tabs.innerHTML = "";
    for (let i = 0; i < dicasMostradas; i++) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "dica-tab" + (i === dicaAtiva ? " ativa" : "");
      b.textContent = String(i + 1);
      b.setAttribute("aria-label", `Ver dica ${i + 1}`);
      b.addEventListener("click", () => { dicaAtiva = i; renderDicas(); });
      tabs.appendChild(b);
    }
  }
  function atualizarBotaoDica() {
    if (dicasMostradas >= aula.dicas.length) {
      btnDica.textContent = `💡 ${dicasMostradas}/${aula.dicas.length}`;
    } else if (!progresso[aula.id]) {
      btnDica.textContent = "💡 Dica (−1 pt)";
    } else {
      btnDica.textContent = `💡 Dica (${dicasMostradas}/${aula.dicas.length})`;
    }
  }
  if (dicasMostradas > 0) renderDicas();
  atualizarBotaoDica();

  $("#dica-fechar").addEventListener("click", () => { slot.hidden = true; });
  btnDica.onclick = () => {
    if (dicasMostradas < aula.dicas.length) {
      dicaAtiva = dicasMostradas;
      dicasMostradas++;
      if (!progresso[aula.id]) {
        progresso[chave] = dicasMostradas; salvar(progresso);
        const valEl = $("#valor");
        if (valEl) valEl.textContent = valorCanal(aula);
      }
      renderDicas();
      slot.hidden = false;
      atualizarBotaoDica();
    } else {
      slot.hidden = !slot.hidden;
    }
  };

  // validação da flag
  $("#form-flag").addEventListener("submit", ev => {
    ev.preventDefault();
    const valor = $("#campo-flag").value.trim();
    const retorno = $("#retorno");
    const dock = $("#aula-dock");
    if (valor === atob(aula.flag)) {
      const primeiraVez = !progresso[aula.id];
      clearInterval(cronometro);
      if (prazo > Date.now()) progresso["tempo" + aula.id] = true;
      const bt = $("#tempo");
      bt.disabled = true; bt.classList.remove("correndo");
      bt.textContent = prazo > Date.now() ? "✓ Tempo" : "✓ Feita";
      progresso[aula.id] = true; salvar(progresso); Central.bip(); atualizarRodape();
      atualizarBotaoDica();
      slot.hidden = true;
      dock.classList.remove("erro");
      dock.classList.add("ok");
      $("#selo-pts").textContent = "✓ Concluída";
      $(".missao-painel").classList.add("concluida");

      // garante lição da atividade em texto limpo na aba Proteger
      const paneDefesa = $("#pane-defesa");
      if (paneDefesa && !paneDefesa.querySelector(".pane-licao")) {
        const licaoP = document.createElement("p");
        licaoP.className = "pane-licao";
        licaoP.innerHTML = "<strong>Lição da atividade:</strong> ";
        licaoP.append(capitalizar(aula.defesa));
        paneDefesa.appendChild(licaoP);
      }

      retorno.className = "dock-retorno certo";
      retorno.textContent = primeiraVez ? `✓ Flag correta! +${valorCanal(aula)} pts` : "✓ Flag correta!";
      const proxima = atual();
      const btn = $("#proximo-canal");
      btn.textContent = proxima ? `Próximo: ${canal(proxima)} →` : "Concluídos →";
      btn.classList.add("visivel");
      btn.onclick = () => {
        if (primeiraVez && proxima) recemSintonizada = proxima.id;
        saltarBits("centro");
        renderModulo(proxima ? MODULOS.find(m => m.id === proxima.modulo) : modulo);
      };
      btn.focus();
    } else {
      dock.classList.remove("erro"); void dock.offsetWidth;
      dock.classList.add("erro");
      retorno.className = "dock-retorno erro";
      retorno.textContent = "Flag incorreta — confira OKAMI{...}";
    }
  });
}

const abrirPainel = ev => Central.abrir(progresso, feitas(), pontos(), dados => {
  progresso = dados; salvar(progresso); recemSintonizada = null; paginaModulos = 0; renderSelecao();
}, ev.currentTarget);
const smBtn = $("#stat-modulos"), saBtn = $("#stat-aulas");
if (smBtn) smBtn.addEventListener("click", abrirPainel);
if (saBtn) saBtn.addEventListener("click", abrirPainel);
$(".marca-letreiro").addEventListener("click", ev => {
  ev.preventDefault();
  paginaModulos = 0;
  saltarBits("centro");
  renderSelecao();
});
if (Central.config.quieto) renderSelecao(); else renderAbertura();
})();
