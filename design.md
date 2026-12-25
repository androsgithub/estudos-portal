# Estudos: design do site

Aprovado em 25/12/2026 no quadro [Wireframes do site de estudos](https://claude.ai/artifact/PW2WKkQK55MNieXs9ir99x), páginas "Protótipo", "Materiais, resumo e notas" e "Exemplos e notas". Segue a base visual do Fila.

## Princípios

1. **O mais simples possível.** Cada tela tem um botão principal. Se a posição ou o contexto já dizem algo, a tela não repete.
2. **O gabarito só aparece no final.** Durante as questões não há certo nem errado, nem pista na imagem, na busca ou no endereço.
3. **Nada do que você faz se perde.** Tudo é salvo no aparelho na hora. A conta serve para levar o progresso e as notas a outro aparelho, guardar imagens e publicar notas.
4. **Cor só com significado:** azul para ação, vermelho e verde só no resultado.

## Telas

| Tela | Endereço | O que tem |
|---|---|---|
| Início | `#/ihc` | Capas dos módulos e "Revisar N cartões", se houver algum |
| Módulo: Estudar | `#/ihc/01-fundamentos` | Vídeo ou capa, lista de vídeos, questões e cartões |
| Módulo: Resumo | `…/resumo` | Sumário, o essencial de cada assunto com o minuto da aula, e "Minhas notas" ao lado (só no PC) |
| Módulo: Exemplos | `…/exemplos/6-2` | Um exemplo por página, com desenho, assuntos ao lado e Anterior, "2 de 4", Próximo. "6-2" é o segundo exemplo do assunto 6 |
| Módulo: Materiais | `…/materiais` | Aulas e trechos usados, quantas questões e cartões saíram de cada um, e a leitura indicada |
| Módulo: Notas | `…/notas` | As notas do módulo |
| Minhas notas | `#/notas/<id>` | Todas as notas por módulo, com busca, e a nota aberta |
| Nota publicada | `#/n/<código>` | Leitura, sem precisar de conta |
| Questões | `…/questoes` | Uma por vez. "Ver nota" só na última |
| Resultado | `…/resultado` | Nota de 0 a 10, as erradas com explicação e "Refazer as N erradas" |
| Cartões | `…/cartoes` ou `#/ihc/cartoes` | Pergunta, resposta e as 4 notas: Errei, Difícil, Bom, Fácil |
| Treino | `…/treino/1` | Só em módulo de fala: uma tarefa em voz alta por vez, com "Conferir" nas frases. 0 é o diagnóstico; de 1 em diante, as semanas |
| Busca | `#/busca?q=` | Notas, vídeos, assuntos do resumo, questões e cartões. Leva ao módulo, sem mostrar respostas |
| Entrar | `#/entrar` | E-mail, senha e "Usar sem conta" |

Os endereços do portal antigo (`#module=ihc/01-fundamentos&tab=quiz`) continuam funcionando.

**Ficou de fora, por decisão:** painel com gráficos, status estilo Jira, mapa de questões, simulado misto e caderno de erros como telas.

## Regras

- **Questões:** as alternativas são embaralhadas, menos nas de asserção. Clicar de novo desmarca. Em branco conta como errada, e a última tela avisa quantas ficaram sem resposta. Sair no meio guarda o ponto.
- **Cartões:** os vencidos vêm antes dos novos. "Errei" volta no fim da mesma sessão. Prazos pelo mesmo cálculo do portal antigo.
- **Treino:** cada vez sorteia 5 frases, 3 perguntas e um tema para gravar no celular. O site não grava nem ouve a voz. O botão azul fica na última parte treinada, guardada só no aparelho. Módulo de treino não tem questões, cartões, Exemplos nem Materiais.
- **De onde veio:** todo resultado errado e toda resposta de cartão mostram a aula e o minuto. Nunca durante as questões. O que não está nas aulas diz isso.
- **Exemplos:** todos têm desenho, que se entende sem ler o texto. Quando dá, compara o errado (✗ vermelho) com o certo (✓ verde). Com minuto, vieram da aula; sem minuto, foram criados para o site.
- **Notas:** salvas sozinhas enquanto se escreve. A nota nova só existe depois da primeira letra. `[[` liga a outra nota ou a um assunto do resumo, e cria a nota se ela não existir. Embaixo, "Citada em" mostra quem liga para ela. Se dois aparelhos mudaram a mesma nota sem sincronizar, ficam as duas: a outra ganha "(outro aparelho)" no título.
- **Publicar:** toda nota nasce particular. Publicar é por nota, abre só para quem tem o link e pode ser desfeito a qualquer hora. O que se escreve depois só vai ao ar com "Publicar mudanças". Ligação para nota particular vira texto comum na página publicada. Apagar a nota também a tira do ar.
- **Se um pedaço do site não baixar,** a tela avisa e oferece "Tentar de novo".
- **Favoritos** são módulos. Aparecem na barra lateral só quando existe algum.
- **Vídeo sem link do YouTube não aparece.** O módulo mostra a capa no lugar.
- **Tema:** segue o sistema.
- **Teclado:** A a E ou 1 a 5 marcam a alternativa e Enter avança. Nos cartões, espaço mostra a resposta e 1 a 4 dão a nota.

## Tela larga

Medido pela área da página, não pela janela. Texto corrido nunca passa de uns 750px por linha.

| Tela | A partir de | O que muda |
|---|---|---|
| Resumo | 1080px | Minhas notas ao lado |
| Resumo | 1790px | Assuntos em duas colunas |
| Exemplos | 1560px | Minhas notas ao lado, desenho maior |
| Materiais | 1300px | Aulas e leitura lado a lado |
| Nota aberta | 1600px | Resumo do módulo ao lado |
| Início | 1790px (janela) | Capas maiores |

## Visual

- **Componentes:** shadcn (`src/components/ui`), nas cores deste documento. **Ícones:** Lucide, traço 1.75, 18px. Cada assunto tem o seu (`icon` no JSON e `src/ui/topicIcons.ts`).

- **Fontes:** Lora 700 nos títulos, Geist 400/500/600 no resto. Base de 16px no PC e 15px no celular; campos sempre com 16px.
- **Raio:** 6px em marcas pequenas, 8px em botões, campos e alternativas, 12px em capas, desenhos e janelas.
- **Alvo de toque:** 44px no mínimo.
- **Bordas, sem sombra,** menos no que flutua (menus, sugestões e avisos). Foco com contorno de 2px em azul, afastado 2px.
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
| `mark` | `#fef08a` | `#5c4a08` | destaque nas notas |

## Desenhos dos exemplos

- Peças prontas em `src/drawings/kit.tsx`: celular, janela, botão, campo, pessoa, balão, mão. Cada metade mede 300 × 330; a cena única, 620 × 330.
- **Letra de 21 ou mais** dentro do desenho, para dar para ler no celular. Poucas palavras.
- **Mão** é a luva branca de contorno escuro, sem braço, e não cobre texto importante.
- Cores pelos tokens, para funcionar nos dois temas. Objeto real (papel, foto, livro) pode ter cor própria.

As capas em voxel têm cor própria e não mudam no tema escuro.
