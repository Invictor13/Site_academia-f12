// Academia F12 — ponto de entrada (só orquestra; a lógica mora nos módulos)
// Estrutura: modos.js (categorias) · missoes/*.js (uma por arquivo) ·
// missoes/registro.js (ordem da trilha) · estado.js (progresso) · ui.js (tela)
import { iniciarUI } from "./ui.js";

// Plantas das missões (cookie da Missão 06 e token da Missão 07)
if (!document.cookie.includes("role=")) document.cookie = "role=user; path=/; max-age=86400";
localStorage.setItem("academia_token", atob("T0tBTUl7bG9jYWxzdG9yYWdlX25hb19lX2NvZnJlfQ=="));

// Função escondida da Missão 09
window.academia = {
  ajuda: function () { return "Tente chamar academia.segredo() — mas não conte para ninguém. 🤫"; },
  segredo: function () { return atob("T0tBTUl7Y29uc29sZV9lX3BvcnRhX2FiZXJ0YX0="); },
};
console.log("%cAcademia F12: curioso(a) por aqui? Digite academia.ajuda() e comece a Missão 09.",
  "color:#4ade80;font-size:14px");

iniciarUI();
