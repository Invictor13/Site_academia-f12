# Academia F12 🐺

Site-laboratório em português para **ensinar e aprender o F12 (DevTools)** na prática: como informações vazam de uma página web, como um atacante as enxerga — e como se defender de cada vazamento.

É a versão pública e ensinável do Laboratório F12 pessoal do Victor: missões estilo CTF amigável, com flags `OKAMI{...}`, dicas progressivas e explicação de defesa ao concluir cada missão.

## Como usar para ensinar

1. Abra o site num computador (o F12 pede teclado e tela grande).
2. Escolha um **modo** no cabeçalho (Roube a informação · Altere a página · Vire admin · Network · Console), aperte **F12** e resolva as missões usando as abas **Elements**, **Console**, **Network** e **Application**. A página é um aplicativo em tela cheia, sem rolagem — funciona igual no notebook e no celular.
3. Cada missão tem enunciado curto, dicas que não entregam a resposta, e a lição de defesa no final.
4. O progresso e os pontos ficam salvos no `localStorage` do navegador do aluno. Nada sai da máquina dele.

Sugestão de aula: projete a página, resolva a Missão 01 junto com a turma, e deixe o resto como desafio. A Missão 06 (virar admin pelo cookie) costuma ser o momento "uau" — guarde-a para o meio da aula.

## As missões

| # | Missão | Aba do DevTools | Lição |
|---|--------|-----------------|-------|
| 01 | A flag no comentário | Elements / Ctrl+U | Comentário HTML viaja para todo visitante |
| 02 | Edite o preço | Elements | Preço se confere no servidor |
| 03 | Troque a foto | Elements | Print de tela não é prova; arquivo local é bloqueado |
| 04 | O botão proibido | Elements | `disabled` não é cadeado |
| 05 | O dado invisível | Elements | `display:none` esconde da tela, não do código |
| 06 | Vire admin pelo cookie | Application › Cookies | Nunca confie no cliente |
| 07 | O token no localStorage | Application › Local Storage | Token sensível vai em cookie HttpOnly |
| 08 | A rede conta tudo | Network | API escondida não é API protegida |
| 09 | A função escondida | Console | JavaScript da página é público |
| 10 | Base64 não é criptografia | Console | Codificação não tranca nada |

## Regra ética

Estas técnicas são para páginas **suas** ou com **autorização expressa** do dono. Testar, fuçar ou extrair dados de site alheio sem permissão é crime (no Brasil, Lei 12.737/2012 e LGPD). Este laboratório existe para você aprender defendendo — dentro dele, pode fuçar tudo: foi feito para isso.

## Estrutura

Site estático puro, sem build e sem backend — funciona no GitHub Pages. Código **modular** (ES modules nativos), pensado para crescer missão a missão:

```
index.html                    casca da página (a flag da Missão 01 está num comentário dela 😉)
assets/
  dados.json                  resposta que a Missão 08 lê na aba Network
  css/
    base.css                  variáveis, reset e tipografia
    layout.css                cabeçalho, palco em tela cheia (100dvh, sem scroll), mobile
    componentes.css           itens de missão, cartão, bancada, botões
  js/
    app.js                    ponto de entrada: plantas (cookie/localStorage) + inicia a UI
    modos.js                  categorias do cabeçalho (Roube a informação, Altere a página…)
    estado.js                 progresso e pontos no localStorage
    ui.js                     renderiza modos, trilha de missões e o cartão aberto
    missoes/
      registro.js             ordem da trilha (importe a missão nova aqui)
      m01-comentario.js       uma missão por arquivo: enunciado, dicas, flag, defesa
      m02-preco.js            …e `montar(raiz, concluir)` opcional, para missões
      …                       que se completam sozinhas ao detectar a ação
      m10-base64.js
```

**Para adicionar uma missão:** copie um arquivo de `assets/js/missoes/` como molde, ajuste `modo` para um dos ids de `modos.js` e registre em `missoes/registro.js`. Para um modo novo, adicione uma entrada em `modos.js` — o cabeçalho se monta sozinho.

A validação das flags acontece no cliente (site estático), com as respostas em Base64 só para não entregar num Ctrl+F — a própria Missão 10 explica por que isso não é segurança.

## Estudos

Projeto de estudos de Victor Viana (Engenheiro de Produção, pós em Engenharia de Software e BI/Big Data), nascido da trilha de aprendizado "Web por Dentro — F12 e o olhar do hacker". Código aberto: leia, copie e adapte para a sua aula.
