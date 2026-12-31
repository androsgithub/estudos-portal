import type { ReactNode } from 'react'
import { axes, curve, dot, px, py, type Area } from '../graficos'
import { ACC, AMBER, arrow, bad, BAD, duo, good, INK, INK2, MARK, MUTE, o, OK, OKBG, p, r, SEL, side, solo, t, type Drawings } from '../kit'

const wide = (xs: [number, number], ys: [number, number], more: Partial<Area> = {}): Area => ({ x: 34, y: 34, w: 550, h: 236, xs, ys, ...more })
const half = (xs: [number, number], ys: [number, number], more: Partial<Area> = {}): Area => ({ x: 28, y: 40, w: 246, h: 220, xs, ys, ...more })
/** Expoente: menor e mais alto. */
const up = (text: string, size = 30) => <tspan dy={-size * 0.5} fontSize={size}>{text}</tspan>
/** Pedaço de reta que encosta na curva em x, com inclinação m. */
const touch = (a: Area, x: number, y: number, m: number, reach: number, c: string) => p(`M${px(a, x - reach)} ${py(a, y - m * reach)}L${px(a, x + reach)} ${py(a, y + m * reach)}`, { c, w: 6 })
const fill = (a: Area, f: (x: number) => number, from: number, to: number, c = OKBG) => <path d={`M${px(a, from)} ${py(a, 0)}${Array.from({ length: 61 }, (_, i) => from + ((to - from) * i) / 60).map((x) => `L${px(a, x).toFixed(1)} ${py(a, f(x)).toFixed(1)}`).join('')}L${px(a, to)} ${py(a, 0)}z`} fill={c} />

const hill = wide([0, 4], [0, 4.8]), ball = (x: number) => 4 * x - x * x
const heat = half([0, 1.6], [0, 66]), rate = half([0, 1.6], [-198, 0], { y: 48 })
const twin = wide([0, 4], [0, 24], { w: 474 }), sq = (x: number) => x * x
const curveOf = half([0, 3.2], [0, 10.5]), lineOf = half([0, 3.2], [0, 10.5])
const above = half([0, 1.6], [0, 198], { y: 128, h: 130 }), below = half([0, 1.6], [-198, 0], { y: 128, h: 130 })
const flow = half([0, 4], [0, 8.8]), bars = half([0, 3.3], [0, 7])
const past = half([0, 6], [0, 1.1]), err = (x: number) => Math.exp(-0.35 * x)

/** Engrenagem: x, y é o centro. */
const gear = (x: number, y: number, radius: number, teeth: number, c: string, inside: ReactNode) => <g>
  {Array.from({ length: teeth }, (_, i) => <rect key={i} x={x - 9} y={y - radius - 13} width={18} height={20} rx={3} fill={c} transform={`rotate(${(360 / teeth) * i} ${x} ${y})`} />)}
  {o(x, y, radius, { f: SEL, c, w: 5 })}{inside}
</g>
const signs = (a: ReactNode, formula: ReactNode, c: string) => <>{t(150, 34, <>60e{up('−3t', 18)}</>, { s: 30 })}{arrow(150, 46, 150, 70, MUTE)}{t(150, 106, formula, { s: 32, b: true, c })}{a}</>
const flask = (level: number) => <g>
  <path d={`M${82 + (1 - level) * 18} ${246 - level * 150}H${218 - (1 - level) * 18}L200 246H100z`} fill={ACC} opacity={0.35} />
  {p('M78 72L100 248H200L222 72', { c: INK2, w: 5 })}
</g>

