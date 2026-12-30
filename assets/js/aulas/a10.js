// Aula + atividade a10 — edite aqui; a academia renderiza sozinha.
const a10 = {
  "id": "a10",
  "modulo": "defesa",
  "titulo": "Base64 não é criptografia",
  "alvo": "alvo/token.html",
  "flag": "T0tBTUl7YmFzZTY0X25hb19lX2NyaXB0b2dyYWZpYX0=",
  "pontos": 20,
  "aula": "<p>Base64 é uma <strong>codificação</strong>: transforma qualquer texto em letras e números para viajar com segurança por sistemas antigos. Não tem chave, não tem segredo — qualquer pessoa decodifica em segundos, inclusive você, no Console: <code>atob(\"texto\")</code>.</p>\n<p>Token \"protegido\" só com Base64 é token aberto. É o erro de quem confunde <em>embaralhar</em> com <em>proteger</em> — e acontece em sistema de verdade, inclusive em token de sessão montado à mão.</p>\n<div class=\"destaque\"><strong>Como decodificar:</strong> abra o Console e use o treino guiado da página ou digite <code>atob(document.querySelector(\u0027.token\u0027).textContent)</code> para ler e decodificar o texto do exemplo. Não habilite colagem de comandos.</div>\n<div class=\"defesa\"><strong>Como se proteger:</strong> segredo se protege com criptografia de verdade e chave no servidor. Codificação é só formato, nunca proteção.</div>",
  "enunciado": "A página espantalho guarda um token protegido. Decodifique e traga a flag.",
  "dicas": [
    "O token termina com = e só tem letras e números: cheiro de Base64.",
    "No Console: atob(\"token\") decodifica.",
    "O texto decodificado é a flag."
  ],
  "defesa": "Base64 qualquer um decodifica. Defesa: criptografia com chave no servidor; codificação não protege nada."
};
