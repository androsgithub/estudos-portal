import { Book, Car, Radio, ShoppingCart } from 'lucide-react'
import type { ReactNode } from 'react'
import { axes, curve, damper, dot, mass, px, py, spring, wall, type Area } from '../graficos'
import { ACC, AMBER, arrow, bad, BAD, BG, duo, good, ico, INK, INK2, list, MUTE, o, OK, p, r, SEL, side, solo, t, type Drawings } from '../kit'

// As cores são as mesmas em todo o módulo: mola em ACC, amortecedor em OK, força de fora em AMBER.

const { cos, sin, exp, sqrt, PI, cosh, sinh } = Math
const seg = (x1: number, y1: number, x2: number, y2: number, c = MUTE, w = 2.5, d?: string) => p(`M${x1} ${y1}L${x2} ${y2}`, { c, w, d })
/** Força deitada, com o nome em cima do meio da seta. */
const push = (x1: number, x2: number, y: number, name: ReactNode, c: string) => <g>{arrow(x1, y, x2, y, c, 5)}{t((x1 + x2) / 2, y - 16, name, { b: true, s: 24, c })}</g>
/** Chão com riscos, de x1 a x2. */
const floor = (x1: number, x2: number, y: number) => <g>{seg(x1, y, x2, y, INK2, 3)}{list(Math.floor((x2 - x1) / 24), (i) => seg(x1 + 14 + i * 24, y + 3, x1 + 4 + i * 24, y + 13, MUTE, 2))}</g>
/** Teto com riscos, de x1 a x2. */
const roof = (x1: number, x2: number, y: number) => <g>{seg(x1, y, x2, y, INK2, 4)}{list(Math.floor((x2 - x1) / 18), (i) => seg(x1 + 4 + i * 18, y - 3, x1 + 14 + i * 18, y - 13, MUTE, 2))}</g>
/** Massa com rodinhas. O chão fica em y + h + 18. */
const cart = (x: number, y: number, w: number, h: number, name = 'm') => <g>{mass(x, y, w, h, name)}{[x + w * 0.22, x + w * 0.78].map((cx) => <g key={cx}>{o(cx, y + h + 9, 9, { f: BG, c: INK2, w: 3 })}</g>)}</g>
/** Mola e amortecedor em pé, de cima para baixo. */
const down = (x: number, y: number, art: ReactNode) => <g transform={`rotate(90 ${x} ${y})`}>{art}</g>
/** Mola dura: o mesmo zigue-zague, com arame mais grosso. */
const hard = (x: number, y: number, w: number) => p(`M${x} ${y}h${w * 0.122}${Array.from({ length: 7 }, (_, i) => `l${w * 0.054} ${i % 2 ? 14 : -14}l${w * 0.054} ${i % 2 ? -14 : 14}`).join('')}h${w * 0.122}`, { c: ACC, w: 8 })
/** Curva com muitas voltas: em pedaços, para não ficar quebrada. */
const long = (a: Area, f: (x: number) => number, n: number, c = ACC, w = 4) => list(n, (i) => curve(a, f, { c, w, from: a.xs[0] + ((a.xs[1] - a.xs[0]) * i) / n, to: a.xs[0] + ((a.xs[1] - a.xs[0]) * (i + 1)) / n }))

/** Massa de 1 kg solta de x = 1, parada, com mola k e amortecedor b. */
const free = (b: number, k: number) => (x: number) => {
  const g = b / 2, d = k - g * g
  if (Math.abs(d) < 1e-9) return exp(-g * x) * (1 + g * x)
  const w = sqrt(Math.abs(d))
  return exp(-g * x) * (d > 0 ? cos(w * x) + (g / w) * sin(w * x) : cosh(w * x) + (g / w) * sinh(w * x))
}
/** Amplitude em cada frequência: 1 é a frequência natural. */
const peak = (q: number) => (f: number) => 1 / sqrt((1 - f * f) ** 2 + (f / q) ** 2)