export default {
  'Sobe, para, desce': solo('Uma curva em forma de morro com três retas encostadas: subindo, com sinal de mais; no topo, zero; descendo, com sinal de menos', <>
    {axes(hill)}{curve(hill, ball, { c: INK2 })}
    {touch(hill, 0.7, ball(0.7), 2.6, 0.42, OK)}{touch(hill, 2, 4, 0, 0.5, AMBER)}{touch(hill, 3.3, ball(3.3), -2.6, 0.42, BAD)}
    {t(px(hill, 0.7) - 46, py(hill, 2.9), '+', { b: true, s: 44, c: OK })}{t(px(hill, 2), py(hill, 4) - 16, '0', { b: true, s: 36, c: AMBER })}{t(px(hill, 3.3) + 48, py(hill, 2.9), '−', { b: true, s: 44, c: BAD })}
    {t(584, 304, 'tempo', { a: 'end', c: INK2 })}
  </>),
  'O café esfria': duo('A temperatura começa em 60 e cai até zero, sempre positiva. O ritmo começa em −180 e sobe até zero, sempre negativo',
    side('Temperatura', <>{axes(heat)}{curve(heat, (x) => 60 * Math.exp(-3 * x))}{t(56, 56, '60', { a: 'start', b: true, c: ACC })}{t(150, 312, 'positiva, e cai')}</>),
    side('Ritmo', <>{axes(rate)}{curve(rate, (x) => -180 * Math.exp(-3 * x), { c: BAD })}{t(56, 262, '−180', { a: 'start', b: true, c: BAD })}{t(150, 312, 'negativo, até zero')}</>)),
  'Alturas diferentes, mesmo ritmo': solo('Duas curvas iguais, uma mais alta que a outra. No mesmo instante, as retas encostadas nelas são paralelas', <>
    {axes(twin)}{curve(twin, sq, { c: INK2 })}{curve(twin, (x) => sq(x) + 7, { c: INK2 })}{touch(twin, 2.4, 5.76, 4.8, 0.55, ACC)}{touch(twin, 2.4, 12.76, 4.8, 0.55, ACC)}
    {p(`M${px(twin, 2.4)} ${py(twin, 12.76)}V${py(twin, 0)}`, { c: MUTE, w: 2, d: '6 6' })}
    {t(236, 72, 'mesma inclinação', { b: true, c: ACC })}{t(522, py(twin, 16) + 8, <>t{up('2', 18)}</>, { a: 'start', s: 28 })}{t(522, py(twin, 23) + 8, <>t{up('2', 18)}<tspan dy={9}> + 7</tspan></>, { a: 'start', s: 26 })}
  </>),
  'A curva e o ritmo dela': duo('À esquerda, a curva t ao quadrado, cada vez mais íngreme. À direita, o ritmo dela, uma reta que sobe',
    side('A curva', <>{axes(curveOf)}{curve(curveOf, sq, { c: INK2 })}{touch(curveOf, 1, 1, 2, 0.45, ACC)}{touch(curveOf, 2.6, 6.76, 5.2, 0.45, ACC)}{t(150, 312, <>t{up('2', 20)}</>, { s: 30, b: true })}</>),
    side('O ritmo', <>{axes(lineOf)}{curve(lineOf, (x) => 2 * x)}{dot(lineOf, 1, 2)}{dot(lineOf, 2.6, 5.2)}{t(150, 312, '2t', { s: 30, b: true, c: ACC })}</>)),
  'O expoente desce': solo('t ao cubo vira 3 t ao quadrado. Uma seta leva o 3 do expoente para a frente', <>
    {t(130, 206, <>t<tspan dy={-30} fontSize={60} fill={AMBER} fontWeight={600}>3</tspan></>, { s: 96 })}{arrow(212, 172, 316, 172, MUTE, 5)}
    {t(476, 206, <><tspan fill={AMBER} fontWeight={600}>3</tspan>t{up('2', 60)}</>, { s: 96 })}
    {p('M152 118Q280 6 424 114', { c: AMBER, w: 4 })}{p('M424 92l1 23-23-3', { c: AMBER, w: 4 })}
    {t(300, 284, 'o 3 vai para a frente, e sobra 2', { c: INK2, s: 24 })}
  </>),
  'Uma parcela por vez': solo('3t ao quadrado vira 6t. Menos 5t vira menos 5. O 7 vira zero', <>
    {([[120, <>3t{up('2', 28)}</>, '6t', ACC], [310, '−5t', '−5', ACC], [500, '+7', '0', MUTE]] as const).map(([x, a, b, c]) => <g key={b}>
      {r(x - 76, 34, 152, 92, { r: 14, c: MUTE, w: 2.5 })}{t(x, 96, a, { s: 44 })}{arrow(x, 138, x, 192, INK2, 4)}{r(x - 76, 204, 152, 92, { r: 14, f: SEL, c, w: 3 })}{t(x, 266, b, { s: 44, b: true, c: c === MUTE ? INK2 : c })}
    </g>)}
  </>),
  'De fora vezes de dentro': solo('Duas engrenagens encostadas. A de dentro tem ritmo 2. A de fora tem ritmo 3 vezes o parêntese ao quadrado. O resultado é o produto', <>
    {gear(150, 118, 62, 12, AMBER, <>{t(150, 112, 'dentro', { b: true, c: AMBER })}{t(150, 142, '2t + 1')}</>)}{gear(322, 118, 80, 16, ACC, <>{t(322, 112, 'fora', { b: true, c: ACC })}{t(322, 142, <>( ){up('3', 16)}</>)}</>)}
    {t(516, 106, 'derivada de', { c: INK2 })}{t(516, 138, <>(2t + 1){up('3', 16)}</>, { s: 24 })}
    {t(150, 286, '2', { s: 40, b: true, c: AMBER })}{t(212, 286, '×', { s: 34 })}{t(322, 286, <>3(2t + 1){up('2', 22)}</>, { s: 34, b: true, c: ACC })}{t(432, 286, '=', { s: 34 })}{t(526, 286, <>6(2t + 1){up('2', 20)}</>, { s: 30, b: true })}
  </>),
  'O menos desce junto': duo('Errado: a derivada sem o menos fica acima do eixo, como se a função subisse. Certo: com o menos, ela fica abaixo do eixo',
    bad('Sem o menos', signs(<>{axes(above)}{curve(above, (x) => 180 * Math.exp(-3 * x), { c: BAD })}{t(150, 312, 'diria que sobe', { c: BAD, b: true })}</>, <>180e{up('−3t', 19)}</>, BAD)),
    good('Com o menos', signs(<>{axes(below)}{curve(below, (x) => -180 * Math.exp(-3 * x), { c: OK })}{t(150, 312, 'diz que cai', { c: OK, b: true })}</>, <>−180e{up('−3t', 19)}</>, OK))),
  'Torneira e balde': duo('À esquerda, a vazão sobe em linha reta e a área até agora está pintada. À direita, um balde com água até pouco mais da metade',
    side('Vazão', <>{fill(flow, (x) => 2 * x, 0, 3)}{axes(flow)}{curve(flow, (x) => 2 * x, { c: INK2 })}{p(`M${px(flow, 3)} ${py(flow, 0)}V${py(flow, 6)}`, { c: OK, w: 4 })}{t(px(flow, 2.1), py(flow, 1.2), 'área', { b: true, c: OK })}{t(px(flow, 3), 292, 'agora', { b: true })}</>),
    side('Balde', <>{flask(0.5625)}{p('M150 44V156', { c: ACC, w: 7, d: '14 11' })}{p('M60 18H150V32', { c: INK2, w: 14 })}{p('M100 14V4M86 4h28', { c: INK2, w: 6 })}{t(150, 292, 'água que já caiu', { b: true })}</>)),
  'Três barras e a área': duo('A mesma reta, de 0 a 3. À esquerda, três barras embaixo dela, com alturas 0, 2 e 4. À direita, o triângulo inteiro pintado',
    side('Três barras: 6', <>{[1, 2].map((i) => <g key={i}>{r(px(bars, i), py(bars, 2 * i), px(bars, 1) - px(bars, 0), py(bars, 0) - py(bars, 2 * i), { r: 0, f: MARK, c: AMBER, w: 3 })}</g>)}{axes(bars)}{curve(bars, (x) => 2 * x, { c: INK2, to: 3 })}{t(px(bars, 1.5), py(bars, 0.7), '2', { b: true, c: AMBER, s: 28 })}{t(px(bars, 2.5), py(bars, 1.7), '4', { b: true, c: AMBER, s: 28 })}{t(150, 304, '0 + 2 + 4', { b: true, c: AMBER, s: 26 })}</>),
    side('Área: 9', <>{fill(bars, (x) => 2 * x, 0, 3)}{axes(bars)}{curve(bars, (x) => 2 * x, { c: OK, to: 3 })}{p(`M${px(bars, 3)} ${py(bars, 0)}V${py(bars, 6)}`, { c: OK, w: 4 })}{t(px(bars, 2.1), py(bars, 1.4), '9', { b: true, c: OK, s: 40 })}{t(150, 304, '3 × 6 ÷ 2', { b: true, c: OK, s: 26 })}</>)),
  'Ida e volta': solo('Duas caixas, t ao quadrado e 2t. Uma seta em cima, derivar, vai da primeira para a segunda. Uma embaixo, achar a primitiva, volta', <>
    {r(40, 108, 160, 110, { r: 18, c: INK2, w: 3 })}{t(120, 184, <>t{up('2', 38)}</>, { s: 60, b: true, c: INK })}{r(420, 108, 160, 110, { r: 18, f: SEL, c: ACC, w: 3 })}{t(500, 184, '2t', { s: 60, b: true, c: ACC })}
    {arrow(214, 140, 406, 140, ACC, 5)}{t(310, 122, 'derivar', { b: true, c: ACC, s: 24 })}{arrow(406, 188, 214, 188, OK, 5)}{t(310, 226, 'primitiva', { b: true, c: OK, s: 24 })}
  </>),
  'Área e inclinação do erro': duo('A mesma curva de erro nas duas metades. No I, a área até agora está pintada. No D, uma reta mostra a inclinação de agora',
    side('I: a área', <>{fill(past, err, 0, 2.6)}{axes(past)}{curve(past, err, { c: INK2 })}{t(px(past, 1.2), 210, 'I', { b: true, s: 42, c: OK })}{t(px(past, 2.6), 292, 'agora', { b: true })}</>),
    side('D: a inclinação', <>{axes(past)}{curve(past, err, { c: INK2 })}{touch(past, 2.6, err(2.6), -0.35 * err(2.6), 1.3, AMBER)}{dot(past, 2.6, err(2.6), AMBER)}{t(px(past, 3.7), 118, 'D', { b: true, s: 42, c: AMBER })}{t(px(past, 2.6), 292, 'agora', { b: true })}</>)),
} satisfies Drawings
