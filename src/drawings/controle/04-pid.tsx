import type { ReactNode } from 'react'
import { arc, axes, block, curve, dot, pole, px, py, sum, type Area } from '../graficos'
import { ACC, AMBER, arrow, BAD, BG, duo, INK, INK2, MARK, MUTE, o, OK, OKBG, p, PANEL, r, SEL, side, solo, t, type Drawings } from '../kit'

const wide = (xs: [number, number], ys: [number, number], more: Partial<Area> = {}): Area => ({ x: 30, y: 30, w: 560, h: 240, xs, ys, ...more })
const flat = (a: Area, y: number, c = MUTE, d = '8 7') => p(`M${a.x} ${py(a, y)}H${a.x + a.w}`, { c, w: 2.5, d })
const down = (a: Area, x: number, from: number, to: number, c = AMBER) => p(`M${px(a, x)} ${py(a, from)}V${py(a, to)}`, { c, w: 3, d: '7 6' })
/** Seta dos dois lados, para medir. */
const gap = (x1: number, y1: number, x2: number, y2: number, c = AMBER) => <g>{arrow(x1, y1, x2, y2, c)}{arrow(x2, y2, x1, y1, c)}</g>
/** Área entre a curva e o eixo. */
const fill = (a: Area, f: (x: number) => number, from: number, to: number, c: string) => <path d={`M${px(a, from)} ${py(a, 0)}${Array.from({ length: 61 }, (_, i) => from + ((to - from) * i) / 60).map((x) => `L${px(a, x).toFixed(1)} ${py(a, f(x)).toFixed(1)}`).join('')}L${px(a, to)} ${py(a, 0)}z`} fill={c} />
const line = (x: number, y: number, text: string, c: string, d?: string) => <g>{p(`M${x} ${y - 7}h34`, { c, w: 4, d })}{t(x + 44, y, text, { a: 'start', c })}</g>

/** Resposta ao degrau de segunda ordem com fator z e frequência w. */
const second = (z: number, w: number, end = 1) => { const d = w * Math.sqrt(1 - z * z); return (x: number) => end * (1 - Math.exp(-z * w * x) * (Math.cos(d * x) + ((z * w) / d) * Math.sin(d * x))) }
/** Soma de parcelas a·e^(sx)·cos(wx + f): a resposta exata de uma malha, já em frações parciais. */
const terms = (list: number[][]) => (x: number) => list.reduce((y, [a, s, w, f]) => y + a * Math.exp(s * x) * Math.cos(w * x + f), 0)
/** Malha fechada de 1/(s² + 5s + 4) com ganho proporcional 1, 10 e 100. */
const P1 = terms([[0.2, 0, 0, 0], [-0.3236, -1.382, 0, 0], [0.1236, -3.618, 0, 0]])
const P10 = terms([[0.7143, 0, 0, 0], [0.96, -2.5, 2.7839, 2.4099]])
const P100 = terms([[0.9615, 0, 0, 0], [0.9918, -2.5, 9.8869, 2.8939]])
/** A mesma planta só com ganho integral 2 e 12. */
const I2 = terms([[1, 0, 0, 0], [1.3909, -0.4236, 0.5497, 2.3386], [-0.0339, -4.1528, 0, 0]])
const I12 = terms([[1, 0, 0, 0], [0.9802, -0.1537, 1.5917, 2.708], [-0.1105, -4.6925, 0, 0]])
/** A mesma planta com P = 20 e I = 60, sem D e com D = 4. */
const D0 = terms([[1, 0, 0, 0], [0.0708, -3.2708, 0, 0], [1.0835, -0.8646, 4.1948, 2.9883]])
const D4 = terms([[1, 0, 0, 0], [0.6357, -1.1184, 2.7606, -2.7896], [-0.4033, -6.7631, 0, 0]])
/** A planta da aula, 1/(s(s + 2)(s + 5)), com ganho 30, 70 (o crítico) e 85. */
const K30 = terms([[1, 0, 0, 0], [1.022, -0.4164, 2.1659, 2.5915], [-0.1288, -6.1673, 0, 0]])
const K70 = terms([[1, 0, 0, 0], [0.9113, 0, 3.1623, 2.7173], [-0.1695, -7, 0, 0]])
const K85 = terms([[1, 0, 0, 0], [0.8924, 0.1202, 3.4242, 2.7412], [-0.1781, -7.2403, 0, 0]])