/** Passageiro em pé, com os pés em x, y, inclinado em graus. */
const rider = (x: number, y: number, tilt: number) => <g transform={`rotate(${tilt} ${x} ${y})`}>{o(x, y - 84, 14, { f: '#f2c79b', c: INK, w: 3 })}{p(`M${x} ${y - 70}V${y - 32}M${x} ${y - 32}L${x - 12} ${y}M${x} ${y - 32}L${x + 12} ${y}M${x} ${y - 60}L${x + 20} ${y - 44}M${x} ${y - 60}L${x - 18} ${y - 42}`, { c: INK, w: 5 })}</g>
const bus = (tilt: number, speed: number) => <>
  {arrow(150 - 60, 58, 150 + 60, 58, AMBER, 5)}{t(150, 38, 'passageiro', { c: AMBER, b: true })}
  {r(24, 84, 252, 142, { r: 18, f: SEL, c: INK2, w: 3.5 })}{rider(126, 220, tilt)}{r(222, 100, 40, 56, { r: 6, c: INK2, w: 3 })}
  {[76, 224].map((x) => <g key={x}>{o(x, 230, 18, { f: BG, c: INK2, w: 5 })}</g>)}
  {arrow(150 - speed / 2, 274, 150 + speed / 2, 274, ACC, 5)}{t(150, 310, 'ônibus', { c: ACC, b: true })}
</>
const trolley = (boxes: number, a: number, label: string) => <>
  {arrow(14, 150, 84, 150, AMBER, 6)}{t(49, 130, '10 N', { b: true, s: 24, c: AMBER })}
  {list(boxes, (i) => r(114 + (i % 3) * 32 + (boxes === 1 ? 32 : 0) + (i > 2 ? 16 : 0), i > 2 ? 58 : 90, 30, 30, { r: 4, f: SEL, c: INK2, w: 2.5 }))}
  {r(92, 122, 136, 58, { r: 8, f: BG, c: INK2, w: 3.5 })}{[118, 202].map((x) => <g key={x}>{o(x, 191, 10, { f: BG, c: INK2, w: 4 })}</g>)}{floor(14, 286, 203)}
  {arrow(30, 260, 30 + a, 260, ACC, 6)}{t(30, 306, label, { a: 'start', b: true, s: 24, c: ACC })}
