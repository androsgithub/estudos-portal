import type { ReactNode } from 'react'
import { ACC, AMBER, arrow, BAD, bad, BG, duo, good, INK, INK2, list, MARK, MUTE, o, OK, OKBG, p, r, SEL, side, solo, STRONG, t, type Drawings } from '../kit'
import { arc, around, axes, block, curve, dot, pole, px, py, sum, zero, type Area } from '../graficos'

const { cos, exp, sin, sqrt } = Math
/** Resposta ao degrau de uma segunda ordem, com valor final `end`. */
const second = (wn: number, z: number, end = 1) => (x: number) => {
  if (z >= 1) return end * (1 - exp(-wn * x) * (1 + wn * x))
  const wd = wn * sqrt(1 - z * z)
  return end * (1 - exp(-z * wn * x) * (cos(wd * x) + (z / sqrt(1 - z * z)) * sin(wd * x)))
}
/** Resposta ao degrau do exemplo da aula 8, com ganho K. */
const lesson8 = (K: number) => (x: number) => {
  const a = 1 + K, b = 6 - 4 * K, c = 8 + 20 * K, s = -b / (2 * a), w = sqrt(c / a - s * s), end = (20 * K) / c, y0 = K / a, d0 = (-4 * K) / a - (K * b) / a ** 2
  return end + exp(s * x) * ((y0 - end) * cos(w * x) + ((d0 - s * (y0 - end)) / w) * sin(w * x))
}
/** Pontos da massa com mola simulada por passos: valor de agora mais inclinação vezes o passo. */
const steps = (h: number, n: number) => {
  const out: [number, number][] = [[0, 0]]
  for (let i = 0, x = 0, v = 0; i < n; i++) { const next = x + h * v; v += h * (1 - 5 * v - 4 * x); x = next; out.push([(i + 1) * h, x]) }
  return out
}
const path = (a: Area, list: [number, number][], c = ACC, w = 5, d?: string) => p(`M${list.map(([x, y]) => `${px(a, x).toFixed(1)} ${py(a, y).toFixed(1)}`).join('L')}`, { c, w, d })
const level = (a: Area, v: number, c = MUTE) => p(`M${a.x} ${py(a, v)}h${a.w}`, { c, w: 2.5, d: '8 7' })
/** Plano dos polos: o lado esquerdo em verde, os eixos e o que vai em cima. */
const plane = (a: Area, inside: ReactNode) => <g>{r(a.x, a.y, px(a, 0) - a.x, a.h, { r: 0, f: OKBG })}{axes(a)}{inside}</g>
const tag = (a: Area, x: number, y: number, name: string, c = ACC, dy = -20) => t(px(a, x), py(a, y) + dy, name, { b: true, c })
/** Fração desenhada. */
const frac = (x: number, y: number, w: number, top: ReactNode, under: ReactNode, c = ACC) => <g>{t(x, y - 11, top, { b: true, s: 25, c })}{p(`M${x - w / 2} ${y}h${w}`, { c, w: 2.5 })}{t(x, y + 29, under, { b: true, s: 25, c })}</g>

