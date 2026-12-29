// Aula + atividade a04 — edite aqui; a academia renderiza sozinha.
export default {
  "id": "a04",
  "modulo": "coleta",
  "titulo": "Botão disabled não é cadeado",
  "alvo": "alvo/painel.html",
  "flag": "T0tBTUl7ZGlzYWJsZWRfbmFvX2VfY2FkZWFkb30=",
  "pontos": 15,
  "aula": "<p>Muito sistema \"protege\" uma ação desabilitando o botão: <code>&lt;button disabled&gt;</code>. Visualmente ele fica cinza e não clica. Mas <code>disabled</code> é só um atributo no HTML do visitante — e atributo se apaga no Elements em dois cliques.</p>\n<p>Isso vale para campo escondido, menu que não aparece para usuário comum, botão que só admin vê: <strong>esconder na tela não é proteger</strong>. Se a ação existe no código que chegou ao navegador, ela pode ser disparada.</p>\n<div class=\"destaque\"><strong>Como destravar:</strong> inspecione o botão, apague o atributo <code>disabled</code> e clique.</div>\n<div class=\"defesa\"><strong>Como se proteger:</strong> quem decide se a ação pode acontecer é o <strong>servidor</strong>, conferindo permissão a cada requisição. A tela só mostra; o servidor manda.</div>",
  "enunciado": "O painel espantalho tem um botão de resgate desabilitado. Destrave, clique e traga a flag.",
  "dicas": [
    "Inspecione o botão cinza.",
    "Apague o atributo disabled no Elements.",
    "Clique no botão destravado."
  ],
  "defesa": "disabled é enfeite visual. Defesa: autorização verificada no servidor em toda ação sensível."
};
