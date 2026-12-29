// Academia F12 — fluxo: abertura (tela sintonizando) → seleção de
// módulo → parede de terminais do módulo → aula. Lição futura é
// chiado; concluir sintoniza a próxima. A missão acontece no site
// espantalho (outra aba); aqui só se aprende, valida e sintoniza.
import { MODULOS } from "./modulos.js";
import { AULAS } from "./registro.js";
import { carregar, salvar, limpar } from "./estado.js";
import { ligarChiado, desligarChiado } from "./chiado.js";
import { ligarAmbiente, desligarAmbiente } from "./ambiente.js";
import { tocarAbertura } from "./abertura.js";

let progresso = carregar();
let recemSintonizada = null; // id da aula que acabou de sair do chiado
let moduloAberto = null;

const $ = s => document.querySelector(s);
const feitas = () => AULAS.filter(a => progresso[a.id]).length;
const pontos = () => AULAS.filter(a => progresso[a.id]).reduce((s, a) => s + a.pontos, 0);
const atual = () => AULAS.find(a => !progresso[a.id]) || null;
const canal = a => "CH-" + a.id.slice(1).padStart(2, "0");
const aulasDo = m => AULAS.filter(a => a.modulo === m.id);
const nomeModulo = m => m.titulo.replace(/^Módulo \d+ · /, "");
const numeroModulo = m => String(MODULOS.indexOf(m) + 1).padStart(2, "0");

function estadoDe(aula) {
  if (progresso[aula.id]) return "concluida";
  if (atual()?.id === aula.id) return "atual";
  return "bloqueado";
}
// módulo acessível quando alguma lição dele já sintonizou
const moduloLiberado = m => aulasDo(m).some(a => estadoDe(a) !== "bloqueado");
const moduloFeito = m => aulasDo(m).every(a => progresso[a.id]);

function renderPlacar() {
  $("#pontos").textContent = pontos();
  $("#feitas").textContent = `${feitas()}/${AULAS.length}`;
}
function mostrarOSD(texto) {
  const osd = $("#osd"); if (!osd) return;
  osd.textContent = texto;
  osd.classList.remove("visivel"); void osd.offsetWidth;
  osd.classList.add("visivel");
}
function vista(classe) {
  desligarChiado(); desligarAmbiente();
  document.body.className = classe;
  renderPlacar();
}

/* ---------- abertura: a tela inteira sintonizando ---------- */
function renderAbertura() {
  vista("vista-abertura");
  $("#app").innerHTML = `
  <div class="abertura" role="img" aria-label="Academia F12 sintonizando">
    <canvas id="chiado-abertura" aria-hidden="true"></canvas>
    <div class="abertura-marca" id="abertura-marca">
      <span class="abertura-emblema" aria-hidden="true">&lt;/&gt;</span>
      <span class="abertura-nome">Academia F12</span>
    </div>
  </div>`;
  tocarAbertura($("#chiado-abertura"), $("#abertura-marca"), renderSelecao);
}

/* ---------- seleção de módulo: opções mínimas, telas grandes ---------- */
function moduloHTML(m) {
  const aulas = aulasDo(m);
  const feitasM = aulas.filter(a => progresso[a.id]).length;
  const liberado = moduloLiberado(m);
  const feito = moduloFeito(m);
  const estado = feito ? "concluida" : liberado ? "atual" : "bloqueado";
  const conteudo = `
    <span class="tela">
      ${liberado ? "" : '<canvas class="chiado" width="112" height="84" aria-hidden="true"></canvas>'}
      <span class="canal">MÓDULO ${numeroModulo(m)}</span>
      ${feito ? '<span class="selo" aria-hidden="true">✓</span>' : ""}
      <span class="conteudo-tela">
        <span class="tema">${nomeModulo(m)}</span>
        <span class="progresso" aria-hidden="true">${aulas.map(a =>
          `<i class="${progresso[a.id] ? "on" : ""}"></i>`).join("")}</span>
      </span>
    </span>
    <span class="base"><span class="led"></span></span>`;
  if (!liberado) {
    return `<div class="terminal modulo-tela bloqueado" role="img"
      aria-label="Módulo ${numeroModulo(m)} ainda fora do ar">${conteudo}</div>`;
  }
  return `<button type="button" class="terminal modulo-tela ${estado}" data-modulo="${m.id}"
    aria-label="Módulo ${numeroModulo(m)}: ${nomeModulo(m)}, ${feitasM} de ${aulas.length} lições concluídas">${conteudo}</button>`;
}

