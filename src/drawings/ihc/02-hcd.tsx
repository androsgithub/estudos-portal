import { Baby, Bell, Bot, Calculator, ChartColumn, Cookie, Eye, FolderOpen, Guitar, House, Lightbulb, Lock, Mail, Mic, Pencil, Piano, Server, ShoppingCart, Stethoscope, Store, Tag, Undo2, type LucideIcon } from 'lucide-react'
import { ACC, arrow, bad, BAD, BG, box, btn, clock, cross, duo, field, good, hand, ico, INK, INK2, LINE, lines, list, MARK, MUTE, o, OK, OKBG, p, PANEL, person, phone, r, say, SEL, side, solo, STRONG, t, tick, win, type Drawings } from '../kit'

const step = (x: number, y: number, w: number, text: string, on = false, h = 52) => <g>{r(x, y, w, h, { r: 10, f: on ? SEL : PANEL, c: on ? ACC : STRONG })}{t(x + w / 2, y + h / 2 + 8, text, { b: on })}</g>
const cookie = (two: boolean) => win(<>
  {lines(28, 62, 230, 3)}{r(20, 132, 260, 176, { r: 12, c: STRONG })}{t(150, 170, 'Usar seus dados?', { b: true, s: 23 })}
  {two ? <>{btn(34, 196, 232, 'Aceitar', { line: true, h: 46 })}{btn(34, 250, 232, 'Recusar', { line: true, h: 46 })}</> : <>{btn(34, 196, 232, 'Aceitar', { h: 56, s: 26 })}{t(150, 288, 'recusar', { s: 21, c: STRONG })}</>}
</>)
const wire = (color: boolean) => win(<>
  {r(24, 58, 252, 86, { f: color ? '#f9a8d4' : LINE })}{color && ico(ShoppingCart, 150, 101, 54, '#9d174d')}{!color && p('M24 58l252 86M276 58l-252 86', { c: STRONG, w: 2 })}
  {lines(24, 164, 200, 3, 18, color ? '#c4b5fd' : STRONG)}{r(24, 236, 252, 54, { f: color ? '#7c3aed' : LINE })}{t(150, 270, 'Comprar', { b: true, c: color ? '#fff' : INK2 })}
</>)