</>
const magnet = (x: number, y: number, w: number, h: number) => <g>{r(x, y, w / 2, h, { r: 4, f: '#dc2626' })}{r(x + w / 2, y, w / 2, h, { r: 4, f: '#64748b' })}{t(x + w / 4, y + h / 2 + 8, 'N', { b: true, c: '#fff', s: 24 })}{t(x + (3 * w) / 4, y + h / 2 + 8, 'S', { b: true, c: '#fff', s: 24 })}</g>
const book = <g>{ico(Book, 150, 160, 62, INK, 1.8)}</g>
const snap = (i: number, x: number, name: string, side_: 'f' | 'v', way: number) => {
  const y = 52 + i * 78, c = side_ === 'f' ? ACC : AMBER
  return <g key={i}>{wall(50, y - 26, 52)}{spring(50, y, x - 26 - 50, ACC)}{mass(x - 26, y - 20, 52, 40)}{arrow(x - 30 * way, y - 34, x + 30 * way, y - 34, c, 5)}{t(606, y + 8, name, { a: 'end', b: true, c })}</g>
}
const wave: Area = { x: 86, y: 34, w: 500, h: 262, xs: [0, 4], ys: [-4.4, 4.4] }
const beat = (k: number) => {
  const a: Area = { x: 22, y: 190, w: 252, h: 110, xs: [0, 4], ys: [-1.1, 1.1] }, T = 2 / k, top = 172
  return <>{wall(40, 26, 80)}{k > 1 ? hard(40, 66, 120) : spring(40, 66, 120, ACC)}{mass(160, 36, 64, 60)}{axes(a)}{long(a, (x) => cos((2 * PI * x) / T), 4)}
    {p(`M${px(a, 0)} ${top}H${px(a, T)}M${px(a, 0)} ${top - 7}v14M${px(a, T)} ${top - 7}v14`, { c: INK, w: 3 })}{t(px(a, T) + 12, top + 7, k > 1 ? 'metade' : 'período', { a: 'start', b: true })}</>
}
const hang: Area = { x: 340, y: 130, w: 250, h: 120, xs: [0, 3], ys: [-1.1, 1.1] }
const door = (soft: boolean) => {
  const [hx, hy, L] = [52, 236, 190], A = (-52 * PI) / 180, ex = hx + L * cos(A), ey = hy + L * sin(A), mx = hx + 104 * cos(A), my = hy + 104 * sin(A)
  const D = Math.hypot(222 - mx, hy - my), turn = (Math.atan2(hy - my, 222 - mx) * 180) / PI
  return <>
    {r(8, hy - 9, 44, 18, { r: 3, f: INK2 })}{r(hx + L + 2, hy - 9, 44, 18, { r: 3, f: INK2 })}{seg(hx, hy, hx + L, hy, MUTE, 2.5, '8 7')}
    {p(`M${hx} ${hy}L${ex} ${ey}`, { c: INK, w: 9 })}{o(hx, hy, 9, { f: ACC })}
    {p(`M${ex + 22} ${ey + 14}A${L} ${L} 0 0 1 ${hx + L} ${hy - 24}`, { c: soft ? OK : BAD, w: 4, d: soft ? '3 9' : undefined })}{p(`M${hx + L - 14} ${hy - 36}L${hx + L} ${hy - 22}L${hx + L + 9} ${hy - 39}`, { c: soft ? OK : BAD, w: 4 })}
    {soft ? <g transform={`rotate(${turn} ${mx} ${my})`}>{damper(mx, my, D, OK)}</g> : p(`M${hx + L - 22} ${hy + 20}l-12 14M${hx + L + 2} ${hy + 22}v18M${hx + L + 24} ${hy + 20}l12 14`, { c: BAD, w: 4 })}
    {t(150, 310, soft ? 'encosta de leve' : 'bate', { b: true, s: 24, c: soft ? OK : BAD })}
  </>
}
const swing: Area = { x: 70, y: 34, w: 516, h: 262, xs: [0, 9], ys: [-1.1, 1.15] }
const back: Area = { x: 70, y: 40, w: 516, h: 236, xs: [0, 8], ys: [-0.55, 1.1] }
const bump = (b: number, c: string, label: string) => {
  const a: Area = { x: 24, y: 160, w: 250, h: 110, xs: [0, 9], ys: [-1, 1] }, g = b / 2, w = sqrt(9 - g * g)
  return <>{seg(14, 116, 286, 116, INK2, 3.5)}{p('M196 116q24-26 48 0z', { f: INK2 })}{ico(Car, 90, 88, 72, INK)}{arrow(136, 92, 176, 92, INK2, 3)}
    {seg(a.x, py(a, 0), a.x + a.w, py(a, 0), MUTE, 2.5, '8 7')}{long(a, (x) => (x < 1 ? 0 : exp(-g * (x - 1)) * sin(w * (x - 1))), 4, c)}{t(150, 312, label, { b: true, c })}</>
}
const drive = (fr: number, label: string) => {
  const a: Area = { x: 26, y: 60, w: 246, h: 190, xs: [0, 10], ys: [-1.15, 1.15] }, q = 5, A = peak(q)(fr), late = Math.atan2(fr / q, 1 - fr * fr)
  return <>{axes(a)}{long(a, (x) => cos(fr * 2 * x), 6, AMBER, 3)}{long(a, (x) => A * cos(fr * 2 * x - late), 6, ACC, 5)}{t(150, 304, label, { b: true, c: ACC })}{t(276, 40, 'força', { a: 'end', b: true, c: AMBER })}</>
}
const res: Area = { x: 60, y: 40, w: 520, h: 236, xs: [0, 2.6], ys: [0, 6.4] }
const grow: Area = { x: 50, y: 34, w: 536, h: 262, xs: [0, 14], ys: [-1.1, 1.1] }
const tune: Area = { x: 40, y: 40, w: 420, h: 220, xs: [0.4, 1.6], ys: [0, 13] }

