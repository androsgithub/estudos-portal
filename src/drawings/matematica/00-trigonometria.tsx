import { Bot, Car, Crosshair, Plug, ShowerHead, Sun } from 'lucide-react'
import type { ReactNode } from 'react'
import { arc, around, axes, curve, dot, px, py, type Area } from '../graficos'
import { ACC, AMBER, arrow, bad, BAD, BG, cross, duo, good, ico, INK, INK2, LINE, list, MARK, MUTE, o, OK, OKBG, p, PANEL, r, SEL, side, solo, STRONG, t, type Drawings } from '../kit'

// O código de cores do módulo: cosseno (lado) em ACC, seno (altura) em AMBER, ângulo em INK2.

const COS37 = 36.87
/** Círculo com os dois eixos. */
const ring = (cx: number, cy: number, R: number) => <g>{p(`M${cx - R - 14} ${cy}H${cx + R + 14}M${cx} ${cy - R - 14}V${cy + R + 14}`, { c: MUTE, w: 2 })}{o(cx, cy, R, { c: STRONG, w: 3 })}</g>
/** Giro com seta na ponta, em graus. Se os raios forem diferentes, vira espiral. */
const turn = (cx: number, cy: number, r1: number, to: number, r2 = r1, c = INK2, from = 0) => {
  const n = Math.max(8, Math.ceil(Math.abs(to - from) / 6))
  const at = (i: number) => around(cx, cy, r1 + ((r2 - r1) * i) / n, from + ((to - from) * i) / n)
  const [x, y] = at(n), heading = Math.atan2(y - at(n - 1)[1], x - at(n - 1)[0])
  const tip = (d: number) => `${x - 12 * Math.cos(heading + d)} ${y - 12 * Math.sin(heading + d)}`
  return p(`M${Array.from({ length: n + 1 }, (_, i) => at(i).map((v) => v.toFixed(1)).join(' ')).join('L')}M${tip(0.55)}L${x} ${y}L${tip(-0.55)}`, { c, w: 3 })
}
const spot = (x: number, y: number, c = INK, radius = 9) => o(x, y, radius, { f: c, c: BG, w: 2.5 })
const arm = (cx: number, cy: number, R: number, a: number, c = INK) => { const [x, y] = around(cx, cy, R, a); return <g>{p(`M${cx} ${cy}L${x} ${y}`, { c, w: 4 })}{spot(x, y, c)}</g> }
/** O ponto no círculo com as duas medidas: o lado e a altura. */
const legs = (cx: number, cy: number, R: number, a: number) => { const [x, y] = around(cx, cy, R, a); return <g>{p(`M${cx} ${cy}H${x}`, { c: ACC, w: 6 })}{p(`M${x} ${cy}V${y}`, { c: AMBER, w: 6 })}{arm(cx, cy, R, a)}</g> }
/** Triângulo com o canto reto à direita: base, altura e lado inclinado. */
const tri = (x: number, y: number, w: number, h: number) => <g>
  {p(`M${x + w - 16} ${y}v-16h16`, { c: MUTE, w: 2 })}{p(`M${x} ${y}H${x + w}`, { c: ACC, w: 6 })}{p(`M${x + w} ${y}V${y - h}`, { c: AMBER, w: 6 })}{p(`M${x} ${y}L${x + w} ${y - h}`, { c: INK, w: 4.5 })}
</g>
/** Medida com uma barra em cada ponta. */
const span = (x1: number, y1: number, x2: number, y2: number, c = INK2) => { const v = x1 === x2; return p(`M${x1} ${y1}L${x2} ${y2}M${x1 - (v ? 7 : 0)} ${y1 - (v ? 0 : 7)}${v ? 'h' : 'v'}14M${x2 - (v ? 7 : 0)} ${y2 - (v ? 0 : 7)}${v ? 'h' : 'v'}14`, { c, w: 3 }) }
const in2 = (text: string, c: string) => <tspan fill={c} fontWeight={600}>{text}</tspan>
/** Quadrado de n por n quadradinhos. (ux, uy) e (vx, vy) são os lados de um quadradinho. */
const cells = (x: number, y: number, n: number, [ux, uy]: number[], [vx, vy]: number[], c: string, f: string) => <g>
  {p(`M${x} ${y}l${n * ux} ${n * uy}l${n * vx} ${n * vy}l${-n * ux} ${-n * uy}z`, { c, f, w: 4 })}
  {list(n - 1, (i) => p(`M${x + (i + 1) * ux} ${y + (i + 1) * uy}l${n * vx} ${n * vy}M${x + (i + 1) * vx} ${y + (i + 1) * vy}l${n * ux} ${n * uy}`, { c, w: 1.5 }))}