function renderSelecao() {
  vista("vista-parede vista-selecao");
  moduloAberto = null;
  $("#app").innerHTML = `
  <canvas id="ambiente" aria-hidden="true"></canvas>
  <section class="selecao">
    <div class="grade-modulos-tela">${MODULOS.map(moduloHTML).join("")}</div>
  </section>`;
  ligarChiado(document.querySelectorAll("canvas.chiado"));
  ligarAmbiente($("#ambiente"));
  mostrarOSD("AV1 · MÓDULOS");
  document.title = "Academia F12 — módulos";
  document.querySelectorAll("[data-modulo]").forEach(b =>
    b.addEventListener("click", () =>
      renderModulo(MODULOS.find(m => m.id === b.dataset.modulo))));
}

/* ---------- parede do módulo: as telas são o destaque ---------- */
function terminalHTML(aula) {
  const estado = estadoDe(aula);
  const sintonizando = aula.id === recemSintonizada ? " sintonizando" : "";
  if (estado === "bloqueado") {
    return `
    <div class="terminal bloqueado" role="img"
         aria-label="${canal(aula)}: lição ainda fora do ar">
      <div class="tela">
        <canvas class="chiado" width="112" height="84" aria-hidden="true"></canvas>
        <span class="canal">${canal(aula)}</span>
      </div>
      <div class="base"><span class="led"></span></div>
    </div>`;
  }
  return `
  <button type="button" class="terminal ${estado}${sintonizando}" data-aula="${aula.id}"
          aria-label="${canal(aula)}: ${aula.titulo} (${estado === "concluida" ? "concluída" : "lição atual"})">
    <span class="tela">
      ${sintonizando ? '<canvas class="chiado" width="112" height="84" aria-hidden="true"></canvas>' : ""}
      <span class="canal">${canal(aula)}</span>
      ${estado === "concluida" ? '<span class="selo" aria-hidden="true">✓</span>' : '<span class="selo no-ar" aria-hidden="true">●</span>'}
      <span class="conteudo-tela"><span class="tema">${aula.titulo}</span></span>
    </span>
    <span class="base"><span class="led"></span></span>
  </button>`;
}