const spot = (at: number, f: (x: number) => number, c: string) => {
  const a: Area = { x: 26, y: 18, w: 248, h: 124, xs: [-2, 2], ys: [-1, 1] }, b: Area = { x: 36, y: 186, w: 232, h: 122, xs: [0, 4], ys: [0, 1.15] }
  return <>{plane(a, <>{pole(a, at, 0, c)}{tag(a, at, 0, at > 0 ? '+1' : '−1', c)}</>)}{axes(b)}{curve(b, f, { c })}</>
}
const simulated = (h: number, n: number, c: string) => {
  const a: Area = { x: 34, y: 34, w: 240, h: 230, xs: [0, 5], ys: [-0.2, 0.62] }, f = (x: number) => 0.25 - exp(-x) / 3 + exp(-4 * x) / 12, points = steps(h, n)
  return <>{axes(a)}{curve(a, f, { c: STRONG, w: 7 })}{path(a, points, c, 3)}{points.map(([x, y], i) => <g key={i}>{dot(a, x, y, c, 6)}</g>)}</>
}
/** Porta vista de cima: a dobradiça à esquerda, a folha fechada na horizontal. */
const door = (angles: number[], f: (x: number) => number, c: string) => {
  const b: Area = { x: 40, y: 204, w: 220, h: 104, xs: [0, 8], ys: [0, 1.6] }
  return <>{angles.map((g) => { const [x, y] = around(56, 100, 170, g); return <g key={g}>{p(`M56 100L${x} ${y}`, { c: STRONG, w: 6, d: '10 9' })}</g> })}{p('M56 100H226', { c, w: 9 })}{o(56, 100, 11, { f: INK2 })}{arc(56, 100, 186, Math.min(0, ...angles), Math.max(0, ...angles), INK2, 3)}
    {axes(b)}{level(b, 1)}{curve(b, f, { c })}</>
}
const ruleBar = (y: number, from: number, to: number, name: string, c: string, f: string) => <g>{r(from, y, to - from, 34, { r: 6, f, c, w: 2.5 })}{t(16, y + 25, name, { a: 'start', b: true, c })}</g>
const sign = (x: number, y: number, v: string, c: string, f: string, w = 120) => <g>{r(x, y, w, 58, { r: 12, f, c, w: 3 })}{t(x + w / 2, y + 39, v, { b: true, s: 27, c })}</g>

