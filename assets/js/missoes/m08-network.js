// Missão 08 — A rede conta tudo (modo: network)
// Flag de validação em Base64: não é segurança, é só não entregar num Ctrl+F (Missão 10 explica).
export default {
  "id": "m8",
  "modo": "network",
  "numero": "08",
  "titulo": "A rede conta tudo",
  "aba": "Network",
  "pontos": 20,
  "auto": false,
  "flag": "T0tBTUl7YV9yZWRlX2NvbnRhX3R1ZG99",
  "enunciado": "Clique no botão e observe a aba Network: a resposta da requisição traz uma flag que a tela nunca mostra. Depois, dispare a requisição quebrada e anote o status dela.",
  "dicas": [
    "Abra a aba Network antes de clicar, e filtre por Fetch/XHR.",
    "Clique em Buscar dados, selecione a requisição dados.json e leia a aba Response.",
    "A requisição quebrada retorna o status clássico de 'não encontrado'."
  ],
  "explicacao": "Tudo que a página busca, você pode ler na Network — inclusive API 'escondida'. Defesa: API precisa de autenticação e autorização no servidor; esconder o endereço não é segurança. E saber ler status (200, 404, 500) é meio diagnóstico de suporte.",
  "bancada": "<div class=\"linha\"><button id=\"buscar-m8\" type=\"button\" class=\"btn secundario\">Buscar dados</button><button id=\"quebrar-m8\" type=\"button\" class=\"btn secundario\">Disparar requisição quebrada</button></div><p id=\"resposta-m8\" class=\"feedback\"></p>"
,
  montar(raiz, concluir) {
    const resposta = raiz.querySelector("#resposta-m8");
    raiz.querySelector("#buscar-m8").addEventListener("click", async () => {
      const r = await fetch("assets/dados.json");
      const dados = await r.json();
      resposta.textContent = "A tela só mostra isto: dados recebidos ✓. O conteúdo completo está na aba Network, na resposta de dados.json.";
      console.log("Resposta recebida (veja também na Network):", dados);
    });
    raiz.querySelector("#quebrar-m8").addEventListener("click", async () => {
      const r = await fetch("assets/nao-existe.json");
      resposta.textContent = "Requisição quebrada disparada. Na Network, o status dela foi " + r.status + " — esse número é o diagnóstico.";
    });
  }
};
