import { Bike, Bird, Radio, Zap } from 'lucide-react'
import type { ReactNode } from 'react'
import { arc, axes, curve, damper, dot, mass, px, py, spring, wall, type Area } from '../graficos'
import { ACC, AMBER, arrow, BAD, BG, duo, ico, INK, INK2, LINE, list, MARK, MUTE, o, OK, p, r, SEL, side, solo, STRONG, t, type Drawings } from '../kit'

// As cores são as mesmas no módulo todo: corrente em ACC, tensão em AMBER, fios e peças em INK2.

const W = 3.5
const wire = (d: string, c = INK2, dash?: string) => p(d, { c, w: W, d: dash })
type Kind = 'res' | 'cap' | 'ind' | 'src'
/** Peça de circuito entre dois pontos, com os fios até as pontas. O + da fonte fica do lado do primeiro ponto. */
const part = (kind: Kind, x1: number, y1: number, x2: number, y2: number, c = INK2) => {
  const len = Math.hypot(x2 - x1, y2 - y1), m = len / 2
  const draw = {
    res: () => p(`M0 0H${m - 28}l5-11 9 22 9-22 10 22 9-22 9 22 5-11H${len}`, { c, w: W }),
    cap: () => p(`M0 0H${m - 7}M${m + 7} 0H${len}M${m - 7}-20v40M${m + 7}-20v40`, { c, w: W + 0.5 }),
    ind: () => p(`M0 0H${m - 32}${'a8 9 0 0 1 16 0'.repeat(4)}H${len}`, { c, w: W }),
    src: () => <g>{p(`M0 0H${m - 24}M${m + 24} 0H${len}`, { c, w: W })}{o(m, 0, 24, { f: BG, c, w: W })}{p(`M${m - 16} 0h12M${m - 10}-6v12M${m + 11}-6v12`, { c, w: 3 })}</g>,
  }[kind]()
  return <g transform={`translate(${x1} ${y1}) rotate(${(Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI})`}>{draw}</g>
}
const node = (x: number, y: number, c = INK) => o(x, y, 7, { f: c })
const amp = (x1: number, y1: number, x2: number, y2: number, w = 5) => arrow(x1, y1, x2, y2, ACC, w)
const L = (x: number, y: number, text: ReactNode, c = INK, a: 'start' | 'middle' | 'end' = 'start', s = 23) => t(x, y, text, { a, c, b: true, s })
const seg = (x1: number, y1: number, x2: number, y2: number, c: string, w = 2.5, d?: string) => p(`M${x1} ${y1}L${x2} ${y2}`, { c, w, d })
/** Seta que gira em volta de um centro, no sentido do relógio. Graus contra o relógio a partir da direita. */
const spin = (cx: number, cy: number, R: number, from: number, to: number, c = ACC, w = 5) => {
  const a = (to * Math.PI) / 180, x = cx + R * Math.cos(a), y = cy - R * Math.sin(a), h = Math.PI / 2 - a - 0.12
  const tip = (d: number) => `${x - 15 * Math.cos(h + d)} ${y - 15 * Math.sin(h + d)}`
  return <g>{arc(cx, cy, R, from, to, c, w)}{p(`M${tip(0.55)}L${x} ${y}L${tip(-0.55)}`, { c, w })}</g>
}

// Água
const WATER = ACC
const tower = (top: number, reach: number) => <g>
  {p('M10 296H290', { c: MUTE, w: 3 })}{seg(38, top + 64, 38, 296, STRONG, 5)}{seg(112, top + 64, 112, 296, STRONG, 5)}
  {r(26, top, 98, 64, { r: 6, c: INK2, w: 3.5 })}{r(29, top + 18, 92, 43, { r: 4, f: WATER })}
  {p(`M75 ${top + 64}V244H136`, { c: INK2, w: 18 })}{p(`M75 ${top + 62}V244H136`, { c: WATER, w: 10 })}
  {p(`M140 244Q${140 + reach * 0.6} 246 ${140 + reach} 292`, { c: WATER, w: 9 })}
