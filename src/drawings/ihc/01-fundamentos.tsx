import { Accessibility, AudioLines, File, Folder, Hand, Lightbulb, MessageSquareText, Mic, Printer, Stethoscope, TriangleAlert, Volume2 } from 'lucide-react'
import { ACC, AMBER, arrow, bad, BAD, bar, BG, btn, cross, duo, field, good, hand, ico, INK, INK2, key, LINE, lines, list, MARK, MUTE, o, OK, OKBG, p, PANEL, person, phone, r, say, SEL, side, solo, STRONG, t, tick, win, type Drawings } from '../kit'

const door = (plate: boolean) => (
  <g>
    {r(70, 14, 160, 302, { r: 6, f: '#60a5fa', c: '#1e3a8a', w: 3 })}
    {plate ? r(182, 110, 34, 100, { r: 4, f: '#e4e4e7', c: '#52525b' }) : r(192, 90, 14, 140, { r: 7, f: '#facc15', c: '#854d0e' })}
  </g>
)
const fridge = (both: boolean) => (
  <g>
    {r(80, 12, 140, 306, { r: 12, f: '#e4e4e7', c: '#52525b', w: 3 })}
    {p('M80 116h140', { c: '#52525b' })}
    {[36, 150].map((y) => <g key={y}>{r(196, y, 9, 56, { r: 4, f: '#52525b' })}{both && r(95, y, 9, 56, { r: 4, f: '#52525b' })}</g>)}
  </g>
)
const bottle = (x: number, name: string, color: string, flip?: boolean) => (
  <g>
    {flip ? <>{r(x, 60, 96, 200, { r: 16, f: color })}{r(x + 14, 260, 68, 36, { r: 6, f: '#52525b' })}</> : <>{r(x + 30, 34, 36, 34, { r: 6, f: '#52525b' })}{r(x, 66, 96, 230, { r: 16, f: color })}</>}
    {r(x + 8, 130, 80, 66, { r: 6, f: '#fff' })}{t(x + 48, 170, name, { s: 21, c: '#18181b' })}
  </g>
)
const dots = (n: number, cols: number, x: number, y: number, step: number, size: number) => list(n, (i) => o(x + (i % cols) * step, y + Math.floor(i / cols) * step, size, { f: STRONG }))
const ad = (easy: boolean) => phone(<>
  {r(70, 26, 160, easy ? 196 : 280, { f: '#fde68a' })}{r(108, 74, 84, 62, { r: 10, f: '#f59e0b' })}{t(150, 176, 'Jogo grátis!', { b: true, c: '#18181b' })}
  {easy ? <>{btn(70, 238, 160, 'Fechar', { h: 56, s: 24 })}{hand(206, 262)}</> : <>{btn(96, 214, 108, 'Instalar', { f: '#18181b', c: '#fff' })}{p('M209 42l9 9M218 42l-9 9', { c: '#18181b', w: 2 })}{o(213.500, 46.500, 16, { c: BAD, d: '5 4' })}{hand(186, 62)}</>}
</>)
const dishes = (x: number, y: number, n: number, w: number, on = -1) => list(n, (i) => r(x, y + i * 13, w - ((i * 37) % 26), 6, { r: 3, f: i === on ? ACC : STRONG }))
const burner = (x: number, y: number, on?: boolean) => <g>{o(x, y, 25, { c: on ? '#ea580c' : MUTE, w: 3 })}{o(x, y, 12, { c: on ? '#ea580c' : MUTE, w: 3 })}</g>
const stove = (map: boolean) => (
  <g>
    {r(40, 10, 220, 310, { r: 14, c: MUTE, w: 2.5 })}
    {burner(100, 62)}{burner(200, 62, true)}{burner(100, 146)}{burner(200, 146)}
    {p('M40 196h220', { c: LINE, w: 2 })}
    {(map ? [[112, 228], [188, 228], [112, 286], [188, 286]] : [[70, 256], [123, 256], [176, 256], [229, 256]]).map(([x, y], i) => <g key={i}>{o(x, y, 19, { f: map && i === 1 ? '#ea580c' : PANEL, c: map && i === 1 ? '#ea580c' : MUTE })}{p(`M${x} ${y}v-14`, { c: map && i === 1 ? '#fff' : INK2 })}</g>)}
  </g>
)
const message = (sent: boolean) => <g>
  {r(10, 50, 280, 220, { r: 12, c: MUTE, w: 2.5 })}{t(28, 88, 'Mensagem', { a: 'start', c: MUTE })}
  {r(28, 102, 244, 60, { c: STRONG })}{t(44, 140, 'Oi, professora!', { a: 'start', s: 23 })}
  {sent ? <>{r(28, 194, 244, 54, { f: OKBG })}{tick(54, 222)}{t(76, 229, 'Enviado às 14:02', { a: 'start', b: true, c: OK })}</> : <>{btn(28, 194, 244, 'Enviar', { h: 54, s: 24 })}{hand(210, 216)}{t(150, 312, 'Foi ou não foi?', { b: true, c: BAD, s: 24 })}</>}
