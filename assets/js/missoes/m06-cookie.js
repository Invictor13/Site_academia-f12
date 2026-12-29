// Missão 06 — Vire admin pelo cookie (modo: admin)
// Flag de validação em Base64: não é segurança, é só não entregar num Ctrl+F (Missão 10 explica).
export default {
  "id": "m6",
  "modo": "admin",
  "numero": "06",
  "titulo": "Vire admin pelo cookie",
  "aba": "Application › Cookies",
  "pontos": 20,
  "auto": true,
  "flag": "T0tBTUl7bnVuY2FfY29uZmllX25vX2NsaWVudGV9",
  "enunciado": "Esta página plantou um cookie dizendo quem você é: role=user. Mude para admin e verifique seu acesso.",
  "dicas": [
    "F12 › Application › Cookies › este site.",
    "Ache o cookie role e troque o valor user por admin.",
    "Clique em Verificar meu acesso."
  ],
  "explicacao": "Cookie mora no computador do visitante — ele edita o que quiser. Defesa: permissão se confere no servidor, com sessão assinada/validada lá. Cookie pode guardar preferência, nunca autoridade.",
  "bancada": "<div class=\"linha\"><button id=\"verificar-m6\" type=\"button\" class=\"btn secundario\">Verificar meu acesso</button><span id=\"acesso-m6\"></span></div>"
,
  montar(raiz, concluir) {
    raiz.querySelector("#verificar-m6").addEventListener("click", () => {
      const role = (document.cookie.match(/(?:^|; )role=([^;]*)/) || [])[1];
      const saida = raiz.querySelector("#acesso-m6");
      if (role === "admin") { saida.innerHTML = '<span class="ok">Bem-vindo, admin. 👑</span>'; concluir(); }
      else saida.innerHTML = '<span class="erro">Acesso negado: você é "' + (role || "ninguém") + '".</span>';
    });
  }
};
