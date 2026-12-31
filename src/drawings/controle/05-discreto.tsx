import { ACC, AMBER, arrow, bad, BAD, BG, duo, good, INK, INK2, LINE, list, MARK, MUTE, o, OK, OKBG, p, PANEL, r, SEL, side, solo, STRONG, t, type Drawings } from '../kit'
import { axes, block, curve, damper, dot, mass, pole, px, py, spring, stairs, wall, zero, type Area } from '../graficos'

const { exp, log10, sin, cos, sqrt, atan, PI } = Math
/** Texto de código. */
const mono = (x: number, y: number, text: string, c = INK, s = 22, a: 'start' | 'middle' | 'end' = 'start') => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} style={{ fontFamily: 'ui-monospace, Consolas, monospace' }}>{text}</text>
const vline = (x: number, y1: number, y2: number, c = MUTE) => p(`M${x} ${y1}V${y2}`, { c, w: 2.5, d: '7 6' })
const hline = (x1: number, x2: number, y: number, c = MUTE) => p(`M${x1} ${y}H${x2}`, { c, w: 2.5, d: '7 6' })
/** Eixos no canto de baixo, à esquerda, para gráfico que não tem zero no meio. */
const corner = (a: Area) => p(`M${a.x} ${a.y}V${a.y + a.h}H${a.x + a.w}`, { c: MUTE, w: 2.5 })
/** Medida com seta nas duas pontas. */
const span = (x1: number, y1: number, x2: number, y2: number, c = OK) => <g>{arrow((x1 + x2) / 2, (y1 + y2) / 2, x1, y1, c)}{arrow((x1 + x2) / 2, (y1 + y2) / 2, x2, y2, c)}</g>
const deg = (rad: number) => (rad * 180) / PI
type Half = ReturnType<typeof side>

/** Resposta ao degrau de um sistema de segunda ordem, com amortecimento z e frequência natural w. */
const step = (z: number, w: number, end = 1) => (x: number) => { const d = w * sqrt(1 - z * z); return end * (1 - exp(-z * w * x) * (cos(d * x) + ((z * w) / d) * sin(d * x))) }
/** As duas respostas da aula 18: só com o PI, e com PI e avanço. Os números vêm dos polos da malha fechada. */
const onlyPI = (x: number) => 1 - 0.0155 * exp(-0.0984 * x) + 2 * exp(0.0292 * x) * (-0.4923 * cos(1.0004 * x) + 0.0136 * sin(1.0004 * x))
const withLead = (x: number) => 1 - 0.0549 * exp(-0.0941 * x) + 1.2265 * exp(-2.0433 * x) + 2 * exp(-0.618 * x) * (-1.0858 * cos(0.4271 * x) + 1.3568 * sin(0.4271 * x))
/** Compensador com T = 1 e α = 0,1. O x é a potência de 10 da frequência. */
const leadPhase = (x: number) => deg(atan(10 ** x) - atan(10 ** x / 10))
const leadGain = (x: number) => log10(sqrt(1 + 10 ** (2 * x)) / sqrt(1 + 10 ** (2 * x) / 100))

const half: Area = { x: 24, y: 40, w: 252, h: 200, xs: [0, 20], ys: [0, 1.9] }
const plane: Area = { x: 16, y: 60, w: 262, h: 180, xs: [-5, 0.8], ys: [-2, 2] }
const wide: Area = { x: 40, y: 34, w: 540, h: 230, xs: [0, 1], ys: [0, 1] }
const signal = (x: number) => 1 + 0.75 * sin(x) + 0.2 * sin(2 * x)
const cell = (x: number, y: number, text: string, c = STRONG, f = BG) => <g>{r(x, y, 74, 56, { r: 8, f, c, w: 3 })}{mono(x + 37, y + 37, text, INK, 26, 'middle')}</g>
const memory = (y: number, name: string) => <g>{r(20, y, 170, 52, { r: 10, f: MARK, c: AMBER, w: 3 })}{mono(105, y + 34, name, INK, 24, 'middle')}</g>
const wave = (a: Area, f: (x: number) => number, name: string, c: string) => <g>{curve(a, f, { c })}{t(a.x + a.w / 2, a.y + a.h + 30, name, { c, b: true })}</g>

