// Aula + atividade a08 — edite aqui; a academia renderiza sozinha.
const a08 = {
  "id": "a08",
  "modulo": "rede",
  "titulo": "A rede conta tudo",
  "alvo": "alvo/dados.html",
  "flag": "T0tBTUl7YV9yZWRlX2NvbnRhX3R1ZG99",
  "pontos": 20,
  "aula": "<p>Quando você clica num botão e a página \"pensa\", ela fez uma <strong>requisição</strong>: pediu dados a um servidor e recebeu uma resposta. A aba <strong>Network</strong> do F12 grava cada uma dessas conversas — endereço, método, status, o que foi enviado e <strong>tudo que voltou</strong>, inclusive o que a tela nunca mostra.</p>\n<p>É aqui que se diagnostica \"o botão não funciona\": status <code>404</code> é endereço errado, <code>500</code> é erro no servidor, <code>401/403</code> é permissão. E é aqui que o atacante lê a API que a página chama, com todos os dados que ela recebe.</p>\n<div class=\"destaque\"><strong>Como ler:</strong> F12 → Network → clique no botão da página → clique na requisição que aparece → aba <strong>Response</strong> mostra o que voltou.</div>\n<div class=\"defesa\"><strong>Como se proteger:</strong> a API só pode devolver o que aquele usuário pode ver, com autenticação e autorização conferidas no servidor a cada chamada.</div>",
  "enunciado": "A página espantalho busca dados num servidor. Leia a resposta na aba Network, ache a flag e observe também a requisição que quebra.",
  "dicas": [
    "Abra a Network antes de clicar no botão.",
    "Clique na requisição e abra a aba Response.",
    "A flag está no JSON que voltou. A requisição quebrada retorna 404."
  ],
  "defesa": "A resposta da API é legível por quem visita. Defesa: autorização no servidor e só os dados necessários na resposta."
};

if (location.protocol === 'file:') {
  a08.aula = '<p>Em um site, a aba Network mostra requisições e respostas HTTP. Aqui o navegador abre um arquivo JSON local com mais dados do que a previsão exibe. Não há servidor HTTP, então o erro 404 é simulado.</p>';
  a08.enunciado = 'Abra Network → All, atualize a previsão e procure a flag em dados.json. Depois veja o erro simulado na previsão de amanhã.';
  a08.dicas = ['Abra Network antes de atualizar a previsão.', 'Selecione dados.json e veja Response.', 'Se o navegador não exibir a resposta, use o link abaixo dos botões.'];
}
