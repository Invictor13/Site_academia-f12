// Registro de aulas — aula nova: crie assets/js/aulas/aNN.js e adicione aqui.
const AULAS = [a01, a02, a03, a04, a05, a06, a07, a08, a09, a10];

const blocos = [
  [11,"vitrine","Loja e banco","Preços, saldo, CSS e metadados inspecionados no DOM."],
  [16,"depurar","Depuração","Console, tabelas, breakpoints, eventos e pilha de chamadas."],
  [21,"protocolos","HTTP e TLS","Rotas, conexões seguras, certificados e respostas HTTP."],
  [27,"politicas","Políticas web","Origens, CORS, CSP, atributos de cookie e cache."],
  [33,"dados","Sessões e APIs","Session Storage, IndexedDB, autenticação e permissões."],
  [39,"privacidade","Privacidade","Minimização, telemetria, retenção e exposição de dados."],
  [45,"incidente","Investigação final","Conciliação completa de um incidente simulado."]
];
for (const [,id,nome,descricao] of blocos) {
  MODULOS.push({id,titulo:"Módulo " + (MODULOS.length+1) + " · " + nome,descricao});
}
OFICINAS.forEach(([tipo,titulo,conceito,tarefa,,valor,pergunta,certa],i)=>{
  const n = i+11;
  const bloco = blocos.filter(([inicio])=>inicio<=n).pop();
  const fim = n===50 || blocos.some(([inicio])=>inicio===n+1);
  const instrumento = {
    registro:"Leia o registro simulado linha por linha.",
    rota:"Clique nas etapas do mapa para ver a função de cada componente.",
    pausa:"Abra Sources antes de iniciar. Verifique se os breakpoints estão ativos.",
    banco:"Procure o banco na aba Application ou Armazenamento.",
    sessao:"Inspecione o armazenamento da aba do laboratório.",
    final:"O identificador está no painel claro. Use também o Console.",
    vitrine:"Dê dois cliques no texto do preço em Elements e confirme com Enter.",
    saldo:"Edite o texto em destaque no Elements e confirme com Enter."
  }[tipo] || (n<16?"Expanda os elementos da página no inspetor.":"Abra o Console antes de usar o botão. Remova filtros de mensagens.");
  AULAS.push({
    id:"a"+n,modulo:bloco[1],titulo,alvo:"alvo/oficina.html#"+n,
    flag:btoa(flagOficina(n)),pontos:fim?175:110,
    aula:"<p>"+conceito+"</p><div class='destaque'>"+(fim?"Missão de fechamento · ":"")+"Investigue a evidência e escolha uma medida de defesa para obter a flag.</div>",
    enunciado:tarefa,dicas:[instrumento,"A evidência esperada tem "+valor.length+" caracteres e começa com "+valor[0]+".", "Para decidir, pense nesta pergunta → "+pergunta],
    defesa:pergunta+" "+certa+"."
  });
});