export default {
  'Um passo de cada vez': solo('Uma curva lisa que sobe. Uma linha quebrada, feita de trechos retos com um ponto em cada junção, segue perto dela', <>
    {(() => { const a: Area = { x: 40, y: 30, w: 540, h: 246, xs: [0, 4], ys: [0, 1.15] }, h = 0.6, list: [number, number][] = [[0, 0]]; for (let i = 0; i < 6; i++) { const [x, y] = list[i]; list.push([x + h, y + h * (1 - y)]) } return <>
      {axes(a, 'tempo')}{curve(a, (x) => 1 - exp(-x), { c: STRONG, w: 7 })}{path(a, list, ACC, 4)}{list.map(([x, y]) => <g key={x}>{dot(a, x, y)}</g>)}
      {p(`M${px(a, 0)} ${py(a, 0) - 4}M${px(a, 0.6)} ${py(a, 0) - 8}V${py(a, 0.6) + 14}`, { c: MUTE, w: 2, d: '6 6' })}{t(px(a, 0.3), py(a, 0) + 28, 'passo', { b: true, c: ACC })}{t(px(a, 2.2), py(a, 0.55), 'resposta exata', { a: 'start', c: INK2, b: true })}
    </> })()}
  </>),
  'Quatro olhadas': solo('Um passo da simulação. Há uma inclinação marcada no começo, duas no meio e uma no fim, cada vez mais íngremes', <>
    {(() => { const a: Area = { x: 60, y: 24, w: 500, h: 250, xs: [-0.12, 1.12], ys: [0.6, 3.15] }, looks = [[0, 1, 1], [0.5, 1.5, 1.5], [0.5, 1.75, 1.75], [1, 2.75, 2.75]]; return <>
      {[0, 0.5, 1].map((x, i) => <g key={x}>{p(`M${px(a, x)} ${a.y}V${a.y + a.h}`, { c: MUTE, w: 2, d: '6 7' })}{t(px(a, x), 304, ['começo', 'meio', 'fim'][i], { b: true, c: INK2 })}</g>)}
      {curve(a, exp, { c: STRONG, w: 6 })}{looks.map(([x, y, k], i) => <g key={i}>{p(`M${px(a, x - 0.09)} ${py(a, y - 0.09 * k)}L${px(a, x + 0.09)} ${py(a, y + 0.09 * k)}`, { c: i === 1 || i === 2 ? AMBER : ACC, w: 6 })}{o(px(a, x + [0.09, 0.15, -0.13, -0.13][i]), py(a, y + [0.42, -0.2, 0.32, 0.12][i]), 17, { f: i === 1 || i === 2 ? AMBER : ACC })}{t(px(a, x + [0.09, 0.15, -0.13, -0.13][i]), py(a, y + [0.42, -0.2, 0.32, 0.12][i]) + 8, `${i + 1}`, { b: true, c: BG })}</g>)}
    </> })()}
  </>),
  'Passo grande demais': duo('A mesma resposta com dois passos. Com passo curto, os pontos ficam em cima da curva. Com passo longo, eles sobem e descem cada vez mais longe dela',
    bad('Passo de 0,55 s', <>{simulated(0.55, 8, BAD)}{t(150, 312, 'os pontos fogem', { b: true, c: BAD })}</>),
    good('Passo de 0,2 s', <>{simulated(0.2, 24, OK)}{t(150, 312, 'os pontos seguem', { b: true, c: OK })}</>)),
  'Posição e velocidade': solo('Duas curvas. A posição sobe e se acomoda num valor. A velocidade sobe, passa por um máximo e volta a zero', <>
    {(() => { const a: Area = { x: 40, y: 40, w: 540, h: 240, xs: [0, 6], ys: [0, 0.29] }; return <>{axes(a, 'tempo')}{curve(a, (x) => 0.25 - exp(-x) / 3 + exp(-4 * x) / 12)}{curve(a, (x) => (exp(-x) - exp(-4 * x)) / 3, { c: AMBER })}
      {t(px(a, 3.6), py(a, 0.262), 'posição', { b: true, c: ACC })}{t(px(a, 1.9), py(a, 0.075), 'velocidade', { a: 'start', b: true, c: AMBER })}</> })()}
  </>),
  'Esquerda some, direita cresce': duo('Com o polo em menos 1, do lado esquerdo, a resposta sobe e se acomoda. Com o polo em mais 1, do lado direito, ela dispara',
    good('Polo em −1', spot(-1, (x) => 1 - exp(-x), OK)), bad('Polo em +1', spot(1, (x) => (exp(x) - 1) / 48, BAD))),
  'O mapa dos polos': solo('Um plano com o eixo real na horizontal e o imaginário na vertical. O lado esquerdo está pintado. Dois polos marcados com x, em menos 4 e em menos 1', <>
    {(() => { const a: Area = { x: 24, y: 24, w: 560, h: 280, xs: [-6, 2.4], ys: [-2.1, 2.1] }; return plane(a, <>{pole(a, -4, 0)}{pole(a, -1, 0)}{tag(a, -4, 0, '−4')}{tag(a, -1, 0, '−1')}{t(px(a, 0) + 12, 44, 'imaginária', { a: 'start', c: INK2 })}{t(584, py(a, 0) + 30, 'real', { a: 'end', c: INK2 })}{t(px(a, -3), 280, 'lado estável', { b: true, c: OK })}</>) })()}
  </>),
  'Basta um': solo('À esquerda, um plano com dois polos do lado esquerdo e um do lado direito. À direita, a resposta cresce sem parar', <>
    {(() => { const a: Area = { x: 16, y: 40, w: 300, h: 240, xs: [-4, 2], ys: [-2.4, 2.4] }, b: Area = { x: 398, y: 50, w: 192, h: 220, xs: [0, 5], ys: [0, 1.1] }; return <>
      {plane(a, <>{pole(a, -3, 0, OK)}{pole(a, -1, 0, OK)}{pole(a, 0.8, 0, BAD)}{o(px(a, 0.8), py(a, 0), 26, { c: BAD, w: 3 })}</>)}{arrow(340, 160, 380, 160, INK2, 5)}{axes(b, 'tempo')}{curve(b, (x) => (exp(0.8 * x) - 1) / 48, { c: BAD })}{t(484, 92, 'explode', { b: true, c: BAD })}</> })()}
  </>),
  'O mais lento manda': solo('Duas barras no tempo. O pedaço do polo menos 4 some em cerca de 1 segundo. O do polo menos 1 leva cerca de 4 segundos', <>
    {(() => { const X = (s: number) => 150 + s * 105, piece = (y: number, k: number, name: string, c: string, f: string) => { const a: Area = { x: X(0), y, w: X(4 / k) - X(0), h: 84, xs: [0, 4 / k], ys: [0, 1] }; const d = Array.from({ length: 41 }, (_, i) => (4 / k) * (i / 40)).map((x) => `L${px(a, x).toFixed(1)} ${py(a, exp(-k * x)).toFixed(1)}`).join(''); return <g><path d={`M${a.x} ${y + 84}${d}V${y + 84}z`} fill={f} stroke={c} strokeWidth={4} strokeLinejoin="round" />{t(74, y + 40, 'polo', { c: INK2 })}{t(74, y + 70, name, { b: true, s: 27, c })}</g> }; return <>
      {piece(26, 4, '−4', AMBER, MARK)}{piece(150, 1, '−1', ACC, SEL)}{t(X(1) + 18, 100, 'some em 1 s', { a: 'start', b: true, c: AMBER })}{t(X(1.7), 200, 'some em 4 s', { a: 'start', b: true, c: ACC })}
      {arrow(X(0), 262, 600, 262, MUTE, 2)}{list(5, (i) => <>{p(`M${X(i)} 262v8`, { c: MUTE, w: 2 })}{t(X(i), 298, `${i} s`, { c: INK2 })}</>)}</> })()}
  </>),
  'Mais rápido': solo('Duas respostas sem balanço, até o mesmo valor. A de frequência natural 15 chega bem antes da de 5', <>
    {(() => { const a: Area = { x: 40, y: 40, w: 540, h: 236, xs: [0, 2], ys: [0, 1.12] }; return <>{axes(a, 'tempo')}{level(a, 1)}{curve(a, second(5, 1), { c: AMBER })}{curve(a, second(15, 1))}{t(px(a, 0.3), py(a, 1) - 14, 'ωₙ = 15', { a: 'start', b: true, s: 25, c: ACC })}{t(px(a, 0.62), py(a, 0.62), 'ωₙ = 5', { a: 'start', b: true, s: 25, c: AMBER })}</> })()}
  </>),
  'Mais balanço': solo('Duas respostas até o mesmo valor. A de zeta 0,25 passa bem do ponto e balança. A de zeta 0,75 quase não passa', <>
    {(() => { const a: Area = { x: 40, y: 30, w: 540, h: 250, xs: [0, 14], ys: [0, 1.55] }; return <>{axes(a, 'tempo')}{level(a, 1)}{curve(a, second(1, 0.75), { c: OK })}{curve(a, second(1, 0.25), { c: BAD })}{t(px(a, 4.2), py(a, 1.36), 'ζ = 0,25', { a: 'start', b: true, s: 25, c: BAD })}{t(px(a, 4.2), py(a, 0.5), 'ζ = 0,75', { a: 'start', b: true, s: 25, c: OK })}</> })()}
  </>),
  'Duas portas': duo('Duas portas vistas de cima. A de vaivém passa do batente para os dois lados antes de parar. A que tem amortecedor vai direto e para',
    side('Vaivém', door([24, -20, 12], second(2, 0.15), BAD)), side('Com amortecedor', door([24], second(1.4, 1), OK))),
  'Retas e curvas do mapa': solo('O lado esquerdo do plano. Duas retas saem do centro, cada uma com um valor de zeta. Dois arcos ficam em volta do centro, cada um com um valor de frequência natural', <>
    {(() => { const X = 470, Y = 296; return <>
      {arrow(20, Y, 600, Y, MUTE, 2)}{arrow(X, 316, X, 12, MUTE, 2)}{arc(X, Y, 130, 90, 180, ACC, 4)}{arc(X, Y, 250, 90, 180, ACC, 4)}
      {[120, 150].map((g) => { const [x, y] = around(X, Y, 292, g); return <g key={g}>{p(`M${X} ${Y}L${x} ${y}`, { c: AMBER, w: 4 })}</g> })}
      {t(294, 28, 'ζ = 0,5', { a: 'end', b: true, c: AMBER })}{t(196, 138, 'ζ = 0,87', { a: 'end', b: true, c: AMBER })}{t(X + 14, Y - 122, 'ωₙ menor', { a: 'start', b: true, c: ACC })}{t(X + 14, Y - 242, 'ωₙ maior', { a: 'start', b: true, c: ACC })}
      {[[130, 120], [250, 120], [130, 150], [250, 150]].map(([d, g], i) => { const [x, y] = around(X, Y, d, g); return <g key={i}>{o(x, y, 8, { f: INK, c: BG, w: 2 })}</g> })}</> })()}
  </>),
  'Em fila, multiplica': solo('Em cima, o bloco C e depois o bloco H, em fila. Embaixo, um bloco só, C vezes H, que faz o mesmo', <>
    {arrow(40, 76, 134, 76, INK2, 4)}{block(140, 36, 120, 80, 'C')}{arrow(266, 76, 354, 76, INK2, 4)}{block(360, 36, 120, 80, 'H', OK)}{arrow(486, 76, 582, 76, INK2, 4)}
    {t(310, 174, '=', { b: true, s: 40 })}{arrow(40, 254, 214, 254, INK2, 4)}{block(220, 208, 180, 92, <tspan fontSize={28}>C · H</tspan>)}{arrow(406, 254, 582, 254, INK2, 4)}
  </>),
  'Lado a lado, soma': solo('Um sinal se divide e passa por dois blocos, G2 e G3. As saídas se juntam numa soma. Embaixo, um bloco só, G2 mais G3', <>
    {arrow(30, 92, 116, 92, INK2, 4)}{o(120, 92, 6, { f: INK2 })}{p('M120 92V48H200M120 92V142H200', { c: INK2, w: 4 })}{arrow(180, 48, 214, 48, INK2, 4)}{arrow(180, 142, 214, 142, INK2, 4)}
    {block(220, 16, 120, 64, 'G₂')}{block(220, 110, 120, 64, 'G₃', OK)}{p('M344 48H440V70M344 142H440V114', { c: INK2, w: 4 })}{sum(440, 92, 20)}{t(474, 66, '+', { b: true, s: 26 })}{t(474, 140, '+', { b: true, s: 26 })}{arrow(462, 92, 590, 92, INK2, 4)}
    {t(310, 218, '=', { b: true, s: 40 })}{arrow(40, 278, 204, 278, INK2, 4)}{block(210, 240, 200, 76, <tspan fontSize={27}>G₂ + G₃</tspan>)}{arrow(416, 278, 582, 278, INK2, 4)}
  </>),
  'A malha vira um bloco': solo('Em cima, a malha: comparação, bloco C, bloco H, e a saída voltando. Embaixo, um bloco só, com a fração C H sobre 1 mais C H', <>
    {arrow(24, 54, 96, 54, INK2, 4)}{sum(118, 54, 19)}{arrow(140, 54, 184, 54, INK2, 4)}{block(190, 20, 110, 68, 'C')}{arrow(304, 54, 354, 54, INK2, 4)}{block(360, 20, 110, 68, 'H', OK)}{arrow(474, 54, 596, 54, INK2, 4)}
    {p('M534 54V136H118V96', { c: BAD, w: 4 })}{arrow(118, 110, 118, 78, BAD, 4)}{t(146, 104, '−', { b: true, s: 30, c: BAD })}
    {t(310, 184, '=', { b: true, s: 40 })}{arrow(40, 258, 194, 258, INK2, 4)}{r(200, 200, 220, 116, { r: 14, f: SEL, c: ACC, w: 4 })}{frac(310, 256, 150, 'CH', '1 + CH')}{arrow(426, 258, 582, 258, INK2, 4)}
  </>),
  'O primeiro projeto': solo('Resposta ao degrau da malha fechada. Ela sobe depressa, passa um pouco da referência e se acomoda nela', <>
    {(() => { const a: Area = { x: 40, y: 36, w: 540, h: 244, xs: [0, 3], ys: [0, 1.25] }; return <>{axes(a, 'tempo')}{level(a, 1, OK)}{t(580, py(a, 1) - 14, 'referência', { a: 'end', b: true, c: OK })}{curve(a, second(4.167, 0.6))}{t(px(a, 1.1), py(a, 0.6), 'K = 17,36', { a: 'start', b: true, s: 26, c: ACC })}{t(px(a, 1.1), py(a, 0.42), 'ζ = 0,6', { a: 'start', b: true, s: 26, c: ACC })}</> })()}
  </>),
  'O erro que sobra': solo('A referência é uma linha tracejada. Com ganho 4, a saída para na metade dela. Com ganho 20, para mais perto, mas não chega', <>
    {(() => { const a: Area = { x: 40, y: 36, w: 540, h: 244, xs: [0, 3], ys: [0, 1.25] }, f = (K: number) => second(sqrt(4 + K), 2.5 / sqrt(4 + K), K / (4 + K)); return <>{axes(a, 'tempo')}{level(a, 1, OK)}{t(580, py(a, 1) - 14, 'referência', { a: 'end', b: true, c: OK })}{curve(a, f(20))}{curve(a, f(4), { c: AMBER })}
      {t(px(a, 1.5), py(a, 0.7) + 4, 'K = 20', { b: true, c: ACC })}{t(px(a, 1.5), py(a, 0.32), 'K = 4', { b: true, c: AMBER })}{[[2.45, 0.5], [2.75, 20 / 24]].map(([x, y]) => <g key={x}>{p(`M${px(a, x)} ${py(a, 1) + 3}V${py(a, y) - 5}`, { c: BAD, w: 5 })}</g>)}{t(px(a, 2.4), py(a, 0.76) + 4, 'erro', { a: 'end', b: true, c: BAD })}</> })()}
  </>),
  'De onde sai, aonde chega': solo('Plano dos polos. Dois ramos saem dos polos menos 2 e menos 4, se encontram entre eles, se separam para cima e para baixo e terminam em dois zeros do lado direito', <>
    {(() => { const a: Area = { x: 20, y: 10, w: 576, h: 310, xs: [-10, 6.18], ys: [-4.9, 4.9] }, K = Array.from({ length: 90 }, (_, i) => 0.024755 * (1 + i * 0.05) ** 5), root = (k: number, s: 1 | -1): [number, number] => { const A = 1 + k, B = 6 - 4 * k, C = 8 + 20 * k; return [-B / (2 * A), (s * sqrt(Math.max(0, 4 * A * C - B * B))) / (2 * A)] }; return plane(a, <>
      {path(a, [[-4, 0], [-2, 0]])}{([1, -1] as const).map((s) => <g key={s}>{path(a, K.map((k) => root(k, s)))}{zero(a, 2, 4 * s, BAD)}</g>)}{pole(a, -2, 0, INK)}{pole(a, -4, 0, INK)}{tag(a, -4.3, 0, '−4', INK)}{tag(a, -1.6, 0, '−2', INK, 34)}{t(px(a, 2.5), py(a, 3.2), 'zeros', { a: 'start', b: true, c: BAD })}{t(px(a, -5), py(a, -1.4), 'polos', { a: 'end', b: true })}</>) })()}
  </>),
  'Sem zeros, rumo ao infinito': solo('Plano dos polos. Dois ramos saem de menos 10 e de zero, se encontram em menos 5 e seguem retos, um para cima e outro para baixo', <>
    {(() => { const a: Area = { x: 20, y: 16, w: 576, h: 298, xs: [-14, 4], ys: [-4.66, 4.66] }, X = px(a, -5); return plane(a, <>{path(a, [[-10, 0], [0, 0]])}{arrow(X, py(a, 0), X, 26, ACC, 5)}{arrow(X, py(a, 0), X, 304, ACC, 5)}{pole(a, -10, 0, INK)}{pole(a, 0, 0, INK)}{tag(a, -10, 0, '−10', INK)}{t(px(a, 0) + 16, py(a, 0) - 18, '0', { a: 'start', b: true })}{t(X + 14, py(a, 0) + 32, '−5', { a: 'start', b: true, c: ACC })}{t(X - 16, 60, 'para o infinito', { a: 'end', b: true, c: ACC })}</>) })()}
  </>),
  'O ganho crítico': duo('Duas respostas ao degrau. Com ganho 1, o balanço vai sumindo. Com ganho 1,5, ele continua do mesmo tamanho para sempre',
    ...([[1, OK, 'o balanço some'], [1.5, BAD, 'não para mais']] as const).map(([K, c, name]) => { const a: Area = { x: 30, y: 40, w: 244, h: 220, xs: [0, 9], ys: [0, 1.6] }; return (K === 1 ? good : bad)(`K = ${String(K).replace('.', ',')}`, <>{axes(a)}{curve(a, lesson8(K), { c })}{t(150, 308, name, { b: true, c })}</>) }) as [ReturnType<typeof good>, ReturnType<typeof bad>]),
  'O nosso exemplo com ganho': solo('Plano dos polos. Os polos menos 1 e menos 4 andam um para o outro, se encontram em menos 2,5 e se separam, um para cima e outro para baixo', <>
    {(() => { const a: Area = { x: 20, y: 16, w: 576, h: 298, xs: [-6, 2], ys: [-2.07, 2.07] }, X = px(a, -2.5), Y = py(a, 0); return plane(a, <>{arrow(px(a, -4) + 14, Y, X - 8, Y, ACC, 5)}{arrow(px(a, -1) - 14, Y, X + 8, Y, ACC, 5)}{arrow(X, Y - 6, X, 26, ACC, 5)}{arrow(X, Y + 6, X, 304, ACC, 5)}{pole(a, -4, 0, INK)}{pole(a, -1, 0, INK)}{tag(a, -4, 0, '−4', INK)}{tag(a, -1, 0, '−1', INK)}{t(X + 16, Y + 36, '−2,5', { a: 'start', b: true, c: ACC })}</>) })()}
  </>),
  'Montar a tabela': solo('A equação s ao cubo mais 10 s ao quadrado mais 31 s mais 1030. O 1 e o 31 vão para a primeira linha da tabela. O 10 e o 1030 vão para a segunda', <>
    {([['1', 's³', 84, 0], ['10', 's²', 226, 1], ['31', 's', 376, 0], ['1030', '', 524, 1]] as const).map(([n, s, x, row]) => <g key={n}>{r(x - 54, 14, 108, 60, { r: 12, f: row ? MARK : SEL, c: row ? AMBER : ACC, w: 3 })}{t(x, 53, <>{n}{s && <tspan fill={INK2}> {s}</tspan>}</>, { b: true, s: 25, c: row ? AMBER : ACC })}</g>)}
    {[155, 301, 450].map((x) => <g key={x}>{t(x, 53, '+', { s: 26 })}</g>)}{arrow(310, 88, 310, 124, INK2, 4)}
    {([['s³', '1', '31'], ['s²', '10', '1030']] as const).map(([s, a, b], i) => <g key={s}>{t(120, 184 + i * 90, s, { b: true, s: 27, c: INK2 })}{[a, b].map((n, j) => <g key={n}>{r(180 + j * 160, 142 + i * 90, 150, 66, { r: 10, f: i ? MARK : SEL, c: i ? AMBER : ACC, w: 3 })}{t(255 + j * 160, 185 + i * 90, n, { b: true, s: 28, c: i ? AMBER : ACC })}</g>)}</g>)}
  </>),
  'Uma casa por vez': solo('Quatro números em quadrado: 1 e 31 em cima, 10 e 1030 embaixo, com duas setas em cruz. A conta é 10 vezes 31 menos 1 vezes 1030, dividido por 10, e dá menos 72', <>
    {([['1', 90, 80], ['31', 250, 80], ['10', 90, 220], ['1030', 250, 220]] as const).map(([n, x, y]) => <g key={n}>{r(x - 55, y - 36, 110, 68, { r: 12, f: BG, c: n === '10' ? AMBER : INK2, w: 3 })}{t(x, y + 8, n, { b: true, s: 28, c: n === '10' ? AMBER : INK })}</g>)}
    {p('M122 180L218 116', { c: OK, w: 5 })}{p('M122 116L218 180', { c: BAD, w: 5 })}{arrow(322, 150, 362, 150, INK2, 5)}
    {t(490, 74, '10 · 31', { b: true, s: 27, c: OK })}{t(490, 112, '− 1 · 1030', { b: true, s: 27, c: BAD })}{p('M400 130H580', { w: 3 })}{t(490, 164, '10', { b: true, s: 27, c: AMBER })}{r(420, 200, 140, 74, { r: 14, f: MARK, c: BAD, w: 4 })}{t(490, 248, '−72', { b: true, s: 34, c: BAD })}
  </>),
  'Contar as trocas': solo('A primeira coluna da tabela, deitada: 1, 10, menos 72 e 1030. Entre 10 e menos 72 há uma troca de sinal. Entre menos 72 e 1030, outra', <>
    {(['1', '10', '−72', '1030'] as const).map((n, i) => <g key={n}>{sign(20 + i * 153, 120, n, i === 2 ? BAD : OK, i === 2 ? MARK : OKBG)}{t(80 + i * 153, 222, i === 2 ? '−' : '+', { b: true, s: 40, c: i === 2 ? BAD : OK })}</g>)}
    {[1, 2].map((i) => <g key={i}>{p(`M${80 + i * 153} 108C${100 + i * 153} 66 ${213 + i * 153} 66 ${233 + i * 153} 108`, { c: AMBER, w: 5 })}{t(156 + i * 153, 60, `troca ${i}`, { b: true, c: AMBER })}</g>)}
    {t(310, 292, '2 trocas = 2 polos à direita', { b: true, s: 25, c: BAD })}
  </>),
  'A faixa do ganho': solo('Uma régua com os valores de K. Uma barra vai de menos 1 em diante, outra de menos 0,4 em diante, outra até 1,5. A faixa que serve, com K positivo, vai de zero a 1,5', <>
    {(() => { const X = (k: number) => 300 + k * 120; return <>
      {ruleBar(16, X(-1), 604, 'K > −1', INK2, BG)}{ruleBar(66, X(-0.4), 604, 'K > −0,4', INK2, BG)}{ruleBar(116, X(-1.2), X(1.5), 'K < 1,5', AMBER, MARK)}{ruleBar(186, X(0), X(1.5), 'serve', OK, OKBG)}
      {[0, 1.5].map((k) => <g key={k}>{p(`M${X(k)} 226V256`, { c: OK, w: 3, d: '6 6' })}</g>)}{arrow(150, 262, 606, 262, INK2, 3)}{[-1, 0, 1.5].map((k) => <g key={k}>{p(`M${X(k)} 254v16`, { c: INK2, w: 3 })}{t(X(k), 302, String(k).replace('.', ',').replace('-', '−'), { b: true, c: k < 0 ? INK2 : OK })}</g>)}{t(596, 302, 'K', { b: true })}</> })()}
  </>),
} satisfies Drawings
