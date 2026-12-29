// Academia F12 — parede de terminais: lição futura é chiado; concluir
// uma lição sintoniza a próxima tela. A missão acontece no site
// espantalho (outra aba); aqui só se aprende, valida e sintoniza.
import { MODULOS } from "./modulos.js";
import { AULAS } from "./registro.js";
import { carregar, salvar, limpar } from "./estado.js";
import { ligarChiado, desligarChiado } from "./chiado.js";
import { ligarAmbiente, desligarAmbiente } from "./ambiente.js";

let progresso = carregar();
let recemSintonizada = null; // id da aula que acabou de sair do chiado

const $ = s => document.querySelector(s);
const feitas = () => AULAS.filter(a => progresso[a.id]).length;
const pontos = () => AULAS.filter(a => progresso[a.id]).reduce((s, a) => s + a.pontos, 0);
const atual = () => AULAS.find(a => !progresso[a.id]) || null;
const canal = a => "CH-" + a.id.slice(1).padStart(2, "0");
const moduloCurto = a =>
  (MODULOS.find(m => m.id === a.modulo)?.titulo || "").split("·")[0].trim();

function estadoDe(aula) {
  if (progresso[aula.id]) return "concluida";
  if (atual()?.id === aula.id) return "atual";
  return "bloqueado";
}

function renderPlacar() {
  $("#pontos").textContent = pontos();
  $("#feitas").textContent = `${feitas()}/${AULAS.length}`;
}

/* ---------- parede de terminais ---------- */
function terminalHTML(aula) {
  const estado = estadoDe(aula);
  const sintonizando = aula.id === recemSintonizada ? " sintonizando" : "";
  if (estado === "bloqueado") {
    return `
    <div class="terminal bloqueado" role="img"
         aria-label="${canal(aula)}: lição ainda fora do ar. Conclua a anterior para sintonizar.">
      <div class="tela">
        <canvas class="chiado" width="112" height="84" aria-hidden="true"></canvas>
        <span class="canal">${canal(aula)}</span>
        <span class="estado">fora do ar</span>
        <span class="sem-sinal">SEM SINAL</span>
      </div>
      <div class="base"><span class="led"></span>terminal ${aula.id.slice(1)}
        <span class="pontos">${aula.pontos} pts</span></div>
    </div>`;
  }
  const rotulo = estado === "concluida" ? "✓ sinal limpo" : "● no ar";
  const acao = estado === "concluida" ? "rever a aula →" : "abrir a aula →";
  return `
  <button type="button" class="terminal ${estado}${sintonizando}" data-aula="${aula.id}"
          aria-label="${canal(aula)}: ${aula.titulo} (${estado === "concluida" ? "concluída" : "lição atual"})">
    <span class="tela">
      ${sintonizando ? '<canvas class="chiado" width="112" height="84" aria-hidden="true"></canvas>' : ""}
      <span class="canal">${canal(aula)}</span>
      <span class="estado">${rotulo}</span>
      <span class="conteudo-tela">
        <span class="modulo">${moduloCurto(aula)}</span>
        <span class="tema">${aula.titulo}</span>
        <span class="acao">${acao}</span>
      </span>
    </span>
    <span class="base"><span class="led"></span>terminal ${aula.id.slice(1)}
      <span class="pontos">${aula.pontos} pts</span></span>
  </button>`;
}

function renderParede() {
  document.body.className = "vista-parede";
  const resta = AULAS.length - feitas();
  $("#app").innerHTML = `
  <canvas id="ambiente" aria-hidden="true"></canvas>
  <section class="parede">
    <div class="parede-cabeca">
      <div>
        <h1>Parede de canais</h1>
        <p>Cada terminal é uma lição. As telas em chiado ainda estão fora do ar —
           conclua a lição no ar e a próxima sintoniza, revelando o tema.</p>
      </div>
      <span class="sinal">${resta === 0 ? "todos os canais no ar ✓" : `${feitas()} de ${AULAS.length} canais sintonizados`}</span>
    </div>
    <div class="grade-terminais">${MODULOS.map(m => `
      <section class="bloco-modulo">
        <h2 class="bloco-modulo-titulo">${m.titulo}</h2>
        <div class="bloco-modulo-grade">
          ${AULAS.filter(a => a.modulo === m.id).map(terminalHTML).join("")}
        </div>
      </section>`).join("")}</div>
  </section>`;

  ligarChiado(document.querySelectorAll("canvas.chiado"));
  ligarAmbiente($("#ambiente"));
  document.querySelectorAll("[data-aula]").forEach(b =>
    b.addEventListener("click", () =>
      renderAula(AULAS.find(a => a.id === b.dataset.aula))));
  if (recemSintonizada) {
    const alvo = document.querySelector(`[data-aula="${recemSintonizada}"]`);
    alvo?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    recemSintonizada = null;
  }
  renderPlacar();
}

/* ---------- vista da aula ---------- */
function renderAula(aula) {
  desligarChiado(); desligarAmbiente();
  document.body.className = "vista-aula";
  const feita = !!progresso[aula.id];
  const modulo = MODULOS.find(m => m.id === aula.modulo);
  $("#app").innerHTML = `
  <div class="aula-pagina">
    <button type="button" class="voltar" id="voltar">← voltar à parede de canais</button>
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
  renderPlacar();

  $("#voltar").addEventListener("click", renderParede);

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
        : "📺 Voltar à parede — todos os canais no ar";
      btn.classList.add("visivel");
      btn.onclick = () => {
        if (primeiraVez && proxima) recemSintonizada = proxima.id;
        renderParede();
      };
      btn.focus();
    } else {
      retorno.className = "retorno erro";
      retorno.textContent = "Não é essa. Confira a flag no site espantalho e tente de novo — dica não custa ponto.";
    }
  });
}

$("#resetar").addEventListener("click", () => {
  limpar(); progresso = {}; recemSintonizada = null; renderParede();
});
renderParede();
