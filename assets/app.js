// Academia F12 — motor das missões (site estático, validação no cliente)
// Nota para quem está lendo o código: as flags de validação estão em Base64
// aqui embaixo. Isso NÃO é segurança — é só para não entregar a resposta num
// Ctrl+F. Você vai entender o porquê na Missão 10. 😉

const MISSOES = [
 { id:"m1", titulo:"01 · A flag no comentário", aba:"Elements / Ctrl+U", pontos:10,
   flag:"T0tBTUl7Y29tZW50YXJpb19uYW9fZV9lc2NvbmRlcmlqb30=",
   enunciado:"Desenvolvedores esquecem coisas em comentários HTML. Encontre a flag escondida num comentário desta página e cole abaixo.",
   dicas:["Aperte Ctrl+U para ver o código-fonte original da página.","Ctrl+F e procure por <!-- (início de comentário HTML).","A flag tem o formato OKAMI{...} e está perto do topo do código."],
   explicacao:"Comentário HTML não aparece na tela, mas viaja no código para todo visitante. Defesa: nunca deixe senha, chave ou dado sensível em comentário — e revise o que vai para produção." },
 { id:"m2", titulo:"02 · Edite o preço", aba:"Elements", pontos:10, auto:true,
   flag:"T0tBTUl7cHJlY29fZWRpdGFkb19uYW9fZV9wcmVjb19yZWFsfQ==",
   enunciado:"Abaixo está uma moto à venda. Usando o Elements, edite o preço exibido para R$ 1. A página percebe a alteração sozinha.",
   bancada:'<div>🏍️ Yamaha R3 — seminova, perfeita</div><div class="preco" id="preco-m2">R$ 34.190</div>',
   dicas:["Ctrl+Shift+C e clique no preço para inspecionar.","Dê dois cliques no texto do preço dentro do Elements e digite R$ 1.","Aperte Enter. A missão se completa sozinha."],
   explicacao:"Você mudou só a sua cópia da página — o servidor nem ficou sabendo. Defesa: preço, desconto e total têm que ser recalculados e conferidos no servidor na hora da compra. Nunca confie no valor que vem do navegador." },
 { id:"m3", titulo:"03 · Troque a foto", aba:"Elements", pontos:10, auto:true,
   flag:"T0tBTUl7c3JjX3Ryb2NhZG9fZm90b190cm9jYWRhfQ==",
   enunciado:"Troque a imagem abaixo por qualquer outra, editando o atributo src no Elements. Use o endereço (URL) de uma imagem pública da internet.",
   bancada:'<img id="foto-m3" alt="Foto original da academia" src="https://picsum.photos/id/237/640/360">',
   dicas:["Inspecione a imagem e ache o atributo src.","Troque o valor por outra URL de imagem, ex.: https://picsum.photos/id/1015/640/360","Caminho do seu disco (C:\\...) é bloqueado: página da internet não pode ler seus arquivos. É proteção, não erro."],
   explicacao:"O src é só um endereço que o navegador busca. Quem controla o DOM troca a foto na própria tela. Defesa: print de tela não é prova de nada; e o bloqueio de arquivos locais existe para um site não vasculhar seu computador." },
 { id:"m4", titulo:"04 · O botão proibido", aba:"Elements", pontos:15, auto:true,
   flag:"T0tBTUl7ZGlzYWJsZWRfbmFvX2VfY2FkZWFkb30=",
   enunciado:"Este botão está desabilitado para você. Destrave e clique nele.",
   bancada:'<button id="botao-m4" type="button" disabled>🔒 Área restrita — não clique</button>',
   dicas:["Inspecione o botão no Elements.","Apague o atributo disabled da tag.","Agora clique no botão."],
   explicacao:"disabled é só uma sugestão visual. Defesa: quem pode ou não pode fazer uma ação é decidido no servidor, a cada requisição — esconder ou desabilitar na tela não protege nada." },
 { id:"m5", titulo:"05 · O dado invisível", aba:"Elements", pontos:15,
   flag:"T0tBTUl7b2N1bHRvX25hX3RlbGFfdmlzaXZlbF9ub19jb2RpZ299",
   enunciado:"Há uma flag nesta página que você não consegue ver na tela. Encontre e cole abaixo.",
   bancada:'<p>Promoção encerrada. Volte amanhã!</p><div style="display:none" id="segredo-m5">OKAMI{oculto_na_tela_visivel_no_codigo}</div>',
   dicas:["display:none esconde da tela, não do código.","No Elements, use Ctrl+F dentro da árvore e procure por segredo-m5.","Ou no Console: document.getElementById('segredo-m5').textContent"],
   explicacao:"Tudo que o navegador recebe, o visitante pode ler — visível ou não. Defesa: dado que o usuário não pode ver não deve nem ser enviado para o navegador dele." },
 { id:"m6", titulo:"06 · Vire admin pelo cookie", aba:"Application › Cookies", pontos:20, auto:true,
   flag:"T0tBTUl7bnVuY2FfY29uZmllX25vX2NsaWVudGV9",
   enunciado:"Esta página plantou um cookie dizendo quem você é: role=user. Mude para admin e verifique seu acesso.",
   bancada:'<button id="verificar-m6" type="button" class="secundario">Verificar meu acesso</button> <span id="acesso-m6"></span>',
   dicas:["F12 › Application › Cookies › este site.","Ache o cookie role e troque o valor user por admin.","Clique em Verificar meu acesso."],
   explicacao:"Cookie mora no computador do visitante — ele edita o que quiser. Defesa: permissão se confere no servidor, com sessão assinada/validada lá. Cookie pode guardar preferência, nunca autoridade." },
 { id:"m7", titulo:"07 · O token no localStorage", aba:"Application › Local Storage", pontos:15,
   flag:"T0tBTUl7bG9jYWxzdG9yYWdlX25hb19lX2NvZnJlfQ==",
   enunciado:"A página guardou um token no localStorage do seu navegador. Encontre o valor e cole abaixo.",
   dicas:["F12 › Application › Local Storage › este site.","Procure a chave academia_token.","Ou no Console: localStorage.getItem('academia_token')"],
   explicacao:"localStorage é legível por qualquer script da página — um XSS rouba tudo que estiver lá. Defesa: token de sessão sensível vai em cookie HttpOnly (invisível ao JavaScript), não em localStorage." },
 { id:"m8", titulo:"08 · A rede conta tudo", aba:"Network", pontos:20,
   flag:"T0tBTUl7YV9yZWRlX2NvbnRhX3R1ZG99",
   enunciado:"Clique no botão e observe a aba Network: a resposta da requisição traz uma flag que a tela nunca mostra. Depois, dispare a requisição quebrada e anote o status dela.",
   bancada:'<div class="linha"><button id="buscar-m8" type="button" class="secundario">Buscar dados</button><button id="quebrar-m8" type="button" class="secundario">Disparar requisição quebrada</button></div><p id="resposta-m8" class="feedback"></p>',
   dicas:["Abra a aba Network antes de clicar, e filtre por Fetch/XHR.","Clique em Buscar dados, selecione a requisição dados.json e leia a aba Response.","A requisição quebrada retorna o status clássico de 'não encontrado'."],
   explicacao:"Tudo que a página busca, você pode ler na Network — inclusive API 'escondida'. Defesa: API precisa de autenticação e autorização no servidor; esconder o endereço não é segurança. E saber ler status (200, 404, 500) é meio diagnóstico de suporte." },
 { id:"m9", titulo:"09 · A função escondida", aba:"Console", pontos:15,
   flag:"T0tBTUl7Y29uc29sZV9lX3BvcnRhX2FiZXJ0YX0=",
   enunciado:"Existe uma função escondida nesta página esperando ser chamada no Console. Descubra e traga a flag que ela devolve.",
   dicas:["Abra o Console e digite: academia","Explore o objeto: academia.ajuda()","Chame a função que ela indicar."],
   explicacao:"Todo JavaScript da página é público e executável pelo visitante. Defesa: regra de negócio e segredo moram no servidor; o que vai para o navegador, considere publicado." },
 { id:"m10", titulo:"10 · Base64 não é criptografia", aba:"Console", pontos:15,
   flag:"T0tBTUl7YmFzZTY0X25hb19lX2NyaXB0b2dyYWZpYX0=",
   enunciado:"Interceptamos este token 'protegido'. Decodifique e cole o conteúdo abaixo.",
   bancada:'<div class="token">T0tBTUl7YmFzZTY0X25hb19lX2NyaXB0b2dyYWZpYX0=</div>',
   dicas:["O final com = é a assinatura clássica do Base64.","No Console: atob('cole-o-token-aqui')","Base64 é codificação (muda a roupa), não criptografia (não tranca nada)."],
   explicacao:"Base64 qualquer um decodifica em segundos — inclusive as 'flags protegidas' do código desta academia. Defesa: segredo de verdade se protege com criptografia e chave no servidor, nunca com codificação no cliente." },
];