const small = (x: number): Area => ({ x, y: 56, w: 160, h: 180, xs: [0, 4], ys: [0, 1.2] })
const first = wide([0, 5], [0, 1.15])
const band = wide([0, 14], [0, 1.65])
const ring = second(0.2, 1.4)
/** Última vez que a resposta está fora da faixa de 10%. */
const settled = Array.from({ length: 1401 }, (_, i) => i / 100).filter((x) => Math.abs(ring(x) - 1) > 0.1).pop()!
const over = wide([0, 8], [0, 1.6])
const bump = second(0.3, 2), bumpAt = Math.PI / (2 * Math.sqrt(1 - 0.09))
const shape = wide([-1.5, 1.5], [-50, 60], { x: 40, y: 20, w: 540, h: 250 })

/** Malha aberta K/(s(s + 2)(s + 5)) na frequência w. */
const open = (k: number) => (w: number): [number, number] => { const a = -7 * w * w, b = w * (10 - w * w), n = a * a + b * b; return [(k * a) / n, (-k * b) / n] }
const plot = (a: Area, f: (w: number) => [number, number], c = ACC) => {
  const d = Array.from({ length: 500 }, (_, i) => f(0.3 + i * 0.03)).filter(([x, y]) => x >= a.xs[0] && x <= a.xs[1] && y >= a.ys[0] && y <= a.ys[1])
  return p(`M${d.map(([x, y]) => `${px(a, x).toFixed(1)} ${py(a, y).toFixed(1)}`).join('L')}`, { c, w: 4 })
}
const zoom: Area = { x: 24, y: 40, w: 252, h: 220, xs: [-1.5, 0.3], ys: [-1.2714, 0.3] }
const grown = (k: number, c: string, note: string): ReactNode => <>{axes(zoom)}{plot(zoom, open(k), c)}{pole(zoom, -1, 0, INK)}{t(px(zoom, -1), 62, '−1', { b: true })}{k < 70 && dot(zoom, -k / 70, 0, c, 8)}{t(150, 312, note, { b: true, c })}</>
/** Com K = 15: a frequência em que o módulo vale 1 e o ângulo que falta para −180°. */
const cut = (() => { let lo = 0.1, hi = 10; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (Math.hypot(...open(15)(m)) > 1) lo = m; else hi = m } return lo })()
const at = open(15)(cut), margin = (Math.atan2(-at[1], -at[0]) * 180) / Math.PI
const unit: Area = { x: 40, y: 20, w: 290, h: 290, xs: [-1.25, 1.25], ys: [-1.25, 1.25] }

const stop = wide([0, 4], [0, 1.2], { w: 540 })
const late = wide([0, 5], [0, 5], { w: 540, h: 250, y: 20 })
const error = wide([0, 6], [0, 1.1], { h: 230 }), err = (x: number) => Math.exp(-0.35 * x)
const gains = wide([0, 4], [0, 1.5], { w: 440 })
const slow = wide([0, 16], [0, 1.8], { w: 550, h: 220 })
const calm = wide([0, 5], [0, 1.7], { w: 550, h: 220 })
const ess = wide([0, 9], [0, 1.15], { h: 210 }), S = (x: number) => 1 - Math.exp(-x) * (1 + x + (x * x) / 2), slope = 2 * Math.exp(-2), L = 2 - S(2) / slope
const trio = (x: number): Area => ({ x, y: 40, w: 170, h: 200, xs: [0, 6], ys: [-1, 3] })
const osc = wide([0, 8], [0, 2.4], { h: 220, y: 50 })
const cell = (x: number, y: number, text: string, c: string, f: string) => <g>{r(x, y, 200, 62, { r: 10, f, c, w: 2.5 })}{t(x + 100, y + 40, text, { b: true, c, s: 24 })}</g>

