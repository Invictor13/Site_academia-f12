(() => {
"use strict";
// Botão flutuante para fechar a aba do laboratório espantalho e voltar à atividade.
if (document.getElementById("f12-voltar-atividade")) return;
const btn = document.createElement("button");
btn.id = "f12-voltar-atividade";
btn.type = "button";
btn.textContent = "← Voltar para a atividade";
btn.setAttribute("aria-label", "Fechar laboratório e voltar para a atividade");
Object.assign(btn.style, {
  position: "fixed",
  left: "14px",
  bottom: "12px",
  zIndex: "9999",
  display: "inline-flex",
  alignItems: "center",
  gap: "6px",
  padding: "7px 14px",
  borderRadius: "99px",
  border: "1px solid rgba(94,234,212,0.45)",
  background: "rgba(8,17,31,0.92)",
  color: "#d8fff8",
  fontFamily: '"JetBrains Mono", ui-monospace, "Segoe UI", system-ui, sans-serif',
  fontSize: "12px",
  fontWeight: "600",
  letterSpacing: "0.02em",
  cursor: "pointer",
  boxShadow: "0 6px 20px rgba(0,0,0,0.32)",
  backdropFilter: "blur(8px)",
  transition: "transform 160ms ease, background 160ms ease, border-color 160ms ease",
});
btn.addEventListener("mouseenter", () => {
  btn.style.background = "#10283d";
  btn.style.borderColor = "#5eead4";
  btn.style.transform = "translateY(-1px)";
});
btn.addEventListener("mouseleave", () => {
  btn.style.background = "rgba(8,17,31,0.92)";
  btn.style.borderColor = "rgba(94,234,212,0.45)";
  btn.style.transform = "none";
});
btn.addEventListener("click", () => {
  window.close();
  // Fallback caso o navegador impeça fechar uma aba não aberta via script.
  setTimeout(() => {
    if (!window.closed) {
      if (history.length > 1) history.back();
      else location.href = "../index.html";
    }
  }, 150);
});
document.body.appendChild(btn);
})();
