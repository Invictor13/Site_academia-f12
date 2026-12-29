// Missão 10 — Base64 não é criptografia (modo: console)
// Flag de validação em Base64: não é segurança, é só não entregar num Ctrl+F (Missão 10 explica).
export default {
  "id": "m10",
  "modo": "console",
  "numero": "10",
  "titulo": "Base64 não é criptografia",
  "aba": "Console",
  "pontos": 15,
  "auto": false,
  "flag": "T0tBTUl7YmFzZTY0X25hb19lX2NyaXB0b2dyYWZpYX0=",
  "enunciado": "Interceptamos este token 'protegido'. Decodifique e cole o conteúdo abaixo.",
  "dicas": [
    "O final com = é a assinatura clássica do Base64.",
    "No Console: atob('cole-o-token-aqui')",
    "Base64 é codificação (muda a roupa), não criptografia (não tranca nada)."
  ],
  "explicacao": "Base64 qualquer um decodifica em segundos — inclusive as 'flags protegidas' do código desta academia. Defesa: segredo de verdade se protege com criptografia e chave no servidor, nunca com codificação no cliente.",
  "bancada": "<div class=\"token\">T0tBTUl7YmFzZTY0X25hb19lX2NyaXB0b2dyYWZpYX0=</div>"
};