</g>
const sine = (a: Area, height: number, period: number, delay = 0, look = {}) => curve(a, (x) => height * Math.sin((2 * Math.PI * (x - delay)) / period), { c: AMBER, ...look })
const card = (x: number, name: string, over: ReactNode, under: ReactNode) => <g>{r(x, 60, 186, 210, { r: 16, c: STRONG })}{t(x + 93, 104, name, { b: true })}{t(x + 93, 168, over, { s: 30 })}{p(`M${x + 43} 184h100`, { c: INK, w: 3 })}{t(x + 93, 222, under, { s: 30 })}</g>

const three: Area = { x: 60, y: 45, w: 400, h: 240, xs: [0, 8], ys: [-3, 3] }
const wave: Area = { x: 250, y: 80, w: 340, h: 170, xs: [0, 360], ys: [-1, 1] }
const slow: Area = { x: 30, y: 50, w: 236, h: 170, xs: [0, 2], ys: [-1, 1] }
const home: Area = { x: 190, y: 80, w: 400, h: 150, xs: [0, 6], ys: [-1, 1] }
const late: Area = { x: 50, y: 66, w: 520, h: 190, xs: [0, 5], ys: [-1, 1] }
const water: Area = { x: 190, y: 40, w: 400, h: 220, xs: [0, 10], ys: [-1, 1] }
const above: Area = { x: 60, y: 24, w: 420, h: 110, xs: [0, 2 * Math.PI], ys: [-1, 1] }
const below: Area = { x: 60, y: 204, w: 420, h: 100, xs: [0, 2 * Math.PI], ys: [-1, 1] }
const THIRTY = (30 * 180) / Math.PI

