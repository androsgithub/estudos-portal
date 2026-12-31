import type { ReactNode } from 'react'
import { arc, around, axes, curve, dot, pole, px, py, zero, type Area } from '../graficos'
import { ACC, AMBER, arrow, bad, BAD, duo, good, INK, INK2, list, MARK, MUTE, o, OK, p, r, side, solo, t, type Drawings } from '../kit'

type Z = [number, number]
const mul = ([a, b]: Z, [c, d]: Z): Z => [a * c - b * d, a * d + b * c]
const div = ([a, b]: Z, [c, d]: Z): Z => { const n = c * c + d * d; return [(a * c + b * d) / n, (b * c - a * d) / n] }

/** Massa 1, amortecedor b e mola k: a função de transferência na frequência w. */
const G = (b: number, k: number, w: number): Z => div([1, 0], [k - w * w, b * w])
const size = ([a, b]: Z) => Math.hypot(a, b)
/** A saída completa quando entra sen(wt) com o sistema parado: a parte que some e a que fica. */
const forced = (b: number, k: number, w: number) => {
  const g = G(b, k, w), m = size(g), f = Math.atan2(g[1], g[0]), s = b / 2, d = Math.sqrt(k - s * s)
  const c = -m * Math.sin(f), e = (s * c - m * w * Math.cos(f)) / d
  return (x: number) => m * Math.sin(w * x + f) + Math.exp(-s * x) * (c * Math.cos(d * x) + e * Math.sin(d * x))
}
/** Curva no plano: f diz o ponto para cada u. O que sai da área não aparece. */
const path = (a: Area, f: (u: number) => Z, from: number, to: number, look: { c?: string; w?: number; d?: string } = {}) => {
  let out = true, d = ''
  for (let i = 0; i <= 400; i++) {
    const [x, y] = f(from + ((to - from) * i) / 400)
    if (x < a.xs[0] || x > a.xs[1] || y < a.ys[0] || y > a.ys[1]) { out = true; continue }
    d += `${out ? 'M' : 'L'}${px(a, x).toFixed(1)} ${py(a, y).toFixed(1)}`
    out = false
  }
  return p(d, { c: look.c ?? ACC, w: look.w ?? 4, d: look.d })
}
/** Ponta de seta em cima da curva, no sentido em que u cresce. */
const tip = (a: Area, f: (u: number) => Z, u: number, c = ACC) => {
  const [x, y] = f(u), [x2, y2] = f(u + 1e-3)
  const X = px(a, x), Y = py(a, y), g = Math.atan2(py(a, y2) - Y, px(a, x2) - X)
  const at = (k: number, l: number) => `${(X + l * Math.cos(g + k)).toFixed(1)} ${(Y + l * Math.sin(g + k)).toFixed(1)}`
  return <path d={`M${at(0, 11)}L${at(2.4, 13)}L${at(-2.4, 13)}z`} fill={c} />
}
/** Plano com a mesma escala nos dois eixos, no meio de uma metade. */
const plane = (from: number, to: number): Area => { const h = (260 / (to - from)); return { x: 20, y: 35, w: 260, h: 260, xs: [from, to], ys: [-130 / h, 130 / h] } }

const wave: Area = { x: 24, y: 34, w: 570, h: 224, xs: [0, 4 * Math.PI], ys: [-1.2, 1.2] }
const key = (x: number, y: number, text: string, c: string, d?: string) => <g>{p(`M${x} ${y - 7}h34`, { c, w: 4, d })}{t(x + 44, y, text, { a: 'start', c })}</g>

const start: Area = { x: 24, y: 30, w: 570, h: 232, xs: [0, 26], ys: [-0.62, 0.62] }
const quarter: Area = { x: 16, y: 70, w: 262, h: 170, xs: [0, 1.25], ys: [-1.15, 1.15] }