function renderModulo(modulo) {
  vista("vista-parede vista-modulo");
  moduloAberto = modulo;
  const aulas = aulasDo(modulo);
  $("#app").innerHTML = `
  <canvas id="ambiente" aria-hidden="true"></canvas>
  <section class="parede">
    <div class="parede-topo">
      <button type="button" class="tecla-canal" id="voltar-modulos" aria-label="Voltar à seleção de módulos"><span class="led-tecla" aria-hidden="true"></span>◀ CH − MÓDULOS</button>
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
  $("#voltar-modulos").addEventListener("click", renderSelecao);
  document.querySelectorAll("[data-aula]").forEach(b =>
    b.addEventListener("click", () =>
      renderAula(AULAS.find(a => a.id === b.dataset.aula))));
  recemSintonizada = null;
}

/* ---------- vista da aula ---------- */
function renderAula(aula) {
  vista("vista-aula");
  const feita = !!progresso[aula.id];
  const modulo = MODULOS.find(m => m.id === aula.modulo);
  moduloAberto = modulo;
  $("#app").innerHTML = `
  <div class="aula-pagina">
    <button type="button" class="voltar tecla-canal" id="voltar" aria-label="Voltar à parede do módulo"><span class="led-tecla" aria-hidden="true"></span>◀ CH − MÓDULO ${numeroModulo(modulo)}</button>
    <article class="cartao">
      <p class="olho"><span class="etiqueta">${canal(aula)} · ${modulo.titulo}</span></p>
      <h1>${aula.titulo}</h1>
      <div class="aula">${aula.aula}</div>
    </article>
    <article class="cartao atividade ${feita ? "concluida" : ""}">
      <h2>Atividade prática ${feita ? "· concluída ✓" : `· ${aula.pontos} pontos`}</h2>
      <ol class="passos">
        <li>${aula.enunciado}</li>
        <li>Abra o site espantalho em outra aba e trabalhe lá com o <kbd>F12</kbd>.</li>
        <li>Volte aqui e cole a flag <code>OKAMI{...}</code> para validar.</li>
      </ol>
      <a class="botao" href="${aula.alvo}" target="_blank" rel="noopener">Abrir site espantalho ↗</a>
      <form class="resposta" id="form-flag">
        <input id="campo-flag" type="text" placeholder="OKAMI{...}" autocomplete="off"
               spellcheck="false" aria-label="Cole a flag encontrada">
        <button class="botao" type="submit">Validar flag</button>
        <button class="botao secundario" type="button" id="btn-dica">Pedir dica</button>
      </form>
      <p class="retorno" id="retorno" role="status"></p>
      <div class="dicas" id="dicas"></div>
      ${feita ? `<div class="aula" style="margin-top:14px"><div class="defesa"><strong>Lição da atividade:</strong> ${aula.defesa}</div></div>` : ""}
      <button type="button" class="botao proximo-canal" id="proximo-canal"></button>
    </article>
  </div>`;
  window.scrollTo(0, 0);
  mostrarOSD(canal(aula));
  document.title = `${canal(aula)} · ${aula.titulo} — Academia F12`;

  $("#voltar").addEventListener("click", () => renderModulo(modulo));

  let dicasMostradas = 0;
  $("#btn-dica").addEventListener("click", () => {
    if (dicasMostradas >= aula.dicas.length) return;
    const d = document.createElement("p"); d.className = "dica";
    d.textContent = "💡 " + aula.dicas[dicasMostradas++];
    $("#dicas").appendChild(d);
    if (dicasMostradas >= aula.dicas.length) $("#btn-dica").disabled = true;
  });

  $("#form-flag").addEventListener("submit", ev => {
    ev.preventDefault();
    const valor = $("#campo-flag").value.trim();
    const retorno = $("#retorno");
    if (valor === atob(aula.flag)) {
      const primeiraVez = !progresso[aula.id];
      if (primeiraVez) { progresso[aula.id] = true; salvar(progresso); }
      const proxima = atual();
      retorno.className = "retorno certo";
      retorno.textContent = primeiraVez
        ? `Flag correta! +${aula.pontos} pontos. ${aula.defesa}`
        : `Flag correta — canal já sintonizado. ${aula.defesa}`;
      renderPlacar();
      const btn = $("#proximo-canal");
      btn.textContent = proxima
        ? `📺 Sintonizar o próximo canal: ${canal(proxima)}`
        : "📺 Voltar — todos os canais no ar";
      btn.classList.add("visivel");
      btn.onclick = () => {
        if (primeiraVez && proxima) recemSintonizada = proxima.id;
        // próxima pode estar em outro módulo: abre a parede dele
        renderModulo(proxima ? MODULOS.find(m => m.id === proxima.modulo) : modulo);
      };
      btn.focus();
    } else {
      retorno.className = "retorno erro";
      retorno.textContent = "Não é essa. Confira a flag no site espantalho e tente de novo — dica não custa ponto.";
    }
  });
}

$("#resetar").addEventListener("click", () => {
  limpar(); progresso = {}; recemSintonizada = null; renderSelecao();
});
$(".marca").addEventListener("click", ev => { ev.preventDefault(); renderSelecao(); });
// relógio OSD do cabeçalho
const relogio = $("#relogio");
const ticTac = () => { if (relogio) relogio.textContent =
  new Date().toLocaleTimeString("pt-BR", { hour12: false }); };
ticTac(); setInterval(ticTac, 1000);
renderAbertura();