const bodeGain: Area = { x: 90, y: 18, w: 380, h: 120, xs: [-2, 2], ys: [-4, 2.4] }
const bodePhase: Area = { x: 90, y: 178, w: 380, h: 126, xs: [-2, 2], ys: [-190, -80] }
const openGain = (x: number) => -x + log10(sqrt(1 + 1.19175 ** 2) / sqrt(10 ** (2 * x) + 1.19175 ** 2))
const openPhase = (x: number) => -90 - deg(atan(10 ** x / 1.19175))

const shape: Area = { x: 40, y: 20, w: 540, h: 260, xs: [-3, 3], ys: [-5.2, 4] }
const bump: Area = { x: 50, y: 40, w: 520, h: 210, xs: [-2, 3], ys: [0, 60] }
const rise: Area = { x: 50, y: 50, w: 520, h: 190, xs: [-2, 3], ys: [0, 1.1] }
const slow: Area = { ...wide, xs: [0, 250], ys: [0, 1.15] }
const burst: Area = { ...wide, xs: [0, 40], ys: [-2.5, 4.5] }
const quick: Area = { ...wide, xs: [0, 12], ys: [0, 1.4] }
const decade: Area = { x: 50, y: 20, w: 530, h: 240, xs: [-1, 2], ys: [-6, 1.4] }
const falling = (x: number) => -x - log10(sqrt((1 + 10 ** (2 * x) / 9) / (1 + 1 / 9)))
const filtered = (x: number) => { const w = 10 ** x / 10; return falling(x) - log10(sqrt((1 - w * w) ** 2 + w * w)) }
const circle: Area = { x: 12, y: 24, w: 270, h: 246, xs: [-1.2, 1.2], ys: [-1.0933, 1.0933] }

