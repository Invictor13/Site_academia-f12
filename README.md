# Academia F12 🐺

Site-laboratório em português para **ensinar e aprender o F12 (DevTools)** na prática: como informações vazam de uma página web, como um atacante as enxerga — e como se defender de cada vazamento.

É a versão pública e ensinável do Laboratório F12 pessoal do Victor: missões estilo CTF amigável, com flags `OKAMI{...}`, dicas progressivas e explicação de defesa ao concluir cada missão.

## Como usar para ensinar

1. Abra o site num computador (o F12 pede teclado e tela grande).
2. Aperte **F12** e resolva as missões usando as abas **Elements**, **Console**, **Network** e **Application**.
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

Site estático puro, sem build e sem backend — funciona no GitHub Pages ou abrindo o `index.html`:

```
index.html          página e missões (a flag da Missão 01 está num comentário dela 😉)
assets/style.css    visual terminal/hacker
assets/app.js       motor das missões, validações e plantas (cookie/localStorage)
assets/dados.json   resposta que a Missão 08 lê na aba Network
```

A validação das flags acontece no cliente (site estático), com as respostas em Base64 só para não entregar num Ctrl+F — a própria Missão 10 explica por que isso não é segurança.

## Estudos

Projeto de estudos de Victor Viana (Engenheiro de Produção, pós em Engenharia de Software e BI/Big Data), nascido da trilha de aprendizado "Web por Dentro — F12 e o olhar do hacker". Código aberto: leia, copie e adapte para a sua aula.
