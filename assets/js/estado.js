// Academia F12 — estado/progresso (localStorage do aluno)
const CHAVE = "academia-f12-progresso";

let progresso = {};
try { progresso = JSON.parse(localStorage.getItem(CHAVE) || "{}"); } catch (e) { progresso = {}; }

export const estado = {
  feita: (id) => !!progresso[id],
  concluir(id) {
    if (progresso[id]) return false;
    progresso[id] = true;
    localStorage.setItem(CHAVE, JSON.stringify(progresso));
    return true;
  },
  resetar() {
    progresso = {};
    localStorage.setItem(CHAVE, "{}");
  },
};
