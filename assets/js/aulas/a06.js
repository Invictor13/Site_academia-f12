// Aula + atividade a06 — edite aqui; a academia renderiza sozinha.
const a06 = {
  "id": "a06",
  "modulo": "sessao",
  "titulo": "Vire admin pelo cookie",
  "alvo": "alvo/admin.html",
  "flag": "T0tBTUl7bnVuY2FfY29uZmllX25vX2NsaWVudGV9",
  "pontos": 25,
  "aula": "<p>Cookie é um arquivinho que o site guarda <strong>na máquina do visitante</strong> para lembrar dele: sessão, preferência, idioma. O problema nasce quando o site guarda ali uma decisão de segurança — por exemplo, <code>role=user</code> — e confia nela.</p>\n<p>Quem manda no cookie é o dono da máquina. Na aba <strong>Application → Cookies</strong> do F12, dá para ler e editar qualquer cookie que não seja <code>HttpOnly</code>. Trocar <code>user</code> por <code>admin</code> é o ataque clássico de escalada de privilégio em sistema mal feito.</p>\n<div class=\"destaque\"><strong>Como editar:</strong> F12 → Application → Cookies → clique no valor e altere. Depois recarregue ou clique em verificar.</div>\n<div class=\"defesa\"><strong>Como se proteger:</strong> cookie deve guardar só um identificador de sessão opaco; quem é admin se decide <strong>no servidor</strong>, e cookie de sessão leva <code>HttpOnly</code>, <code>Secure</code> e <code>SameSite</code>.</div>",
  "enunciado": "O painel espantalho decide quem é admin por um cookie. Vire admin e traga a flag da área restrita.",
  "dicas": [
    "F12 → Application → Cookies.",
    "Ache o cookie role e veja o valor dele.",
    "Troque user por admin e verifique o acesso."
  ],
  "defesa": "Cookie mora na máquina do visitante e ele edita. Defesa: permissão decidida no servidor; cookie só com ID de sessão HttpOnly."
};

if (location.protocol === 'file:') {
  a06.titulo = 'Permissões no navegador • simulação';
  a06.aula = '<p>Em sites, cookies podem guardar preferências ou identificar uma sessão. Nesta simulação local, o atributo <code>data-role</code> de <code>&lt;main&gt;</code> representa o valor de um cookie. O painel usa esse valor para decidir o que exibir.</p>';
  a06.enunciado = 'No painel de treino, altere o papel simulado para admin e clique em Verificar meu acesso sem recarregar.';
  a06.dicas = ['Abra Elements e localize main.', 'Edite o atributo data-role.', 'Troque user por admin e clique em Verificar meu acesso.'];
}
