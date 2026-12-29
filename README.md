# Academia F12

Guia prático em português, do básico ao avançado, para aprender **DevTools (F12)**:
como informações vazam pelo navegador — e como se proteger.

**No ar:** https://invictor13.github.io/academia-f12/

## Como funciona

A academia é uma **parede de terminais** (sala de vigilância): cada lição é
uma TV/CMD. Lição futura aparece em **chiado**, fora do ar, sem revelar o
tema; concluir uma lição **sintoniza** a próxima tela, que passa a mostrar o
nome do tema. No celular, a parede se organiza em blocos por módulo, cada um
com seus terminais. Atrás, ambientação só visual: chuva de código sutil,
poeira na luz, scanlines e glow verde/azul de terminal.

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

## Estrutura (sem build, ES modules nativos)

```
index.html                  academia (guia + validação)
alvo/*.html                 sites espantalho, um por atividade
assets/css/                 base · layout · componentes · terminais (parede CRT)
assets/js/app.js            orquestra parede de canais + aula + validação
assets/js/chiado.js         estática de TV fora do ar (canvas leve)
assets/js/ambiente.js       chuva Matrix sutil + poeira (só visual)
assets/js/modulos.js        módulos da trilha
assets/js/registro.js       ordem das aulas
assets/js/aulas/aNN.js      uma aula + atividade por arquivo
assets/js/estado.js         progresso no localStorage
assets/dados.json           resposta da missão Network
```

**Aula nova:** crie `alvo/nome.html` (site espantalho), copie um
`assets/js/aulas/aNN.js`, ajuste e registre em `registro.js`.
**Módulo novo:** uma entrada em `modulos.js`.

## Regra ética

Treine só em páginas suas ou com autorização. Acessar sistema alheio sem
permissão é crime (Lei 12.737/2012) e dado pessoal tem dono (LGPD).
Aqui dentro, fuce tudo — foi feito para isso.

Projeto de estudos de Victor Viana.