export default {
  'Quatro quartos de volta': solo('Quatro círculos. Em 90 graus, o ponteiro aponta para cima. Em 180, para a esquerda. Em 270, para baixo. Em 360, de novo para a direita', <>
    {[90, 180, 270, 360].map((a, i) => { const cx = 85 + i * 150; return <g key={a}>{ring(cx, 140, 56)}{turn(cx, 140, 28, a === 360 ? 350 : a)}{arm(cx, 140, 56, a)}{t(cx, 262, `${a}°`, { b: true, s: 27 })}</g> })}
  </>),
  'Braço curto, braço comprido': duo('Dois ponteiros giraram 60 graus. O comprido andou um arco maior, mas o ângulo marcado é igual',
    ...([112, 210].map((R) => side(R < 200 ? 'Braço curto' : 'Braço comprido', <>
      {p(`M60 262H${60 + R + 14}`, { c: MUTE, w: 2 })}{arc(60, 262, R, 0, 60, STRONG, 7)}{arm(60, 262, R, 60)}{turn(60, 262, 44, 60)}{t(118, 236, '60°', { b: true, c: INK2 })}
    </>)) as [ReturnType<typeof side>, ReturnType<typeof side>])),
  'Contra e a favor do relógio': duo('À esquerda, o ponteiro gira contra o relógio e aponta para cima. À direita, gira a favor do relógio e aponta para baixo',
    ...([90, -90].map((a) => side(a > 0 ? '90°' : '−90°', <>{ring(150, 142, 100)}{spot(250, 142, MUTE, 7)}{turn(150, 142, 54, a)}{arm(150, 142, 100, a)}{t(150, 300, a > 0 ? 'contra o relógio' : 'a favor do relógio')}</>)) as [ReturnType<typeof side>, ReturnType<typeof side>])),
  'Mais de uma volta': duo('Em 90 graus, o ponto está no topo. Em 450 graus, ele deu uma volta inteira e parou no mesmo topo',
    side('90°', <>{ring(150, 142, 100)}{turn(150, 142, 54, 90)}{arm(150, 142, 100, 90)}{t(150, 300, 'um quarto de volta')}</>),
    side('450°', <>{ring(150, 142, 100)}{turn(150, 142, 32, 450, 74)}{arm(150, 142, 100, 90)}{t(150, 300, 'uma volta e mais 90°')}</>)),
  'Duas medidas do mesmo ponto': solo('Um ponto no círculo de raio 1, em 37 graus. A medida para o lado, em azul, é 0,8. A medida para cima, em laranja, é 0,6', <>
    {ring(180, 165, 140)}{legs(180, 165, 140, COS37)}{arc(180, 165, 42, 0, COS37)}{t(252, 154, '37°', { c: INK2, b: true })}
    {p('M388 76v52', { c: AMBER, w: 7 })}{t(410, 96, 'seno', { a: 'start', b: true, s: 25, c: AMBER })}{t(410, 128, '0,6 para cima', { a: 'start' })}
    {p('M362 226h40', { c: ACC, w: 7 })}{t(418, 216, 'cosseno', { a: 'start', b: true, s: 25, c: ACC })}{t(418, 248, '0,8 para o lado', { a: 'start' })}
  </>),
  'Só olhando': solo('Círculo de raio 1 com quatro pontos. Em 0 grau, cosseno 1 e seno 0. Em 90, cosseno 0 e seno 1. Em 180, cosseno menos 1 e seno 0. Em 270, cosseno 0 e seno menos 1', <>
    {ring(310, 163, 92)}{[0, 90, 180, 270].map((a) => { const [x, y] = around(310, 163, 92, a); return <g key={a}>{spot(x, y)}</g> })}
    {t(432, 156, '0°', { a: 'start', b: true, c: INK2 })}{t(432, 188, <>{in2('1', ACC)} e {in2('0', AMBER)}</>, { a: 'start', s: 25 })}
    {t(310, 42, <><tspan fill={INK2} fontWeight={600}>90°</tspan><tspan dx={16} fill={ACC} fontWeight={600}>0</tspan> e {in2('1', AMBER)}</>, { s: 25 })}
    {t(188, 156, '180°', { a: 'end', b: true, c: INK2 })}{t(188, 188, <>{in2('−1', ACC)} e {in2('0', AMBER)}</>, { a: 'end', s: 25 })}
    {t(310, 304, <><tspan fill={INK2} fontWeight={600}>270°</tspan><tspan dx={16} fill={ACC} fontWeight={600}>0</tspan> e {in2('−1', AMBER)}</>, { s: 25 })}
    {t(16, 40, 'cosseno', { a: 'start', b: true, c: ACC })}{t(16, 72, 'seno', { a: 'start', b: true, c: AMBER })}
  </>),
  'O sinal vem do lugar': solo('Círculo dividido em quatro partes. No alto à direita, cosseno e seno positivos. No alto à esquerda, só o seno é positivo. Embaixo à esquerda, os dois negativos. Embaixo à direita, só o cosseno é positivo', <>
    {ring(310, 165, 138)}
    {[45, 135, 225, 315].map((a) => { const [x, y] = around(310, 165, 138, a), right = x > 310, up = y < 165, cx = right ? 374 : 246, y0 = up ? 100 : 208; return <g key={a}>{spot(x, y)}{t(cx, y0, `cos ${right ? '+' : '−'}`, { c: ACC, b: true, s: 25 })}{t(cx, y0 + 34, `sen ${up ? '+' : '−'}`, { c: AMBER, b: true, s: 25 })}</g> })}
    {t(150, 173, 'esquerda', { a: 'end', c: INK2 })}{t(470, 173, 'direita', { a: 'start', c: INK2 })}
  </>),
  'A roda-gigante': solo('Uma roda-gigante com o eixo a 12 metros do chão. A altura da cabine é a do eixo mais a parte que ela sobe acima dele, 10 vezes o seno', <>
    {p('M20 286H600', { c: INK2, w: 4 })}{p('M230 154L176 286M230 154L284 286', { c: MUTE, w: 5 })}{o(230, 154, 110, { c: STRONG, w: 4 })}
    {list(8, (i) => { const [x, y] = around(230, 154, 110, 35 + i * 45); return <>{p(`M230 154L${x} ${y}`, { c: LINE, w: 3 })}{r(x - 13, y - 9, 26, 24, { r: 7, f: i ? BG : MARK, c: i ? MUTE : AMBER, w: 3 })}</> })}
    {p('M230 154H412', { c: MUTE, w: 2.5, d: '7 7' })}{p('M336 90H412', { c: MUTE, w: 2.5, d: '7 7' })}{p('M230 154L307 100', { c: INK, w: 4 })}{arc(230, 154, 44, 0, 35)}{t(290, 146, 'θ', { c: INK2, b: true })}{spot(230, 154, INK, 8)}
    {span(412, 154, 412, 90, AMBER)}{t(430, 130, '10 · sen θ', { a: 'start', b: true, c: AMBER })}{span(412, 286, 412, 154)}{t(430, 228, '12 m', { a: 'start', b: true })}
  </>),

  'O mesmo triângulo, maior': duo('Um triângulo dentro do círculo tem lados 0,8, 0,6 e 1. O outro, 5 vezes maior, tem lados 4, 3 e 5. A divisão da altura pelo lado inclinado dá 0,6 nos dois',
    side('No círculo', <>{ring(122, 142, 104)}{legs(122, 142, 104, COS37)}{t(166, 170, '0,8', { b: true, c: ACC })}{t(246, 118, '0,6', { a: 'start', b: true, c: AMBER })}{t(152, 100, '1', { b: true })}{t(150, 308, '0,6 ÷ 1 = 0,6')}</>),
    side('5 vezes maior', <>{tri(18, 226, 240, 180)}{t(138, 260, '4', { b: true, s: 25, c: ACC })}{t(272, 144, '3', { a: 'start', b: true, s: 25, c: AMBER })}{t(122, 124, '5', { b: true, s: 25 })}{t(150, 308, '3 ÷ 5 = 0,6')}</>)),
  'A rampa': solo('Uma rampa de 5 metros sobe com 10 graus. A altura no fim dela é de 0,87 metro', <>
    {p('M10 240H610', { c: MUTE, w: 2.5 })}{tri(30, 240, 473, 83.4)}{arc(30, 240, 118, 0, 10)}{t(190, 233, '10°', { b: true, c: INK2 })}
    <g transform="translate(262 199) rotate(-10)">{r(-34, -54, 68, 50, { r: 6, f: MARK, c: AMBER, w: 3 })}{p('M-34 -29h68M0 -54v50', { c: AMBER, w: 2 })}</g>
    {t(390, 154, '5 m', { b: true, s: 25 })}{t(518, 206, '0,87 m', { a: 'start', b: true, c: AMBER })}{t(310, 292, '5 · sen 10°', { b: true, s: 25, c: AMBER })}
  </>),
  'A escada na parede': solo('Uma escada de 4 metros encostada na parede, a 70 graus do chão. O pé dela fica a 1,37 metro da parede', <>
    {p('M90 284H400', { c: INK2, w: 4 })}{p('M400 14V284', { c: INK2, w: 5 })}{list(14, (i) => p(`M402 ${32 + i * 19}l13-13`, { c: MUTE, w: 2 }))}
    {p('M310 284H398', { c: ACC, w: 7 })}{p('M302 281L389 42M318 287L405 48', { c: INK, w: 4 })}{list(9, (i) => { const k = (i + 1) / 10; return p(`M${302 + 87 * k} ${281 - 239 * k}l16 6`, { c: INK, w: 3.5 }) })}
    {arc(310, 284, 42, 0, 70)}{t(376, 268, '70°', { b: true, c: INK2 })}{t(322, 150, '4 m', { a: 'end', b: true, s: 25 })}
    {t(354, 320, '4 · cos 70° ≈ 1,37 m', { b: true, s: 24, c: ACC })}
  </>),
  'A sombra': solo('Uma vara de 1 metro faz 2 metros de sombra. Ao lado, uma árvore de 3 metros faz 6 metros de sombra. O raio de sol chega no mesmo ângulo nos dois', <>
    {ico(Sun, 90, 56, 74, AMBER)}{p('M12 256H608', { c: MUTE, w: 2.5 })}
    {p('M236 256V200', { c: INK2, w: 12 })}<ellipse cx={236} cy={162} rx={36} ry={48} fill={OKBG} stroke={OK} strokeWidth={3} />
    {[[56, 1], [236, 3]].map(([x, k]) => <g key={x}>{p(`M${x} ${256 - 48 * k}L${x + 96 * k} 256`, { c: INK2, w: 3, d: '8 7' })}{p(`M${x} 256h${96 * k}`, { c: ACC, w: 7 })}{p(`M${x} 256v${-48 * k}`, { c: AMBER, w: 7 })}{arc(x + 96 * k, 256, 36, 153.4, 180)}</g>)}
    {t(46, 240, '1 m', { a: 'end', b: true, c: AMBER })}{t(104, 292, '2 m', { b: true, c: ACC })}{t(190, 200, '3 m', { a: 'end', b: true, c: AMBER })}{t(380, 292, '6 m', { b: true, c: ACC })}
  </>),
  'Pitágoras em quadradinhos': solo('Um triângulo de lados 3, 4 e 5, com um quadrado em cada lado. Eles têm 9, 16 e 25 quadradinhos', <>
    {cells(200, 202, 4, [26, 0], [0, 26], ACC, SEL)}{cells(200, 202, 3, [-26, 0], [0, -26], AMBER, MARK)}{cells(200, 124, 5, [20.8, 15.6], [15.6, -20.8], INK2, PANEL)}
    {p('M200 202h104l-104 -78z', { c: INK, f: BG, w: 4 })}
    {t(500, 150, <>{in2('9', AMBER)} + {in2('16', ACC)}</>, { s: 32 })}{t(500, 200, '= 25', { s: 32, b: true })}
  </>),
  'Meio quadrado': solo('Um quadrado de lado 1 é cortado na diagonal. A metade é um triângulo de base 1, altura 1, lado inclinado raiz de 2 e ângulo de 45 graus', <>
    {r(40, 80, 170, 170, { r: 0, f: PANEL, c: MUTE, w: 3 })}{p('M40 250L210 80', { c: INK, w: 4, d: '10 8' })}{arrow(248, 165, 318, 165)}
    {tri(360, 250, 170, 170)}{arc(360, 250, 48, 0, 45)}{t(434, 240, '45°', { b: true, c: INK2 })}{t(445, 288, '1', { b: true, s: 27, c: ACC })}{t(550, 174, '1', { a: 'start', b: true, s: 27, c: AMBER })}{t(426, 146, '√2', { b: true, s: 27 })}
  </>),
  'Meio triângulo de lados iguais': solo('Um triângulo de três lados iguais a 2 é cortado ao meio. A metade tem base 1, altura raiz de 3, lado inclinado 2 e ângulos de 60 e 30 graus', <>
    {p('M30 266h220L140 75.500z', { c: MUTE, f: PANEL, w: 3 })}{p('M140 75V266', { c: INK, w: 4, d: '10 8' })}{t(70, 164, '2', { b: true, s: 27 })}{t(212, 164, '2', { b: true, s: 27 })}{t(140, 304, '2', { b: true, s: 27 })}{arrow(276, 165, 338, 165)}
    {tri(380, 266, 120, 207.8)}{arc(380, 266, 34, 0, 60)}{t(448, 256, '60°', { b: true, c: INK2 })}{arc(500, 58.2, 44, 240, 270)}{t(514, 82, '30°', { a: 'start', b: true, c: INK2 })}
    {t(440, 304, '1', { b: true, s: 27, c: ACC })}{t(516, 180, '√3', { a: 'start', b: true, s: 27, c: AMBER })}{t(418, 160, '2', { b: true, s: 27 })}
  </>),
  'Um acha o outro': solo('No círculo de raio 1, dois pontos estão 0,6 para o lado. Um fica 0,8 acima do centro e o outro, 0,8 abaixo', <>
    {ring(200, 165, 132)}{p(`M200 165L${200 + 79.2} ${165 - 105.6}M200 165L${200 + 79.2} ${165 + 105.6}`, { c: INK, w: 3, d: '8 7' })}
    {p('M200 165h79.200', { c: ACC, w: 7 })}{p('M279.200 162V59.400', { c: AMBER, w: 7 })}{p('M279.200 168V270.600', { c: AMBER, w: 7 })}{spot(279.2, 59.4)}{spot(279.2, 270.6)}
    {t(366, 92, 'sen θ = 0,8', { a: 'start', b: true, s: 24, c: AMBER })}{t(366, 173, 'cos θ = 0,6', { a: 'start', b: true, s: 24, c: ACC })}{t(366, 256, 'sen θ = −0,8', { a: 'start', b: true, s: 24, c: AMBER })}
  </>),

  'A placa da ladeira': solo('Um carro sobe uma ladeira. Ela sobe 1 metro a cada 4 na horizontal, com 14 graus. A placa diz 25 por cento', <>
    {tri(30, 250, 420, 105)}{arc(30, 250, 98, 0, 14)}{t(166, 243, '14°', { b: true, c: INK2 })}<g transform="translate(286 158) rotate(-14)">{ico(Car, 0, 0, 62, INK2)}</g>
    {t(240, 288, '4 m', { b: true, s: 25, c: ACC })}{t(464, 206, '1 m', { a: 'start', b: true, s: 25, c: AMBER })}
    {p('M560 250V140', { c: MUTE, w: 6 })}{p('M560 30l54 54-54 54-54-54z', { f: MARK, c: AMBER, w: 4 })}{t(560, 92, '25%', { b: true, s: 25 })}
  </>),
  'A mesma inclinação, dois pontos': solo('Uma linha passa pelo centro do círculo e toca dois pontos opostos, em 37 e em 217 graus. A divisão da altura pelo lado dá 0,75 nos dois', <>
    {ring(200, 165, 130)}{legs(200, 165, 130, COS37)}{legs(200, 165, 130, 180 + COS37)}{t(322, 78, '37°', { a: 'start', b: true, s: 25, c: INK2 })}{t(82, 272, '217°', { a: 'end', b: true, s: 25, c: INK2 })}
    {t(400, 146, <>{in2('3', AMBER)} ÷ {in2('4', ACC)} = 0,75</>, { a: 'start', s: 24 })}{t(400, 206, <>{in2('−3', AMBER)} ÷ {in2('−4', ACC)} = 0,75</>, { a: 'start', s: 24 })}
  </>),
  'O programa que mira errado': duo('O alvo está acima e à esquerda do robô. Com atan, ele aponta para o lado oposto. Com atan2, aponta para o alvo',
    ...([false, true].map((yes) => (yes ? good : bad)(yes ? 'atan2(y, x)' : 'atan(y / x)', <>
      {p('M20 150H280M150 20V276', { c: MUTE, w: 2 })}{ico(Crosshair, 58, 58, 54, INK, 2)}{yes ? arrow(126, 126, 88, 88, OK, 6) : arrow(174, 174, 238, 238, BAD, 6)}
      {yes ? turn(150, 150, 62, 128, 62, INK2) : turn(150, 150, 62, -38, 62, INK2)}{r(124, 124, 52, 52, { r: 26, f: BG })}{ico(Bot, 150, 148, 44, INK2, 2)}
      {t(150, 314, yes ? '135°' : '−45°', { b: true, s: 28, c: yes ? OK : BAD })}
    </>)) as [ReturnType<typeof good>, ReturnType<typeof good>])),
  'As outras três': solo('Três divisões. Secante: 1 sobre cosseno. Cossecante: 1 sobre seno. Cotangente: cosseno sobre seno', <>
    {card(10, 'secante', '1', in2('cos θ', ACC))}{card(217, 'cossecante', '1', in2('sen θ', AMBER))}{card(424, 'cotangente', in2('cos θ', ACC), in2('sen θ', AMBER))}
  </>),
  'Um raio deitado na borda': solo('Um fio do tamanho do raio está deitado na borda do círculo. O ângulo que ele cobre é 1 radiano, uns 57 graus', <>
    {ring(200, 165, 132)}{p('M200 165H332', { c: OK, w: 7 })}{arc(200, 165, 132, 0, 57.3, OK, 10)}{p(`M200 165L${around(200, 165, 132, 57.3).join(' ')}`, { c: INK, w: 3, d: '8 7' })}{turn(200, 165, 40, 57.3)}{t(276, 140, '1 rad', { b: true, c: INK2 })}
    {p('M384 100h132', { c: OK, w: 8 })}{t(450, 140, 'um raio')}{t(384, 216, 'uns 57°', { a: 'start', b: true, s: 25, c: INK2 })}
  </>),
  'Três raios e um pedacinho': solo('Meia volta de círculo. Na borda cabem três raios inteiros e mais um pedacinho de 0,14 raio', <>
    {p('M66 270H458', { c: MUTE, w: 2.5 })}{[0, 1, 2].map((i) => <g key={i}>{arc(262, 270, 196, i * 57.3 + 1, i * 57.3 + 56.3, i === 1 ? STRONG : OK, 11)}{(([x, y]) => t(x, y + 8, String(i + 1), { b: true, s: 27 }))(around(262, 270, 166, i * 57.3 + 28.6))}</g>)}
    {arc(262, 270, 196, 172.9, 180, BAD, 11)}{t(54, 252, '0,14', { a: 'end', b: true, c: BAD, s: 22 })}{p('M262 270H458', { c: OK, w: 7 })}{t(360, 300, 'um raio')}{spot(262, 270, INK, 7)}
    {t(546, 150, '3,14', { b: true, s: 34 })}{t(546, 190, 'raios = π', { s: 25 })}
  </>),
  'A régua de duas escalas': solo('Uma régua com graus em cima e radianos embaixo. 30 graus fica com pi sobre 6, 45 com pi sobre 4, 60 com pi sobre 3, 90 com pi sobre 2 e 180 com pi', <>
    {r(24, 128, 572, 76, { r: 8, f: PANEL, c: STRONG, w: 3 })}{r(40, 134, 180, 64, { r: 0, f: MARK })}
    {[[0, '0'], [30, 'π/6'], [45, 'π/4'], [60, 'π/3'], [90, 'π/2'], [180, 'π']].map(([d, name]) => { const x = 40 + (d as number) * 3, on = d === 60; return <g key={d}>{p(`M${x} 128v22M${x} 182v22`, { c: on ? AMBER : INK2, w: on ? 5 : 3 })}{t(x, 112, `${d}°`, { b: on, s: 21 })}{t(x, 236, name as string, { b: on, s: 21 })}</g> })}
    {t(596, 60, 'graus', { a: 'end', b: true, s: 25, c: INK2 })}{t(596, 290, 'radianos', { a: 'end', b: true, s: 25, c: INK2 })}
  </>),
  'A função que quer radianos': duo('Com 30 radianos, o ponto dá quase cinco voltas e para embaixo, com seno menos 0,99. Com 30 graus, para um pouco acima do eixo, com seno 0,5',
    bad('sin(30)', <>{ring(150, 134, 104)}{turn(150, 134, 16, THIRTY, 88)}{p(`M${around(150, 134, 104, THIRTY)[0]} 134V${around(150, 134, 104, THIRTY)[1]}`, { c: AMBER, w: 6 })}{spot(...around(150, 134, 104, THIRTY))}{t(150, 302, '−0,99', { b: true, s: 28, c: AMBER })}</>),
    good('sin(radians(30))', <>{ring(150, 134, 104)}{turn(150, 134, 50, 30)}{p(`M${around(150, 134, 104, 30)[0]} 134V${around(150, 134, 104, 30)[1]}`, { c: AMBER, w: 6 })}{arm(150, 134, 104, 30)}{t(150, 302, '0,5', { b: true, s: 28, c: AMBER })}</>)),

  'A altura vira onda': solo('À esquerda, um ponto gira no círculo, com a altura marcada em laranja. À direita, a mesma altura vira um ponto da onda', <>
    {ring(110, 165, 85)}{legs(110, 165, 85, 50)}{turn(110, 165, 30, 44)}{axes(wave)}{curve(wave, (x) => Math.sin((x * Math.PI) / 180), { c: AMBER })}
    {p(`M${around(110, 165, 85, 50)[0] + 12} ${around(110, 165, 85, 50)[1]}H${px(wave, 50) - 10}`, { c: MUTE, w: 2.5, d: '7 7' })}{p(`M${px(wave, 50)} 165V${py(wave, Math.sin((50 * Math.PI) / 180))}`, { c: AMBER, w: 6 })}{dot(wave, 50, Math.sin((50 * Math.PI) / 180), INK, 9)}
    {t(596, 150, 'tempo', { a: 'end', c: INK2 })}{t(420, 300, 'uma volta, uma onda')}
  </>),
  'Do meio até o topo': solo('Uma onda entre menos 3 e 3. A medida do meio ao topo, 3, é a amplitude. A medida do fundo ao topo, 6, está riscada', <>
    {axes(three)}{sine(three, 3, 4)}{t(46, 53, '3', { a: 'end' })}{t(46, 173, '0', { a: 'end' })}{t(46, 291, '−3', { a: 'end' })}
    {span(px(three, 5), 165, px(three, 5), 47, INK)}{t(px(three, 5) + 12, 134, '3', { a: 'start', b: true, s: 28 })}{t(330, 28, 'amplitude', { b: true })}
    {span(512, 45, 512, 285, MUTE)}{t(536, 174, '6', { s: 28, c: MUTE })}{cross(578, 164, 1.3)}
  </>),
  'Devagar e depressa': duo('Em 2 segundos, a primeira faz uma onda e a segunda faz duas. O ômega da segunda é o dobro',
    ...([2, 1].map((T) => side(`T = ${T} s`, <>{axes(slow)}{sine(slow, 1, T)}{span(30, 252, px(slow, T), 252)}{t((30 + px(slow, T)) / 2, 284, `${T} s`, { b: true, c: INK2 })}{t(px(slow, T === 2 ? 1.5 : 2) - (T === 2 ? 0 : 4), T === 2 ? 76 : 284, T === 2 ? 'ω ≈ 3,14' : 'ω ≈ 6,28', { a: T === 2 ? 'middle' : 'end', b: true })}</>)) as [ReturnType<typeof side>, ReturnType<typeof side>])),
  'A tomada de casa': solo('Uma tomada e a onda da tensão. São 60 ondas por segundo, e a medida de uma delas está marcada', <>
    {ico(Plug, 88, 150, 116, INK2)}{axes(home)}{sine(home, 1, 1)}{span(px(home, 2.25), 62, px(home, 3.25), 62)}{t(px(home, 2.75), 44, 'uma volta', { b: true, c: INK2 })}
    {t(390, 284, '60 voltas por segundo', { b: true })}{t(390, 316, 'ω ≈ 377 rad/s', { c: INK2 })}
  </>),
  'Quem chega ao topo depois': solo('Duas ondas de período 4 segundos. O cosseno chega ao topo em 4 segundos, e o seno, em 5, 1 segundo depois', <>
    {axes(late)}{curve(late, (x) => Math.cos((Math.PI * x) / 2), { c: ACC })}{sine(late, 1, 4)}{span(px(late, 4), 46, px(late, 5), 46)}{t(px(late, 4.5), 30, '1 s', { b: true, c: INK2 })}
    {span(px(late, 0), 282, px(late, 4), 282)}{t(px(late, 2), 314, 'período: 4 s', { b: true, c: INK2 })}{t(552, 210, 'cosseno', { b: true, c: ACC })}{t(552, 242, 'seno', { b: true, c: AMBER })}
  </>),
  'O chuveiro': solo('Um chuveiro e duas ondas. A da torneira, tracejada, é alta. A da água tem o mesmo ritmo, é mais baixa e chega ao topo depois', <>
    {ico(ShowerHead, 86, 146, 120, INK2)}{axes(water)}{sine(water, 1, 5, 0, { c: MUTE, d: '9 8' })}{sine(water, 0.55, 5, 0.9, { c: OK, w: 5 })}
    {p('M214 300h44', { c: MUTE, w: 4, d: '9 8' })}{t(270, 307, 'torneira', { a: 'start' })}{p('M416 300h44', { c: OK, w: 5 })}{t(472, 307, 'água', { a: 'start' })}
  </>),
  'A inclinação do seno': solo('Em cima, o seno com um traço de inclinação em cinco pontos: 1, 0, menos 1, 0 e 1. Embaixo, o cosseno, com esses mesmos valores', <>
    {axes(above)}{curve(above, Math.sin, { c: AMBER })}{axes(below)}{curve(below, Math.cos, { c: ACC })}
    {list(5, (i) => { const x = (i * Math.PI) / 2, m = Math.round(Math.cos(x)), y = Math.sin(x), d = m ? 0.42 : 0.55; return <>
      {p(`M${px(above, x - d)} ${py(above, y - m * d)}L${px(above, x + d)} ${py(above, y + m * d)}`, { c: INK, w: 5 })}{t(px(above, x), 180, String(m).replace('-', '−'), { b: true, s: 25 })}{dot(below, x, m, INK, 8)}
    </> })}
    {t(508, 112, 'seno', { a: 'start', b: true, c: AMBER })}{t(508, 180, 'inclinação', { a: 'start', s: 21 })}{t(508, 262, 'cosseno', { a: 'start', b: true, c: ACC })}
  </>),
  'Por que dá o cosseno': solo('Um ponto no círculo, com uma seta de velocidade em ângulo reto com o braço. A parte da seta que aponta para cima tem o mesmo tamanho do cosseno', <>
    {ring(180, 204, 108)}{legs(180, 204, 108, 35)}{arc(180, 204, 38, 0, 35)}{t(232, 196, 'θ', { b: true, c: INK2 })}
    {(([x, y]) => <>{p(`M${x} ${y}V${y - 88.5}`, { c: ACC, w: 6 })}{p(`M${x} ${y - 88.5}h-62`, { c: MUTE, w: 2.5, d: '6 6' })}{arrow(x, y, x - 62, y - 88.5, INK, 4.5)}{spot(x, y)}{t(x + 14, y - 44, 'cos θ', { a: 'start', b: true, s: 25, c: ACC })}</>)(around(180, 204, 108, 35))}
    {t(196, 62, 'velocidade 1', { a: 'end', b: true })}{t(226, 236, 'cos θ', { b: true, c: ACC })}
    {t(368, 190, 'o mesmo triângulo,', { a: 'start' })}{t(368, 222, 'girado 90°', { a: 'start' })}
  </>),
} satisfies Drawings