</g>
const pipe = (gap: number, w: number, n: number) => <g>
  {p(`M14 90H86L112 ${165 - gap}H188L214 90H286V240H214L188 ${165 + gap}H112L86 240H14z`, { f: SEL, c: 'none' })}
  {p(`M14 90H86L112 ${165 - gap}H188L214 90H286M14 240H86L112 ${165 + gap}H188L214 240H286`, { c: INK2, w: 5 })}
  {list(n, (i) => { const y = 165 + (i - (n - 1) / 2) * 30; return amp(34, y, 266, y, w) })}
</g>
const bucket = (cx: number, w: number, level: number) => <g>
  {p(`M${cx - 26} 46h34a18 18 0 0 1 18 18v12h-16v-10h-36z`, { f: INK2, c: INK2, w: 2 })}{seg(cx + 18, 82, cx + 18, 282 - level, WATER, 9)}
  {r(cx - w / 2, 286 - level, w, level, { r: 0, f: WATER })}{p(`M${cx - w / 2} 116V288H${cx + w / 2}V116`, { c: INK2, w: 5 })}
</g>
const wheel = (cx: number, cy: number) => <g>{o(cx, cy, 66, { f: BG, c: INK2, w: 11 })}{list(8, (i) => { const a = (i * Math.PI) / 4 + 0.2; return p(`M${cx + 8 * Math.cos(a)} ${cy + 8 * Math.sin(a)}L${cx + 88 * Math.cos(a)} ${cy + 88 * Math.sin(a)}`, { c: INK2, w: 6 }) })}{o(cx, cy, 11, { f: INK2 })}</g>

// Curvas
const vc: Area = { x: 40, y: 54, w: 230, h: 210, xs: [0, 5], ys: [0, 11] }
const ic: Area = { x: 360, y: 54, w: 230, h: 210, xs: [0, 5], ys: [0, 5.5] }
const ohm: Area = { x: 368, y: 40, w: 220, h: 224, xs: [0, 28], ys: [0, 7] }
const il: Area = { x: 330, y: 44, w: 258, h: 222, xs: [0, 3], ys: [0, 3.4] }
/** Carga de um RLC sem fonte, com 1 H e 0,01 F, que começa em 1 com corrente zero. */
const charge = (R: number) => (x: number) => {
  const a = R / 2, d = a * a - 100
  if (Math.abs(d) < 1e-9) return Math.exp(-a * x) * (1 + a * x)
  if (d < 0) { const w = Math.sqrt(-d); return Math.exp(-a * x) * (Math.cos(w * x) + (a / w) * Math.sin(w * x)) }
  const w = Math.sqrt(d), s1 = -a + w, s2 = -a - w
  return (s1 * Math.exp(s2 * x) - s2 * Math.exp(s1 * x)) / (s1 - s2)
}
const free: Area = { x: 40, y: 26, w: 550, h: 270, xs: [0, 3.2], ys: [-1.05, 1.1] }
const three = (i: number): Area => ({ x: 22 + i * 206, y: 60, w: 168, h: 220, xs: [0, 1.6], ys: [-0.85, 1.05] })
const tune: Area = { x: 40, y: 40, w: 540, h: 230, xs: [800, 1200], ys: [0, 1.08] }
const reson = (f: number) => 1 / Math.sqrt(1 + (20 * (f / 1000 - 1000 / f)) ** 2)

/** LC pequeno. `full` diz onde está a energia; `flip` troca as placas. */
const lc = (x: number, full: 'cap' | 'ind', flip = false) => <g>
  {r(x + 34, 44, 92, 72, { r: 12, f: full === 'cap' ? MARK : 'none' })}{r(x + 34, 208, 92, 64, { r: 12, f: full === 'ind' ? MARK : 'none' })}
  {part('cap', x + 10, 80, x + 150, 80)}{part('ind', x + 150, 248, x + 10, 248)}{wire(`M${x + 10} 80V248M${x + 150} 80V248`)}
  {full === 'cap' && <>{L(x + 52, 70, flip ? '−' : '+', AMBER, 'middle', 28)}{L(x + 108, 70, flip ? '+' : '−', AMBER, 'middle', 28)}</>}