const CHAVE = "academia-f12-progresso";
let progresso = {};
try { progresso = JSON.parse(localStorage.getItem(CHAVE) || "{}"); } catch(e) { progresso = {}; }

// Plantas das missões (cookie e localStorage)
if (!document.cookie.includes("role=")) document.cookie = "role=user; path=/; max-age=86400";
localStorage.setItem("academia_token", atob("T0tBTUl7bG9jYWxzdG9yYWdlX25hb19lX2NvZnJlfQ=="));

// Função escondida da Missão 09
window.academia = {
  ajuda: function(){ return "Tente chamar academia.segredo() — mas não conte para ninguém. 🤫"; },
  segredo: function(){ return atob("T0tBTUl7Y29uc29sZV9lX3BvcnRhX2FiZXJ0YX0="); }
};
console.log("%cAcademia F12: curioso(a) por aqui? Digite academia.ajuda() e comece a Missão 09.", "color:#4ade80;font-size:14px");

function salvar(){ localStorage.setItem(CHAVE, JSON.stringify(progresso)); }
function placar(){
  const feitas = MISSOES.filter(m => progresso[m.id]);
  document.getElementById("pontos").textContent = feitas.reduce((s,m)=>s+m.pontos,0);
  document.getElementById("feitas").textContent = feitas.length + "/" + MISSOES.length;
}
function concluir(m, cartao){
  if (progresso[m.id]) return;
  progresso[m.id] = true; salvar(); placar();
  cartao.classList.add("feita");
  cartao.querySelector(".selo-slot").innerHTML = '<span class="selo">✓ concluída</span>';
  const fb = cartao.querySelector(".feedback");
  fb.innerHTML = '<span class="ok">🏴 Flag capturada! +' + m.pontos + ' pontos.</span>';
  cartao.querySelector(".explicacao").hidden = false;
}

