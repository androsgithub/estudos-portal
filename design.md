# Estudos: design do site

Aprovado em 25/12/2026 no quadro [Wireframes do site de estudos](https://claude.ai/artifact/PW2WKkQK55MNieXs9ir99x), páginas "Protótipo" e "Materiais, resumo e notas". Segue a base visual do Fila.

## Princípios

1. **O mais simples possível.** Cada tela tem um botão principal. Se a posição ou o contexto já dizem algo, a tela não repete.
2. **O gabarito só aparece no final.** Durante as questões não há certo nem errado, nem pista na imagem, na busca ou no endereço.
3. **Nada do que você faz se perde.** Tudo é salvo no aparelho na hora. A conta só serve para levar o progresso a outro aparelho.
4. **Cor só com significado:** azul para ação, vermelho e verde só no resultado.

## Telas

| Tela | Endereço | O que tem |
|---|---|---|
| Início | `#/ihc` | Capas dos módulos e "Revisar N cartões", se houver algum |
| Módulo: Estudar | `#/ihc/01-fundamentos` | Vídeo ou capa, lista de vídeos, questões e cartões |
| Módulo: Resumo | `…/resumo` | Sumário, o essencial de cada assunto com o minuto da aula, e "Minhas notas" ao lado (só no PC) |
| Módulo: Exemplos | `…/exemplos` | Pelo menos 4 exemplos por assunto |
| Módulo: Materiais | `…/materiais` | Aulas e trechos usados, quantas questões e cartões saíram de cada um, e a leitura indicada |
| Módulo: Notas | `…/notas` | Nota do módulo ou da matéria toda |
| Questões | `…/questoes` | Uma por vez. "Ver nota" só na última |
| Resultado | `…/resultado` | Nota de 0 a 10, as erradas com explicação e "Refazer as N erradas" |
| Cartões | `…/cartoes` ou `#/ihc/cartoes` | Pergunta, resposta e as 4 notas: Errei, Difícil, Bom, Fácil |
| Busca | `#/busca?q=` | Vídeos, assuntos do resumo, questões e cartões. Leva ao módulo, sem mostrar respostas |
| Entrar | `#/entrar` | E-mail, senha e "Usar sem conta" |

Os endereços do portal antigo (`#module=ihc/01-fundamentos&tab=quiz`) continuam funcionando.

**Ficou de fora, por decisão:** painel com gráficos, status estilo Jira, mapa de questões, simulado misto e caderno de erros como telas.

## Regras

- **Questões:** as alternativas são embaralhadas, menos nas de asserção. Clicar de novo desmarca. Em branco conta como errada, e a última tela avisa quantas ficaram sem resposta. Sair no meio guarda o ponto.
- **Cartões:** os vencidos vêm antes dos novos. "Errei" volta no fim da mesma sessão. Prazos pelo mesmo cálculo do portal antigo.
- **De onde veio:** todo resultado errado e toda resposta de cartão mostram a aula e o minuto. Nunca durante as questões. O que não está nas aulas diz isso.
- **Exemplos:** com minuto, vieram da aula; sem minuto, foram criados para o site.
- **Notas:** salvas a cada letra. Se dois aparelhos escreveram na mesma nota sem sincronizar, ficam os dois textos.
- **Favoritos** são módulos. Aparecem na barra lateral só quando existe algum.
- **Vídeo sem link do YouTube não aparece.** O módulo mostra a capa no lugar.
- **Tema:** segue o sistema.
- **Teclado:** A a E ou 1 a 5 marcam a alternativa e Enter avança. Nos cartões, espaço mostra a resposta e 1 a 4 dão a nota.

## Visual

- **Fontes:** Lora 700 nos títulos, Geist 400/500/600 no resto. Base de 16px no PC e 15px no celular; campos sempre com 16px.
- **Raio:** 6px em botões, campos e alternativas; 10px em capas e imagens.
- **Alvo de toque:** 44px no mínimo.
- **Bordas, sem sombra.** Foco com contorno de 2px em azul, afastado 2px.
- **Movimento:** 150 a 220ms, só em mudança de estado. Desligado com "reduzir movimento".

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `bg` | `#ffffff` | `#101012` | fundo |
| `panel` | `#f4f4f5` | `#1c1c1f` | barra lateral, item escolhido |
| `line` | `#e4e4e7` | `#26262a` | divisórias, item atual da barra |
| `strong` | `#d4d4d8` | `#3a3a40` | borda de botão e campo |
| `ink` | `#18181b` | `#ececee` | texto |
| `ink2` | `#3f3f46` | `#d4d4d8` | texto secundário |
| `mute` | `#696971` | `#9a9aa3` | detalhes |
| `acc` | `#2563eb` | `#5b93f7` | ação |
| `sel` | `#eff4ff` | `#16233f` | alternativa marcada |
| `bad` | `#b42318` | `#f87171` | resposta errada |
| `ok` | `#1a7348` | `#4cb782` | resposta certa |

As capas em voxel têm cor própria e não mudam no tema escuro.