export default {
  'Impulso, degrau e rampa': solo('Três entradas: uma pancada curta, um pedido que sobe de uma vez e um pedido que sobe em linha reta', <>
    {[20, 226, 432].map((x, i) => <g key={x}>{axes(small(x))}{t(x + 80, 288, ['impulso', 'degrau', 'rampa'][i], { b: true })}</g>)}
    {arrow(px(small(20), 1), py(small(20), 0), px(small(20), 1), 66, ACC, 5)}
    {p(`M226 236H${px(small(226), 1)}V${py(small(226), 0.9)}H380`, { c: ACC, w: 5 })}
    {p(`M432 236H${px(small(432), 1)}L586 ${py(small(432), 1.08)}`, { c: ACC, w: 5 })}
  </>),
  'Sessenta e três por cento': solo('Uma curva sobe rápido e depois devagar até o valor final. Em uma constante de tempo ela está em 63% do caminho', <>
    {axes(first)}{flat(first, 1)}{curve(first, (x) => 1 - Math.exp(-x))}
    {p(`M30 ${py(first, 0.632)}H${px(first, 1)}V${py(first, 0)}`, { c: AMBER, w: 3, d: '7 6' })}{dot(first, 1, 0.632, AMBER, 10)}
    {t(px(first, 1) + 20, py(first, 0.632) + 22, '63%', { a: 'start', b: true, c: AMBER, s: 26 })}{t(px(first, 1), 302, 'τ', { b: true, c: AMBER, s: 28 })}
    {t(590, 48, 'valor final', { a: 'end', c: INK2 })}{t(590, 302, 'tempo', { a: 'end', c: INK2 })}
  </>),
  'Entrar na faixa e ficar': solo('Uma resposta que oscila em volta do valor final. Uma linha marca o momento em que ela entra na faixa e não sai mais', <>
    {r(30, py(band, 1.1), 560, py(band, 0.9) - py(band, 1.1), { r: 0, f: OKBG })}{axes(band)}{curve(band, ring)}
    {down(band, settled, 1.35, 0)}{t(px(band, settled), 302, 'acomodou', { b: true, c: AMBER })}{t(590, 58, 'faixa em volta do final', { a: 'end', b: true, c: OK })}
  </>),
  'Passar do ponto': solo('A resposta sobe além do valor final antes de se acalmar. Uma seta mede quanto ela passou', <>
    {axes(over)}{flat(over, 1)}{curve(over, bump)}
    {gap(px(over, bumpAt), py(over, 1), px(over, bumpAt), py(over, bump(bumpAt)))}{t(px(over, bumpAt) + 62, py(over, 1.3), 'sobressinal', { a: 'start', b: true, c: AMBER })}
    {t(590, py(over, 1) + 36, 'valor final', { a: 'end', c: INK2 })}{t(590, 302, 'tempo', { a: 'end', c: INK2 })}
  </>),
  'Onde cada um entra': solo('Diagrama de uma malha. O pedido entra à esquerda. O distúrbio soma na saída da planta. O ruído soma no caminho de volta, na medida', <>
    {t(44, 96, 'pedido')}{arrow(10, 120, 82, 120)}{sum(100, 120)}{arrow(116, 120, 146, 120)}{block(148, 86, 86, 68, 'K')}{arrow(234, 120, 270, 120)}{block(272, 86, 86, 68, 'G')}{arrow(358, 120, 404, 120)}{sum(422, 120)}{arrow(438, 120, 606, 120)}{t(574, 96, 'saída')}
    {p('M540 120V252H342', { c: INK2, w: 3 })}{arrow(352, 252, 340, 252)}{sum(322, 252)}{p('M306 252H100V150', { c: INK2, w: 3 })}{arrow(100, 160, 100, 138)}{t(78, 156, '−', { b: true, s: 26 })}
    {arrow(422, 28, 422, 102, AMBER, 5)}{t(440, 48, 'distúrbio', { a: 'start', b: true, c: AMBER })}
    {arrow(322, 324, 322, 270, BAD, 5)}{t(342, 312, 'ruído', { a: 'start', b: true, c: BAD })}{t(200, 236, 'medida', { c: INK2 })}
  </>),
  'A cara da malha aberta': solo('Módulo por frequência. A curva passa acima de uma zona proibida na esquerda e abaixo de outra na direita', <>
    {r(40, 130, 172, 140, { r: 0, f: MARK })}{r(424, 20, 156, 112, { r: 0, f: MARK })}
    {p('M40 20V270H580', { c: MUTE, w: 2 })}{flat(shape, 0)}{t(292, py(shape, 0) + 28, '0 dB', { c: INK2 })}
    {curve(shape, (u) => { const w = 10 ** u; return 20 * Math.log10(10 / (w * Math.sqrt(1 + w * w))) })}
    {t(126, 214, 'passe acima', { c: AMBER, b: true })}{t(502, 84, 'passe abaixo', { c: AMBER, b: true })}
    {t(44, 304, 'lenta', { a: 'start' })}{t(310, 304, 'frequência', { c: INK2 })}{t(580, 304, 'rápida', { a: 'end' })}
  </>),
  'Quanto o ganho pode crescer': duo('Curva de Nyquist perto do ponto −1. Antes, ela cruza o eixo em −0,5. Com o dobro do ganho, passa em cima do −1',
    side('Ganho de agora', grown(35, ACC, 'cruza em −0,5')), side('O dobro do ganho', grown(70, AMBER, 'encosta no −1'))),
  'O ângulo que falta': solo('Um círculo de raio 1 e a curva da malha aberta. O arco entre o ponto −1 e o cruzamento é a margem de fase', <>
    {axes(unit)}{o(185, 165, 116, { c: MUTE, w: 2.5, d: '6 6' })}{plot(unit, open(15))}
    {p(`M185 165L${px(unit, at[0])} ${py(unit, at[1])}`, { c: AMBER, w: 3 })}{arc(185, 165, 116, 180, 180 + margin, AMBER, 8)}{dot(unit, at[0], at[1], AMBER, 9)}{pole(unit, -1, 0, INK)}{t(44, 150, '−1', { b: true })}
    {p('M372 112h34', { c: AMBER, w: 8 })}{t(418, 120, 'margem de fase', { a: 'start', b: true, c: AMBER })}
    {p('M372 172h34', { c: ACC, w: 4 })}{t(418, 180, 'malha aberta', { a: 'start', c: ACC })}
    {p('M372 232h34', { c: MUTE, w: 2.5, d: '6 6' })}{t(418, 240, 'módulo 1', { a: 'start', c: INK2 })}
  </>),
  'Parou antes do pedido': solo('O pedido é 1. A saída sobe e fica em 0,5. A distância entre os dois é o erro em regime', <>
    {axes(stop)}{flat(stop, 1, INK2)}{curve(stop, second(2.5 / Math.sqrt(8), Math.sqrt(8), 0.5))}{gap(px(stop, 3.3), py(stop, 0.5), px(stop, 3.3), py(stop, 1))}
    {t(px(stop, 3.3) - 20, py(stop, 0.72), 'erro', { a: 'end', b: true, c: AMBER, s: 26 })}{t(44, 56, 'pedido', { a: 'start', c: INK2 })}{t(px(stop, 2), py(stop, 0.5) + 36, 'saída', { b: true, c: ACC })}{t(578, 302, 'tempo', { a: 'end', c: INK2 })}
  </>),
  'Contar os s de baixo': solo('Uma fração com 10 em cima e s vezes s mais 2 embaixo. O s sozinho está marcado e conta. O s mais 2 não conta', <>
    {t(300, 82, '10', { s: 48 })}{p('M180 108H440', { c: INK, w: 4 })}
    {r(194, 126, 62, 74, { r: 12, f: SEL, c: ACC, w: 4 })}{t(225, 176, 's', { s: 48, b: true, c: ACC })}{t(352, 176, '(s + 2)', { s: 46, c: MUTE })}
    {arrow(214, 206, 170, 252, ACC)}{t(150, 284, 'conta: tipo 1', { b: true, c: ACC })}{arrow(362, 200, 420, 252, MUTE)}{t(440, 284, 'não conta', { c: INK2 })}
  </>),
  'A tabela dos erros': solo('Tabela. Tipo 0: degrau deixa erro fixo e rampa, erro que cresce. Tipo 1: degrau dá zero e rampa, erro fixo. Tipo 2: os dois dão zero', <>
    {t(270, 44, 'degrau', { b: true, c: INK2 })}{t(494, 44, 'rampa', { b: true, c: INK2 })}
    {['tipo 0', 'tipo 1', 'tipo 2'].map((name, i) => <g key={name}>{t(82, 106 + i * 84, name, { b: true, s: 24 })}</g>)}
    {cell(170, 66, 'fixo', AMBER, MARK)}{cell(394, 66, 'cresce', BAD, BG)}{cell(170, 150, 'zero', OK, OKBG)}{cell(394, 150, 'fixo', AMBER, MARK)}{cell(170, 234, 'zero', OK, OKBG)}{cell(394, 234, 'zero', OK, OKBG)}
  </>),
  'Atrás da rampa': solo('O pedido sobe em linha reta. A saída sobe com a mesma inclinação, sempre um pouco abaixo', <>
    {axes(late)}{curve(late, (x) => x, { c: INK2, d: '9 8' })}{curve(late, (x) => x - 1 + Math.exp(-x) * Math.cos(x))}
    {gap(px(late, 3.6), py(late, 3.6), px(late, 3.6), py(late, 2.6))}{t(px(late, 3.6) + 18, py(late, 2.35), 'erro fixo', { a: 'start', b: true, c: AMBER })}
    {line(60, 60, 'pedido', INK2, '9 8')}{line(60, 96, 'saída', ACC)}{t(578, 304, 'tempo', { a: 'end', c: INK2 })}
  </>),
  'Agora, antes e o ritmo': solo('Uma curva de erro que cai. A altura no instante de agora é o P, a área que já passou é o I e a inclinação é o D', <>
    {fill(error, err, 0, 2.6, OKBG)}{axes(error)}{curve(error, err, { c: INK2, to: 2.6 })}{curve(error, err, { c: MUTE, from: 2.6, d: '9 8', w: 3 })}
    {p(`M${px(error, 2.6)} ${py(error, 0)}V${py(error, err(2.6))}`, { c: ACC, w: 7 })}
    {curve(error, (x) => err(2.6) * (1 - 0.35 * (x - 2.6)), { c: AMBER, from: 1.3, to: 4.2 })}{dot(error, 2.6, err(2.6), ACC, 9)}
    {t(150, 206, 'I', { b: true, s: 40, c: OK })}{t(px(error, 2.6) + 18, 232, 'P', { a: 'start', b: true, s: 40, c: ACC })}{t(px(error, 3.5), 158, 'D', { b: true, s: 40, c: AMBER })}
    {t(px(error, 2.6), 298, 'agora', { b: true })}{t(130, 298, 'já passou', { c: INK2 })}{t(590, 298, 'tempo', { a: 'end', c: INK2 })}
  </>),
  'Mais proporcional': solo('Três respostas ao mesmo pedido. Com ganho 1 a saída para em 0,2. Com 10, em 0,71. Com 100, em 0,96, depois de passar do pedido', <>
    {axes(gains)}{flat(gains, 1, INK2)}{curve(gains, P1, { c: MUTE })}{curve(gains, P10, { c: AMBER })}{curve(gains, P100)}
    {t(484, py(gains, 1) - 14, 'pedido', { a: 'start', c: INK2 })}{t(484, py(gains, 0.96) + 18, 'P = 100', { a: 'start', b: true, c: ACC })}{t(484, py(gains, 0.714) + 12, 'P = 10', { a: 'start', b: true, c: AMBER })}{t(484, py(gains, 0.2) + 8, 'P = 1', { a: 'start', b: true, c: INK2 })}
    {t(470, 302, 'tempo', { a: 'end', c: INK2 })}
  </>),
  'Mais integral': solo('Duas respostas que chegam ao pedido. A de ganho integral 2 é lenta e calma. A de ganho 12 é rápida e balança muito', <>
    {axes(slow)}{flat(slow, 1, INK2)}{curve(slow, I12, { c: AMBER, w: 3.5 })}{curve(slow, I2)}
    {line(110, 306, 'I = 2', ACC)}{line(270, 306, 'I = 12', AMBER)}{t(584, 306, 'tempo', { a: 'end', c: INK2 })}
  </>),
  'Mais derivativa': solo('Duas respostas da mesma malha. Sem derivativa, ela balança várias vezes. Com derivativa, passa pouco e se acalma', <>
    {axes(calm)}{flat(calm, 1, INK2)}{curve(calm, D0, { c: AMBER, w: 3.5 })}{curve(calm, D4)}
    {line(90, 306, 'sem D', AMBER)}{line(270, 306, 'com D', ACC)}{t(584, 306, 'tempo', { a: 'end', c: INK2 })}
  </>),
  'A reta que encosta na curva': solo('Uma curva em S e a reta tangente no trecho mais íngreme. L vai do início até a reta sair do zero. Tau vai daí até a reta chegar ao valor final', <>
    {axes(ess)}{flat(ess, 1)}{curve(ess, S)}{p(`M${px(ess, L)} ${py(ess, 0)}L${px(ess, L + 1 / slope)} ${py(ess, 1)}V${py(ess, 0)}`, { c: AMBER, w: 3, d: '8 6' })}
    {gap(30, 268, px(ess, L), 268, BAD)}{gap(px(ess, L), 268, px(ess, L + 1 / slope), 268)}
    {t((30 + px(ess, L)) / 2, 306, 'L', { b: true, c: BAD, s: 28 })}{t(px(ess, L + 0.5 / slope), 306, 'τ', { b: true, c: AMBER, s: 28 })}{t(590, 50, 'valor final', { a: 'end', c: INK2 })}
  </>),
  'Procurar o ganho crítico': solo('Três respostas. Com ganho 30 a onda some. Com 70 ela se mantém. Com 85 ela cresce', <>
    {([[20, K30, INK2, '30: some'], [225, K70, OK, '70: mantém'], [430, K85, BAD, '85: cresce']] as const).map(([x, f, c, name]) => <g key={name}>{axes(trio(x))}{curve(trio(x), f, { c })}{t(x + 85, 292, name, { b: true, c })}</g>)}
  </>),
  'De topo a topo': solo('Uma onda que não some. Uma seta liga um topo ao seguinte: é o período crítico', <>
    {axes(osc)}{curve(osc, K70)}
    {p(`M${px(osc, 3.115)} ${py(osc, 1.9)}V40M${px(osc, 5.102)} ${py(osc, 1.9)}V40`, { c: AMBER, w: 2.5, d: '6 5' })}{gap(px(osc, 3.115), 46, px(osc, 5.102), 46)}{t(px(osc, 4.108), 32, 'Pcr', { b: true, c: AMBER, s: 26 })}
    {t(590, 304, 'tempo', { a: 'end', c: INK2 })}
  </>),
  'Dois números viram três': solo('Kcr vezes 0,6 dá Kp. Pcr dividido por 2 dá Ti. Pcr dividido por 8 dá Td', <>
    {r(24, 34, 150, 76, { r: 14, f: SEL, c: ACC, w: 3 })}{t(99, 82, 'Kcr', { b: true, s: 30, c: ACC })}{r(24, 178, 150, 76, { r: 14, f: MARK, c: AMBER, w: 3 })}{t(99, 226, 'Pcr', { b: true, s: 30, c: AMBER })}
    {arrow(180, 72, 438, 72, ACC)}{t(309, 58, '× 0,6', { b: true })}{arrow(180, 206, 438, 172, AMBER)}{t(309, 170, '÷ 2', { b: true })}{arrow(180, 230, 438, 266, AMBER)}{t(309, 284, '÷ 8', { b: true })}
    {([['Kp', 34, ACC], ['Ti', 134, AMBER], ['Td', 234, AMBER]] as const).map(([n, y, c]) => <g key={n}>{r(446, y, 150, 76, { r: 14, f: PANEL, c, w: 3 })}{t(521, y + 48, n, { b: true, s: 30 })}</g>)}
  </>),
} satisfies Drawings
