# Estudos: design do site

Aprovado em 25/12/2026 no quadro [Wireframes do site de estudos](https://claude.ai/artifact/PW2WKkQK55MNieXs9ir99x), páginas "Protótipo", "Materiais, resumo e notas" e "Exemplos e notas"; as semanas, em 30/12/2026, página "Semanas", opção A; Hoje, Praticar e Fala, em 01/01/2027, no quadro [Hoje, Praticar e Fala](https://claude.ai/artifact/YSmqwi88TyvarNJPtnK9zE). Segue a base visual do Fila.

## Princípios

1. **O mais simples possível.** Cada tela tem um botão principal. Se a posição ou o contexto já dizem algo, a tela não repete.
2. **O gabarito só aparece no final.** Durante as questões não há certo nem errado, nem pista na imagem, na busca ou no endereço. Fora delas, só no banco de questões, e só na questão que a pessoa abrir.
3. **Nada do que você faz se perde.** Tudo é salvo no aparelho na hora. A conta serve para levar o progresso e as notas a outro aparelho, guardar imagens e publicar notas.
4. **Cor só com significado:** azul para ação, vermelho e verde só no resultado, e a cor da capa para dizer em que módulo você está.

## Telas

| Tela | Endereço | O que tem |
|---|---|---|
| Hoje | `#/` | O que estudar no dia: revisão, uma semana de uma matéria e a fala. A primeira por fazer em destaque; as feitas viram uma linha com ✓ |
| Praticar | `#/praticar` | Questões aleatórias, cartões e fala, com filtro de matéria (`?materia=linux`). As questões, o resultado, a revisão e os cartões para folhear ficam em `/questoes`, `/resultado`, `/cartoes` e `/folhear` |
| Fala | `#/fala` | Um exercício por vez, para dizer em voz alta: "Embolou" ou "Saiu limpo" |
| Início da matéria | `#/ihc` | O módulo da vez em destaque, com "Continuar" ou "Estudar", as capas dos outros e "Revisar N cartões", se houver algum |
| Banco de questões | `#/ihc/banco` | Todas as questões de um módulo, por semana e fechadas. Um toque abre as alternativas, com a certa marcada, e a explicação. Busca na pergunta, nas alternativas e na explicação. O módulo e a busca ficam no endereço (`?modulo=02-hcd&q=persona`) |
| Módulo: Estudar | `#/ihc/01-fundamentos` | Um bloco por semana; antes delas, o que ficou no meio, o diagnóstico (em módulo de fala) e os cartões de hoje. Em módulo de fala, embaixo, os desvios por minuto. Sem semanas, vídeos, questões e cartões; ainda sem questões, a trilha e os materiais |
| Semana | `…/semana/2` | O que é só dela: vídeo, treino, resumo, materiais, questões e cartões. As questões, o resultado e os cartões dela ficam em `…/semana/2/questoes`, `/resultado` e `/cartoes` |
| Módulo: Resumo | `…/resumo` | Sumário e o essencial de cada assunto, com o trecho da aula e os exemplos |
| Módulo: Exemplos | `…/exemplos/6-2` | Um exemplo por página, com desenho, assuntos ao lado e Anterior, "2 de 4", Próximo. "6-2" é o segundo exemplo do assunto 6 |
| Módulo: Materiais | `…/materiais` | Aulas e trechos usados, quantas questões e cartões saíram de cada um, e a leitura indicada. Depois, ou no lugar delas, vídeos e leituras de outras pessoas, agrupados por semana. `?semana=2` leva ao grupo |
| Módulo: Notas | `…/notas` | As notas do módulo em cartões, na largura toda, com "Nova nota" primeiro |
| Minhas notas | `#/notas/<id>` | Todas as notas por módulo, com busca, e a nota aberta |
| Nota publicada | `#/n/<código>` | Leitura, sem precisar de conta |
| Questões | `…/questoes` | Uma por vez. "Ver nota" só na última |
| Resultado | `…/resultado` | Nota de 0 a 10, as erradas com explicação, "Refazer as N erradas" e, embaixo, as certas, fechadas: um toque abre a explicação |
| Cartões | `…/cartoes` ou `#/ihc/cartoes` | Pergunta, resposta e as 4 notas: Errei, Difícil, Bom, Fácil |
| Treino | `…/treino/1` | Só em módulo de fala: uma tarefa em voz alta por vez: dizer, gravar, ouvir e contar. 0 é o diagnóstico; de 1 em diante, as semanas |
| Busca | `#/busca?q=` | Notas, vídeos, assuntos do resumo, questões e cartões. Leva ao módulo, sem mostrar respostas |
| Entrar | `#/entrar` | Como no Fila: marca, "Entrar com Google", "ou", e-mail, senha, "Entrar" e "Receber link por e-mail". Embaixo, "Usar sem conta" |
| Configurações | `#/configuracoes` | Como no Fila, uma seção embaixo da outra: Aparência (tema), Hoje (cartões por dia), Conta. No app, também Avisos (as duas horas e o teste) e Atualizações; no site, App para Android, com baixar e como instalar |

Os endereços do portal antigo (`#module=ihc/01-fundamentos&tab=quiz`) continuam funcionando.

**Ficou de fora, por decisão:** painel com gráficos (a exceção são os desvios por minuto do treino de fala), status estilo Jira, mapa de questões e caderno de erros como tela. O simulado misto voltou em 01/01/2027, como as questões aleatórias de Praticar.

## Regras

- **Hoje, revisão:** até 20 cartões por dia (de 10 a 50, nas Configurações), de todas as matérias, os mais atrasados primeiro. Ficam de fora os que não couberem; em Praticar e na matéria, a revisão não tem limite.
- **Hoje, estudo:** uma semana de um módulo por dia. Alterna até 3 módulos começados, e só abre outro quando sobra vaga. Questões paradas no meio vêm antes. Módulo com `after` no catálogo espera o que ele pede. "Trocar" mostra a opção seguinte, e vale só naquele dia e aparelho. Com tudo feito, a semana de nota mais baixa.
- **Hoje, feito:** sai do próprio progresso, pela data: cartão revisado, questões da semana entregues, exercício respondido. Dia pulado não acumula nada.
- **Questões aleatórias:** 10, só das semanas com nota, as erradas primeiro. Dá para incluir o que não foi estudado; sem nada estudado, entram todas. O acerto conta para cada questão, mas não muda a nota da semana. Cor e nome da matéria são os da questão. Sair no meio guarda o ponto.
- **Folhear:** todos os cartões, misturados, sem nota e sem mudar os prazos. Setas do teclado vão e voltam.
- **Fala:** 5 exercícios, um de cada tipo: sílabas, pares, palavras, frases e fala livre com tempo. Quem julga é a pessoa. O que embolou vem antes no próximo sorteio. Cada exercício é guardado como um cartão, por isso vai junto para a conta. Nada é gravado: para isso há o treino. Teclas 1 e 2.
- **Semanas:** o botão azul fica na primeira semana sem nota; em módulo de fala, na parte da vez. Semana com nota mostra "Rever" e a nota; com algo no meio, "Continuar". Nada é trancado: dá para abrir qualquer uma. Cada semana tem a sua nota; o acerto de cada questão e o prazo de cada cartão são do módulo. A nota do módulo inteiro, de antes das semanas, fica guardada, mas não aparece.
- **Resumo e Exemplos** seguem a ordem das semanas. O endereço de um assunto é a posição dele no arquivo, que não muda.
- **Fonte:** embaixo da explicação, no resultado e no banco, o link para a documentação ou o artigo que confirma a resposta (`reference` no JSON). Só entra página aberta e lida, e o link vai à seção quando a página deixa. Se ela confirma só a regra, e não o caso da questão (`partial`), o nome muda para "Leia mais". Questão sem fonte não mostra nada.
- **Questões:** as alternativas são embaralhadas, menos nas de asserção. Clicar de novo desmarca. Em branco conta como errada, e a última tela avisa quantas ficaram sem resposta; um toque no aviso leva à primeira delas. Sair no meio guarda o ponto.
- **Cartões:** os vencidos vêm antes dos novos. "Errei" volta no fim da mesma sessão. Prazos pelo mesmo cálculo do portal antigo. Em módulo com semanas, cartão novo só entra na revisão do dia depois que você responde às questões da semana ou vê um cartão dela.
- **Treino:** cada vez sorteia 5 frases, 3 perguntas e um tema, que se grava duas vezes. O botão azul fica na parte da vez, guardada só no aparelho. Sair no meio guarda as frases e o ponto, também só no aparelho; o botão vira "Continuar". Materiais só aparece quando há vídeos ou livros indicados.
- **Página de livro:** só de livro que permite reproduzir, inteira e com o crédito. No PC, a página; no celular, as mesmas frases em texto, porque a letra da página ficaria pequena demais.
- **Gravação:** para sozinha no limite (1 ou 2 minutos). O áudio fica só no aparelho, no IndexedDB, um por lugar: o novo toma o lugar do anterior. O primeiro diagnóstico nunca é trocado, para comparar quando ele for refeito. Sem microfone, dá para gravar em outro lugar e só contar aqui.
- **Contagem:** um toque a cada desvio, com um botão por tipo. Só dá para guardar depois de ouvir até o fim; antes disso, o botão é "Pular sem contar". O site não corrige sozinho, porque a transcrição automática conserta "tamo" para "estamos" e esconde o desvio.
- **Passar de semana:** no máximo o limite de desvios por minuto da semana (1 em Registro formal; de 2 a 5 em Dicção e fluência e em Clareza e estrutura, porque ninguém fala sem nenhum) nos dois últimos dias de treino daquela semana, em gravação de pelo menos três quartos do tempo. O diagnóstico manda para a semana do desvio que mais apareceu.
- **Desvios por minuto:** um quadro por tipo, na mesma escala, uma barra por dia, só os últimos 14 dias de treino. As contagens ficam só no aparelho.
- **De onde veio:** toda questão do resultado e toda resposta de cartão mostram a aula e o minuto. Nunca durante as questões. O que não está nas aulas diz isso.
- **Trecho da aula:** o botão "Aula 8 3:16" abre o vídeo numa janela, já no minuto. Ctrl e clique, ou "Abrir no YouTube", levam para lá. É o player do próprio YouTube, sem biblioteca.
- **Botão flutuante:** fica em Hoje, em Praticar, no Início, no módulo e na busca, com "Nova nota", "Revisar N cartões" e "Buscar". Não aparece nas questões, nos cartões, no treino nem em Minhas notas. Em Hoje e Praticar não repete a revisão, que já está na tela. "Nova nota" abre numa janela, já no módulo em que você está.
- **Exemplos:** todos têm desenho, que se entende sem ler o texto. Quando dá, compara o errado (✗ vermelho) com o certo (✓ verde). Com minuto, vieram da aula; sem minuto, foram criados para o site.
- **Código no exemplo:** em matéria de programação, o exemplo traz também o código inteiro e em uso: cria o objeto, chama e mostra a saída real, copiada de quando ele rodou. Até 34 linhas e 62 colunas. O uso vem primeiro, os tipos embaixo. Só fica sem código o exemplo que não tem código natural.
- **Notas:** salvas sozinhas enquanto se escreve. A nota nova só existe depois da primeira letra. `[[` liga a outra nota ou a um assunto do resumo, e cria a nota se ela não existir. Embaixo, "Citada em" mostra quem liga para ela. Se dois aparelhos mudaram a mesma nota sem sincronizar, ficam as duas: a outra ganha "(outro aparelho)" no título.
- **App de Android:** é o próprio site dentro de um APK, sem loja. Funciona sem internet, menos os vídeos. O progresso do navegador só aparece nele depois de entrar com a mesma conta. Voltar fecha o que estiver aberto; em Hoje, sai do app.
- **Avisos:** só no app, calculados e agendados no próprio celular, sem servidor: tocam sem internet e com o app fechado. "Hora de estudar" (19:00) diz o que tem no dia e quanto tempo leva. "Se ainda faltar algo" (21:30) só toca com o dia incompleto. As horas mudam e cada um pode ser desligado. São refeitos a cada mudança no progresso: dia feito não avisa. Sem abrir o app, o segundo para depois de amanhã e o primeiro, depois de duas semanas. Tocar no aviso abre Hoje.
- **Atualização do app:** site novo é baixado e entra sozinho, ao sair do app. Se não abrir em 20 segundos, volta a versão anterior. Só quando muda a parte nativa aparece "Há uma versão nova do app", em Hoje, com "Instalar".
- **Link por e-mail:** só para quem já tem conta, e só funciona no aparelho que pediu. Outro pedido, depois de um minuto.
- **Publicar:** toda nota nasce particular. Publicar é por nota, abre só para quem tem o link e pode ser desfeito a qualquer hora. O que se escreve depois só vai ao ar com "Publicar mudanças". Ligação para nota particular vira texto comum na página publicada. Apagar a nota também a tira do ar.
- **Se um pedaço do site não baixar,** a tela avisa e oferece "Tentar de novo".
- **Favoritos** são módulos. Aparecem na barra lateral só quando existe algum.
- **Cartão inteiro clicável:** em Estudar, a área toda de cada bloco (ou linha, no celular) é o link, com a ação e uma seta no lugar do botão; a principal em azul. No Início, o destaque inteiro também leva ao módulo. Alvo maior e mais perto é mais rápido de acertar (lei de Fitts). Sem nada para fazer, o bloco não tem seta nem clique.
- **Favoritar:** na faixa do módulo, um botão com borda e fundo claro; o nome aparece a partir de 1280px e, abaixo disso, só a estrela. No celular, a estrela fica na barra do alto.
- **Vídeo sem link do YouTube não aparece.** Sem nenhum vídeo, Questões e Cartões viram dois blocos no PC. O vídeo toca no próprio lugar.
- **Módulo da vez, no Início:** o das questões paradas no meio, com "Continuar"; senão, a primeira semana (ou módulo sem semanas) ainda sem nota; com tudo feito, a de nota mais baixa.
- **Configurações:** valem só no aparelho, sem ir para a conta. Mudar já vale, sem botão de salvar. Nome e explicação de um lado, controle do outro; sem espaço, o controle desce inteiro. "Sair" da conta fica só ali.
- **Tema:** segue o sistema, ou fica fixo em Claro ou Escuro. As cores usam `light-dark()`, que obedece ao `color-scheme`, fixado por `data-theme` no `index.css`. Confira no pacote final (`npm run build`), porque o build reescreve essas cores. Não use `dark:` nem `prefers-color-scheme` no CSS. No app, as barras do Android acompanham (`BarsPlugin.java`).
- **Teclado:** A a E ou 1 a 5 marcam a alternativa e Enter avança, também logo depois de clicar numa delas. Na última, com questão em branco, o Enter não entrega: só o botão "Ver nota". Nos cartões, espaço mostra a resposta e 1 a 4 dão a nota. O foco vai para a resposta e depois para o cartão novo, para o leitor de tela acompanhar. Fechar o menu do celular devolve o foco ao botão que o abriu.
- **Resultado:** cada errada mostra a questão inteira, com o cenário e as asserções. A certa mostra só a pergunta; aberta, o cenário, as asserções, a resposta e a explicação.
- **Sumário:** clicar num assunto o marca e acende o fundo dele por um instante, mesmo quando a página não rola.
- **Imagens da aula:** o `alt` no JSON diz o que se vê, sem apontar a resposta.
- **Entrar a partir de uma nota** volta para ela.

## Tela larga e tela pequena

Toda tela usa a largura que tem: o que é lista vira colunas ou blocos, e o que é uma coisa só cresce. Nada fica espremido à esquerda: o que não preenche a largura fica no centro. Texto corrido nunca passa de uns 750px por linha. Medido pela área da página, não pela janela, menos onde diz "janela".

| Tela | A partir de | O que muda |
|---|---|---|
| Hoje | janela de 1024px | As tarefas menores lado a lado; em 1600 × 900px, tudo cresce e vai para o centro |
| Praticar | janela de 768px | Os três blocos lado a lado, quando cabem |
| Início | 1500px | Destaque e capas lado a lado, até caberem na altura; daí em diante, no centro |
| Estudar | janela de 768px | As semanas viram blocos de uns 320px ou mais, lado a lado; dentro da semana, cada passo é um bloco, ou uma linha ao lado do vídeo |
| Resumo | 1500, 2016 e 2720px | Assuntos em duas, três e quatro colunas |
| Exemplos | sempre | O desenho cresce até onde a altura da tela deixa, sem empurrar o "Próximo" para fora. Com código, o desenho encolhe: os dois ficam lado a lado em tela larga e um embaixo do outro na estreita |
| Materiais | 990 e 2016px | Aulas e leitura, ou vídeos e livros, lado a lado; depois, as aulas em duas colunas |
| Notas do módulo | janela de 768px | Cartões que dividem a largura toda |
| Minhas notas | janela de 1024px | Lista de um lado; do outro, a nota aberta ou as mais recentes em cartões. Abaixo disso, uma tela de cada vez |
| Nota aberta | 1600px | Resumo do módulo ao lado |
| Busca | 900px | Cada tipo de resultado numa coluna |
| Resultado | janela de 1280px | Pergunta e respostas de um lado, explicação do outro |
| Banco de questões | 992px | Na questão aberta, alternativas de um lado, explicação do outro |
| Questões, cartões, fala e treino | janela de 1600 × 900px | Letra, alternativas e cartão maiores (variante `big:`) |
| Essas, Hoje, Praticar, Estudar, banco, resultado e Entrar | janela de 2560 × 1280px | Tudo 35% maior (variante `huge:`) |

Ao mexer no visual, fotografe todas as telas em 1852 × 1230, 1440 × 900, 2560 × 1300, 3440 × 1440, 3505 × 2336, 820 × 1180 e 375 × 812, e não só a que mudou.

## O que fica preso no alto

Em toda tela que rola, o caminho de volta e os controles continuam à vista.

| Tela | O que fica preso |
|---|---|
| Hoje, Praticar e Início (celular) | Menu e busca |
| Módulo | As abas. No celular, também uma barra na cor do módulo, com Voltar, estrela e o título, que aparece quando a faixa sai da tela |
| Resumo e Exemplos | O sumário ao lado, abaixo das abas |
| Questões, cartões, fala e treino | Sair, andamento e contagem |
| Resultado | Voltar, com o nome do módulo |
| Banco de questões | Voltar, com o nome da matéria; no PC, também o módulo e a busca |
| Busca | O campo de busca |
| Minhas notas | O título e "Nova"; na nota aberta, as ferramentas e "Publicar" (no celular, as ferramentas ficam embaixo) |
| Nota publicada | O nome do site |

O elemento preso precisa ficar fora da faixa colorida: dentro dela, sai da tela junto.

## Visual

- **Componentes:** shadcn (`src/components/ui`), nas cores deste documento. **Ícones:** Lucide, traço 1.75, 18px. Cada assunto tem o seu (`icon` no JSON e `src/ui/topicIcons.ts`).

- **Fontes:** Lora 700 nos títulos, Geist 400/500/600 no resto. Base de 16px no PC e 15px no celular; campos sempre com 16px. No código, tamanhos em `rem`, para a letra acompanhar a escolhida no navegador. Nos desenhos de 440 de largura, letra de 15 para cima.
- **Raio:** 6px em marcas pequenas, 8px em botões e campos, 10px em alternativas, 12px em capas, desenhos e janelas, 16px no destaque e nos cartões.
- **Alvo de toque:** 44px no mínimo em tela de toque, também em tablet; com mouse (`pointer-fine:`), pode ser menor.
- **Bordas, sem sombra,** menos no que flutua (menus, sugestões e avisos). Foco com contorno de 2px em azul, afastado 2px.
- **Movimento:** 150 a 220ms, só em mudança de estado. Desligado com "reduzir movimento".

- **Cor do módulo:** é o fundo da capa (`color` em `data/catalog.json`; um teste confere que são iguais). Aparece no destaque do Início, na faixa do módulo, na área da pergunta, na frente do cartão e do treino e no resultado. Fica igual nos dois temas, com texto e botão escuros (classe `.tint`).
- **Faixa do módulo:** mesma altura em todas as partes, para as abas não mudarem de lugar. Mais baixa em tela de até 820px de altura.
- **Cena da capa:** só em Hoje, no Início, na faixa e no resultado. Nas questões entra só a cor, para a imagem não dar pista.

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `bg` | `#ffffff` | `#101012` | fundo |
| `panel` | `#f4f4f5` | `#1c1c1f` | barra lateral, item escolhido |
| `line` | `#e4e4e7` | `#26262a` | divisórias, item atual da barra |
| `strong` | `#d4d4d8` | `#3a3a40` | borda de botão |
| `field` | `#8a8a93` | `#71717a` | borda de campo de texto |
| `ink` | `#18181b` | `#ececee` | texto |
| `ink2` | `#3f3f46` | `#d4d4d8` | texto secundário |
| `mute` | `#696971` | `#9a9aa3` | detalhes |
| `acc` | `#2563eb` | `#5b93f7` | ação |
| `sel` | `#eff4ff` | `#16233f` | alternativa marcada |
| `bad` | `#b42318` | `#f87171` | resposta errada |
| `ok` | `#1a7348` | `#4cb782` | resposta certa |
| `ok-bg` | `#e8f5ee` | `#14301f` | fundo do certo nos exemplos |
| `mark` | `#fef08a` | `#5c4a08` | destaque nas notas |

## Desenhos dos exemplos

- Peças prontas em `src/drawings/kit.tsx`: celular, janela, botão, campo, pessoa, balão, mão. Cada metade mede 300 × 330; a cena única, 620 × 330.
- **Letra de 21 ou mais** dentro do desenho, para dar para ler no celular. Poucas palavras.
- **Mão** é a luva branca de contorno escuro, sem braço, e não cobre texto importante.
- Cores pelos tokens, para funcionar nos dois temas. Objeto real (papel, foto, livro) pode ter cor própria.

As capas em voxel têm cor própria e não mudam no tema escuro.