</g>
const upload = (part?: number) => <g>
  {ico(File, 150, 84, 100, MUTE)}
  {part === undefined ? <>{t(150, 200, 'Enviando…', { s: 26 })}{t(150, 270, 'Travou?', { b: true, c: BAD, s: 26 })}</> : <>{bar(20, 178, 260, part, OK, 26)}{t(150, 250, '70%', { b: true, s: 34 })}{t(150, 290, 'falta 1 minuto', { c: INK2, s: 23 })}</>}
</g>

export default {
  'Caixa eletrônico': solo('Caixa eletrônico: a tela e o teclado são a interface; tocar e receber a resposta é a interação', <>
    {r(40, 14, 250, 304, { r: 14, f: PANEL, c: MUTE, w: 2.5 })}{r(62, 36, 206, 120, { f: SEL, c: ACC })}{t(165, 88, 'Quanto?', { b: true, s: 26 })}{t(165, 126, 'R$ 50', { s: 26 })}
    {list(9, (i) => r(84 + (i % 3) * 56, 174 + Math.floor(i / 3) * 40, 48, 32, { r: 6, c: STRONG }))}{r(62, 298, 206, 8, { r: 4, f: INK2 })}
    {p('M300 40h18v262h-18', { c: ACC })}{t(336, 178, 'Interface', { a: 'start', b: true, s: 26, c: ACC })}
    {person(540, 96, 'feliz', 1.1)}{arrow(480, 214, 350, 214, INK2)}{t(420, 246, 'escolhe', { c: INK2 })}{arrow(350, 278, 480, 278, INK2)}{t(420, 310, 'recebe', { c: INK2 })}{t(544, 255, 'Interação', { b: true, s: 26, c: OK })}
  </>),
  'Assistente de voz': solo('Uma pessoa pergunta em voz alta e a caixa de som responde, sem nenhuma tela', <>
    {person(90, 190, 'feliz', 1.3)}{say(30, 30, 250, ['Vai chover hoje?'], 90)}
    {r(450, 150, 110, 150, { r: 50, f: PANEL, c: MUTE, w: 2.5 })}{ico(AudioLines, 505, 226, 60, ACC)}{say(330, 30, 260, ['Sim, leve um', 'guarda-chuva.'], 490, { f: SEL, c: ACC })}
    {ico(Mic, 250, 226, 44, MUTE)}{ico(Volume2, 390, 226, 44, MUTE)}{t(320, 312, 'sem tela', { s: 24, c: INK2 })}
  </>),
  'Botão do elevador': duo('Botão de elevador apagado e o mesmo botão aceso depois de apertado',
    side('Você aperta', <>{r(70, 20, 160, 290, { r: 14, f: PANEL, c: MUTE, w: 2.5 })}{o(150, 150, 52, { f: BG, c: MUTE, w: 4 })}{t(150, 164, '3', { s: 42, b: true })}{hand(166, 176, 1.5)}</>),
    side('Ele responde', <>{r(70, 20, 160, 290, { r: 14, f: PANEL, c: MUTE, w: 2.5 })}{o(150, 150, 66, { f: MARK })}{o(150, 150, 52, { f: '#f59e0b', c: '#b45309', w: 4 })}{t(150, 164, '3', { s: 42, b: true, c: '#18181b' })}{t(150, 270, 'aceso', { s: 24, c: INK2 })}</>)),
  'Sistema na sala de cirurgia': duo('Tela cheia de botões pequenos, ruim para mão com luva, e tela com dois botões enormes',
    bad('Botões pequenos', win(<>{list(20, (i) => r(24 + (i % 5) * 52, 60 + Math.floor(i / 5) * 34, 44, 22, { r: 4, f: i === 7 ? ACC : STRONG }))}{ico(Hand, 120, 256, 104, '#0d9488', 2)}{t(218, 270, 'com luva', { c: INK2 })}</>)),
    good('Poucos e grandes', win(<>{btn(22, 58, 256, 'Pausar', { h: 100, s: 32 })}{btn(22, 172, 256, 'Chamar', { h: 100, s: 32, f: BAD })}{ico(Stethoscope, 150, 296, 34, MUTE)}</>))),

  'Cartão perfurado': solo('Cartão de papel com furos que formam um programa', <>
    {p('M70 40h470v230H40V70z', { f: '#fdf6d8', c: '#a16207' })}{list(60, (i) => r(72 + (i % 15) * 30, 78 + Math.floor(i / 15) * 44, 12, 28, { r: 2, f: (i * 7) % 5 < 2 ? '#3f3f46' : '#eadfae' }))}
    {t(290, 312, 'cada furo é uma parte do programa', { s: 24, c: INK2 })}
  </>),
  'Linha de comando': duo('Uma tela preta esperando um comando e a pessoa sem saber o que escrever',
    side('O que a tela mostra', <>{r(6, 40, 288, 230, { r: 12, f: '#18181b' })}{t(24, 88, 'C:\\>', { a: 'start', c: '#4ade80', s: 26 })}{r(82, 68, 13, 24, { r: 0, f: '#4ade80' })}</>),
    side('O que você precisa saber', <>{r(6, 40, 288, 230, { r: 12, f: '#18181b' })}{['copy', 'aula.txt', 'D:\\backup'].map((x, i) => <g key={x}>{t(24, 88 + i * 36, x, { a: 'start', c: '#4ade80', s: 26 })}</g>)}{t(150, 240, 'tudo de cor', { c: '#fbbf24', s: 24 })}</>)),
  'Janelas e ícones': solo('Um arquivo sendo arrastado com a mão para dentro de uma pasta', win(<>
    {ico(File, 150, 150, 100, STRONG)}{ico(File, 330, 176, 100, INK)}{ico(Folder, 500, 150, 150, '#d97706')}{p('M210 150q50-46 90-6', { c: MUTE, d: '6 8' })}{hand(338, 192, 1.6)}
    {t(150, 232, 'aula.txt', { s: 24, c: MUTE })}{t(500, 252, 'Backup', { s: 24 })}
  </>, 10, 10, 600, 310)),
  'Atalho Ctrl+P': duo('Imprimir pelo menu, em três passos, ou com o atalho Ctrl mais P',
    side('Pelo menu: 3 passos', win(<>{r(24, 56, 96, 36, { f: SEL, c: ACC })}{t(72, 81, 'Arquivo')}{r(24, 98, 190, 150, { c: STRONG })}{['Abrir', 'Salvar'].map((x, i) => <g key={x}>{t(42, 130 + i * 38, x, { a: 'start', c: INK2 })}</g>)}{r(30, 194, 178, 42, { f: SEL })}{t(42, 222, 'Imprimir', { a: 'start', b: true })}{hand(172, 212)}</>)),
    side('Pelo atalho: 1 passo', <>{key(28, 90, 108, 'Ctrl', 76)}{t(156, 140, '+', { s: 30, b: true })}{key(178, 90, 90, 'P', 76)}{ico(Printer, 150, 246, 84, ACC)}</>)),

  'Porta com barra, de empurrar': duo('Porta com barra amarela e placa empurre, e porta com uma chapa lisa',
    bad('A barra pede: puxe', <>{door(false)}{r(82, 50, 96, 32, { r: 4, f: '#fff' })}{t(130, 73, 'empurre', { s: 21, c: '#18181b' })}{hand(196, 150, 1.3)}</>),
    good('A chapa pede: empurre', <>{door(true)}{ico(Hand, 199, 160, 60, '#18181b', 2)}{arrow(252, 160, 288, 160, OK, 4)}</>)),
  'Texto que é botão': duo('A palavra Salvar como texto comum e a mesma palavra como botão',
    bad('Parece texto', win(<>{lines(26, 70, 230, 5)}{t(26, 200, 'Salvar', { a: 'start', s: 26 })}{t(150, 270, 'Dá para clicar?', { c: BAD, b: true })}</>)),
    good('Parece botão', win(<>{lines(26, 70, 230, 5)}{btn(26, 176, 150, 'Salvar', { h: 56, s: 26 })}{hand(156, 206, 1.2)}</>))),
  'Link sublinhado': duo('Um texto em que nada parece clicável e o mesmo texto com o link em azul e sublinhado',
    bad('Onde está o link?', win(<>{lines(26, 72, 230, 3)}{t(26, 160, 'Veja a aula 3 no', { a: 'start', s: 25 })}{t(26, 194, 'canal da turma.', { a: 'start', s: 25 })}{lines(26, 222, 230, 3)}</>)),
    good('Aqui', win(<>{lines(26, 72, 230, 3)}{t(26, 160, 'Veja a', { a: 'start', s: 25 })}{t(104, 160, 'aula 3', { a: 'start', s: 25, c: ACC, b: true })}{p('M104 167h72', { c: ACC })}{t(184, 160, 'no', { a: 'start', s: 25 })}{t(26, 194, 'canal da turma.', { a: 'start', s: 25 })}{lines(26, 222, 230, 3)}{hand(168, 166, 1.2)}</>))),
  'Tesoura': solo('Tesoura com os dois aros no tamanho dos dedos', <>
    {p('M164 112l216 122M164 218l216-122', { c: '#a1a1aa', w: 17 })}{o(266, 165, 6, { f: INK2 })}{o(136, 91, 40, { c: INK2, w: 14 })}{o(136, 239, 40, { c: INK2, w: 14 })}{o(136, 91, 30, { f: MARK, c: '#d97706', d: '6 5', w: 3 })}{o(136, 239, 30, { f: MARK, c: '#d97706', d: '6 5', w: 3 })}
    {arrow(410, 60, 192, 80, '#d97706')}{arrow(410, 276, 192, 250, '#d97706')}{t(422, 68, 'polegar aqui', { a: 'start', s: 26 })}{t(422, 284, 'dedos aqui', { a: 'start', s: 26 })}
  </>),
  'Geladeira com puxador dos dois lados': duo('Geladeira com puxador dos dois lados e geladeira com puxador só de um lado',
    bad('Qual lado abre?', <>{fridge(true)}{t(40, 180, '?', { s: 50, b: true, c: BAD })}{t(260, 180, '?', { s: 50, b: true, c: BAD })}</>),
    good('É deste lado', <>{fridge(false)}{hand(204, 178, 1.5)}</>)),

  'Rótulo no meio do caminho': duo('Rótulo Senha à mesma distância de dois campos, e o mesmo rótulo colado no campo certo',
    bad('Senha é de qual?', win(<>{r(28, 66, 244, 48, { c: STRONG })}{t(28, 146, 'E-mail', { a: 'start', c: INK2 })}{r(28, 168, 244, 48, { c: STRONG })}{t(28, 248, 'Senha', { a: 'start', b: true, c: BAD })}{r(28, 266, 244, 44, { c: STRONG })}</>)),
    good('Cada um no seu', win(<>{field(28, 92, 244, 'E-mail')}{field(28, 222, 244, 'Senha', '', { on: true })}</>))),
  'Preço embaixo da foto': duo('Loja com o preço longe da foto e loja com o preço colado embaixo da foto',
    bad('Preço longe', win(<>{r(24, 56, 110, 90, { f: '#fca5a5' })}{r(166, 56, 110, 90, { f: '#93c5fd' })}{t(80, 206, 'R$ 30', { s: 24, b: true })}{r(24, 230, 110, 80, { f: '#86efac' })}{r(166, 230, 110, 80, { f: '#fcd34d' })}{t(222, 206, 'R$ 90', { s: 24, b: true })}</>)),
    good('Preço colado', win(<>{r(24, 56, 110, 76, { f: '#fca5a5' })}{t(80, 158, 'R$ 30', { s: 24, b: true })}{r(166, 56, 110, 76, { f: '#93c5fd' })}{t(222, 158, 'R$ 90', { s: 24, b: true })}{r(24, 196, 110, 76, { f: '#86efac' })}{t(80, 298, 'R$ 15', { s: 24, b: true })}{r(166, 196, 110, 76, { f: '#fcd34d' })}{t(222, 298, 'R$ 42', { s: 24, b: true })}</>))),
  'Aviso longe do olhar': duo('Aviso no canto oposto de onde a pessoa olha e aviso ao lado do botão',
    bad('Do outro lado', win(<>{r(170, 56, 108, 36, { r: 6, f: BAD })}{t(224, 81, 'Erro!', { b: true, c: BG })}{btn(28, 240, 130, 'Salvar')}{o(92, 256, 62, { c: ACC, d: '7 6', w: 3 })}{t(92, 182, 'você olha', { c: ACC })}</>)),
    good('Perto do olhar', win(<>{btn(28, 240, 130, 'Salvar')}{r(28, 190, 108, 36, { r: 6, f: BAD })}{t(82, 215, 'Erro!', { b: true, c: BG })}{o(92, 238, 82, { c: ACC, d: '7 6', w: 3 })}{t(92, 142, 'você olha', { c: ACC })}</>))),
  'Semáforo para quem é daltônico': duo('Semáforo com as cores e o mesmo semáforo visto por uma pessoa daltônica, em que só a posição muda',
    side('Para você', <>{r(100, 14, 100, 300, { r: 24, f: '#27272a' })}{o(150, 66, 36, { f: '#ef4444' })}{o(150, 164, 36, { f: '#52525b' })}{o(150, 262, 36, { f: '#52525b' })}</>),
    side('Para quem é daltônico', <>{r(100, 14, 100, 300, { r: 24, f: '#27272a' })}{o(150, 66, 36, { f: '#a89048' })}{o(150, 164, 36, { f: '#52525b' })}{o(150, 262, 36, { f: '#52525b' })}{arrow(48, 66, 92, 66, OK, 4)}{t(46, 104, 'em cima', { s: 21, c: OK, b: true })}</>)),
  'Xampu e condicionador iguais': duo('Dois frascos iguais, e dois frascos com a tampa em lados opostos',
    bad('Só o rótulo muda', <>{bottle(36, 'xampu', '#93c5fd')}{bottle(168, 'cond.', '#93c5fd')}</>),
    good('Um em pé, outro virado', <>{bottle(36, 'xampu', '#93c5fd')}{bottle(168, 'cond.', '#f9a8d4', true)}</>)),

  'Código por SMS': duo('Pessoa decorando seis números e celular preenchendo o código sozinho',
    bad('Decorar e digitar', <>{person(150, 210, 'triste', 1.3)}{say(40, 30, 220, ['4… 8… 1… 9…'], 130, { s: 25 })}</>),
    good('O celular preenche', phone(<>{r(66, 34, 168, 58, { f: SEL, c: ACC })}{ico(MessageSquareText, 92, 63, 30, ACC)}{t(166, 71, '481926', { s: 25, b: true })}{t(150, 146, 'Código', { c: INK2 })}{list(6, (i) => <>{r(65 + i * 29, 162, 25, 44, { r: 5, c: ACC })}{t(77.500 + i * 29, 193, '481926'[i], { s: 24, b: true })}</>)}{tick(150, 252, 1.6)}</>))),
  'Telefone em blocos': duo('Onze números seguidos e os mesmos números separados em três blocos',
    bad('Onze números', <>{t(150, 160, '11987654321', { s: 40, b: true })}{t(150, 220, '11 pedaços', { s: 24, c: INK2 })}</>),
    good('Três blocos', <>{r(4, 116, 54, 60, { f: SEL })}{r(66, 116, 122, 60, { f: SEL })}{r(196, 116, 100, 60, { f: SEL })}{t(31, 158, '11', { s: 34, b: true })}{t(127, 158, '98765', { s: 34, b: true })}{t(246, 158, '4321', { s: 34, b: true })}{t(150, 220, '3 pedaços', { s: 24, c: INK2 })}</>)),
  'Resumo do pedido': duo('Tela de pagamento sem resumo e a mesma tela com endereço e total',
    bad('Quanto era mesmo?', phone(<>{t(150, 66, 'Pagamento', { b: true, s: 24 })}{field(72, 116, 156, 'Cartão')}{lines(72, 186, 150, 2)}{btn(72, 246, 156, 'Pagar')}</>)),
    good('Está tudo aqui', phone(<>{t(150, 62, 'Pagamento', { b: true, s: 24 })}{r(68, 80, 164, 92, { f: SEL, c: ACC })}{t(80, 112, 'Rua Azul, 12', { a: 'start' })}{t(80, 152, 'R$ 89,90', { a: 'start', b: true, s: 25 })}{lines(72, 192, 150, 2)}{btn(72, 246, 156, 'Pagar')}</>))),
  'Texto sobre foto': duo('Texto em cima de uma foto colorida e o mesmo texto em fundo liso',
    bad('Em cima da foto', <>{r(10, 40, 280, 250, { r: 12, f: '#7dd3fc' })}{p('M10 230l80-90 60 60 60-80 80 90v80H10z', { f: '#4d7c0f' })}{o(230, 90, 30, { f: '#fde047' })}{[0, 1, 2].map((i) => <g key={i}>{t(150, 130 + i * 44, ['A prova será', 'na sala 204,', 'às 19 horas'][i], { s: 28, c: '#bef264' })}</g>)}</>),
    good('Fundo liso', <>{r(10, 40, 280, 250, { r: 12, c: STRONG })}{[0, 1, 2].map((i) => <g key={i}>{t(150, 130 + i * 44, ['A prova será', 'na sala 204,', 'às 19 horas'][i], { s: 28 })}</g>)}</>)),
  'Página lotada': duo('Página cheia de blocos coloridos e página com um título, um texto e um botão',
    bad('Tudo grita', win(<>{list(24, (i) => r(18 + (i % 4) * 67, 52 + Math.floor(i / 4) * 43, 62, 38, { r: 4, f: ['#f87171', '#facc15', '#4ade80', '#60a5fa', '#e879f9', '#fb923c'][(i * 5 + Math.floor(i / 4)) % 6] }))}</>)),
    good('Um foco só', win(<>{r(60, 84, 180, 18, { r: 9, f: INK })}{lines(60, 124, 180, 3)}{btn(80, 200, 140, 'Começar', { h: 54 })}</>))),

  'Botão Pagar largo, embaixo': duo('Botão Pagar pequeno no alto da tela, longe do polegar, e botão largo embaixo',
    bad('Pequeno e longe', phone(<>{btn(164, 30, 68, 'Pagar', { h: 28, s: 21 })}{lines(74, 90, 150, 6)}{p('M196 246q34-90 14-176', { c: BAD, d: '7 7' })}{hand(196, 240, 1.3)}</>)),
    good('Largo e perto', phone(<>{lines(74, 50, 150, 8)}{btn(68, 222, 164, 'Pagar', { h: 62, s: 26 })}{hand(204, 248, 1.3)}</>))),
  'X minúsculo do anúncio': duo('Anúncio com um X minúsculo no canto, ao lado do mesmo anúncio com um botão Fechar largo embaixo', bad('Alvo pequeno', ad(false)), good('Alvo grande', ad(true))),
  'Excluir longe de Salvar': duo('Botões Salvar e Excluir colados, e os mesmos botões separados',
    bad('Colados', win(<>{lines(28, 66, 236, 4)}{btn(28, 190, 118, 'Salvar', { h: 56 })}{btn(150, 190, 122, 'Excluir', { h: 56, f: BAD, c: BG })}{hand(150, 216, 1.3)}</>)),
    good('Separados', win(<>{t(230, 82, 'Excluir', { c: BAD, b: true })}{lines(28, 110, 236, 4)}{btn(28, 230, 244, 'Salvar', { h: 56 })}{p('M230 96v122', { c: MUTE, d: '6 7', w: 2 })}{hand(226, 254, 1.3)}</>))),
  'Cardápio com 80 pratos': duo('Cardápio com 80 pratos em lista, ao lado do mesmo cardápio dividido em entradas, pratos e sobremesas',
    bad('80 pratos juntos', <>{r(10, 6, 280, 318, { r: 12, c: MUTE, w: 2.5 })}{[0, 1, 2].map((c) => <g key={c}>{dishes(28 + c * 86, 24, 22, 74)}</g>)}{o(150, 165, 36, { f: BG, c: BAD, w: 3 })}{t(150, 177, '?', { s: 34, b: true, c: BAD })}</>),
    good('3 grupos primeiro', <>{r(10, 6, 280, 318, { r: 12, c: MUTE, w: 2.5 })}{r(26, 22, 248, 52, { f: PANEL })}{t(44, 57, 'Entradas', { a: 'start', b: true, s: 24 })}{r(26, 84, 248, 160, { f: SEL, c: ACC })}{t(44, 119, 'Pratos', { a: 'start', b: true, s: 24 })}{dishes(44, 140, 7, 190, 2)}{r(26, 254, 248, 52, { f: PANEL })}{t(44, 289, 'Sobremesas', { a: 'start', b: true, s: 24 })}{hand(232, 176, 1.2)}</>)),

  'Controle com 40 botões': duo('Controle remoto com 40 botões iguais e controle com 4 botões',
    bad('Onde eu aperto?', <>{r(80, 6, 140, 318, { r: 24, f: '#3f3f46' })}{dots(40, 4, 104, 36, 30.500, 9)}{t(38, 170, '?', { s: 54, b: true, c: BAD })}{t(262, 170, '?', { s: 54, b: true, c: BAD })}</>),
    good('Só o que se usa', <>{r(80, 6, 140, 318, { r: 24, f: '#3f3f46' })}{o(150, 60, 24, { f: '#ef4444' })}{p('M150 48v12M141 53a12 12 0 1 0 18 0', { c: '#fff' })}{['+', '−'].map((x, i) => <g key={x}>{r(112, 112 + i * 62, 76, 52, { r: 12, f: '#f4f4f5' })}{t(150, 149 + i * 62, x, { s: 34, b: true, c: '#18181b' })}</g>)}{r(112, 246, 76, 50, { r: 12, f: '#f4f4f5' })}{t(150, 280, 'canal', { c: '#18181b' })}</>)),
  'Fogão com botões em fila': duo('Fogão com quatro botões em fila e fogão com os botões na mesma posição das bocas',
    bad('Qual é qual?', <>{stove(false)}{t(150, 128, '?', { s: 50, b: true, c: BAD })}</>), good('Na posição da boca', stove(true))),
  'Enviar sem resposta': duo('Formulário que não muda depois de Enviar, ao lado do mesmo formulário com o aviso Enviado às 14:02', bad('Nada muda', message(false)), good('A tela responde', message(true))),
  'Barra de progresso': duo('Envio sem nenhuma informação e envio com barra em 70 por cento', bad('Sem sinal', upload()), good('Mostra quanto falta', upload(0.7))),
  // Assuntos novos das semanas
  'Mouse que dói no pulso': duo('Mão torta em cima de um mouse baixo, com o pulso marcado em vermelho, e mão alinhada com um mouse vertical',
    bad('Pulso torto', <>{r(20, 236, 260, 14, { r: 5, f: STRONG })}{r(150, 190, 96, 46, { r: 22, f: PANEL, c: INK2 })}{p('M34 210q50 24 96-26 40-28 84 10', { c: '#f2c79b', w: 34 })}{o(118, 192, 34, { c: BAD, d: '6 5', w: 4 })}{t(150, 300, 'dói no fim do dia', { c: BAD, b: true, s: 24 })}</>),
    good('Pulso reto', <>{r(20, 236, 260, 14, { r: 5, f: STRONG })}{p('M160 236q-4-96 44-100 50 4 46 100z', { f: PANEL, c: INK2 })}{p('M30 176h150q22-2 34 16', { c: '#f2c79b', w: 34 })}{tick(104, 126, 1.4)}{t(150, 300, 'a mão descansa', { c: OK, b: true, s: 24 })}</>)),
  'Totem alto demais': duo('Pessoa em cadeira de rodas sem alcançar a tela de um totem alto, e a mesma pessoa diante de um totem na altura dela',
    bad('Não alcança', <>{r(196, 20, 84, 74, { f: SEL, c: ACC, w: 3 })}{r(230, 94, 16, 214, { r: 3, f: STRONG })}{ico(Accessibility, 88, 236, 150, INK)}{p('M136 190L186 110', { c: BAD, d: '6 7', w: 4 })}{cross(160, 148, 1.2)}</>),
    good('Na altura dela', <>{r(196, 150, 84, 74, { f: SEL, c: ACC, w: 3 })}{r(230, 224, 16, 84, { r: 3, f: STRONG })}{ico(Accessibility, 88, 236, 150, INK)}{arrow(140, 196, 186, 190, OK, 4)}</>)),
  'Palavra que ninguém entende': duo('Botão com a palavra Adimplir e uma pessoa confusa, e botão com a palavra Pagar e uma pessoa contente',
    bad('Como assim?', <>{btn(50, 40, 200, 'Adimplir', { h: 64, s: 28 })}{person(150, 210, 'triste', 1.2)}{t(228, 190, '?', { s: 54, b: true, c: BAD })}</>),
    good('Entendi', <>{btn(50, 40, 200, 'Pagar', { h: 64, s: 28 })}{person(150, 210, 'feliz', 1.2)}</>)),
  'Site público sem leitura em voz alta': duo('Leitor de tela que só diz imagem, e leitor que diz o que a imagem mostra',
    bad('Imagem sem descrição', <>{r(60, 20, 180, 104, { f: '#fde68a' })}{t(150, 82, 'Vacina: dia 5', { b: true, c: '#18181b', s: 24 })}{ico(Volume2, 50, 236, 52, INK2)}{say(92, 196, 190, ['“Imagem.”'], 110, { s: 25, c: BAD })}</>),
    good('Com descrição', <>{r(60, 20, 180, 104, { f: '#fde68a' })}{t(150, 82, 'Vacina: dia 5', { b: true, c: '#18181b', s: 24 })}{ico(Volume2, 50, 236, 52, INK2)}{say(92, 182, 190, ['“Vacinação', 'no dia 5.”'], 110, { s: 25, c: OK })}</>)),
  'Robô que opera': duo('Corte de um robô fora da linha marcada e corte exato em cima da linha',
    bad('Quase no lugar', <>{r(110, 14, 80, 60, { r: 10, f: STRONG })}{p('M150 74v60l22 46', { c: INK2, w: 9 })}{p('M40 230h220', { c: MUTE, d: '10 9', w: 4 })}{p('M60 246q80-70 180-22', { c: BAD, w: 5 })}</>),
    good('No lugar exato', <>{r(110, 14, 80, 60, { r: 10, f: STRONG })}{p('M150 74v60l0 88', { c: INK2, w: 9 })}{p('M40 230h220', { c: MUTE, d: '10 9', w: 4 })}{p('M60 230h180', { c: OK, w: 5 })}</>)),
  'App para aprender a ler': duo('Tela de lição cheia de menus e tela de lição só com a palavra e duas respostas',
    bad('Difícil de usar', phone(<>{list(6, (i) => btn(68 + (i % 2) * 84, 32 + Math.floor(i / 2) * 42, 78, ['Conta', 'Nível', 'Loja', 'Modo', 'Som', 'Liga'][i], { h: 34, s: 21, line: true }))}{t(150, 206, 'BO_A', { s: 34, b: true })}{lines(74, 236, 150, 4)}</>)),
    good('Só a lição', phone(<>{t(150, 120, 'BO_A', { s: 54, b: true })}{btn(70, 206, 74, 'L', { h: 72, s: 34 })}{btn(156, 206, 74, 'T', { h: 72, s: 34 })}{hand(122, 268, 1.2)}</>))),
  'Portal de notícias': solo('Página de notícias às 8, às 9 e às 10 horas, com uma manchete diferente em cada hora', <>
    {[['8h', 'Chuva forte'], ['9h', 'Rua fechada'], ['10h', 'Rua aberta']].map(([hour, title], i) => <g key={hour}>
      {r(14 + i * 204, 60, 184, 220, { r: 12, c: i === 2 ? ACC : MUTE, w: 2.5 })}{t(106 + i * 204, 40, hour, { b: true, s: 26, c: INK2 })}{t(106 + i * 204, 100, title, { b: true, s: 24 })}{r(30 + i * 204, 118, 152, 76, { f: ['#93c5fd', '#fca5a5', '#86efac'][i] })}{lines(30 + i * 204, 214, 150, 3)}
    </g>)}
    {arrow(196, 308, 220, 308)}{arrow(400, 308, 424, 308)}{t(106, 314, 'muda', { c: INK2 })}{t(310, 314, 'muda', { c: INK2 })}
  </>),
  'Fácil para quem fez': duo('Quem programou diz que é óbvio, e quem chega agora pergunta onde fica o menu',
    side('Quem fez', <>{person(150, 210, 'feliz', 1.3)}{say(60, 40, 180, ['É óbvio!'], 130, { s: 26 })}</>),
    side('Quem chega', <>{person(150, 210, 'triste', 1.3)}{say(40, 24, 220, ['Onde fica', 'o menu?'], 130, { s: 26, c: BAD })}</>)),
  'Acender a luz': solo('Quatro passos: querer claro, apertar o interruptor, ver a luz acesa e concluir que deu certo', <>
    {[['quero claro', 0], ['aperto', 1], ['vejo a luz', 2], ['deu certo', 3]].map(([label, i]) => { const x = 78 + Number(i) * 155; return <g key={label}>{o(x, 130, 60, { f: Number(i) < 2 ? SEL : OKBG, c: Number(i) < 2 ? ACC : OK, w: 3 })}{t(x, 232, label, { s: 24, b: true })}{Number(i) < 3 && arrow(x + 66, 130, x + 88, 130)}</g> })}
    {ico(Lightbulb, 78, 130, 62, MUTE)}{r(212, 96, 42, 68, { r: 8, c: INK2, w: 3 })}{r(222, 106, 22, 24, { r: 4, f: INK2 })}{ico(Lightbulb, 388, 130, 62, '#d97706', 2.2)}{tick(543, 132, 2)}
    {t(156, 296, 'execução', { s: 24, c: ACC, b: true })}{t(466, 296, 'avaliação', { s: 24, c: OK, b: true })}{p('M20 262h270M330 262h270', { c: LINE, w: 4 })}
  </>),
  'A criança que sorri para você': solo('Criança sorri, olha para o adulto e vê que ele sorriu de volta', <>
    {person(130, 190, 'feliz', 1)}{person(470, 160, 'feliz', 1.5)}{arrow(210, 150, 370, 130, ACC)}{t(290, 112, 'sorri', { s: 25, c: ACC, b: true })}{arrow(370, 220, 210, 224, OK)}{t(290, 262, 'olha a sua cara', { s: 25, c: OK, b: true })}{t(130, 304, 'criança', { c: INK2 })}{t(470, 312, 'você', { c: INK2 })}
  </>),
  'Dois jeitos de apagar a frase': duo('Frase inteira selecionada e apagada com uma tecla, e a mesma frase apagada letra por letra',
    side('Selecionar tudo', <>{r(20, 40, 260, 60, { r: 6, c: STRONG })}{r(32, 50, 206, 40, { r: 3, f: '#93c5fd' })}{t(38, 79, 'Oi, tudo bem?', { a: 'start', s: 27, c: '#18181b' })}{key(100, 150, 100, 'Del', 70)}{t(150, 286, '1 toque', { b: true, s: 27 })}</>),
    side('Letra por letra', <>{r(20, 40, 260, 60, { r: 6, c: STRONG })}{t(38, 79, 'Oi, tudo bem?', { a: 'start', s: 27 })}{p('M34 50v40', { c: ACC, w: 3 })}{list(3, (i) => key(24 + i * 88, 150, 78, 'Del', 70))}{t(150, 286, '13 toques', { b: true, s: 27 })}</>)),
  'Erro com código': duo('Aviso que só mostra Erro 0x5 e aviso que diz senha errada e oferece tentar de novo',
    bad('Não dá para interpretar', win(<>{ico(TriangleAlert, 150, 106, 66, BAD)}{t(150, 186, 'Erro 0x5', { b: true, s: 30 })}{btn(90, 232, 120, 'OK', { line: true })}</>)),
    good('Dá para agir', win(<>{ico(TriangleAlert, 150, 106, 66, AMBER)}{t(150, 186, 'Senha errada', { b: true, s: 28 })}{btn(50, 232, 200, 'Tentar de novo')}</>))),
} satisfies Drawings