export default {
  'O ônibus freia': duo('À esquerda, ônibus e passageiro andam na mesma velocidade. À direita, a seta do ônibus encolheu, a do passageiro não, e ele se inclina para a frente',
    side('Andando', bus(0, 120)), side('Freou', bus(24, 40))),
  'O mesmo empurrão, duas massas': duo('A mesma força de 10 newtons em um carrinho com uma caixa e em outro com cinco. A seta da aceleração do primeiro é cinco vezes maior',
    side('2 kg', trolley(1, 200, '5 m/s²')), side('10 kg', trolley(5, 40, '1 m/s²'))),
  'Ímã grande, ímã pequeno': solo('Um ímã grande e um pequeno se puxam com setas de força iguais. Embaixo, a seta da aceleração do grande é curta e a do pequeno é longa', <>
    {magnet(40, 58, 150, 116)}{magnet(498, 92, 82, 48)}{arrow(196, 116, 296, 116, AMBER, 6)}{arrow(492, 116, 392, 116, AMBER, 6)}{t(344, 76, 'a mesma força', { b: true, s: 24, c: AMBER })}
    {arrow(100, 236, 130, 236, ACC, 6)}{arrow(576, 236, 426, 236, ACC, 6)}{t(115, 284, 'acelera pouco', { b: true, c: ACC })}{t(501, 284, 'acelera muito', { b: true, c: ACC })}
  </>),
  'O que sobra é o que acelera': duo('À esquerda, uma massa com 8 newtons para a direita e 3 para a esquerda. À direita, a mesma massa com uma seta só, de 5 newtons para a direita',
    side('Duas forças', <>{cart(92, 120, 76, 70)}{floor(14, 286, 208)}{push(172, 284, 156, '8 N', AMBER)}{push(88, 46, 156, '3 N', BAD)}{t(150, 290, '8 − 3', { b: true, s: 28 })}</>),
    side('É como uma só', <>{cart(92, 120, 76, 70)}{floor(14, 286, 208)}{push(172, 242, 156, '5 N', OK)}{t(150, 290, '5 N', { b: true, s: 28, c: OK })}</>)),

  'O carrinho do mercado': solo('Um carrinho de mercado com quatro setas: normal para cima, peso para baixo, empurrão para a direita e atrito para a esquerda', <>
    {ico(ShoppingCart, 306, 166, 112, INK, 1.6)}{arrow(310, 104, 310, 24, OK, 5)}{t(328, 48, 'normal', { a: 'start', b: true, s: 24, c: OK })}{arrow(310, 228, 310, 308, INK2, 5)}{t(328, 300, 'peso', { a: 'start', b: true, s: 24, c: INK2 })}
    {arrow(376, 156, 520, 156, AMBER, 5)}{t(448, 138, 'empurrão', { b: true, s: 24, c: AMBER })}{arrow(236, 200, 166, 200, BAD, 5)}{t(200, 182, 'atrito', { b: true, s: 24, c: BAD })}
  </>),
  'Um diagrama para cada carrinho': solo('Em cima, dois carrinhos ligados por uma corda, e o da frente é puxado por F. Embaixo, os dois separados: o de trás com T para a direita, o da frente com T para a esquerda e F para a direita', <>
    {cart(120, 30, 86, 60, 'A')}{cart(320, 30, 86, 60, 'B')}{seg(206, 60, 320, 60, INK, 3.5)}{push(410, 520, 60, 'F', AMBER)}{floor(60, 560, 108)}
    {seg(60, 154, 560, 154, MUTE, 2.5, '8 8')}
    {mass(100, 208, 86, 66, 'A')}{push(190, 256, 241, 'T', ACC)}{mass(390, 208, 86, 66, 'B')}{push(386, 320, 241, 'T', ACC)}{push(480, 590, 241, 'F', AMBER)}
  </>),
  'A mola encolhida': solo('A massa está à esquerda da linha do repouso. A mola está apertada contra a parede, e uma seta para a direita sai da massa', <>
    {wall(56, 88, 112)}{spring(56, 150, 104, ACC)}{mass(160, 110, 90, 78)}{floor(56, 590, 190)}{seg(420, 66, 420, 250, OK, 3, '9 7')}{t(420, 48, 'repouso', { b: true, c: OK })}
    {arrow(256, 150, 356, 150, ACC, 6)}{t(306, 130, 'força', { b: true, s: 24, c: ACC })}
    {arrow(80, 260, 590, 260, MUTE, 3)}{p('M205 252v16M420 252v16', { c: INK2, w: 3 })}{t(205, 300, 'x < 0', { b: true })}{t(420, 300, '0', { b: true })}{t(580, 300, 'x', { b: true })}
  </>),
  'A força que é do outro': duo('Um livro com três setas, uma delas a força do livro na mesa, está errado. O mesmo livro só com o peso e a força da mesa está certo',
    bad('Três setas', <>{book}{arrow(150, 122, 150, 42, OK, 5)}{t(166, 66, 'mesa', { a: 'start', b: true, c: OK })}{arrow(138, 198, 138, 278, INK2, 5)}{t(122, 262, 'peso', { a: 'end', b: true, c: INK2 })}{arrow(166, 198, 166, 278, BAD, 5)}{t(182, 262, 'na mesa', { a: 'start', b: true, c: BAD })}</>),
    good('Só as dele', <>{book}{arrow(150, 122, 150, 42, OK, 5)}{t(166, 66, 'mesa', { a: 'start', b: true, c: OK })}{arrow(150, 198, 150, 278, INK2, 5)}{t(166, 262, 'peso', { a: 'start', b: true, c: INK2 })}</>)),

  'Quatro fotos de uma volta': solo('Quatro posições da massa: na ponta direita, com a mola puxando; no meio, indo para a esquerda; na ponta esquerda, com a mola empurrando; no meio, indo para a direita', <>
    {seg(270, 8, 270, 326, MUTE, 2.5, '7 7')}{snap(0, 380, 'a mola puxa', 'f', -1)}{snap(1, 270, 'passa correndo', 'v', -1)}{snap(2, 160, 'a mola empurra', 'f', 1)}{snap(3, 270, 'passa correndo', 'v', 1)}
  </>),
  'Puxar mais não muda o tempo': solo('Duas ondas, uma que sai de 4 centímetros e outra de 2. As duas cruzam o zero nos mesmos instantes', <>
    {axes(wave, 'tempo')}{long(wave, (x) => 4 * cos(PI * x), 2)}{long(wave, (x) => 2 * cos(PI * x), 2, AMBER)}{[0.5, 1.5, 2.5, 3.5].map((x) => <g key={x}>{dot(wave, x, 0, INK, 7)}</g>)}
    {t(76, py(wave, 4) + 8, '4 cm', { a: 'end', b: true, c: ACC })}{t(76, py(wave, 2) + 8, '2 cm', { a: 'end', b: true, c: AMBER })}
  </>),
  'Mola quatro vezes mais dura': duo('No mesmo tempo, a massa na mola k dá duas voltas, e na mola 4 k dá quatro. O período cai pela metade',
    side('Mola k', beat(1)), side('Mola 4k', beat(2))),
  'Pendurada no teto': solo('Uma mola sem peso, a mesma mola esticada por uma massa, e uma onda que sobe e desce em volta da nova posição de repouso', <>
    {roof(40, 290, 34)}{down(90, 36, spring(90, 36, 96, MUTE))}{down(220, 36, spring(220, 36, 126, ACC))}{mass(184, 162, 72, 56)}{seg(262, 190, 600, 190, OK, 3, '9 7')}
    {curve(hang, (x) => cos(2 * PI * x))}{t(465, 108, 'vaivém', { b: true, c: ACC })}{t(465, 290, 'novo repouso', { b: true, c: OK })}{t(90, 172, 'sem peso', { c: INK2 })}
  </>),

  'Do desenho para a conta': solo('Uma massa com f para a direita e, para a esquerda, kx e b x ponto. Embaixo, a equação com as mesmas cores: m x dois pontos igual a f menos b x ponto menos k x', <>
    {mass(262, 40, 96, 126)}{push(258, 130, 80, 'kx', ACC)}{push(258, 170, 142, 'bẋ', OK)}{push(362, 512, 103, 'f', AMBER)}
    {arrow(470, 196, 560, 196, MUTE, 3)}{t(578, 203, 'x', { b: true, c: INK2 })}
    <text x={310} y={278} fontSize={42} fontWeight={600} textAnchor="middle" fill={INK}>mẍ = <tspan fill={AMBER}>f</tspan> − <tspan fill={OK}>bẋ</tspan> − <tspan fill={ACC}>kx</tspan></text>
  </>),
  'A porta que fecha sozinha': duo('Duas portas vistas de cima, fechando. A que só tem mola bate no batente. A que tem também um pistão encosta de leve',
    bad('Só a mola', door(false)), good('Mola e pistão', door(true))),
  'Uma foto com números': solo('A massa de 2 quilos com 10 newtons para a direita, 5 da mola e 2 do amortecedor para a esquerda. Sobram 3 newtons, que dão 1,5 metro por segundo ao quadrado', <>
    {mass(232, 36, 100, 130, '2 kg')}{push(336, 486, 100, '10 N', AMBER)}{push(228, 153, 76, '5 N', ACC)}{arrow(228, 144, 198, 144, OK, 5)}{t(186, 152, '2 N', { a: 'end', b: true, s: 24, c: OK })}
    <text x={310} y={232} fontSize={32} fontWeight={600} textAnchor="middle" fill={INK}><tspan fill={AMBER}>10</tspan> − <tspan fill={ACC}>5</tspan> − <tspan fill={OK}>2</tspan> = 3 N</text>
    {t(310, 292, 'aceleração: 3 ÷ 2 = 1,5 m/s²', { b: true, s: 26 })}
  </>),
  'Outras letras, a mesma equação': duo('No vídeo, a massa anda na vertical, com posição y e força u. Aqui, ela anda na horizontal, com posição x e força f. As equações têm as mesmas peças',
    side('No vídeo', <>{roof(70, 230, 26)}{down(150, 28, spring(150, 28, 72, ACC))}{mass(114, 100, 72, 50)}{down(150, 150, damper(150, 150, 84, OK))}{floor(70, 230, 234)}{arrow(212, 102, 212, 158, AMBER, 5)}{t(226, 138, 'u', { a: 'start', b: true, s: 26, c: AMBER })}{arrow(84, 102, 84, 158, INK2, 3)}{t(70, 138, 'y', { a: 'end', b: true, s: 26, c: INK2 })}
      <text x={150} y={304} fontSize={25} fontWeight={600} textAnchor="middle" fill={INK}>mÿ = <tspan fill={AMBER}>u</tspan> − <tspan fill={ACC}>ky</tspan> − <tspan fill={OK}>bẏ</tspan></text></>),
    side('Aqui', <>{wall(28, 60, 124)}{spring(28, 92, 112, ACC)}{damper(28, 152, 112, OK)}{mass(140, 66, 72, 112)}{push(216, 280, 122, 'f', AMBER)}{arrow(148, 214, 214, 214, INK2, 3)}{t(230, 221, 'x', { b: true, s: 26, c: INK2 })}
      <text x={150} y={304} fontSize={25} fontWeight={600} textAnchor="middle" fill={INK}>mẍ = <tspan fill={AMBER}>f</tspan> − <tspan fill={ACC}>kx</tspan> − <tspan fill={OK}>bẋ</tspan></text></>)),

  'Balança e vai parando': solo('Curva que oscila em volta do zero. Os picos encolhem dentro de duas linhas tracejadas que se fecham', <>
    {axes(swing)}{curve(swing, (x) => exp(-0.3 * x), { c: MUTE, w: 3, d: '9 7' })}{curve(swing, (x) => -exp(-0.3 * x), { c: MUTE, w: 3, d: '9 7' })}{long(swing, (x) => exp(-0.3 * x) * cos(3 * x), 4)}
    {[0, 1, 2, 3, 4].map((i) => { const x = i ? (i * 2 * PI) / 3 - Math.atan(0.1) / 3 : 0; return <g key={i}>{dot(swing, x, exp(-0.3 * x) * cos(3 * x))}</g> })}{t(586, 60, 'cada pico, menor', { a: 'end', b: true, c: ACC })}
  </>),
  'Volta arrastada': solo('Curva que começa no alto e desce devagar até perto do zero, sem cruzar', <>
    {axes({ ...back, ys: [0, 1.1] }, 'tempo')}{curve({ ...back, ys: [0, 1.1] }, free(10, 4))}{dot({ ...back, ys: [0, 1.1] }, 0, 1)}{t(92, 56, 'solta aqui', { a: 'start', b: true, c: ACC })}{t(586, 130, 'demora, mas não passa', { a: 'end', b: true, c: INK2 })}
  </>),
  'Na fronteira': solo('Três curvas do mesmo ponto. Uma passa do zero e volta, uma chega ao zero sem passar, e outra ainda está descendo', <>
    {axes(back, 'tempo')}{curve(back, free(0.9, 4), { c: AMBER, w: 3.5 })}{curve(back, free(12, 4), { c: INK2, w: 3.5 })}{curve(back, free(4, 4), { c: OK, w: 6 })}
    {t(px(back, 3.3), py(back, 0) + 34, 'crítico', { b: true, s: 24, c: OK })}{t(584, 128, 'arrastado', { a: 'end', b: true, c: INK2 })}{t(px(back, 1.65), 298, 'passa do ponto', { b: true, c: AMBER })}
  </>),
  'Amortecedor gasto': duo('Dois carros passam por uma lombada. O traço do gasto sobe e desce muitas vezes. O do bom sobe uma vez e assenta',
    bad('Gasto', bump(0.5, BAD, 'balança muito')), good('Bom', bump(3.6, OK, 'assenta logo'))),

  'Devagar demais, depressa demais': duo('À esquerda, a força oscila devagar, e a massa anda junto com ela. À direita, a força oscila depressa, e a massa quase não sai do lugar',
    side('Devagar', drive(0.3, 'a massa acompanha')), side('Depressa', drive(3.2, 'a massa mal se mexe'))),
  'O pico': solo('Amplitude em cada frequência. Com pouco amortecimento há um pico alto na frequência natural. Com muito, só uma lombada baixa', <>
    {axes(res)}{seg(px(res, 1), 44, px(res, 1), 276, MUTE, 2.5, '8 7')}{curve(res, peak(1), { c: OK, w: 4 })}{curve(res, peak(6), { w: 5 })}
    {t(px(res, 1), 308, 'natural', { b: true, c: INK2 })}{t(580, 308, 'frequência', { a: 'end', c: INK2 })}{t(px(res, 1.2), 84, 'pouco amortecimento', { a: 'start', b: true, c: ACC })}{t(px(res, 1.45), 222, 'muito amortecimento', { a: 'start', b: true, c: OK })}
  </>),
  'Cresce até empatar': solo('Oscilação que começa em zero, cresce a cada volta e depois fica sempre da mesma altura, entre duas linhas tracejadas', <>
    {axes(grow)}{seg(grow.x, py(grow, 1), 586, py(grow, 1), OK, 3, '9 7')}{seg(grow.x, py(grow, -1), 586, py(grow, -1), OK, 3, '9 7')}
    {long(grow, (x) => { const w = 2 * PI, g = 0.38, d = sqrt(w * w - g * g); return sin(w * x) - (w / d) * exp(-g * x) * sin(d * x) }, 14, ACC, 3)}
    {t(64, 72, 'empate', { a: 'start', b: true, s: 24, c: OK })}
  </>),
  'Escolher uma rádio': solo('Três estações, A, B e C, em frequências diferentes. A curva do rádio tem um pico na B e quase nada na A e na C', <>
    {axes(tune)}{[0.7, 1, 1.3].map((f, i) => <g key={f}>{seg(px(tune, f), 60, px(tune, f), 260, AMBER, 3, '8 7')}{t(px(tune, f), 296, 'ABC'[i], { b: true, s: 26, c: AMBER })}</g>)}
    {long(tune, peak(12), 4)}{[0.7, 1, 1.3].map((f) => <g key={f}>{dot(tune, f, peak(12)(f), f === 1 ? OK : INK2, 9)}</g>)}
    {ico(Radio, 540, 120, 90, INK)}{t(540, 208, 'toca a B', { b: true, s: 24, c: OK })}
  </>),
} satisfies Drawings
