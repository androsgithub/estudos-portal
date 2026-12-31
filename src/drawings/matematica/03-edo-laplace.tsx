import { ACC, AMBER, arrow, bad, BAD, duo, good, INK, INK2, list, MARK, MUTE, OK, OKBG, p, r, SEL, side, solo, STRONG, t, type Drawings } from '../kit'
import { axes, curve, dot, pole, px, py, type Area } from '../graficos'

const { exp, cos } = Math
const hline = (x1: number, x2: number, y: number, c = MUTE) => p(`M${x1} ${y}H${x2}`, { c, w: 2.5, d: '7 6' })
const vline = (x: number, y1: number, y2: number, c = MUTE) => p(`M${x} ${y1}V${y2}`, { c, w: 2.5, d: '7 6' })
/** Fração: o traço fica em y, com w de largura e centro em x. */
const frac = (x: number, y: number, top: string, bottom: string, w: number, c = INK, s = 26) => <g>{t(x, y - 12, top, { b: true, s, c })}{p(`M${x - w / 2} ${y}h${w}`, { c, w: 2.5 })}{t(x, y + 30, bottom, { b: true, s, c })}</g>
/** Área pintada entre a curva e o eixo. */
const under = (a: Area, f: (x: number) => number, c: string) => p(`M${px(a, a.xs[0])} ${py(a, 0)}${Array.from({ length: 81 }, (_, i) => a.xs[0] + ((a.xs[1] - a.xs[0]) * i) / 80).map((x) => `L${px(a, x).toFixed(1)} ${py(a, f(x)).toFixed(1)}`).join('')}L${px(a, a.xs[1])} ${py(a, 0)}z`, { f: c })

const family: Area = { x: 60, y: 30, w: 520, h: 250, xs: [0, 4], ys: [-2.3, 3.3] }
const fade = (c: number) => (x: number) => c * exp(-x)
const wide: Area = { x: 60, y: 34, w: 520, h: 220, xs: [0, 4], ys: [0, 1.1] }
/** Plano complexo de meia tela. */
const plane: Area = { x: 16, y: 34, w: 262, h: 230, xs: [-5, 1.4], ys: [-5, 5] }
const half: Area = { x: 24, y: 40, w: 252, h: 220, xs: [0, 5], ys: [-1.1, 1.1] }
const area: Area = { x: 28, y: 50, w: 240, h: 190, xs: [0, 4], ys: [0, 1.1] }
const flatPlane = (y: number): Area => ({ x: 16, y, w: 262, h: 70, xs: [-3, 1.4], ys: [-1, 1] })
const below: Area = { x: 28, y: 146, w: 240, h: 110, xs: [0, 3], ys: [0, 4.6] }
const answer = (x: number) => 1 / 4 - exp(-x) / 3 + exp(-4 * x) / 12
const piece = (x: number): Area => ({ x, y: 80, w: 160, h: 150, xs: [0, 4], ys: [-0.36, 0.36] })