export default {
  'Site que não cabe no celular': duo('Site cortado na tela do celular e o mesmo site ajustado à tela',
    bad('Cortado', phone(<>{t(66, 64, 'Curso de info', { a: 'start', s: 26, b: true })}{list(6, (i) => r(66, 88 + i * 26, 172, 10, { r: 5, f: STRONG }))}{r(150, 252, 88, 44, { r: 0, f: ACC })}{t(232, 281, 'Compr', { a: 'end', c: 'var(--acc-ink)', b: true })}{p('M240 30v270', { c: BAD, d: '6 6' })}</>)),
    good('Cabe na tela', phone(<>{t(74, 58, 'Curso de', { a: 'start', s: 25, b: true })}{t(74, 88, 'informática', { a: 'start', s: 25, b: true })}{lines(74, 112, 150, 6)}{btn(74, 246, 152, 'Comprar')}</>))),
  'Cadastro com queda no passo 2': solo('Gráfico de barras: 100 pessoas no passo 1, 38 no passo 2, 35 no passo 3', <>
    {([[90, 100], [250, 38], [410, 35]] as const).map(([x, n], i) => <g key={x}>{r(x, 270 - n * 2.1, 110, n * 2.1, { r: 6, f: i === 1 ? BAD : ACC })}{t(x + 55, 260 - n * 2.1, n, { b: true, s: 28 })}{t(x + 55, 306, `Passo ${i + 1}`, { s: 24 })}</g>)}
    {arrow(214, 86, 290, 160, BAD, 4)}{t(420, 60, 'O que trava aqui?', { b: true, s: 26, c: BAD })}{t(420, 94, 'Pergunte a 3 pessoas.', { s: 24, c: INK2 })}
  </>),
  'Visitas de robôs': duo('Dez visitas contadas, sendo seis de robôs, e só quatro de gente depois do filtro',
    bad('10 visitas', <>{list(10, (i) => i % 5 < 3 ? ico(Bot, 38 + (i % 5) * 56, 110 + Math.floor(i / 5) * 90, 46, BAD) : <g>{person(38 + (i % 5) * 56, 96 + Math.floor(i / 5) * 90, 'neutra', 0.55)}</g>)}{t(150, 290, 'robô conta como gente', { s: 24, c: INK2 })}</>),
    good('4 pessoas', <>{list(4, (i) => person(75 + (i % 2) * 150, 76 + Math.floor(i / 2) * 104, 'feliz', 0.85))}{t(150, 290, 'sem os robôs', { s: 24, c: INK2 })}</>)),
  'Clique que não recarrega a página': duo('O servidor não vê o clique, e com uma tag na página o clique é registrado',
    bad('Servidor não sabe', <>{btn(70, 24, 160, 'Ver mais', { h: 54 })}{hand(212, 48, 1.2)}{p('M150 110v60', { c: STRONG, d: '6 8' })}{cross(150, 186, 1.2)}{ico(Server, 150, 262, 80, MUTE)}</>),
    good('A tag avisa', <>{btn(70, 24, 160, 'Ver mais', { h: 54 })}{hand(212, 48, 1.2)}{arrow(150, 100, 150, 208, OK, 4)}{ico(Tag, 200, 156, 44, OK)}{ico(ChartColumn, 150, 262, 80, OK)}</>)),

  'Caixa já marcada': duo('Caixa de propaganda já marcada pelo site e caixa vazia que a própria pessoa marca',
    bad('Já veio marcada', win(<>{lines(28, 70, 230, 3)}{box(28, 160, true, BAD)}{t(70, 184, 'Quero propaganda', { a: 'start', s: 23 })}{t(150, 258, 'Ninguém disse sim', { b: true, c: BAD, s: 24 })}</>)),
    good('Você é quem marca', win(<>{lines(28, 70, 230, 3)}{box(28, 160, false)}{t(70, 184, 'Quero propaganda', { a: 'start', s: 23 })}{hand(46, 180, 1.4)}</>))),
  'Aceitar e Recusar lado a lado': duo('Aceitar enorme e recusar apagado, e os dois botões iguais', bad('Um grita, outro some', cookie(false)), good('Mesmo destaque', cookie(true))),
  'Aceito tudo, sem opção': duo('Um único botão Aceito tudo e três perguntas separadas',
    bad('Tudo junto', win(<>{lines(28, 70, 230, 6)}{btn(28, 210, 244, 'Aceito tudo', { h: 62, s: 26 })}</>)),
    good('Uma pergunta por fim', win(<>{['Entregar', 'Ofertas', 'Pesquisas'].map((x, i) => <g key={x}>{t(28, 98 + i * 68, x, { a: 'start', s: 25 })}{r(206, 74 + i * 68, 62, 32, { r: 16, f: i ? STRONG : OK })}{o(i ? 222 : 252, 90 + i * 68, 12, { f: '#fff' })}{p(`M28 ${124 + i * 68}h240`, { c: LINE, w: 2 })}</g>)}{t(150, 296, 'cada um você decide', { s: 21, c: INK2 })}</>))),
  'Sair da lista de e-mails': duo('Sair da lista pedindo senha, motivo e ligação, e sair com um clique',
    bad('Um labirinto', <>{['Entre na conta', 'Diga o motivo', 'Ligue para nós', 'Espere 10 dias'].map((x, i) => <g key={x}>{step(50, 10 + i * 80, 200, x)}{i < 3 && arrow(150, 64 + i * 80, 150, 86 + i * 80, BAD)}</g>)}</>),
    good('Um clique', <>{ico(Mail, 150, 80, 110, INK2)}{btn(50, 180, 200, 'Sair da lista', { h: 60, s: 24 })}{hand(226, 208, 1.3)}{t(150, 296, 'pronto', { b: true, c: OK, s: 26 })}</>)),

  'Sistema entregue um ano depois': solo('Linha do tempo em cascata: requisitos, projeto, código e entrega, com a reclamação só no fim', <>
    {['Requisitos', 'Projeto', 'Código', 'Entrega'].map((x, i) => <g key={x}>{step(14 + i * 120, 20 + i * 58, 134, x, i === 3)}{i < 3 && p(`M${148 + i * 120} ${46 + i * 58}h20v26`, { c: MUTE })}</g>)}
    {t(110, 250, '1 ano sem', { s: 26, c: INK2 })}{t(110, 282, 'ninguém ver', { s: 26, c: INK2 })}{person(566, 214, 'triste', 1.05)}{say(396, 26, 214, ['Não era isso.'], 560, { c: BAD, s: 25 })}
  </>),
  'Protótipo antes do contrato grande': solo('Espiral que começa pequena no protótipo e só cresce depois de testar', <>
    {p('M190 165c0-22 34-22 34 4c0 40-76 40-76-6c0-62 124-62 124 8c0 86-176 86-176-10c0-108 230-108 230 14c0 72-60 112-120 116', { c: ACC, w: 5 })}{o(190, 165, 9, { f: ACC })}
    {arrow(400, 80, 246, 150, INK2)}{t(410, 74, '1. protótipo pequeno', { a: 'start', s: 21 })}{arrow(400, 170, 290, 176, INK2)}{t(410, 178, '2. testa o risco', { a: 'start', s: 24 })}{arrow(400, 264, 336, 232, INK2)}{t(410, 272, '3. só então cresce', { a: 'start', s: 23 })}
  </>),
  'Começar pelo sistema antigo': solo('Avaliar no centro, ligado a requisitos, projeto, protótipo e código; começa pelo sistema antigo', <>
    {([[130, 60, 'Requisitos'], [490, 60, 'Projeto'], [130, 270, 'Protótipo'], [490, 270, 'Código']] as const).map(([x, y, n]) => <g key={n}>{p(`M310 165L${x} ${y}`, { c: MUTE })}{step(x - 74, y - 26, 148, n)}</g>)}
    {o(310, 165, 66, { f: SEL, c: ACC, w: 3 })}{t(310, 173, 'Avaliar', { b: true, s: 27 })}{t(310, 30, 'começa aqui', { b: true, c: ACC, s: 24 })}{arrow(310, 42, 310, 92, ACC, 4)}
  </>),
  'Sair programando': duo('Código emaranhado sem documentação, e projeto com processo e papéis',
    bad('Sem processo', <>{p('M60 60C260 10 270 160 130 150S40 230 170 240 280 90 160 80 20 130 90 210 270 250 230 160 70 90 60 150', { c: BAD, w: 5 })}{t(150, 316, 'Quem entende isso?', { b: true, c: BAD, s: 24 })}</>),
    good('Com documentação', <>{['Entender', 'Desenhar', 'Programar'].map((x, i) => <g key={x}>{step(70, 24 + i * 86, 160, x)}{i < 2 && arrow(150, 78 + i * 86, 150, 106 + i * 86, OK)}</g>)}{t(150, 300, 'qualquer um continua', { c: INK2, s: 24 })}</>)),

  'Recepção da clínica': duo('Perguntar à diretora, que não usa o sistema, ou à recepcionista, que usa o dia todo',
    bad('Só quem compra', <>{person(150, 160, 'neutra', 1.4)}{say(20, 26, 260, ['Compre o mais barato.'], 130)}{t(150, 310, 'direção', { s: 25, c: INK2 })}</>),
    good('Quem usa', <>{person(150, 160, 'feliz', 1.4, '#0d9488')}{ico(Stethoscope, 236, 226, 46, '#0d9488')}{say(14, 26, 272, ['Atendo e digito junto.'], 130)}{t(150, 310, 'recepção', { s: 25, c: INK2 })}</>)),
  'Um dia no caixa do mercado': duo('Reunião em que dizem que está tudo certo, e observação no caixa, com fila e leitor falhando',
    side('Na reunião', <>{r(30, 210, 240, 26, { r: 12, f: '#a16207' })}{person(80, 150, 'feliz', 0.95)}{person(220, 150, 'feliz', 0.95)}{r(30, 200, 240, 34, { r: 12, f: '#a16207' })}{say(40, 28, 220, ['Está tudo certo.'], 90)}</>),
    good('No caixa', <>{ico(Store, 70, 80, 90, ACC)}{person(84, 190, 'triste', 0.95)}{[178, 224, 270].map((x) => <g key={x}>{person(x, 200, 'triste', 0.55, MUTE)}</g>)}{say(128, 34, 166, ['O leitor falha', '3 vezes!'], 140, { s: 21 })}{t(150, 304, 'aqui aparece', { b: true, c: OK, s: 24 })}</>)),
  'Função que ninguém pediu': duo('Equipe um mês fazendo uma função, e uma conversa antes de começar',
    bad('1 mês de trabalho', <>{ico(Lightbulb, 150, 84, 100, '#d97706')}{r(50, 166, 200, 62, { r: 10, f: PANEL, c: STRONG })}{t(150, 206, 'Função nova', { b: true, s: 25 })}{t(150, 280, '0 pessoas usam', { b: true, c: BAD, s: 27 })}</>),
    good('1 conversa antes', <>{person(80, 200, 'feliz')}{person(220, 200, 'neutra', 1, '#0d9488')}{say(10, 18, 160, ['Isso ajuda?'], 70)}{say(128, 92, 162, ['Não preciso.'], 220, { f: SEL, c: ACC })}{t(150, 312, 'mês poupado', { b: true, c: OK, s: 25 })}</>)),
  'Testar, ajustar, testar': solo('Três rodadas pequenas de testar e ajustar, cada uma melhor que a anterior', <>
    {[0, 1, 2].map((i) => <g key={i}>{o(110 + i * 200, 130, 72, { c: [STRONG, ACC, OK][i], w: 6 })}{t(110 + i * 200, 124, 'testar', { s: 25, b: true })}{t(110 + i * 200, 154, 'ajustar', { s: 25 })}{i < 2 && arrow(192 + i * 200, 130, 226 + i * 200, 130, INK2, 4)}{t(110 + i * 200, 242, ['8 problemas', '3 problemas', '0 problemas'][i], { s: 25, c: i === 2 ? OK : INK2, b: i === 2 })}</g>)}{t(310, 306, 'rodadas pequenas custam pouco', { s: 25, c: INK2 })}
  </>),

  'Contador e primeira declaração': duo('Contador que quer atalhos e jovem na primeira declaração que quer explicação',
    side('Faz 40 por ano', <>{person(110, 176, 'feliz', 1.25)}{ico(Calculator, 230, 230, 70, MUTE)}{say(20, 26, 260, ['Quero atalhos.'], 100, { s: 24 })}</>),
    side('Primeira vez', <>{person(110, 176, 'triste', 1.25, '#0d9488')}{t(230, 254, '?', { s: 80, b: true, c: '#0d9488' })}{say(10, 26, 280, ['O que é dependente?'], 100, { s: 24 })}</>)),
  'Declaração no último dia': duo('Casa barulhenta que faz perder tudo e rascunho salvo sozinho',
    bad('Interrompeu, perdeu', <>{ico(House, 150, 130, 230, STRONG, 1)}{person(150, 150, 'triste', 0.95)}{ico(Baby, 62, 60, 56, BAD)}{ico(Bell, 240, 60, 52, BAD)}{t(150, 300, 'começar de novo', { b: true, c: BAD, s: 25 })}</>),
    good('Rascunho salvo', win(<>{field(28, 94, 244, 'Renda', 'R$ 32.000')}{field(28, 174, 244, 'Despesas')}{r(28, 240, 244, 48, { f: OKBG })}{tick(54, 264)}{t(166, 272, 'Salvo às 22:41', { b: true, c: OK })}</>))),
  '"Usuário médio de 18 a 60 anos"': duo('Uma silhueta sem rosto que não ajuda e uma pessoa com nome, idade e medo',
    bad('Ninguém', <>{p('M90 230v-10a44 44 0 0 1 44-44h32a44 44 0 0 1 44 44v10z', { f: STRONG })}{o(150, 124, 40, { f: STRONG })}{t(150, 142, '?', { s: 48, b: true, c: 'var(--bg)' })}{t(150, 280, '18 a 60 anos', { s: 26 })}{t(150, 312, 'gosta de coisas', { s: 24, c: INK2 })}</>),
    good('Alguém', <>{person(150, 90, 'feliz', 1.3, '#0d9488')}{t(150, 228, 'Rafa, 19 anos', { s: 27, b: true })}{t(150, 264, 'estuda no ônibus', { s: 24, c: INK2 })}{t(150, 296, 'internet ruim', { s: 24, c: INK2 })}</>)),
  'Dona Lúcia, 67 anos': solo('Dona Lúcia usa óculos e tem medo de apagar tudo; por isso letra maior e botão Desfazer', <>
    {person(110, 130, 'neutra', 1.7, '#7c3aed')}{o(94, 123, 14, { c: INK, w: 3.5 })}{o(126, 123, 14, { c: INK, w: 3.5 })}{p('M108 121h4M80 119l-14-4M140 119l14-4', { c: INK, w: 3 })}
    {t(230, 90, 'usa óculos', { a: 'start', s: 25 })}{arrow(362, 82, 408, 82, OK, 4)}{t(424, 98, 'Letra', { a: 'start', s: 50, b: true })}
    {t(230, 226, 'medo de', { a: 'start', s: 25 })}{t(230, 256, 'apagar tudo', { a: 'start', s: 25 })}{arrow(372, 234, 408, 234, OK, 4)}{btn(420, 202, 186, 'Desfazer', { h: 64, s: 27 })}{ico(Undo2, 513, 296, 38, ACC)}
  </>),

  'Vinte perguntas para mil alunos': solo('Um questionário enviado a uma multidão de alunos', <>
    {r(30, 30, 190, 270, { r: 12, c: MUTE, w: 2.5 })}{[0, 1, 2, 3].map((i) => <g key={i}>{lines(50, 56 + i * 60, 140, 1)}{[0, 1, 2, 3, 4].map((j) => <g key={j}>{o(60 + j * 30, 86 + i * 60, 9, { f: j === (i * 3 + 1) % 5 ? ACC : 'none', c: MUTE })}</g>)}</g>)}
    {arrow(240, 165, 290, 165, INK2, 4)}{list(24, (i) => person(330 + (i % 8) * 36, 90 + Math.floor(i / 8) * 64, 'neutra', 0.42, [ACC, MUTE, '#0d9488'][i % 3]))}{t(456, 300, '1.000 respostas', { b: true, s: 27 })}
  </>),
  'Conversa com cinco enfermeiras': solo('Conversa em que uma resposta puxa a próxima pergunta', <>
    {person(80, 220, 'feliz', 1.25)}{person(540, 220, 'neutra', 1.25, '#0d9488')}{say(20, 20, 270, ['O que mais atrasa?'], 90, { s: 24 })}{say(330, 66, 276, ['Procurar a ficha.'], 540, { f: SEL, c: ACC, s: 24 })}{say(150, 160, 250, ['Onde ela fica?'], 172, { s: 24 })}{t(310, 306, 'uma resposta puxa a outra', { s: 25, c: INK2 })}
  </>),
  '"Agora eu procuraria o carrinho aqui"': solo('Pessoa usando a loja e dizendo em voz alta o que pensa', <>
    {win(<>{lines(30, 64, 180, 3)}{list(4, (i) => r(30 + (i % 2) * 124, 130 + Math.floor(i / 2) * 88, 112, 76, { f: PANEL }))}{o(250, 74, 30, { c: ACC, d: '6 6', w: 3 })}</>)}
    {hand(252, 80, 1.4)}{person(480, 226, 'neutra', 1.35)}{say(326, 20, 284, ['Agora eu procuraria', 'o carrinho aqui.'], 480, { s: 25 })}{ico(Mic, 580, 250, 46, BAD)}
  </>),
  '"Eu sempre leio tudo"': duo('A pessoa diz que lê tudo, mas o olhar pula o texto e vai direto ao botão',
    side('O que ela diz', <>{person(150, 196, 'feliz', 1.35)}{say(20, 34, 260, ['Eu sempre leio tudo.'], 130)}</>),
    side('O que você vê', win(<>{lines(28, 66, 236, 8)}{btn(80, 238, 140, 'Aceito', { h: 54 })}{p('M150 62q60 90 0 168', { c: BAD, w: 4, d: '8 8' })}{hand(200, 262, 1.2)}{t(234, 226, 'pulou', { b: true, c: BAD })}</>))),

  'Papel e lápis': solo('Três rabiscos de tela em papel, dois deles descartados', <>
    {[0, 1, 2].map((i) => <g key={i} opacity={i === 1 ? 1 : 0.55}>{r(20 + i * 200, 24, 170, 230, { r: 4, f: '#fdfbf0', c: '#a1a1aa' })}{p(`M${38 + i * 200} 60q60-8 130 2`, { c: '#3f3f46' })}{i === 0 && p('M40 90h60v50h-62zM118 90h56v52h-58zM40 170h130', { c: '#3f3f46' })}{i === 1 && p('M240 90h130v60h-132zM242 176h126M242 196h90M250 218h110v24h-112z', { c: '#3f3f46' })}{i === 2 && p('M440 92h132M440 122h132M440 152h132M440 182h132', { c: '#3f3f46' })}</g>)}
    {cross(105, 292, 1.3)}{cross(505, 292, 1.3)}{tick(305, 292, 1.5)}{ico(Pencil, 392, 268, 48, '#d97706')}
  </>),
  'Wireframe cinza': duo('Tela colorida em que a conversa vira a cor, e a mesma tela em cinza',
    side('Com cor', <>{wire(true)}</>), good('Em cinza', wire(false))),
  'Tela pronta cedo demais': duo('Tela muito bonita que faz o cliente achar que acabou, e rascunho que convida a opinar',
    bad('Parece pronta', <><g transform="translate(66 0) scale(.56)">{wire(true)}</g>{person(150, 262, 'feliz', 0.85)}{r(20, 188, 260, 34, { r: 10, c: MUTE })}{t(150, 212, 'Já posso usar amanhã?', { s: 22 })}</>),
    good('Parece rascunho', <><g transform="translate(66 0) scale(.56)">{wire(false)}</g>{person(150, 262, 'feliz', 0.85)}{r(20, 188, 260, 34, { r: 10, c: MUTE })}{t(150, 212, 'O preço vem antes.', { s: 22 })}</>)),
  'Storyboard': solo('Quatro quadros: a pessoa sente fome, abre o aplicativo, escolhe e recebe', <>
    {['Tem fome', 'Escolhe', 'Espera', 'Come'].map((x, i) => <g key={x}>{r(10 + i * 152, 50, 142, 176, { r: 8, c: MUTE, w: 2.5 })}{t(81 + i * 152, 264, `${i + 1}. ${x}`, { s: 24 })}{i < 3 && arrow(140 + i * 152, 34, 174 + i * 152, 34, MUTE)}</g>)}
    {person(81, 126, 'triste')}{r(200, 66, 66, 140, { r: 10, c: INK2 })}{list(3, (i) => r(210, 82 + i * 38, 46, 28, { r: 5, f: i === 1 ? ACC : LINE }))}{hand(238, 134)}{clock(385, 138, 48, 20)}{person(537, 126, 'feliz')}
  </>),

  '"Pasta" ou "etiqueta"?': duo('E-mail guardado em uma única pasta, ou com várias etiquetas',
    side('Pasta: um lugar só', <>{ico(Mail, 150, 72, 74, INK2)}{arrow(150, 116, 150, 158, INK2)}{ico(FolderOpen, 150, 224, 124, '#d97706')}{t(150, 316, 'Faculdade', { s: 25 })}</>),
    side('Etiqueta: vários', <>{ico(Mail, 150, 72, 74, INK2)}{([['Faculdade', ACC], ['Urgente', BAD], ['Grupo', OK]] as const).map(([x, c], i) => <g key={x}>{r(66, 134 + i * 60, 168, 46, { r: 23, f: c })}{t(150, 165 + i * 60, x, { b: true, c: 'var(--bg)' })}</g>)}</>)),
  'Botão à direita, com 48 px': solo('Botão no canto direito da tela, com a medida de 48 pixels de altura', <>
    {win(<>{lines(40, 70, 520, 4, 24)}{btn(400, 214, 180, 'Continuar', { h: 72, s: 27 })}</>, 10, 10, 600, 310)}{p('M376 214v72M368 214h16M368 286h16', { c: BAD })}{t(358, 259, '48 px', { a: 'end', b: true, c: BAD, s: 27 })}{arrow(60, 250, 230, 250, BAD, 4)}{t(145, 236, 'à direita', { c: BAD, s: 25 })}
  </>),
  'Carrinho de compras': duo('A ideia de juntar e pagar depois, e o desenho do carrinho na tela',
    side('A ideia: conceitual', <>{list(3, (i) => r(24 + i * 90, 40, 72, 60, { f: ['#fca5a5', '#93c5fd', '#86efac'][i] }))}{[60, 150, 240].map((x) => <g key={x}>{arrow(x, 112, 150 + (x - 150) * 0.3, 160, INK2)}</g>)}{r(60, 170, 180, 58, { r: 10, f: SEL, c: ACC })}{t(150, 207, 'juntar tudo', { b: true, s: 24 })}{arrow(150, 236, 150, 268, INK2)}{t(150, 302, 'pagar uma vez', { b: true, s: 25 })}</>),
    side('O desenho: físico', win(<>{ico(ShoppingCart, 150, 164, 130, ACC)}{o(214, 104, 24, { f: BAD })}{t(214, 113, '3', { b: true, c: 'var(--bg)', s: 26 })}{t(150, 286, 'ícone, cor, tamanho', { s: 23, c: INK2 })}</>))),
  'Tela bonita, fluxo errado': duo('Tela enfeitada que pede o cartão antes de mostrar o preço, e tela simples na ordem certa',
    bad('Bonita e fora de ordem', <>{r(6, 10, 288, 310, { r: 16, f: '#ede9fe', c: '#7c3aed' })}{['1. Cartão', '2. Cadastro', '3. Ver o preço'].map((x, i) => <g key={x}>{r(28, 40 + i * 92, 244, 66, { r: 33, f: '#7c3aed' })}{t(150, 82 + i * 92, x, { b: true, c: '#fff', s: 26 })}</g>)}</>),
    good('Simples e na ordem', <>{r(6, 10, 288, 310, { r: 12, c: MUTE })}{['1. Ver o preço', '2. Cadastro', '3. Cartão'].map((x, i) => <g key={x}>{r(28, 40 + i * 92, 244, 66, { c: STRONG })}{t(150, 82 + i * 92, x, { s: 26 })}</g>)}</>)),
  // Assuntos novos das semanas
  'Ficha de papel na recepção': duo('Ficha com nome e CPF aberta no balcão para outra pessoa ler, e a ficha guardada numa gaveta trancada',
    bad('À vista de todos', <>{r(20, 210, 260, 22, { r: 5, f: STRONG })}{r(40, 60, 130, 146, { f: BG, c: INK2 })}{t(105, 96, 'Ana Reis', { b: true })}{t(105, 130, 'CPF 123…', { s: 21 })}{lines(56, 150, 96, 2)}{ico(Eye, 232, 110, 72, BAD, 2)}{t(150, 286, 'qualquer um lê', { c: BAD, b: true, s: 24 })}</>),
    good('Guardada', <>{r(50, 40, 200, 80, { c: INK2 })}{r(50, 128, 200, 100, { c: OK, w: 3 })}{r(120, 74, 60, 10, { r: 5, f: STRONG })}{ico(Lock, 150, 178, 56, OK, 2.2)}{t(150, 286, 'só quem precisa', { c: OK, b: true, s: 24 })}</>)),
  'Cookie que reconhece você': solo('O mesmo navegador visita o site em dois dias; no segundo, o site o reconhece pelo cookie', <>
    {win(<>{t(150, 100, 'segunda', { c: INK2, s: 23 })}{ico(Cookie, 150, 176, 92, '#b45309', 1.8)}{t(150, 270, 'guarda o nº 482', { s: 23 })}</>)}
    {arrow(302, 170, 322, 170, ACC, 4)}
    <g transform="translate(320 0)">{win(<>{t(150, 100, 'terça', { c: INK2, s: 23 })}{ico(Cookie, 74, 176, 60, '#b45309', 1.8)}{t(184, 168, 'Nº 482,', { s: 25, b: true, c: ACC })}{t(184, 200, 'é você!', { s: 25, b: true, c: ACC })}{t(150, 270, 'identifica alguém', { s: 23 })}</>)}</g>
  </>),
  'Total de visitas do mês': duo('Lista com o nome e o horário de cada pessoa, e um número só com o total de visitas',
    side('Dado pessoal', win(<>{['Ana 8h12', 'Beto 8h15', 'Caio 8h31', 'Duda 9h04'].map((x, i) => <g key={x}>{o(44, 88 + i * 56, 16, { f: '#f2c79b', c: INK2 })}{t(76, 96 + i * 56, x, { a: 'start', s: 24 })}</g>)}</>)),
    side('Só um número', win(<>{t(150, 180, '12 mil', { b: true, s: 56 })}{t(150, 226, 'visitas em março', { c: INK2, s: 24 })}</>))),
  'CPF que ninguém precisava pedir': duo('Cadastro de boletim que pede nome, CPF e celular, e cadastro que pede só o e-mail',
    bad('Pede demais', win(<>{t(150, 74, 'Boletim', { b: true, s: 24 })}{field(28, 116, 244, 'E-mail')}{field(28, 192, 244, 'CPF', '', { bad: true })}{field(28, 268, 244, 'Celular', '', { bad: true })}</>)),
    good('Só o que usa', win(<>{t(150, 74, 'Boletim', { b: true, s: 24 })}{field(28, 126, 244, 'E-mail', '', { on: true })}{btn(28, 200, 244, 'Quero receber')}</>))),

  'Guia de cores e palavras': duo('Três botões da mesma ação com cores e nomes diferentes, e três botões iguais',
    bad('Cada um de um jeito', <>{btn(50, 30, 200, 'Gravar', { h: 62, s: 25, f: '#7c3aed', c: '#fff' })}{btn(50, 126, 200, 'Salvar', { h: 62, s: 25 })}{btn(50, 222, 200, 'Guardar', { h: 62, s: 25, f: '#15803d', c: '#fff' })}</>),
    good('Um guia só', <>{btn(50, 30, 200, 'Salvar', { h: 62, s: 25 })}{btn(50, 126, 200, 'Salvar', { h: 62, s: 25 })}{btn(50, 222, 200, 'Salvar', { h: 62, s: 25 })}</>)),
  'Protótipo para mostrar': duo('Documento cheio de texto que ninguém entende, e um celular com a ideia para tocar',
    bad('Explicar por escrito', <>{r(60, 10, 180, 210, { c: MUTE })}{lines(78, 34, 146, 10)}{person(150, 256, 'neutra', 0.8)}{t(214, 262, '?', { s: 44, b: true, c: BAD })}</>),
    good('Mostrar', phone(<>{t(150, 72, 'Marcar', { b: true, s: 25 })}{btn(70, 100, 160, 'Seg, 9h', { line: true })}{btn(70, 160, 160, 'Ter, 14h', { line: true })}{btn(70, 236, 160, 'Confirmar')}{hand(222, 272, 1.2)}</>))),
  'Teste com quem usa': solo('Uma pessoa usa o celular enquanto outra observa e anota', <>
    {person(170, 150, 'neutra', 1.4)}{r(226, 176, 62, 104, { r: 10, c: INK2, w: 3 })}{btn(234, 236, 46, 'Ok', { h: 30, s: 21 })}{hand(274, 262, 1.1)}
    {person(470, 150, 'feliz', 1.4)}{r(360, 196, 74, 92, { r: 6, c: INK2 })}{lines(370, 212, 56, 4, 17)}{ico(Pencil, 432, 268, 36, ACC, 2)}
    {t(170, 312, 'usa sem ajuda', { s: 24, b: true })}{t(470, 312, 'olha e anota', { s: 24, b: true })}
  </>),
  'Banco com dois pés': duo('Banco com dois pés caindo e banco com três pés firme',
    bad('Falta o teste', <>{t(150, 34, 'interface', { b: true, s: 24 })}<g transform="rotate(14 150 120)">{r(50, 90, 200, 24, { r: 8, f: '#d6a76c', c: '#8a5a24' })}{p('M84 116l-14 130M150 116v132', { c: '#8a5a24', w: 13 })}</g>{p('M216 146l14 120', { c: BAD, d: '8 9', w: 4 })}{t(150, 312, 'guia + protótipo', { s: 23, c: BAD, b: true })}</>),
    good('Os três', <>{t(150, 34, 'interface', { b: true, s: 24 })}{r(50, 74, 200, 24, { r: 8, f: '#d6a76c', c: '#8a5a24' })}{p('M84 100l-22 172M150 100v176M216 100l22 172', { c: '#8a5a24', w: 13 })}{t(150, 312, 'guia + protótipo + teste', { s: 23, c: OK, b: true })}</>)),

  'Comentário no lugar do desenho': duo('Menu desenhado em todos os detalhes e uma caixa simples com um comentário ao lado',
    bad('Horas no detalhe', win(<>{r(30, 60, 150, 44, { f: SEL, c: ACC })}{t(44, 90, 'Mais ▾', { a: 'start', b: true })}{['Preços', 'Ajuda', 'Conta', 'Sair'].map((x, i) => <g key={x}>{r(30, 106 + i * 46, 150, 46, { r: 2, c: STRONG })}{t(44, 136 + i * 46, x, { a: 'start' })}</g>)}{clock(234, 190, 38, 50, BAD)}</>)),
    good('Uma caixa e a nota', win(<>{r(30, 60, 110, 44, { r: 2, f: STRONG })}{r(84, 134, 190, 78, { r: 12, f: MARK })}{t(179, 166, 'menu que', { b: true, c: INK })}{t(179, 194, 'abre', { b: true, c: INK })}{p('M112 106v44', { c: '#d97706', w: 3 })}{clock(150, 262, 34, 5, OK)}</>))),
  'Botão que leva à outra tela': solo('Uma linha sai do terceiro botão da primeira tela e chega na tela Área restrita', <>
    {r(14, 30, 270, 220, { r: 4, c: MUTE, w: 2.5 })}{[0, 1, 2].map((i) => <g key={i}>{r(30 + i * 82, 50, 72, 34, { r: 2, f: i === 2 ? SEL : STRONG, c: i === 2 ? ACC : undefined })}</g>)}{r(30, 104, 236, 70, { r: 2, f: LINE })}{lines(30, 194, 220, 2)}
    {r(400, 66, 206, 190, { r: 4, c: MUTE, w: 2.5 })}{t(503, 104, 'Área restrita', { b: true, s: 24 })}{r(424, 126, 158, 30, { r: 2, c: STRONG })}{r(424, 168, 158, 30, { r: 2, c: STRONG })}{r(454, 210, 98, 30, { r: 2, f: STRONG })}
    {o(266, 67, 8, { f: ACC })}{p('M274 67c70 0 50 94 118 94', { c: ACC, w: 4 })}{arrow(380, 161, 398, 161, ACC, 4)}{hand(236, 74, 1.1)}
    {t(150, 296, 'clicou aqui', { s: 25, c: INK2 })}{t(503, 296, 'vai para cá', { s: 25, c: INK2 })}
  </>),
  'Quadro do tamanho da tela': duo('Desenho maior que o monitor, com a borda cortada, e desenho que cabe certinho no monitor',
    bad('Sobra', <>{r(50, 50, 200, 130, { r: 6, c: INK2, w: 6 })}{p('M130 186h40v34h-40zM100 224h100', { c: INK2, w: 6 })}{r(34, 34, 232, 176, { r: 2, f: 'none', c: BAD, d: '9 7', w: 3 })}{t(150, 286, 'parte fica de fora', { s: 24, c: BAD, b: true })}</>),
    good('Cabe', <>{r(50, 50, 200, 130, { r: 6, c: INK2, w: 6 })}{p('M130 186h40v34h-40zM100 224h100', { c: INK2, w: 6 })}{r(60, 60, 180, 110, { r: 2, f: SEL, c: OK, w: 3 })}{t(150, 286, 'medida do aparelho', { s: 24, c: OK, b: true })}</>)),
  'Beco sem saída': duo('Tela de Ajuda sem nenhum botão de voltar e a mesma tela com a seta Voltar',
    bad('E agora?', phone(<>{t(150, 84, 'Ajuda', { b: true, s: 28 })}{lines(74, 116, 150, 7)}{o(150, 276, 18, { c: BAD, d: '5 5', w: 3 })}{t(150, 285, '?', { b: true, c: BAD, s: 25 })}</>)),
    good('Dá para voltar', phone(<>{r(66, 32, 106, 40, { f: SEL, c: ACC })}{t(119, 60, '← Voltar', { b: true, c: ACC, s: 22 })}{t(150, 142, 'Ajuda', { b: true, s: 28 })}{lines(74, 168, 150, 6)}{hand(156, 64, 1.1)}</>))),

  'Página crua e página com estilo': duo('Página só com texto preto sem espaço e a mesma página com título grande, espaço e botão azul',
    side('Sem o CSS', win(<><text x={20} y={70} fontSize={22} fontFamily="Times New Roman, serif" fontWeight={700} fill={INK}>Meu site</text><text x={20} y={94} fontSize={21} fontFamily="Times New Roman, serif" fill={INK}>Aulas de violão para</text><text x={20} y={116} fontSize={21} fontFamily="Times New Roman, serif" fill={INK}>quem está começando.</text>{r(20, 124, 76, 26, { r: 0, f: '#e4e4e7', c: '#71717a', w: 1.5 })}<text x={58} y={143} fontSize={21} fontFamily="Times New Roman, serif" textAnchor="middle" fill="#18181b">Entrar</text></>)),
    side('Com o CSS', win(<>{t(28, 96, 'Meu site', { a: 'start', b: true, s: 36 })}{t(28, 146, 'Aulas de violão para', { a: 'start', s: 23 })}{t(28, 178, 'quem está começando.', { a: 'start', s: 23 })}{btn(28, 212, 130, 'Entrar', { h: 54 })}</>))),
  'Menu que não abre': duo('Clique num menu que não abre porque falta o JavaScript, e o mesmo menu aberto',
    bad('Só o CSS', win(<>{btn(40, 70, 160, 'Aulas ▾', { h: 52, s: 24 })}{hand(156, 104, 1.3)}{t(150, 220, 'nada acontece', { s: 24, b: true, c: BAD })}</>)),
    good('CSS e JavaScript', win(<>{btn(40, 70, 160, 'Aulas ▴', { h: 52, s: 24 })}{['Violão', 'Piano', 'Canto'].map((x, i) => <g key={x}>{r(40, 126 + i * 50, 160, 50, { r: 4, c: STRONG })}{t(58, 159 + i * 50, x, { a: 'start', s: 24 })}</g>)}{hand(176, 160, 1.3)}</>))),
  'Cartão copiado e adaptado': solo('Peça pronta com foto, texto e botão genéricos vira um cartão de aula de violão e outro de piano', <>
    {r(20, 40, 160, 230, { r: 10, c: MUTE, d: '8 6' })}{r(34, 54, 132, 84, { r: 6, f: STRONG })}{lines(34, 156, 130, 3)}{r(34, 222, 90, 32, { r: 6, f: STRONG })}{t(100, 306, 'peça pronta', { s: 24, c: INK2 })}
    {arrow(194, 150, 224, 150, ACC, 4)}
    {[['Violão', '#fcd34d', Guitar], ['Piano', '#93c5fd', Piano]].map(([name, color, Icon], i) => <g key={i}>{r(240 + i * 188, 40, 170, 230, { r: 10, c: ACC })}{r(254 + i * 188, 54, 142, 84, { r: 6, f: color as string })}{ico(Icon as LucideIcon, 325 + i * 188, 96, 58, '#18181b')}{t(254 + i * 188, 176, name as string, { a: 'start', b: true, s: 27 })}{btn(254 + i * 188, 208, 124, 'Ver aula', { h: 46 })}</g>)}
    {t(419, 306, 'troque a foto e o texto', { s: 24, c: INK2 })}
  </>),
  'Mesma página no celular': solo('No monitor, dois cartões lado a lado; no celular, os mesmos cartões um embaixo do outro', <>
    {r(20, 50, 340, 210, { r: 10, c: INK2, w: 5 })}{p('M160 262v30h60v-30M130 296h120', { c: INK2, w: 5 })}{r(44, 76, 138, 158, { f: '#fcd34d' })}{r(198, 76, 138, 158, { f: '#93c5fd' })}{t(113, 166, '1', { b: true, s: 40, c: '#18181b' })}{t(267, 166, '2', { b: true, s: 40, c: '#18181b' })}
    {arrow(380, 160, 416, 160, ACC, 4)}
    {r(440, 14, 150, 304, { r: 22, c: INK2, w: 5 })}{r(456, 44, 118, 116, { f: '#fcd34d' })}{r(456, 172, 118, 116, { f: '#93c5fd' })}{t(515, 116, '1', { b: true, s: 40, c: '#18181b' })}{t(515, 244, '2', { b: true, s: 40, c: '#18181b' })}
  </>),
} satisfies Drawings