export default {
  'Onde se mede': solo('Dois gráficos, um em cima do outro. No de cima, o módulo cruza o valor 1 num ponto. Uma linha tracejada desce desse ponto até a curva de fase. Dali até a linha de 180 graus negativos está marcada a margem', <>
    {corner(bodeGain)}{hline(90, 470, py(bodeGain, 0))}{curve(bodeGain, openGain)}{t(80, 40, 'módulo', { a: 'end', s: 21 })}{t(80, py(bodeGain, 0) + 8, '1', { a: 'end' })}
    {corner(bodePhase)}{hline(90, 470, py(bodePhase, -180), BAD)}{curve(bodePhase, openPhase)}{t(80, 200, 'fase', { a: 'end', s: 21 })}{t(80, py(bodePhase, -180) + 8, '−180°', { a: 'end', c: BAD })}
    {vline(280, 18, 304)}{dot(bodeGain, 0, 0)}{dot(bodePhase, 0, -130)}{t(294, 44, 'corte', { a: 'start', b: true })}
    {span(262, py(bodePhase, -134), 262, py(bodePhase, -179))}{t(250, 272, 'margem', { a: 'end', b: true, c: OK })}
    {t(488, 58, 'aqui vale 1', { a: 'start', s: 21 })}{t(488, 232, 'aqui se lê', { a: 'start', s: 21 })}
  </>),
  'Uma onda atrasada': solo('Duas ondas iguais. A saída chega ao alto um quarto de volta depois da entrada', (() => {
    const a: Area = { x: 30, y: 70, w: 560, h: 170, xs: [0, 2], ys: [-1.05, 1.05] }
    return <>
      {p(`M30 ${py(a, 0)}H590`, { c: LINE, w: 2 })}{curve(a, (x) => sin(2 * PI * x), { c: INK2 })}{curve(a, (x) => sin(2 * PI * (x - 0.25)))}
      {vline(px(a, 0.25), 44, py(a, 1))}{vline(px(a, 0.5), 44, py(a, 1))}{span(px(a, 0.25), 50, px(a, 0.5), 50, AMBER)}{t(px(a, 0.375), 34, '90°', { b: true, c: AMBER })}
      {p('M120 288h44', { c: INK2, w: 4 })}{t(174, 296, 'entrada', { a: 'start' })}{p('M350 288h44', { c: ACC, w: 4 })}{t(404, 296, 'saída', { a: 'start' })}
    </>
  })()),
  'Margem curta ou larga': duo('Com margem curta, a saída balança muitas vezes em volta da referência. Com margem larga, passa um pouco e para',
    bad('Curta', <>{axes(half, 'tempo')}{hline(24, 276, py(half, 1))}{curve(half, step(0.1, 1.5), { c: BAD })}{t(150, 300, 'balança muito', { b: true, c: BAD })}</>),
    good('Larga', <>{axes(half, 'tempo')}{hline(24, 276, py(half, 1))}{curve(half, step(0.5, 1.5), { c: OK })}{t(150, 300, 'logo sossega', { b: true, c: OK })}</>)),
  'O formato que se quer': solo('Uma curva que desce da esquerda para a direita. À esquerda ela passa acima de um bloco, e à direita, abaixo de outro', <>
    {corner(shape)}{r(42, 170, 190, 108, { r: 0, f: MARK, c: AMBER })}{t(137, 216, 'aqui embaixo,', { s: 21 })}{t(137, 244, 'não segue', { s: 21 })}
    {r(388, 24, 190, 92, { r: 0, f: MARK, c: AMBER })}{t(483, 62, 'aqui em cima,', { s: 21 })}{t(483, 90, 'passa ruído', { s: 21 })}
    {hline(40, 580, py(shape, 0))}{t(30, py(shape, 0) + 8, '1', { a: 'end' })}{curve(shape, (x) => -x - log10(sqrt(1 + 10 ** (2 * x) / 100)))}
    {t(46, 312, 'lento', { a: 'start', c: INK2 })}{t(580, 312, 'rápido', { a: 'end', c: INK2 })}{t(310, 312, 'frequência')}
  </>),
  'Quem está mais perto': duo('No avanço, o zero, um círculo, está perto da origem, e o polo, um X, mais longe. No atraso, é o contrário',
    side('Avanço', <>{axes(plane)}{pole(plane, -4, 0)}{zero(plane, -1, 0)}{t(px(plane, -4), 194, 'polo', { b: true })}{t(px(plane, -1), 194, 'zero', { b: true })}{t(150, 296, 'o zero vem primeiro')}</>),
    side('Atraso', <>{axes(plane)}{zero(plane, -4, 0)}{pole(plane, -1, 0)}{t(px(plane, -4), 194, 'zero', { b: true })}{t(px(plane, -1), 194, 'polo', { b: true })}{t(150, 296, 'o polo vem primeiro')}</>)),
  'O calombo de fase': solo('A curva de fase sobe entre 1 e 10 radianos por segundo, chega a 55 graus e volta a zero', <>
    {r(px(bump, 0), 40, px(bump, 1) - px(bump, 0), 210, { r: 0, f: OKBG })}{corner(bump)}{curve(bump, leadPhase)}{dot(bump, 0.5, leadPhase(0.5))}
    {t(px(bump, 0.5), 30, '+55°', { b: true, c: OK })}{t(px(bump, 0), 278, '1')}{t(px(bump, 1), 278, '10')}{t(570, 278, 'rad/s', { a: 'end', c: INK2 })}{t(60, 62, 'fase', { a: 'start', c: INK2 })}{t(310, 316, 'soma mais fase aqui', { b: true, c: OK })}
  </>),
  'O preço do avanço': solo('O módulo começa em 1 e sobe até 10 nas frequências altas, onde está o ruído', <>
    {r(px(rise, 1), 50, 570 - px(rise, 1), 190, { r: 0, f: MARK })}{corner(rise)}{curve(rise, leadGain)}{t(62, 214, '× 1', { a: 'start', b: true })}{t(560, 42, '× 10', { a: 'end', b: true, c: BAD })}
    {t(px(rise, 2), 150, 'ruído', { b: true, c: AMBER })}{p(`M${px(rise, 1.1)} 200${Array.from({ length: 22 }, (_, i) => `l8 ${i % 2 ? 22 : -22}`).join('')}`, { c: AMBER, w: 2.5 })}
    {t(px(rise, 0), 270, '1')}{t(px(rise, 1), 270, '10')}{t(570, 270, 'rad/s', { a: 'end', c: INK2 })}{t(62, 74, 'módulo', { a: 'start', c: INK2 })}
  </>),
  'O preço do atraso': duo('O módulo é maior à esquerda, nas frequências baixas. A fase cai no meio e volta', ...((): [Half, Half] => {
    const a: Area = { x: 24, y: 50, w: 252, h: 180, xs: [-3, 2], ys: [0, 1.1] }, b: Area = { ...a, ys: [-62, 6] }
    return [good('Ganha módulo', <>{corner(a)}{curve(a, (x) => 1 - leadGain(x + 1), { c: OK })}{t(36, 48, '× 10', { a: 'start', b: true, c: OK })}{t(270, 206, '× 1', { a: 'end', b: true })}{t(150, 270, 'frequência', { c: INK2 })}</>),
      bad('Paga em fase', <>{corner(b)}{hline(24, 276, py(b, 0))}{curve(b, (x) => -leadPhase(x + 1), { c: BAD })}{t(px(b, -0.5), 256, '−55°', { b: true, c: BAD })}{t(150, 290, 'frequência', { c: INK2 })}</>)]
  })()),
  'Antes do controlador': solo('A saída balança em volta de 0,5 por 200 segundos. A referência, em 1, fica longe', <>
    {axes(slow, 'tempo')}{hline(40, 580, py(slow, 1), INK2)}{t(580, py(slow, 1) - 10, 'referência: 1', { a: 'end' })}{curve(slow, step(0.02 / sqrt(0.02), sqrt(0.02), 0.5))}
    {t(580, py(slow, 0.5) - 16, 'para em 0,5', { a: 'end', b: true, c: BAD })}{vline(px(slow, 200), py(slow, 0.44), py(slow, 0))}{t(px(slow, 200), 290, '200 s')}
  </>),
  'Só com o PI': solo('A saída balança em volta da referência, e cada balanço é maior que o anterior', <>
    {axes(burst)}{hline(40, 580, py(burst, 1), INK2)}{curve(burst, onlyPI, { c: BAD })}{t(60, 40, 'cada volta é maior', { a: 'start', b: true, c: BAD })}{t(60, 304, 'margem: −3°', { a: 'start' })}{t(580, 304, 'tempo', { a: 'end', c: INK2 })}
  </>),
  'Somar as fases': solo('A planta gasta quase 178 graus. O PI gasta mais 6 e passa do limite de 180. O avanço devolve 55 graus. Sobram 51 até o limite', (() => {
    const X = (d: number) => 130 + 2.4 * d
    return <>
      {t(14, 84, 'planta', { a: 'start' })}{r(X(0), 58, 2.4 * 177.7, 38, { r: 5, f: SEL, c: ACC })}{t(X(89), 85, '−178°', { b: true, c: ACC })}
      {t(14, 146, 'PI', { a: 'start' })}{r(X(177.7), 120, 2.4 * 5.7, 38, { r: 3, f: BAD })}{t(X(170), 147, '−6°', { a: 'end', b: true, c: BAD })}
      {t(14, 208, 'avanço', { a: 'start' })}{r(X(128.5), 182, 2.4 * 54.9, 38, { r: 5, f: OKBG, c: OK })}{t(X(153), 209, '+55°', { b: true, c: OK })}
      {vline(X(180), 38, 306, BAD)}{t(X(180), 28, '−180°', { b: true, c: BAD })}
      {span(X(128.5), 256, X(179.5), 256)}{t(X(124), 264, 'sobram 51°', { a: 'end', b: true, c: OK })}{vline(X(128.5), 226, 276, OK)}
    </>
  })()),
  'Com o avanço': solo('A saída sobe rápido, passa um pouco de 1 e se acomoda em poucos segundos', <>
    {axes(quick, 'tempo')}{hline(40, 580, py(quick, 1), INK2)}{curve(quick, withLead, { c: OK })}{t(580, py(quick, 1) - 14, 'referência: 1', { a: 'end' })}
    {vline(px(quick, 6), py(quick, 0.96), py(quick, 0))}{t(px(quick, 6), 292, '6 s')}{t(px(quick, 7), 200, 'margem: 51°', { a: 'start', b: true, c: OK })}
  </>),
  'O filtro alisa': solo('Um sinal tremido entra no filtro e sai liso', (() => {
    const a: Area = { x: 14, y: 70, w: 210, h: 170, xs: [0, 6.3], ys: [0, 2.2] }, b: Area = { ...a, x: 396 }, base = (x: number) => 1.1 + 0.6 * sin(x)
    return <>
      {wave(a, (x) => base(x) + 0.18 * sin(23 * x) + 0.12 * sin(37 * x), 'sensor', AMBER)}{arrow(232, 155, 256, 155)}{block(262, 120, 96, 70, 'filtro')}{arrow(364, 155, 390, 155)}{wave(b, base, 'programa', OK)}
    </>
  })()),
  'Uma década acima': solo('Uma curva cruza o valor 1 na frequência de corte. Dez vezes adiante, no filtro, ela passa a cair bem mais rápido', <>
    {corner(decade)}{hline(50, 580, py(decade, 0))}{curve(decade, falling, { c: INK2, d: '9 8', w: 3 })}{curve(decade, filtered)}
    {vline(px(decade, 0), 40, 260)}{vline(px(decade, 1), 40, 260, OK)}{dot(decade, 0, 0)}
    {t(px(decade, 0), 30, 'corte', { b: true })}{t(px(decade, 1), 30, 'filtro', { b: true, c: OK })}{t(px(decade, 0), 290, '1')}{t(px(decade, 1), 290, '10')}{t(580, 290, 'rad/s', { a: 'end', c: INK2 })}
    {span(px(decade, 0) + 4, 238, px(decade, 1) - 4, 238, AMBER)}{t(px(decade, 0.5), 226, '10 vezes', { c: AMBER, b: true })}
  </>),
  'Circuito ou programa': duo('De um lado, um circuito com resistores e amplificador. Do outro, um programa com três ganhos em variáveis',
    side('Circuito', <>{p('M20 144h26l6 -13 12 26 12 -26 12 26 12 -26 6 13H150', { c: INK2, w: 3 })}{p('M150 110v112l92 -56z', { f: SEL, c: ACC, w: 3 })}{p('M122 144V66h28l6 -13 12 26 12 -26 12 26 12 -26 6 13H264V166M242 166h40M150 190H118v40M104 230h28M110 238h16', { c: INK2, w: 3 })}{o(122, 144, 6, { f: INK2 })}{o(264, 166, 6, { f: INK2 })}{t(150, 300, 'trocar a peça', { b: true })}</>),
    side('Programa', <>{r(26, 58, 248, 186, { r: 12, f: PANEL, c: STRONG, w: 3 })}{mono(48, 104, 'K  = 2.0')}{mono(48, 140, 'Ti = 1.0')}{mono(48, 176, 'Td = 0.1')}{mono(48, 220, 'while True:', ACC)}{t(150, 300, 'trocar o número', { b: true })}</>)),
  'Duas portas': solo('O sensor manda um sinal contínuo para o A/D, que entrega números ao programa. O programa manda números ao D/A, que entrega um sinal ao motor', <>
    {r(160, 26, 300, 270, { r: 18, f: PANEL, c: STRONG, w: 3 })}{t(310, 62, 'placa', { c: INK2 })}
    {t(66, 80, 'sensor', { b: true })}{curve({ x: 14, y: 98, w: 104, h: 50, xs: [0, 6.3], ys: [-1, 1] }, sin, { c: AMBER })}{arrow(124, 124, 176, 124)}{block(184, 92, 76, 64, 'A/D')}
    {arrow(266, 124, 322, 124)}{mono(336, 118, '0.42')}{mono(336, 144, '0.57')}{arrow(366, 156, 366, 190)}{mono(336, 222, 'u = …')}{arrow(326, 216, 268, 216)}
    {block(184, 184, 76, 64, 'D/A')}{arrow(178, 216, 126, 216)}{stairs({ x: 14, y: 190, w: 104, h: 50, xs: [0, 6.3], ys: [-1, 1] }, sin, 8, { c: OK })}{t(66, 272, 'motor', { b: true })}
    {t(476, 116, 'entra', { a: 'start', b: true, c: AMBER })}{t(476, 144, 'a medida', { a: 'start' })}{t(476, 208, 'sai', { a: 'start', b: true, c: OK })}{t(476, 236, 'a ação', { a: 'start' })}
  </>),
  'Pega e segura': solo('Uma curva lisa e uma escada. Em cada leitura, a escada salta até a curva e fica parada até a próxima leitura', (() => {
    const a: Area = { x: 40, y: 30, w: 540, h: 220, xs: [0, 6], ys: [0, 2.1] }
    return <>{axes(a, 'tempo')}{curve(a, signal, { c: INK2, w: 3 })}{stairs(a, signal, 10)}{list(10, (i) => dot(a, i * 0.6, signal(i * 0.6), ACC, 7))}{t(440, 70, 'pega', { a: 'end', b: true, c: ACC })}{t(448, 70, 'e segura', { a: 'start' })}</>
  })()),
  'Quatro ou dezesseis': duo('Com 4 amostras, a escada tem degraus grandes e se afasta da curva. Com 16, acompanha a curva', ...([4, 16].map((n) => {
    const a: Area = { x: 24, y: 50, w: 252, h: 190, xs: [0, 6.3], ys: [0, 2.1] }
    return side(`${n} amostras`, <>{axes(a, 'tempo')}{curve(a, signal, { c: INK2, w: 3 })}{stairs(a, signal, n)}</>)
  }) as [Half, Half])),
  'Quatro passos por volta': solo('Quatro caixas em fila: ler, calcular, escrever e esperar. Uma seta volta da última para a primeira', <>
    {['ler', 'calcular', 'escrever', 'esperar'].map((n, i) => <g key={n}>{block(12 + i * 154, 90, 128, 76, n, i === 3 ? INK2 : ACC)}{i < 3 && arrow(143 + i * 154, 128, 163 + i * 154, 128)}</g>)}
    {p('M538 172V226H76', { c: AMBER, w: 4 })}{arrow(76, 226, 76, 174, AMBER, 4)}{t(310, 262, 'uma volta = um período T', { b: true, c: AMBER })}
    {t(76, 74, 'A/D', { c: INK2 })}{t(384, 74, 'D/A', { c: INK2 })}
  </>),
  'Um motor na malha': solo('O programa manda para o D/A, que aciona o motor. O sensor mede a posição e o A/D a devolve ao programa', <>
    {r(8, 40, 300, 252, { r: 16, f: PANEL, c: STRONG, w: 2.5 })}{t(178, 180, 'a cada período', { c: INK2, s: 21 })}{t(470, 180, 'sem parar', { c: INK2, s: 21 })}
    {block(24, 66, 136, 70, 'programa')}{arrow(166, 101, 208, 101)}{block(214, 66, 76, 70, 'D/A')}{arrow(296, 101, 398, 101)}{block(404, 66, 132, 70, 'motor', AMBER)}
    {p('M542 101H592V241', { c: INK2, w: 3 })}{arrow(592, 241, 542, 241)}{block(404, 206, 132, 70, 'sensor', AMBER)}{arrow(398, 241, 296, 241)}{block(214, 206, 76, 70, 'A/D')}{p('M208 241H60', { c: INK2, w: 3 })}{arrow(60, 241, 60, 142)}
  </>),
  'Uma amostra atrás': solo('Uma fila de valores: 1, 3, 4, 2. Embaixo, a mesma fila deslocada uma casa para a direita', <>
    {t(14, 96, 'agora', { a: 'start' })}{mono(14, 126, 'e[k]', ACC)}{t(14, 234, 'antes', { a: 'start' })}{mono(14, 264, 'e[k−1]', AMBER)}
    {['1', '3', '4', '2'].map((v, i) => <g key={i}>{cell(140 + i * 116, 78, v, ACC, SEL)}{i < 3 && arrow(184 + i * 116, 140, 284 + i * 116, 208, AMBER)}</g>)}
    {['–', '1', '3', '4'].map((v, i) => <g key={i}>{cell(140 + i * 116, 216, v, i ? AMBER : MUTE, i ? MARK : BG)}</g>)}
    {['k = 0', 'k = 1', 'k = 2', 'k = 3'].map((v, i) => <g key={v}>{t(177 + i * 116, 60, v, { c: INK2 })}</g>)}{mono(560, 186, '× z⁻¹', AMBER, 22, 'middle')}
  </>),
  'O polo muda de mapa': duo('No mapa s, o polo está em −2 e o zero em −1, à esquerda. No mapa z, os dois caem dentro do círculo de raio 1, em 0,53 e 0,73',
    side('Mapa s', (() => { const a: Area = { x: 24, y: 38, w: 240, h: 220, xs: [-3, 0.6], ys: [-1.65, 1.65] }; return <>{r(24, 38, px(a, 0) - 24, 220, { r: 0, f: OKBG })}{axes(a)}{pole(a, -2, 0)}{zero(a, -1, 0)}{t(px(a, -2), 186, '−2')}{t(px(a, -1), 186, '−1')}{t(150, 300, 'estável: à esquerda', { c: OK, b: true })}</> })()),
    side('Mapa z', <>{o(px(circle, 0), py(circle, 0), 270 / 2.4, { f: OKBG, c: OK, w: 3 })}{axes(circle)}{p(`M${px(circle, 0.53) - 6} 141l12 12m0-12l-12 12`, { c: ACC, w: 4 })}{o(px(circle, 0.73), 147, 6.5, { f: BG, c: ACC, w: 3.5 })}{t(px(circle, 0.47), 126, '0,53')}{t(px(circle, 0.66), 184, '0,73')}{t(150, 300, 'estável: dentro', { c: OK, b: true })}</>)),
  'Da fração à soma': solo('Três linhas. A fração de U sobre E, a multiplicação em cruz e a soma que vai para o código', <>
    {r(14, 10, 592, 84, { r: 12, f: SEL, c: ACC, w: 2.5 })}{mono(150, 59, 'U / E =')}{mono(372, 44, '0,866z − 0,632', INK, 22, 'middle')}{p('M268 54h208', { c: INK, w: 2.5 })}{mono(372, 82, 'z − 0,53', INK, 22, 'middle')}
    {arrow(310, 98, 310, 122)}{r(14, 126, 592, 56, { r: 12, f: SEL, c: ACC, w: 2.5 })}{mono(310, 162, '(z − 0,53)·U = (0,866z − 0,632)·E', INK, 22, 'middle')}
    {arrow(310, 186, 310, 210)}{r(14, 214, 592, 104, { r: 12, f: OKBG, c: OK, w: 2.5 })}{mono(70, 256, 'u[k] = 0,53·u[k−1]')}{mono(148, 296, '+ 0,866·e[k] − 0,632·e[k−1]')}
  </>),
  'O que o PID lembra': solo('Três valores guardados, a última ação e os dois últimos erros, entram na conta junto com o erro de agora. Sai a nova ação', <>
    {t(105, 32, 'guardados', { b: true, c: AMBER })}{memory(46, 'u[k−1]')}{memory(110, 'e[k−1]')}{memory(174, 'e[k−2]')}
    {r(20, 256, 170, 52, { r: 10, f: SEL, c: ACC, w: 3 })}{mono(105, 290, 'e[k]', INK, 24, 'middle')}{t(204, 312, 'agora', { a: 'start', b: true, c: ACC })}
    {[72, 136, 200, 276].map((y, i) => <g key={y}>{arrow(196, y, 300, 142 + i * 14)}</g>)}
    {block(308, 122, 128, 84, 'soma')}{arrow(442, 164, 484, 164)}{r(490, 136, 116, 56, { r: 10, f: OKBG, c: OK, w: 3 })}{mono(548, 172, 'u[k]', INK, 24, 'middle')}
  </>),
  'Um objeto, três retratos': solo('O desenho de uma massa com mola e amortecedor, a equação diferencial dela e a função de transferência', <>
    {wall(22, 70, 130)}{spring(22, 100, 92)}{damper(22, 166, 92)}{mass(114, 82, 66, 104)}
    {arrow(186, 134, 208, 134)}{r(212, 96, 200, 76, { r: 12, f: SEL, c: ACC, w: 3 })}{t(312, 142, 'ẍ + 5ẋ + 4x = f', { b: true })}
    {arrow(416, 134, 438, 134)}{r(442, 76, 166, 116, { r: 12, f: OKBG, c: OK, w: 3 })}{t(525, 122, '1', { b: true })}{p('M456 134h138', { c: INK, w: 2.5 })}{t(525, 166, 's² + 5s + 4', { b: true })}
    {t(100, 256, 'o desenho', { c: INK2 })}{t(312, 256, 'a equação', { c: INK2 })}{t(525, 256, 'a fração', { c: INK2 })}
  </>),
  'Dois polos, dois ritmos': duo('Dois polos no eixo, em −4 e −1. Ao lado, duas curvas que caem: a do −4 some rápido, e a do −1 demora', ...((): [Half, Half] => {
    const a: Area = { x: 28, y: 46, w: 244, h: 200, xs: [0, 4], ys: [0, 1.1] }
    return [side('Os polos', <>{axes(plane)}{pole(plane, -4, 0, AMBER)}{pole(plane, -1, 0)}{t(px(plane, -4), 194, '−4', { b: true, c: AMBER })}{t(px(plane, -1), 194, '−1', { b: true, c: ACC })}</>),
      side('O tempo', <>{axes(a, 'tempo')}{curve(a, (x) => exp(-4 * x), { c: AMBER })}{curve(a, (x) => exp(-x))}{t(116, 116, 'polo −1', { a: 'start', b: true, c: ACC })}{p('M44 176L62 292', { c: AMBER, w: 2 })}{t(68, 306, 'polo −4', { a: 'start', b: true, c: AMBER })}</>)]
  })()),
  'Limitada ou não': duo('A mesma entrada. Num sistema, a saída balança cada vez mais. No outro, balança cada vez menos e para', ...((): [Half, Half] => {
    const a: Area = { x: 24, y: 46, w: 252, h: 210, xs: [0, 12], ys: [-4, 6] }, b: Area = { ...a, ys: [0, 2] }
    return [bad('Instável', <>{axes(a)}{hline(24, 276, py(a, 1))}{curve(a, (x) => 1 - exp(0.13 * x) * (cos(2 * x) - 0.065 * sin(2 * x)), { c: BAD })}{t(150, 300, 'cresce sem fim', { b: true, c: BAD })}</>),
      good('Estável', <>{axes(b)}{hline(24, 276, py(b, 1))}{curve(b, (x) => 1 - exp(-0.5 * x) * (cos(2 * x) + 0.25 * sin(2 * x)), { c: OK })}{t(150, 300, 'fica por perto', { b: true, c: OK })}</>)]
  })()),
  'Dois caminhos de projeto': duo('No tempo, uma oscilação que não para, com o período marcado. Na frequência, uma curva que cruza o valor 1 no corte', ...((): [Half, Half] => {
    const a: Area = { x: 24, y: 80, w: 252, h: 160, xs: [0, 15], ys: [0, 2.1] }, b: Area = { x: 24, y: 50, w: 252, h: 190, xs: [-2, 2], ys: [-3, 3] }
    return [side('No tempo', <>{axes(a)}{curve(a, (x) => 1 - cos(x))}{span(px(a, PI), 66, px(a, 3 * PI), 66, AMBER)}{t(px(a, 2 * PI), 50, 'período', { b: true, c: AMBER })}{t(150, 290, 'oscila sem parar')}</>),
      side('Na frequência', <>{corner(b)}{hline(24, 276, py(b, 0))}{curve(b, openGain)}{vline(px(b, 0), 60, 240, AMBER)}{dot(b, 0, 0, AMBER)}{t(px(b, 0) + 12, 76, 'corte', { a: 'start', b: true, c: AMBER })}{t(150, 290, 'cruza o 1 aqui')}</>)]
  })()),
} satisfies Drawings