export default {
  'Uma equação, muitas curvas': solo('Cinco curvas que começam em alturas diferentes, três acima de zero e duas abaixo. Todas se aproximam de zero', <>
    {axes(family, 'tempo', 'x')}{[3, 2, 1, -1, -2].map((c, i) => <g key={c}>{curve(family, fade(c), { c: [ACC, OK, AMBER, BAD, INK2][i] })}{t(52, py(family, c) + 8, String(c).replace('-', '−'), { a: 'end', c: INK2 })}</g>)}
    {t(400, 74, 'ẋ = −x', { b: true, s: 28 })}{t(400, 108, 'a mesma regra', { c: INK2 })}
  </>),
  'Um ponto escolhe a curva': solo('Várias curvas apagadas. Só uma, que passa pelo ponto marcado em x igual a 2, está forte', <>
    {axes(family, 'tempo', 'x')}{[3, 1, -1, -2].map((c) => <g key={c}>{curve(family, fade(c), { c: STRONG, w: 3 })}</g>)}{curve(family, fade(2), { w: 5 })}{dot(family, 0, 2, OK, 11)}
    {t(48, py(family, 2) + 8, '2', { a: 'end', b: true, c: OK })}{t(400, 74, 'x(0) = 2', { b: true, s: 28, c: OK })}{t(400, 108, 'sobra uma curva', { c: INK2 })}
  </>),
  'Sobram 37%': solo('Curva que cai com o tempo. Depois de 1, 2 e 3 constantes de tempo, sobram 37, 14 e 5 por cento', <>
    {axes(wide)}{list(4, (i) => <>{p(`M${px(wide, i)} ${py(wide, 0)}V${py(wide, exp(-i))}`, { c: AMBER, w: 5 })}{t(px(wide, i), 288, ['0', '1 τ', '2 τ', '3 τ'][i], { c: INK2 })}</>)}{curve(wide, (x) => exp(-x))}
    {list(4, (i) => <>{dot(wide, i, exp(-i), AMBER)}{t(px(wide, i) + 14, py(wide, exp(-i)) - 12, ['100%', '37%', '14%', '5%'][i], { a: 'start', b: true, c: AMBER })}</>)}{t(588, 288, 'tempo', { a: 'end', c: INK2 })}
  </>),
  'Dois ritmos': solo('Duas curvas que começam no mesmo ponto. A de a igual a 3 cai depressa. A de a igual a 0,5 cai devagar', <>
    {axes(wide, 'tempo', 'x')}{curve(wide, (x) => exp(-3 * x), { c: AMBER })}{curve(wide, (x) => exp(-0.5 * x))}{dot(wide, 0, 1, INK2)}
    {t(300, 110, 'a = 0,5', { a: 'start', b: true, c: ACC })}{t(156, 222, 'a = 3', { a: 'start', b: true, c: AMBER })}
  </>),
  'Da derivada à potência': solo('Em cima, a equação com derivadas. Embaixo, a mesma equação com r ao quadrado, r e 1. Três setas ligam cada parcela', <>
    {[['ẍ', 'r²', 90], ['5ẋ', '5r', 230], ['4x', '4', 370]].map(([a, b, x], i) => <g key={a as string}>
      {r((x as number) - 48, 34, 96, 74, { r: 12, f: SEL, c: ACC, w: 3 })}{t(x as number, 82, a as string, { b: true, s: 32 })}{arrow(x as number, 116, x as number, 204, [AMBER, OK, MUTE][i], 4)}
      {r((x as number) - 48, 212, 96, 74, { r: 12, f: MARK, c: AMBER, w: 3 })}{t(x as number, 260, b as string, { b: true, s: 32 })}{i < 2 && <>{t((x as number) + 70, 82, '+', { s: 30 })}{t((x as number) + 70, 260, '+', { s: 30 })}</>}</g>)}
    {t(466, 82, '= 0', { s: 30 })}{t(466, 260, '= 0', { s: 30 })}{t(606, 168, 'x vira 1', { a: 'end', c: INK2 })}
  </>),
  'Raízes −1 e −4': duo('Dois X no eixo horizontal, em −1 e −4. Ao lado, uma curva que desce até zero sem cruzar',
    side('As raízes', <>{axes(plane)}{pole(plane, -4, 0)}{pole(plane, -1, 0)}{t(px(plane, -4), 184, '−4', { b: true })}{t(px(plane, -1), 184, '−1', { b: true })}{t(150, 304, 'sem j')}</>),
    side('A curva', <>{axes({ ...half, ys: [0, 3.3] }, '', 'x')}{curve({ ...half, ys: [0, 3.3] }, (x) => 4 * exp(-x) - exp(-4 * x))}{t(150, 304, 'não cruza o zero', { b: true, c: ACC })}</>)),
  'Raízes −0,5 ± 3j': duo('Dois X à esquerda do eixo vertical, um em cima e outro embaixo. Ao lado, uma curva que balança e vai sumindo',
    side('As raízes', <>{axes(plane)}{pole(plane, -0.5, 3)}{pole(plane, -0.5, -3)}{vline(px(plane, -0.5), py(plane, 2.4), py(plane, -2.4))}{t(px(plane, -1), py(plane, 3) + 8, '+3j', { a: 'end', b: true })}{t(px(plane, -1), py(plane, -3) + 8, '−3j', { a: 'end', b: true })}{t(px(plane, -0.8), py(plane, 0) - 12, '−0,5', { a: 'end', b: true })}</>),
    side('A curva', <>{axes({ ...half, xs: [0, 8] }, '', 'x')}{curve({ ...half, xs: [0, 8] }, (x) => exp(-0.5 * x) * cos(3 * x))}{t(150, 304, 'cruza e vai sumindo', { b: true, c: ACC })}</>)),
  'Raízes ± 4j': duo('Dois X em cima do eixo vertical. Ao lado, uma onda que não diminui',
    side('As raízes', <>{axes(plane)}{pole(plane, 0, 4)}{pole(plane, 0, -4)}{t(px(plane, -0.5), py(plane, 4) + 8, '+4j', { a: 'end', b: true })}{t(px(plane, -0.5), py(plane, -4) + 8, '−4j', { a: 'end', b: true })}</>),
    side('A curva', <>{axes({ ...half, xs: [0, 6] }, '', '')}{curve({ ...half, xs: [0, 6] }, (x) => cos(4 * x))}{t(150, 304, 'não diminui', { b: true, c: ACC })}</>)),
  'O desvio pela álgebra': solo('Quatro caixas. Da equação à resposta há um caminho direto, difícil. O outro desce para o mundo de s, faz álgebra e sobe de volta', <>
    {r(14, 30, 196, 72, { r: 12, f: SEL, c: ACC, w: 3 })}{t(112, 74, 'EDO em t', { b: true })}{r(410, 30, 196, 72, { r: 12, f: OKBG, c: OK, w: 3 })}{t(508, 74, 'resposta x(t)', { b: true })}
    {p('M220 66H384', { c: BAD, w: 3, d: '9 8' })}{arrow(384, 66, 402, 66, BAD)}{t(310, 48, 'derivar, integrar', { c: BAD, s: 21 })}
    {r(14, 220, 196, 72, { r: 12, f: MARK, c: AMBER, w: 3 })}{t(112, 264, 'equação em s', { b: true })}{r(410, 220, 196, 72, { r: 12, f: MARK, c: AMBER, w: 3 })}{t(508, 264, 'X(s) isolado', { b: true })}
    {arrow(112, 110, 112, 212, AMBER, 4)}{arrow(218, 256, 402, 256, AMBER, 4)}{arrow(508, 212, 508, 110, AMBER, 4)}{t(310, 240, 'só álgebra', { b: true, c: AMBER })}{t(126, 168, 'Laplace', { a: 'start', c: INK2 })}{t(494, 168, 'inversa', { a: 'end', c: INK2 })}
  </>),
  'Uma tabela pronta': solo('Tabela com três linhas. No tempo: 1, t e e elevado a at. Em s: 1 sobre s, 1 sobre s ao quadrado e 1 sobre s menos a', <>
    {t(160, 34, 'no tempo', { b: true, c: ACC })}{t(460, 34, 'em s', { b: true, c: AMBER })}
    {([['1', 's', 40], ['t', 's²', 46], ['e', 's − a', 84]] as const).map(([f, d, w], i) => <g key={f}>{r(40, 48 + i * 92, 240, 80, { r: 10, f: SEL, c: ACC })}{r(340, 48 + i * 92, 240, 80, { r: 10, f: MARK, c: AMBER })}
      {i === 2 ? <text x={160} y={98 + i * 92} fontSize={30} fontWeight={600} textAnchor="middle" fill={INK}>e<tspan dy={-12} fontSize={22}>at</tspan></text> : t(160, 98 + i * 92, f, { b: true, s: 30 })}{frac(460, 88 + i * 92, '1', d, w, INK, 24)}{arrow(310, 88 + i * 92, 332, 88 + i * 92)}{arrow(310, 88 + i * 92, 288, 88 + i * 92)}</g>)}
  </>),
  'A área embaixo da curva': duo('Com s igual a 1, a área pintada embaixo da curva vale 1. Com s igual a 3, a curva cai mais rápido, e a área vale um terço', ...([1, 3].map((s) =>
    side(`s = ${s}`, <>{under(area, (x) => exp(-s * x), s === 1 ? SEL : MARK)}{axes(area, 'tempo')}{curve(area, (x) => exp(-s * x), { c: s === 1 ? ACC : AMBER })}{t(170, 100, s === 1 ? 'área = 1' : 'área = 1/3', { b: true, s: 25, c: s === 1 ? ACC : AMBER })}</>)) as [ReturnType<typeof side>, ReturnType<typeof side>])),
  'Um polo, uma exponencial': duo('Polo em −2, à esquerda: a curva some. Polo em +0,5, à direita: a curva cresce',
    good('Polo em −2', <>{axes(flatPlane(30))}{pole(flatPlane(30), -2, 0, OK)}{t(px(flatPlane(30), -2), 96, '−2', { b: true })}{axes(below, 'tempo')}{curve(below, (x) => 4 * exp(-2 * x), { c: OK })}{t(150, 308, 'some', { b: true, c: OK })}</>),
    bad('Polo em +0,5', <>{axes(flatPlane(30))}{pole(flatPlane(30), 0.5, 0, BAD)}{t(px(flatPlane(30), 0.6), 96, '0,5', { b: true })}{axes(below, 'tempo')}{curve(below, (x) => exp(0.5 * x), { c: BAD })}{t(150, 308, 'cresce', { b: true, c: BAD })}</>)),
  'Uma fração vira duas': solo('Uma fração com dois fatores embaixo é igual a duas frações menores, uma para cada fator', <>
    {r(14, 84, 236, 140, { r: 14, f: SEL, c: ACC, w: 3 })}{frac(132, 150, '1', '(s + 1)(s + 4)', 200)}{t(276, 160, '=', { s: 34 })}
    {r(300, 84, 134, 140, { r: 14, f: OKBG, c: OK, w: 3 })}{frac(367, 150, '1/3', 's + 1', 88)}{t(456, 160, '−', { s: 34 })}{r(476, 84, 134, 140, { r: 14, f: MARK, c: AMBER, w: 3 })}{frac(543, 150, '1/3', 's + 4', 88)}
    {t(132, 266, 'dois fatores juntos', { c: INK2 })}{t(455, 266, 'um fator em cada', { b: true, c: OK })}
  </>),
  'Cobrir e substituir': solo('Na fração, o fator s mais 1 está coberto. No resto entra s igual a −1. O resultado é um terço', <>
    {t(174, 116, '1', { b: true, s: 28 })}{p('M44 134h260', { w: 2.5 })}{r(50, 148, 118, 52, { r: 10, f: AMBER })}{t(109, 182, 'coberto', { b: true, c: 'var(--bg)' })}{t(238, 182, '(s + 4)', { b: true, s: 28 })}
    {t(109, 236, 's + 1', { c: AMBER, b: true })}{t(109, 264, 'zera em −1', { c: INK2 })}
    {arrow(318, 134, 372, 134)}{t(345, 112, 's = −1', { b: true, c: AMBER, s: 21 })}{frac(440, 134, '1', '−1 + 4', 100, INK, 28)}{t(512, 144, '=', { s: 32 })}{r(532, 84, 78, 102, { r: 12, f: OKBG, c: OK, w: 3 })}{frac(571, 130, '1', '3', 40, OK, 28)}
  </>),
  'Pedaços que se somam': solo('Uma curva positiva que cai devagar, mais uma negativa que some depressa, dá uma curva que sai do zero, sobe e volta', <>
    {([[(x: number) => exp(-x) / 3, OK, 'polo −1', 20], [(x: number) => -exp(-4 * x) / 3, AMBER, 'polo −4', 232], [(x: number) => (exp(-x) - exp(-4 * x)) / 3, ACC, 'a resposta', 444]] as const).map(([f, c, n, x]) => <g key={n}>{axes(piece(x))}{curve(piece(x), f, { c })}{t(x + 80, 272, n, { b: true, c })}</g>)}
    {t(207, 164, '+', { s: 34 })}{t(419, 164, '=', { s: 34 })}
  </>),
  'Conferir as pontas': solo('Curva que sai de zero e para em um quarto. Os dois extremos estão marcados', (() => {
    const a: Area = { x: 60, y: 40, w: 520, h: 210, xs: [0, 6], ys: [0, 0.32] }
    return <>{axes(a, 'tempo', 'x')}{hline(60, 580, py(a, 0.25))}{curve(a, answer)}{dot(a, 0, 0, OK, 11)}{dot(a, 5.8, answer(5.8), OK, 11)}{t(84, 292, 'começa em 0?', { a: 'start', b: true, c: OK })}{t(580, py(a, 0.25) + 44, 'para em 1/4?', { a: 'end', b: true, c: OK })}</>
  })()),
} satisfies Drawings
