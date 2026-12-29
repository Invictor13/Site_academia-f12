// Academia F12 — modos de treino (categorias do cabeçalho)
// Para criar um modo novo: adicione aqui e aponte as missões com `modo: "id"`.
export const MODOS = [
  { id: "roube",   rotulo: "🕵️ Roube a informação", titulo: "Roube a informação",
    descricao: "O que a tela não mostra, mas o navegador recebeu. Caçe o que vazou." },
  { id: "altere",  rotulo: "✏️ Altere a página", titulo: "Altere a página",
    descricao: "Preço, foto e botão proibido: o DOM é seu — só na sua tela." },
  { id: "admin",   rotulo: "👑 Vire admin", titulo: "Vire admin",
    descricao: "Cookie mora na máquina do visitante. Nunca confie no cliente." },
  { id: "network", rotulo: "🌐 Network", titulo: "Network",
    descricao: "Tudo que a página busca passa pela rede — e você pode ler." },
  { id: "console", rotulo: "⌨️ Console", titulo: "Console",
    descricao: "JavaScript da página é público, executável e decodificável." },
];
