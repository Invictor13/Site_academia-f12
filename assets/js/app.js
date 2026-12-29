// Academia F12 — orquestra a trilha: módulos, aula, atividade e validação.
// A missão acontece no site espantalho (outra aba); aqui só se aprende e valida.
import { MODULOS } from "./modulos.js";
import { AULAS } from "./registro.js";
import { carregar, salvar, limpar } from "./estado.js";

let progresso = carregar();
let atual = AULAS.find(a => !progresso[a.id]) || AULAS[0];

const $ = s => document.querySelector(s);
const pontos = () => AULAS.filter(a => progresso[a.id]).reduce((s,a) => s + a.pontos, 0);

function renderTrilha(){
  $("#trilha").innerHTML = MODULOS.map(m => `
    <section class="modulo"><h3>${m.titulo}</h3><ol>
    ${AULAS.filter(a => a.modulo === m.id).map(a => `
      <li><button type="button" data-aula="${a.id}" class="${a.id===atual.id?"ativa":""}">
        <span class="num">${a.id.slice(1)}</span><span>${a.titulo}</span>
        ${progresso[a.id] ? '<span class="feito">✓</span>' : ""}
      </button></li>`).join("")}
    </ol></section>`).join("");
  document.querySelectorAll("[data-aula]").forEach(b =>
    b.addEventListener("click", () => { atual = AULAS.find(a => a.id === b.dataset.aula); render(); }));
}

function renderPlacar(){
  $("#pontos").textContent = pontos();
  $("#feitas").textContent = `${AULAS.filter(a=>progresso[a.id]).length}/${AULAS.length}`;
}

function renderAula(){
  const a = atual, feita = !!progresso[a.id];
  const modulo = MODULOS.find(m => m.id === a.modulo);
  $("#conteudo").innerHTML = `
  <article class="cartao">
    <p class="olho"><span class="etiqueta">${modulo.titulo}</span></p>
    <h1>${a.titulo}</h1>
    <div class="aula">${a.aula}</div>
  </article>
  <article class="cartao atividade ${feita?"concluida":""}">
    <h2>Atividade prática ${feita ? "· concluída ✓" : `· ${a.pontos} pontos`}</h2>
    <ol class="passos">
      <li>${a.enunciado}</li>
      <li>Abra o site espantalho em outra aba e trabalhe lá com o <kbd>F12</kbd>.</li>
      <li>Volte aqui e cole a flag <code>OKAMI{...}</code> para validar.</li>
    </ol>
    <a class="botao" href="${a.alvo}" target="_blank" rel="noopener">Abrir site espantalho ↗</a>
    <form class="resposta" id="form-flag">
      <input id="campo-flag" type="text" placeholder="OKAMI{...}" autocomplete="off"
             spellcheck="false" aria-label="Cole a flag encontrada">
      <button class="botao" type="submit">Validar flag</button>
      <button class="botao secundario" type="button" id="btn-dica">Pedir dica</button>
    </form>
    <p class="retorno" id="retorno" role="status"></p>
    <div class="dicas" id="dicas"></div>
    ${feita ? `<div class="aula" style="margin-top:14px"><div class="defesa"><strong>Lição da atividade:</strong> ${a.defesa}</div></div>` : ""}
  </article>`;

  let dicasMostradas = 0;
  $("#btn-dica").addEventListener("click", () => {
    if (dicasMostradas >= a.dicas.length) return;
    const d = document.createElement("p"); d.className = "dica";
    d.textContent = "💡 " + a.dicas[dicasMostradas++];
    $("#dicas").appendChild(d);
    if (dicasMostradas >= a.dicas.length) $("#btn-dica").disabled = true;
  });

  $("#form-flag").addEventListener("submit", ev => {
    ev.preventDefault();
    const valor = $("#campo-flag").value.trim();
    const retorno = $("#retorno");
    if (valor === atob(a.flag)) {
      if (!progresso[a.id]) { progresso[a.id] = true; salvar(progresso); }
      retorno.className = "retorno certo";
      retorno.textContent = `Flag correta! +${a.pontos} pontos. ${a.defesa}`;
      renderTrilha(); renderPlacar();
      setTimeout(renderAula, 1600);
    } else {
      retorno.className = "retorno erro";
      retorno.textContent = "Não é essa. Confira a flag no site espantalho e tente de novo — dica não custa ponto.";
    }
  });
}

function render(){ renderTrilha(); renderPlacar(); renderAula(); }
$("#resetar").addEventListener("click", () => { limpar(); progresso = {}; atual = AULAS[0]; render(); });
render();
