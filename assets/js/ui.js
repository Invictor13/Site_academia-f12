// Academia F12 — interface: cabeçalho de modos, trilha e cartão da missão
import { MODOS } from "./modos.js";
import { MISSOES } from "./missoes/registro.js";
import { estado } from "./estado.js";

const $ = (s) => document.querySelector(s);
let modoAtual = MODOS[0].id;
let missaoAtual = null;

const doModo = (modoId) => MISSOES.filter((m) => m.modo === modoId);

function placar() {
  const feitas = MISSOES.filter((m) => estado.feita(m.id));
  $("#pontos").textContent = feitas.reduce((s, m) => s + m.pontos, 0);
  $("#feitas").textContent = feitas.length + "/" + MISSOES.length;
}

function renderModos() {
  $("#modos").innerHTML = MODOS.map((modo) => {
    const lista = doModo(modo.id);
    const feitas = lista.filter((m) => estado.feita(m.id)).length;
    return `<button type="button" class="modo-btn${modo.id === modoAtual ? " ativo" : ""}" data-modo="${modo.id}">
      ${modo.rotulo}<span class="modo-progresso">${feitas}/${lista.length}</span></button>`;
  }).join("");
  document.querySelectorAll(".modo-btn").forEach((b) =>
    b.addEventListener("click", () => abrirModo(b.dataset.modo)));
}

function renderTrilha() {
  const modo = MODOS.find((m) => m.id === modoAtual);
  $("#modo-titulo").textContent = modo.titulo;
  $("#modo-descricao").textContent = modo.descricao;
  $("#lista-missoes").innerHTML = doModo(modoAtual).map((m) => `
    <li><button type="button" class="item-missao${estado.feita(m.id) ? " feita" : ""}${missaoAtual?.id === m.id ? " ativa" : ""}" data-missao="${m.id}">
      <span class="numero">${estado.feita(m.id) ? "✓" : m.numero}</span>
      <span class="item-texto">
        <span class="item-titulo">${m.titulo}</span>
        <span class="item-meta">${m.aba} · ${m.pontos} pts</span>
      </span>
    </button></li>`).join("");
  document.querySelectorAll(".item-missao").forEach((b) =>
    b.addEventListener("click", () => abrirMissao(MISSOES.find((m) => m.id === b.dataset.missao))));
}

function concluir(missao) {
  const nova = estado.concluir(missao.id);
  placar(); renderModos(); renderTrilha();
  const cartao = $("#cartao");
  if (!cartao.querySelector(".selo")) {
    cartao.querySelector(".meta").insertAdjacentHTML("beforeend", '<span class="selo">✓ concluída</span>');
  }
  cartao.querySelector(".feedback").innerHTML =
    `<span class="ok">🏴 Flag capturada! ${nova ? "+" + missao.pontos + " pontos." : ""}</span>`;
  cartao.querySelector(".explicacao").hidden = false;
  const idx = MISSOES.indexOf(missao);
  const proxima = MISSOES[idx + 1];
  if (proxima && !cartao.querySelector(".proxima")) {
    cartao.insertAdjacentHTML("beforeend",
      `<div class="proxima"><button type="button" class="btn" id="btn-proxima">Próxima missão →</button></div>`);
    $("#btn-proxima").addEventListener("click", () => abrirMissao(proxima));
  }
}

function abrirMissao(missao) {
  missaoAtual = missao;
  if (missao.modo !== modoAtual) { modoAtual = missao.modo; renderModos(); }
  renderTrilha();
  const feita = estado.feita(missao.id);
  $("#cartao").innerHTML = `
    <p class="meta"><span class="aba">${missao.aba}</span><span>${missao.pontos} pontos</span>
      ${feita ? '<span class="selo">✓ concluída</span>' : ""}</p>
    <h3>${missao.numero} · ${missao.titulo}</h3>
    <p class="enunciado">${missao.enunciado}</p>
    ${missao.bancada ? `<div class="bancada">${missao.bancada}</div>` : ""}
    ${missao.auto ? "" : `<div class="linha">
        <input type="text" id="entrada-flag" placeholder="OKAMI{...}" aria-label="Cole a flag" autocomplete="off">
        <button type="button" class="btn" id="btn-validar">Validar flag</button>
      </div>`}
    <div class="linha"><button type="button" class="btn secundario" id="btn-dica">Pedir dica</button></div>
    <ol class="dicas" id="dicas"></ol>
    <p class="feedback" id="feedback"></p>
    <div class="explicacao" ${feita ? "" : "hidden"}>
      <h4>O que você aprendeu</h4><p>${missao.explicacao}</p>
    </div>`;
  $("#cartao").scrollTop = 0;

  let dica = 0;
  $("#btn-dica").addEventListener("click", (e) => {
    if (dica < missao.dicas.length) {
      const li = document.createElement("li");
      li.textContent = missao.dicas[dica++];
      $("#dicas").appendChild(li);
      if (dica === missao.dicas.length) e.target.textContent = "Sem mais dicas — você consegue!";
    }
  });

  if (!missao.auto) {
    const validar = () => {
      if ($("#entrada-flag").value.trim() === atob(missao.flag)) concluir(missao);
      else $("#feedback").innerHTML =
        '<span class="erro">Flag incorreta. Confira maiúsculas e as chaves OKAMI{...}.</span>';
    };
    $("#btn-validar").addEventListener("click", validar);
    $("#entrada-flag").addEventListener("keydown", (e) => { if (e.key === "Enter") validar(); });
  }

  missao.montar?.($("#cartao"), () => concluir(missao));
}

function abrirModo(modoId) {
  modoAtual = modoId;
  renderModos();
  const lista = doModo(modoId);
  abrirMissao(lista.find((m) => !estado.feita(m.id)) || lista[0]);
}

export function iniciarUI() {
  placar();
  abrirModo(modoAtual);
  $("#marca").addEventListener("click", (e) => { e.preventDefault(); abrirModo(MODOS[0].id); });
  $("#resetar").addEventListener("click", () => {
    estado.resetar();
    document.cookie = "role=user; path=/; max-age=86400";
    location.reload();
  });
}