const top: Area = { x: 44, y: 24, w: 380, h: 116, xs: [-1, 1.5], ys: [-62, 0] }
const low: Area = { x: 44, y: 172, w: 380, h: 116, xs: [-1, 1.5], ys: [-190, 10] }
const frame = (a: Area) => p(`M${a.x} ${a.y}V${a.y + a.h}H${a.x + a.w}`, { c: MUTE, w: 2 })
const peak: Area = { x: 30, y: 34, w: 560, h: 246, xs: [0, 5], ys: [0, 1.1] }
const half: Area = { x: 24, y: 40, w: 250, h: 230, xs: [0, 5], ys: [0, 0.6] }
const nyq: Area = { x: 30, y: 40, w: 240, h: 240, xs: [-0.25, 0.45], ys: [-0.6, 0.1] }

/** O s dá uma volta no horário num círculo, e G(s) = (s + 2)/(s + 1) desenha a resposta. */
const around1 = (c: number, radius: number) => (u: number): Z => [c + radius * Math.cos(u), -radius * Math.sin(u)]
const mapped = (c: number, radius: number) => (u: number): Z => { const [x, y] = around1(c, radius)(u); return div([x + 2, y], [x + 1, y]) }
const trip = (alt: string, c: number, radius: number, to: [number, number], result: string, color: string) => {
  const s = plane(-3, 1.6), g = plane(...to), f = around1(c, radius), h = mapped(c, radius), turn = Math.PI * 2
  return duo(alt,
    side('O caminho de s', <>{axes(s)}{path(s, f, 0, turn, { c: AMBER })}{[0.9, 3.9].map((u) => <g key={u}>{tip(s, f, u, AMBER)}</g>)}{pole(s, -1, 0, INK)}{zero(s, -2, 0, INK)}{t(150, 318, '✕ polo, ○ zero', { c: INK2 })}</>),
    side('A curva de G', <>{axes(g)}{path(g, h, 0, turn, { c: color })}{[1.2, 4.2].map((u) => <g key={u}>{tip(g, h, u, color)}</g>)}{dot(g, 0, 0, INK, 9)}{t(150, 318, result, { b: true, c: color })}</>))
}

const L = (k: number) => (w: number): Z => { const n: Z = [20 - w * w, -4 * w], d: Z = [8 - w * w, 6 * w]; return mul([k, 0], div(n, d)) }
const near = plane(-2.6, 1.4)
const turnAt = (k: number, c: string): ReactNode => <>
  {axes(near)}{path(near, (u) => L(k)(Math.tan(u)), -1.5705, 1.5705, { c })}
  {pole(near, -1, 0, INK)}{t(px(near, -1), 146, '−1', { b: true })}
</>