</g>
const stack = (e: number, amps: string) => { const u = 19, base = 276; return <g>
  {r(54, base - 12 * u, 74, (12 - e) * u, { r: 0, f: AMBER })}{e > 0 && r(54, base - e * u, 74, e * u, { r: 0, f: STRONG })}{r(54, base - 12 * u, 74, 12 * u, { r: 0, f: 'none', c: INK2, w: 3.5 })}
  {L(91, 306, '12 V', INK, 'middle')}{L(144, base - 12 * u + ((12 - e) * u) / 2 + 8, `${12 - e} V na bobina`, AMBER, 'start', 21)}
  {e > 0 && <>{L(144, base - (e * u) / 2 - 6, '9 V', INK2)}{t(144, base - (e * u) / 2 + 20, 'contrários', { a: 'start', c: INK2, s: 21 })}</>}
  {L(214, 306, amps, ACC, 'middle', 32)}
</g> }

export default {
  'Mais alto, mais pressão': duo('Duas caixas-d\'água com o mesmo cano. A caixa baixa joga a água perto. A alta joga longe',
    side('Pouca tensão', tower(140, 46)), side('Muita tensão', tower(26, 132))),
  'O cano apertado': duo('O mesmo cano com duas passagens. Na larga passam três setas de água. Na apertada, só uma',
    side('Pouca resistência', pipe(56, 6, 3)), side('Muita resistência', pipe(16, 6, 1))),
  'O pássaro no fio': solo('Dois fios. Um pássaro pousa no de cima, com os dois pés nele. Entre um fio e o outro há 220 volts', <>
    {p('M20 142H600', { c: INK2, w: 7 })}{p('M20 278H600', { c: INK2, w: 7 })}{ico(Bird, 160, 87, 110, INK, 1.6)}
    {L(250, 78, 'quase 0 V', OK)}{t(250, 108, 'de um pé ao outro', { a: 'start', c: INK2 })}
    {arrow(430, 210, 430, 152, AMBER, 4)}{arrow(430, 210, 430, 268, AMBER, 4)}{L(450, 206, '220 V', AMBER, 'start', 28)}{t(450, 236, 'de fio a fio', { a: 'start', c: INK2 })}
  </>),
  'Doze volts em quatro ohms': solo('À esquerda, uma fonte de 12 volts, um resistor de 4 ohms e uma corrente de 3 ampères. À direita, uma reta que passa por 12 volts com 3 ampères e por 24 volts com 6 ampères', <>
    {part('src', 70, 84, 70, 262)}{part('res', 240, 84, 240, 262)}{wire('M70 84H240M70 262H240')}{amp(116, 84, 196, 84)}
    {L(104, 181, '12 V', AMBER)}{L(262, 181, '4 Ω')}{L(156, 62, '3 A', ACC, 'middle', 26)}
    {axes(ohm, 'tensão (V)', 'corrente (A)')}{curve(ohm, (v) => v / 4, { c: INK })}
    {seg(px(ohm, 12), py(ohm, 0), px(ohm, 12), py(ohm, 3), AMBER, 2.5, '6 6')}{seg(px(ohm, 0), py(ohm, 3), px(ohm, 12), py(ohm, 3), ACC, 2.5, '6 6')}{seg(px(ohm, 24), py(ohm, 0), px(ohm, 24), py(ohm, 6), AMBER, 2.5, '6 6')}{seg(px(ohm, 0), py(ohm, 6), px(ohm, 24), py(ohm, 6), ACC, 2.5, '6 6')}
    {dot(ohm, 12, 3, INK)}{dot(ohm, 24, 6, INK)}{L(px(ohm, 12), 316, '12', AMBER, 'middle')}{L(px(ohm, 24), 316, '24', AMBER, 'middle')}{L(356, py(ohm, 3) + 8, '3', ACC, 'end')}{L(356, py(ohm, 6) + 8, '6', ACC, 'end')}
  </>),
  'Três entram, um sai': solo('Um nó com quatro fios. Três setas entram, com 2, 3 e 1 ampère. Uma seta mais grossa sai, com 6 ampères', <>
    {wire('M110 40L310 165L110 290M40 165H580')}{amp(140, 59, 256, 131, 5)}{amp(80, 165, 236, 165, 7)}{amp(140, 271, 256, 199, 3.5)}{amp(350, 165, 540, 165, 13)}{node(310, 165)}{o(310, 165, 13, { f: INK })}
    {L(222, 74, '2 A', ACC, 'start', 27)}{L(60, 146, '3 A', ACC, 'start', 27)}{L(222, 272, '1 A', ACC, 'start', 27)}{L(445, 134, '6 A', ACC, 'middle', 34)}{t(320, 214, 'nó', { a: 'start', b: true, s: 25 })}
  </>),
  'A volta na escada': solo('A tensão como altura. A fonte sobe 12 volts. O primeiro resistor desce 5, o segundo desce 7, e o caminho volta à altura do começo', <>
    {seg(30, 280, 590, 280, STRONG, 2.5, '8 8')}{wire('M40 280H130M130 76H310M310 161H470M470 280H580', AMBER)}
    {part('src', 130, 76, 130, 280)}{part('res', 310, 76, 310, 161)}{part('res', 470, 161, 470, 280)}
    {arrow(96, 256, 96, 100, OK, 5)}{L(80, 186, '+12 V', OK, 'end')}{arrow(344, 88, 344, 150, BAD, 5)}{L(360, 128, '−5 V', BAD)}{arrow(504, 176, 504, 266, BAD, 5)}{L(520, 228, '−7 V', BAD)}
    {node(40, 280)}{node(580, 280)}{t(310, 316, 'começa e termina na mesma altura', { c: INK2 })}
  </>),
  'O circuito da aula': solo('Fonte de 16 volts. 4 ampères passam por um resistor de 2 ohms e chegam a um nó. 2 ampères descem por um de 4 ohms, e 2 seguem por um de 3 e um de 1', <>
    {part('src', 90, 80, 90, 270)}{part('res', 90, 80, 310, 80)}{part('res', 310, 80, 310, 270)}{part('res', 310, 80, 530, 80)}{part('res', 530, 80, 530, 270)}{wire('M90 270H530')}
    {amp(106, 80, 156, 80)}{amp(310, 96, 310, 138)}{amp(326, 80, 376, 80)}{node(310, 80)}{node(310, 270)}
    {L(56, 183, '16 V', AMBER, 'end')}{L(200, 52, '2 Ω', INK, 'middle')}{L(334, 184, '4 Ω')}{L(420, 52, '3 Ω', INK, 'middle')}{L(554, 184, '1 Ω')}
    {L(130, 116, '4 A', ACC, 'middle')}{L(296, 126, '2 A', ACC, 'end')}{L(352, 116, '2 A', ACC, 'middle')}
  </>),
  'Seta para o lado errado': duo('O mesmo resistor duas vezes. Com a seta para a direita, menos 2 ampères. Com a seta para a esquerda, 2 ampères',
    side('O seu chute', <>{part('res', 20, 190, 280, 190)}{p('M70 130H222', { c: ACC, w: 5, d: '12 10' })}{amp(216, 130, 232, 130)}{L(150, 96, '−2 A', ACC, 'middle', 34)}</>),
    side('O que acontece', <>{part('res', 20, 190, 280, 190)}{amp(230, 130, 70, 130)}{L(150, 96, '2 A', ACC, 'middle', 34)}</>)),

  'O balde e a torneira': duo('Dois baldes recebem a mesma água. No estreito o nível sobe muito. No largo, pouco',
    side('C pequeno', bucket(132, 72, 150)), side('C grande', bucket(132, 216, 50))),
  'Enche rápido, depois devagar': solo('Dois gráficos. A tensão sobe de zero até perto de 10 volts. A corrente começa em 5 miliampères e cai até quase zero', <>
    {seg(40, py(vc, 10), 270, py(vc, 10), MUTE, 2, '7 7')}{axes(vc, 'tempo')}{curve(vc, (x) => 10 * (1 - Math.exp(-x)), { c: AMBER, w: 5 })}{L(155, 34, 'tensão (V)', AMBER, 'middle')}{t(32, py(vc, 10) + 8, '10', { a: 'end', s: 21 })}
    {axes(ic, 'tempo')}{curve(ic, (x) => 5 * Math.exp(-x), { c: ACC, w: 5 })}{L(475, 34, 'corrente (mA)', ACC, 'middle')}{t(350, py(ic, 5) + 8, '5', { a: 'end', s: 21 })}
  </>),
  'Cinco vezes RC': solo('Cinco colunas, uma para cada tempo RC: 63, 86, 95, 98 e 99 por cento', <>
    {seg(30, 66, 590, 66, MUTE, 2.5, '8 8')}{p('M30 276H590', { c: MUTE, w: 3 })}
    {list(5, (i) => { const v = 1 - Math.exp(-(i + 1)), x = 46 + i * 110, h = v * 210; return <>{r(x, 276 - h, 84, h, { r: 5, f: ACC })}{L(x + 42, 48, `${Math.round(v * 100)}%`, INK, 'middle', 26)}{t(x + 42, 306, `${i + 1} RC`, { c: INK2 })}</> })}
  </>),
  'Virar a chave': duo('Com a fonte na malha, a corrente vai até o capacitor. Com a chave virada para um fio, a corrente sai do capacitor no sentido contrário',
    ...([true, false].map((on) => side(on ? 'Carregando' : 'Descarregando', <>
      {on ? part('src', 50, 90, 50, 260) : wire('M50 90V260')}{part('res', 50, 90, 240, 90)}{part('cap', 240, 90, 240, 260)}{wire('M50 260H240')}
      {on ? amp(70, 52, 220, 52) : amp(220, 52, 70, 52)}{L(272, 168, '+', AMBER, 'middle', 30)}{L(272, 210, '−', AMBER, 'middle', 34)}
    </>)) as [ReturnType<typeof side>, ReturnType<typeof side>])),
  'A roda pesada': duo('Uma roda com pás. Com água, ela gira ainda devagar. Sem água, ela continua girando',
    side('A água chega', <>{p('M14 62H92', { c: INK2, w: 22 })}{p('M14 62H92', { c: WATER, w: 13 })}{p('M96 62Q138 66 142 98', { c: WATER, w: 11 })}{wheel(158, 208)}{spin(158, 208, 108, 62, 34)}</>),
    side('A água para', <>{p('M14 62H92', { c: INK2, w: 22 })}{p('M14 62H92', { c: BG, w: 13 })}{wheel(158, 208)}{spin(158, 208, 108, 100, -20)}</>)),
  'A corrente sobe aos poucos': solo('À esquerda, fonte de 12 volts, resistor de 4 ohms e indutor de 2 henries. À direita, a corrente sobe até 3 ampères e passa por 1,9 em meio segundo', <>
    {part('src', 64, 84, 64, 262)}{part('res', 64, 84, 230, 84)}{part('ind', 230, 84, 230, 262)}{wire('M64 262H230')}{L(98, 181, '12 V', AMBER)}{L(147, 60, '4 Ω', INK, 'middle')}{L(252, 181, '2 H')}
    {seg(330, py(il, 3), 588, py(il, 3), MUTE, 2, '7 7')}{seg(px(il, 0.5), 266, px(il, 0.5), py(il, 1.896), INK2, 2.5, '6 6')}{seg(330, py(il, 1.896), px(il, 0.5), py(il, 1.896), INK2, 2.5, '6 6')}
    {axes(il)}{curve(il, (x) => 3 * (1 - Math.exp(-2 * x)), { w: 5 })}{dot(il, 0.5, 1.896, INK)}{L(320, py(il, 3) + 8, '3', ACC, 'end')}{L(320, py(il, 1.896) + 8, '1,9', ACC, 'end')}{t(px(il, 0.5), 296, '0,5 s', { c: INK2 })}{t(588, 296, 'tempo', { a: 'end', c: INK2 })}{L(470, 34, 'corrente (A)', ACC, 'middle')}
  </>),
  'A faísca ao abrir': duo('Uma fonte, uma chave e um indutor. Fechada, passam 2 ampères. Aberta, salta uma faísca de 200 volts',
    side('Fechada', <>{part('ind', 40, 250, 260, 250)}{part('src', 40, 110, 40, 250)}{wire('M40 110H104M196 110H260V250M104 110H196')}{node(104, 110)}{node(196, 110)}{amp(84, 74, 216, 74)}{L(150, 54, '2 A', ACC, 'middle', 28)}</>),
    side('Aberta', <>{part('ind', 40, 250, 260, 250)}{part('src', 40, 110, 40, 250)}{wire('M40 110H104M196 110H260V250M104 110L172 48')}{node(104, 110)}{node(196, 110)}{ico(Zap, 158, 118, 64, AMBER, 2.6)}{L(150, 192, '200 V', AMBER, 'middle', 30)}</>)),
  'De um para o outro': solo('Três momentos. A energia está no capacitor, depois na bobina, depois no capacitor com as placas trocadas', <>
    {lc(12, 'cap')}{lc(230, 'ind')}{lc(448, 'cap', true)}{arrow(172, 164, 220, 164, INK2, 4)}{arrow(390, 164, 438, 164, INK2, 4)}
    {t(92, 312, 'no capacitor', { b: true })}{t(310, 312, 'na bobina', { b: true })}{t(528, 312, 'no capacitor', { b: true })}{amp(350, 108, 270, 108, 4.5)}
  </>),

  'Duas equações, uma forma': duo('À esquerda, uma malha com fonte, indutor, resistor e capacitor. À direita, uma massa com mola, amortecedor e uma força. Embaixo, a equação de cada um',
    side('Elétrico', <>{part('src', 40, 70, 40, 230)}{part('ind', 40, 70, 160, 70)}{part('res', 150, 70, 250, 70)}{part('cap', 250, 70, 250, 230)}{wire('M40 230H250')}{L(76, 158, 'V')}{L(100, 46, 'L', INK, 'middle')}{L(200, 46, 'R', INK, 'middle')}{L(208, 158, 'C', INK, 'middle')}{L(150, 304, 'L·di/dt + R·i + q/C = V', INK, 'middle', 22)}</>),
    side('Mecânico', <>{wall(28, 70, 160)}{spring(28, 108, 120)}{damper(28, 192, 120)}{mass(148, 76, 78, 148)}{arrow(230, 150, 288, 150, AMBER, 5)}{L(262, 128, 'f', AMBER, 'middle')}{L(88, 84, 'k', INK, 'middle')}{L(88, 166, 'b', INK, 'middle')}{L(150, 304, 'm·ẍ + b·ẋ + k·x = f', INK, 'middle', 22)}</>)),
  'Solte e veja': solo('A carga começa alta e vai e volta em torno de zero. Cada pico é menor que o anterior. De um pico ao outro passam 0,63 segundo', <>
    {curve(free, (x) => Math.exp(-x), { c: MUTE, w: 2.5, d: '8 8' })}{curve(free, (x) => -Math.exp(-x), { c: MUTE, w: 2.5, d: '8 8' })}
    {axes(free, 'tempo')}{curve(free, charge(2), { w: 4.5 })}{L(66, 24, 'carga', ACC)}
    {(() => { const a = px(free, 0.6315), b = px(free, 1.263); return <>{seg(a, py(free, 0.55), a, 62, INK2, 2.5)}{seg(b, py(free, 0.3), b, 62, INK2, 2.5)}{arrow((a + b) / 2, 74, b - 3, 74, INK2)}{arrow((a + b) / 2, 74, a + 3, 74, INK2)}{L((a + b) / 2, 54, '0,63 s', INK, 'middle')}</> })()}
  </>),
  'Três resistências': solo('A carga em três circuitos. Com 2 ohms ela balança. Com 20 ohms desce direto a zero. Com 60 ohms desce devagar, sem passar de zero', <>
    {([[2, 'balança', INK], [20, 'no limite', OK], [60, 'só escorre', INK]] as const).map(([R, name, c], i) => <g key={R}>{axes(three(i))}{curve(three(i), charge(R), { w: 5 })}{L(106 + i * 206, 40, `${R} Ω`, INK, 'middle', 27)}{L(112 + i * 206, 312, name, c, 'middle', 22)}</g>)}
  </>),
  'O rádio no ritmo certo': solo('Curva da corrente conforme a frequência. O pico está em 1000 quilohertz. Em 900, a corrente é menos de um quarto', <>
    {seg(px(tune, 1000), py(tune, 0), px(tune, 1000), py(tune, 1), OK, 3, '7 7')}{seg(px(tune, 900), py(tune, 0), px(tune, 900), py(tune, reson(900)), BAD, 3, '7 7')}
    {p('M30 270H590', { c: MUTE, w: 2.5 })}{curve(tune, reson, { w: 5 })}{dot(tune, 1000, 1, OK, 10)}{dot(tune, 900, reson(900), BAD, 10)}
    {ico(Radio, 366, 62, 50, OK, 2)}{L(400, 70, 'a sua estação', OK)}{L(px(tune, 900) - 8, py(tune, reson(900)) - 28, 'outra', BAD, 'middle')}{t(px(tune, 1000), 304, '1000', { b: true })}{t(px(tune, 900), 304, '900', { b: true })}{t(584, 304, 'kHz', { a: 'end', c: INK2 })}{L(44, 48, 'corrente', ACC)}
  </>),

  'O motor por dentro': solo('Uma fonte ligada a uma caixa, o motor. Dentro há um resistor, um indutor e uma tensão contrária, que se opõe à fonte', <>
    {r(190, 22, 330, 288, { r: 18, f: SEL, c: ACC, w: 2.5, d: '9 8' })}{part('src', 90, 90, 90, 250)}{wire('M90 90H210M90 250H450')}{part('res', 210, 90, 330, 90)}{part('ind', 330, 90, 450, 90)}{part('src', 450, 90, 450, 250, AMBER)}{amp(110, 90, 166, 90)}
    {L(56, 178, 'V', INK, 'end', 26)}{L(138, 68, 'i', ACC, 'middle', 26)}{L(270, 66, 'R', INK, 'middle', 26)}{L(390, 66, 'L', INK, 'middle', 26)}{L(412, 178, 'e', AMBER, 'end', 28)}{t(300, 204, 'motor', { b: true, c: ACC, s: 25 })}
    {arrow(28, 206, 28, 132, INK, 4)}{arrow(498, 206, 498, 132, AMBER, 4)}
  </>),
  'Quem fica com os 12 volts': duo('Uma coluna de 12 volts. Com o motor parado, a bobina fica com tudo, e passam 8 ampères. Girando, 9 volts são contrários, e passam 2 ampères',
    side('Parado', stack(0, '8 A')), side('Girando', stack(9, '2 A'))),
  'O carrinho e o eixo': duo('À esquerda, um carrinho empurrado por uma força, com atrito contra. À direita, um disco girado por um torque, com atrito contra',
    side('Em linha reta', <>{p('M14 214H286', { c: MUTE, w: 3 })}{r(92, 118, 116, 74, { r: 8, f: SEL, c: ACC, w: 3.5 })}{L(150, 164, 'm', ACC, 'middle', 28)}{o(120, 200, 14, { f: BG, c: INK2, w: 4 })}{o(180, 200, 14, { f: BG, c: INK2, w: 4 })}{arrow(212, 146, 284, 146, OK, 7)}{L(248, 124, 'força', OK, 'middle')}{arrow(88, 146, 44, 146, BAD, 4)}{L(50, 124, 'atrito', BAD, 'middle')}{L(150, 296, 'm · dv/dt = f − b·v', INK, 'middle')}</>),
    side('Girando', <>{o(150, 142, 62, { f: SEL, c: ACC, w: 3.5 })}{o(150, 142, 7, { f: INK2 })}{L(150, 184, 'J', ACC, 'middle', 28)}{spin(150, 142, 82, 128, 20, OK, 7)}{L(240, 52, 'torque', OK, 'middle')}{(() => <g transform="translate(300 0) scale(-1 1)">{spin(150, 142, 82, -50, -88, BAD, 4)}</g>)()}{L(48, 226, 'atrito', BAD, 'middle')}{L(150, 296, 'J · dω/dt = T − b·ω', INK, 'middle')}</>)),
  'A bicicleta na subida': duo('A mesma bicicleta elétrica. No plano, 32 radianos por segundo e 4 ampères. Na subida, 20 radianos por segundo e 16 ampères',
    ...([[false, 32, 4], [true, 20, 16]].map(([up, w, a]) => side(up ? 'Na subida' : 'No plano', <>
      {p(up ? 'M14 196L286 86V196z' : 'M14 176H286V196H14z', { f: LINE, c: STRONG })}<g transform={up ? 'rotate(-22 150 96)' : undefined}>{ico(Bike, 150, up ? 82 : 117, 112, INK, 1.6)}</g>
      {t(24, 246, 'giro', { a: 'start', c: INK2 })}{r(84, 228, (w as number) * 3, 22, { r: 4, f: STRONG })}{L(286, 247, `${w} rad/s`, INK, 'end')}
      {t(24, 296, 'corrente', { a: 'start', c: ACC, s: 21 })}{r(118, 278, (a as number) * 7, 22, { r: 4, f: ACC })}{L(286, 297, `${a} A`, ACC, 'end')}
    </>)) as [ReturnType<typeof side>, ReturnType<typeof side>])),
} satisfies Drawings
