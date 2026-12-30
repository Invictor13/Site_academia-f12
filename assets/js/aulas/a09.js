// Aula + atividade a09 — edite aqui; a academia renderiza sozinha.
const a09 = {
  "id": "a09",
  "modulo": "defesa",
  "titulo": "Função escondida no Console",
  "alvo": "alvo/sistema.html",
  "flag": "T0tBTUl7Y29uc29sZV9lX3BvcnRhX2FiZXJ0YX0=",
  "pontos": 20,
  "aula": "<p>A aba <strong>Console</strong> é um terminal JavaScript dentro da página: tudo que o site carregou está ali, executável. Variáveis e funções globais que o desenvolvedor deixou podem ser chamadas por qualquer visitante — inclusive aquela função de \"debug\" que ninguém deveria conhecer.</p>\n<p>Digite o nome de um objeto e o Console mostra o que ele guarda. É a ferramenta de diagnóstico mais rápida que existe — e um lembrete de que código enviado ao navegador é código público.</p>\n<div class=\"destaque\"><strong>Como explorar:</strong> F12 → Console → digite o nome do objeto e aperte Enter. Funções se chamam com parênteses: <code>objeto.funcao()</code>.</div>\n<div class=\"defesa\"><strong>Como se proteger:</strong> nenhuma regra de segurança pode morar só no JavaScript da página. Se o cliente pode chamar, o cliente pode burlar — valide no servidor.</div>",
  "enunciado": "Leia a pista no Console e descubra a função. Digite apenas o que entender ou use o treino guiado da página. Mantenha os avisos de segurança ativos.",
  "dicas": [
    "Abra o Console e procure objetos da página.",
    "Tente academia.ajuda() para começar.",
    "Siga a pista até a função que devolve a flag."
  ],
  "defesa": "JavaScript da página é público e executável. Defesa: segredo e regra crítica ficam no servidor."
};