const caixa = document.getElementById("missoes");
MISSOES.forEach(m => {
  const cartao = document.createElement("section");
  cartao.className = "missao" + (progresso[m.id] ? " feita" : "");
  cartao.id = "cartao-" + m.id;
  cartao.innerHTML =
    '<h3>' + m.titulo + '</h3>' +
    '<p class="meta">Aba: ' + m.aba + ' · ' + m.pontos + ' pontos <span class="selo-slot">' + (progresso[m.id] ? '<span class="selo">✓ concluída</span>' : '') + '</span></p>' +
    '<p>' + m.enunciado + '</p>' +
    (m.bancada ? '<div class="bancada">' + m.bancada + '</div>' : '') +
    (m.auto ? '' : '<div class="linha"><input type="text" placeholder="OKAMI{...}" aria-label="Cole a flag"><button type="button">Validar flag</button></div>') +
    '<div class="linha"><button type="button" class="secundario dica-btn">Pedir dica</button></div>' +
    '<ol class="dicas"></ol><p class="feedback"></p>' +
    '<div class="explicacao" ' + (progresso[m.id] ? '' : 'hidden') + '><h4>O que você aprendeu</h4><p>' + m.explicacao + '</p></div>';
  caixa.appendChild(cartao);

  let dica = 0;
  cartao.querySelector(".dica-btn").addEventListener("click", () => {
    if (dica < m.dicas.length) {
      const li = document.createElement("li"); li.textContent = m.dicas[dica++];
      cartao.querySelector(".dicas").appendChild(li);
      if (dica === m.dicas.length) cartao.querySelector(".dica-btn").textContent = "Sem mais dicas — você consegue!";
    }
  });

  if (!m.auto) {
    const entrada = cartao.querySelector("input");
    const validar = () => {
      if (entrada.value.trim() === atob(m.flag)) concluir(m, cartao);
      else cartao.querySelector(".feedback").innerHTML = '<span class="erro">Flag incorreta. Confira maiúsculas e as chaves OKAMI{...}.</span>';
    };
    cartao.querySelector(".linha button").addEventListener("click", validar);
    entrada.addEventListener("keydown", e => { if (e.key === "Enter") validar(); });
  }
});

// Missão 02 — detectar edição do preço
const preco = document.getElementById("preco-m2");
new MutationObserver(() => {
  if (preco.textContent.replace(/\s/g,"").includes("R$1") && !preco.textContent.includes("34"))
    concluir(MISSOES[1], document.getElementById("cartao-m2"));
}).observe(preco, { childList:true, characterData:true, subtree:true });

// Missão 03 — detectar troca do src
const foto = document.getElementById("foto-m3");
const srcOriginal = foto.src;
new MutationObserver(() => {
  if (foto.src !== srcOriginal) concluir(MISSOES[2], document.getElementById("cartao-m3"));
}).observe(foto, { attributes:true, attributeFilter:["src"] });

// Missão 04 — botão destravado
document.getElementById("botao-m4").addEventListener("click", () =>
  concluir(MISSOES[3], document.getElementById("cartao-m4")));

// Missão 06 — cookie de role
document.getElementById("verificar-m6").addEventListener("click", () => {
  const role = (document.cookie.match(/(?:^|; )role=([^;]*)/) || [])[1];
  const saida = document.getElementById("acesso-m6");
  if (role === "admin") {
    saida.innerHTML = '<span class="ok">Bem-vindo, admin. 👑</span>';
    concluir(MISSOES[5], document.getElementById("cartao-m6"));
  } else {
    saida.innerHTML = '<span class="erro">Acesso negado: você é "' + (role || "ninguém") + '".</span>';
  }
});

// Missão 08 — Network
document.getElementById("buscar-m8").addEventListener("click", async () => {
  const r = await fetch("assets/dados.json");
  const dados = await r.json();
  document.getElementById("resposta-m8").textContent =
    "A tela só mostra isto: dados recebidos ✓. O conteúdo completo está na aba Network, na resposta de dados.json.";
  console.log("Resposta recebida (veja também na Network):", dados);
});
document.getElementById("quebrar-m8").addEventListener("click", async () => {
  const r = await fetch("assets/nao-existe.json");
  document.getElementById("resposta-m8").textContent =
    "Requisição quebrada disparada. Na Network, o status dela foi " + r.status + " — esse número é o diagnóstico.";
});

document.getElementById("resetar").addEventListener("click", () => {
  progresso = {}; salvar();
  document.cookie = "role=user; path=/; max-age=86400";
  location.reload();
});

placar();