export default {
  'O começo bagunçado': solo('A saída começa irregular, numa faixa marcada, e depois vira uma onda igual do começo ao fim', <>
    {r(24, 22, 219, 250, { r: 6, f: MARK })}{axes(start)}
    {curve(start, forced(0.6, 4, 0.9), { w: 4 })}
    {t(133, 312, 'transiente', { b: true, c: AMBER })}{t(390, 312, 'só a onda', { b: true, c: ACC })}{t(594, 312, 'tempo', { a: 'end', c: INK2 })}
  </>),
  'Mais baixa e atrasada': solo('Duas ondas com o mesmo ritmo. A saída tem metade da altura e chega ao topo depois da entrada', <>
    {axes(wave)}{curve(wave, (x) => Math.sin(x), { c: INK2, d: '9 8' })}{curve(wave, (x) => 0.5 * Math.sin(x - 1.05))}
    {p(`M${px(wave, 1.571)} ${py(wave, 1)}V20M${px(wave, 2.621)} ${py(wave, 0.5)}V20`, { c: AMBER, w: 2, d: '5 5' })}
    {arrow(px(wave, 1.571), 24, px(wave, 2.621), 24, AMBER)}{t(156, 31, 'atraso', { a: 'start', c: AMBER, b: true })}
    {key(150, 312, 'entrada', INK2, '9 8')}{key(350, 312, 'saída', ACC)}
  </>),
  'Noventa graus é um quarto': duo('À esquerda, um círculo com um quarto pintado, 90 graus. À direita, duas ondas: a segunda começa um quarto de volta depois',
    side('No círculo', <>
      {o(150, 160, 108, { c: MUTE, w: 3 })}<path d="M150 160H258A108 108 0 0 0 150 52z" fill={MARK} />{arc(150, 160, 108, 0, 90, AMBER, 7)}
      {p('M150 160H258M150 160V52', { c: INK2, w: 3 })}{t(188, 132, '90°', { b: true, c: AMBER, s: 26 })}{t(150, 308, 'volta toda: 360°')}
    </>),
    side('Na onda', <>
      {axes(quarter)}{curve(quarter, (x) => Math.sin(2 * Math.PI * x), { c: INK2, d: '9 8' })}{curve(quarter, (x) => Math.sin(2 * Math.PI * (x - 0.25)), { from: 0.25 })}
      {p(`M${px(quarter, 0.25)} ${py(quarter, 1)}V48M${px(quarter, 0.5)} ${py(quarter, 1)}V48`, { c: AMBER, w: 2, d: '5 5' })}
      {arrow(px(quarter, 0.25), 52, px(quarter, 0.5), 52, AMBER)}{t(134, 60, '90°', { a: 'start', b: true, c: AMBER })}{t(150, 308, 'um quarto depois')}
    </>)),
  'Um número, duas informações': solo('Uma seta sai da origem de um plano. O comprimento dela é a razão de amplitudes, e o ângulo dela é a fase', <>
    {arrow(30, 100, 300, 100, MUTE, 2)}{arrow(70, 300, 70, 30, MUTE, 2)}
    {arc(70, 100, 78, 0, -38, AMBER, 6)}{arrow(70, 100, ...around(70, 100, 212, -38), ACC, 6)}
    {p('M352 112h34', { c: ACC, w: 6 })}{t(398, 120, 'tamanho', { a: 'start', b: true, c: ACC })}{t(352, 152, 'razão de amplitudes', { a: 'start' })}
    {p('M352 210h34', { c: AMBER, w: 6 })}{t(398, 218, 'ângulo', { a: 'start', b: true, c: AMBER })}{t(352, 250, 'fase', { a: 'start' })}
  </>),
  'A régua do decibel': solo('Uma régua: 20 decibéis é 10 vezes, 0 é 1, menos 20 é 0,1 e menos 40 é 0,01', <>
    {t(24, 112, 'dB', { a: 'start', c: ACC, b: true })}{t(24, 232, 'vezes', { a: 'start', c: INK2, b: true })}
    {p('M130 164H590', { c: INK2, w: 4 })}
    {[['20', '10'], ['0', '1'], ['−20', '0,1'], ['−40', '0,01']].map(([d, v], i) => { const x = 160 + i * 132; return <g key={d}>{p(`M${x} 150v28`, { c: INK2, w: 4 })}{t(x, 112, d, { b: true, s: 30, c: ACC })}{t(x, 232, v, { b: true, s: 30 })}</g> })}
    {list(3, (i) => { const x = 160 + i * 132; return <>{p(`M${x + 8} 252Q${x + 66} 290 ${x + 122} 254`, { c: AMBER, w: 3 })}{p(`M${x + 108} 256l15 -3-4 14`, { c: AMBER, w: 3 })}{t(x + 66, 306, '÷ 10', { c: AMBER, b: true })}</> })}
  </>),
  'Uma frequência, duas leituras': solo('Dois gráficos, um sobre o outro, com o mesmo eixo de frequência. Uma linha vertical corta os dois e marca menos 12 decibéis em cima e menos 90 graus embaixo', <>
    {frame(top)}{frame(low)}
    {curve(top, (u) => 20 * Math.log10(size(G(2, 4, 10 ** u))))}{curve(low, (u) => { const w = 10 ** u; return (-Math.atan2(2 * w, 4 - w * w) * 180) / Math.PI })}
    {p(`M${px(top, 0.301)} 14V${low.y + low.h}`, { c: AMBER, w: 3, d: '7 6' })}{dot(top, 0.301, -12.04, AMBER, 9)}{dot(low, 0.301, -90, AMBER, 9)}
    {t(444, 62, 'módulo', { a: 'start', b: true, c: ACC })}{t(444, 96, '−12 dB', { a: 'start', b: true, c: AMBER })}
    {t(444, 212, 'fase', { a: 'start', b: true, c: ACC })}{t(444, 246, '−90°', { a: 'start', b: true, c: AMBER })}
    {t(234, 318, 'frequência', { c: INK2 })}
  </>),
  'A frequência do pico': solo('Duas curvas de amplitude por frequência. Com pouco amortecimento há um pico alto. Com muito, a curva quase não sobe', <>
    {axes(peak)}{curve(peak, (w) => size(G(2, 4, w)), { c: INK2, d: '9 8' })}{curve(peak, (w) => size(G(0.5, 4, w)))}
    {p(`M${px(peak, 1.97)} ${py(peak, 0.96)}V280`, { c: AMBER, w: 3, d: '7 6' })}{dot(peak, 1.97, 1.007, AMBER, 10)}{t(px(peak, 1.97) - 20, 56, 'pico', { a: 'end', b: true, c: AMBER })}
    {key(326, 70, 'pouco amortecedor', ACC)}{key(326, 108, 'muito amortecedor', INK2, '9 8')}{t(590, 316, 'frequência', { a: 'end', c: INK2 })}
  </>),
  'O mesmo ponto nos dois': duo('No Bode, um ponto tem uma altura. No Nyquist, o mesmo ponto está à mesma distância da origem',
    side('Bode: altura', <>{axes(half)}{curve(half, (w) => size(G(1, 4, w)))}{p(`M${px(half, 1.5)} ${py(half, 0)}V${py(half, 0.434)}`, { c: AMBER, w: 6 })}{dot(half, 1.5, 0.434, AMBER, 10)}{t(274, 302, 'frequência', { a: 'end', c: INK2 })}</>),
    side('Nyquist: distância', <>{axes(nyq, 'real', 'imag.')}{path(nyq, (u) => G(1, 4, Math.tan(u)), 0, 1.5705)}{tip(nyq, (u) => G(1, 4, Math.tan(u)), 1.13)}{p(`M${px(nyq, 0)} ${py(nyq, 0)}L${px(nyq, 0.3294)} ${py(nyq, -0.2824)}`, { c: AMBER, w: 6 })}{dot(nyq, 0.3294, -0.2824, AMBER, 10)}</>)),
  'Caminho em volta de nada': trip('No plano de s, um círculo no sentido horário, longe do polo e do zero. No plano de G, a curva fecha sem passar em volta da origem', 0.5, 0.9, [-0.6, 3.2], 'origem fora', INK2),
  'Um polo dentro': trip('No plano de s, um círculo no sentido horário em volta do polo. No plano de G, a curva gira ao contrário, em volta da origem', -1, 0.6, [-1.2, 3.2], 'gira ao contrário', BAD),
  'Um zero dentro': trip('No plano de s, um círculo no sentido horário em volta do zero. No plano de G, a curva gira no mesmo sentido, em volta da origem', -2, 0.6, [-2.1, 1.3], 'mesmo sentido', OK),
  'Dois ganhos, duas curvas': duo('Perto do ponto −1. Com ganho 1, a curva passa à direita dele. Com ganho 2,5, passa à esquerda e o envolve',
    good('Ganho 1: estável', <>{turnAt(1, OK)}{t(150, 318, 'o −1 fica fora', { c: OK, b: true })}</>),
    bad('Ganho 2,5: instável', <>{turnAt(2.5, BAD)}{t(150, 318, 'o −1 fica dentro', { c: BAD, b: true })}</>)),
} satisfies Drawings
