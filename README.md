# Academia F12

Guia prático em português, do básico ao avançado, para aprender **DevTools (F12)**:
como informações vazam pelo navegador — e como se proteger.

**No ar:** https://invictor13.github.io/academia-f12/

## Rodar localmente

Abra `index.html` com dois cliques. Mantenha as pastas `assets` e `alvo`
ao lado dele. Não há instalação, servidor ou etapa de compilação.

Em arquivos locais, a aula 06 simula o cookie no DOM e a 08 carrega um
JSON local e simula o 404. No GitHub Pages elas usam cookies e HTTP.
O progresso depende do armazenamento permitido pelo navegador para arquivos
locais e fica separado do progresso no GitHub Pages.

## Como funciona

Ao abrir, a tela inteira **sintoniza**: chiado de TV fora do ar que vai se
resolvendo até revelar a marca (clique ou tecla pula). Depois, a **seleção
de módulo**: doze telas grandes e minimalistas, módulo futuro em chiado com
o nome em sinal fraco. Escolhido o módulo, a **parede de terminais** dele:
cada lição é uma TV/CMD grande, texto mínimo (canal + tema); lição futura é
chiado puro, sem revelar o tema, e concluir uma lição **sintoniza** a
próxima tela. Atrás, ambientação só visual: parede escura de terminal — grade de
fósforo, log desfocado subindo, scanlines e glow contido. Trocar de
tela mostra o OSD verde de TV antiga (AV1, MÓDULO 01, CH-01) e os
botões de voltar são teclas de canal com LED.

A academia é o guia: trilha de aulas com tutorial, dicas e validação de flag.
Cada atividade abre um **site espantalho** em outra aba — uma página simulada
(loja, empresa, painel, intranet) com a vulnerabilidade plantada. A flag
`OKAMI{...}` só se encontra lá, operando com o F12 de verdade; depois volta-se
à academia para validar e ler a lição de defesa.

## Trilha

| Módulo | Aulas |
|---|---|
| 1 · Fundamentos do F12 | comentário HTML · editar o DOM · trocar foto pelo `src` |
| 2 · Coleta de informações | botão `disabled` · elemento oculto |
| 3 · Sessão e acesso | cookie `role` · token no `localStorage` |
| 4 · Network e APIs | ler a resposta da requisição |
| 5 · Console e defesa | função escondida · Base64 |
| 6 · Loja e banco | CH-11 a 15 · preços, saldo, CSS e metadados |
| 7 · Depuração | CH-16 a 20 · Console, tabelas, pausa, eventos e pilha |
| 8 · HTTP e TLS | CH-21 a 26 · mapa da requisição e certificados |
| 9 · Políticas web | CH-27 a 32 · origens, CORS, CSP, cookies e cache |
| 10 · Sessões e APIs | CH-33 a 38 · Session Storage, IndexedDB e permissões |
| 11 · Privacidade | CH-39 a 44 · minimização e retenção |
| 12 · Investigação final | CH-45 a 50 · conciliação de um pedido fictício |

## Painel e treino

Use **Continuar** para retomar a próxima atividade. Cada dica nova antes
da primeira conclusão desconta um ponto. O desafio de três minutos é
opcional e pode ser repetido ao rever o canal. O tempo esgotado não
bloqueia a atividade. O canal secreto aparece no painel após o CH-10.

O painel permite ajustar som e movimento, consultar o glossário, exportar
um JSON e restaurá-lo em outro navegador. Guarde uma cópia antes de
limpar os dados. Depois do CH-50, informe o nome para imprimir o
certificado ou salvá-lo em PDF pelo navegador.

Os registros HTTP, políticas e serviços dos novos laboratórios são
simulados. A inspeção do DOM, o Console e os armazenamentos usam o próprio
navegador. As flags, a pontuação e o certificado são recursos de estudo
locais e podem ser alterados por quem controla os arquivos.

## Estrutura (sem build, scripts clássicos com defer)

```
index.html                  academia (guia + validação)
alvo/oficina.html e .js     laboratório compartilhado dos canais 11 a 50
assets/js/oficinas.js       cenários e decisões de defesa
assets/js/central.js        painel, preferências e certificado
assets/css/                 base · layout · componentes · terminais (parede CRT)
assets/js/app.js            fluxo abertura → módulos → parede → aula
assets/js/abertura.js       chiado em tela inteira sintonizando
assets/js/chiado.js         estática de TV fora do ar (canvas leve)
assets/js/ambiente.js       parede escura de terminal (só visual)
assets/js/modulos.js        módulos da trilha
assets/js/registro.js       ordem das aulas
assets/js/aulas/aNN.js      uma aula + atividade por arquivo
assets/js/estado.js         progresso no localStorage
assets/dados.json           resposta da missão Network
```

**Aula nova:** crie `alvo/nome.html` (site espantalho), copie um
`assets/js/aulas/aNN.js`, ajuste o nome da constante e o conteúdo, inclua o script antes de registro.js em `index.html` e registre em `registro.js`.
**Módulo novo:** uma entrada em `modulos.js`.

## Regra ética

Treine só em páginas suas ou com autorização. Acessar sistema alheio sem
permissão é crime (Lei 12.737/2012) e dado pessoal tem dono (LGPD).
Aqui dentro, fuce tudo — foi feito para isso.

Projeto de estudos de Victor Viana.
