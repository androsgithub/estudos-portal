import { Plus, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { arc, around, axes, curve, dot, px, py, type Area } from '../graficos'
import { ACC, AMBER, arrow, bad, BAD, BG, duo, good, ico, INK, INK2, LINE, list, MARK, MUTE, o, OK, OKBG, p, r, side, solo, STRONG, t, type Drawings } from '../kit'

// O mesmo código de cores da Trigonometria: parte de lado em ACC, altura em AMBER, ângulo em INK2.

const spot = (x: number, y: number, c = INK, radius = 9) => o(x, y, radius, { f: c, c: BG, w: 2.5 })
const seg = (x1: number, y1: number, x2: number, y2: number, c: string, w = 4, d?: string) => p(`M${x1} ${y1}L${x2} ${y2}`, { c, w, d })
/** Giro com seta na ponta, em graus. */
const turn = (cx: number, cy: number, R: number, from: number, to: number, c = INK2, w = 3) => {
  const [x, y] = around(cx, cy, R, to), way = to > from ? 1 : -1, h = ((-to - 90 * way + way * 7) * Math.PI) / 180
  const tip = (d: number) => `${x - 13 * Math.cos(h + d)} ${y - 13 * Math.sin(h + d)}`
  return <g>{arc(cx, cy, R, from, to, c, w)}{p(`M${tip(0.5)}L${x} ${y}L${tip(-0.5)}`, { c, w })}</g>
}
const span = (x1: number, x2: number, y: number, c = INK2) => p(`M${x1} ${y}H${x2}M${x1} ${y - 7}v14M${x2} ${y - 7}v14`, { c, w: 3 })
/** Plano complexo: origem, tamanho de uma unidade e quantas unidades para cada lado. */
interface Plane { x: number; y: number; u: number; l: number; r: number; d: number; t: number }
const X_ = (a: Plane, re: number) => a.x + re * a.u, Y_ = (a: Plane, im: number) => a.y - im * a.u
const grid = (a: Plane) => <g>
  {list(a.l + a.r + 1, (i) => seg(X_(a, i - a.l), Y_(a, -a.d), X_(a, i - a.l), Y_(a, a.t), LINE, 2))}{list(a.d + a.t + 1, (i) => seg(X_(a, -a.l), Y_(a, i - a.d), X_(a, a.r), Y_(a, i - a.d), LINE, 2))}
  {seg(X_(a, -a.l), a.y, X_(a, a.r), a.y, MUTE, 2.5)}{seg(a.x, Y_(a, -a.d), a.x, Y_(a, a.t), MUTE, 2.5)}
</g>
const at = (a: Plane, re: number, im: number, c = INK) => spot(X_(a, re), Y_(a, im), c)
const legs = (a: Plane, re: number, im: number) => <g>{seg(a.x, a.y, X_(a, re), a.y, ACC, 6)}{seg(X_(a, re), a.y, X_(a, re), Y_(a, im), AMBER, 6)}</g>
const arm = (a: Plane, re: number, im: number, c = INK, d?: string) => <g>{seg(a.x, a.y, X_(a, re), Y_(a, im), c, 4, d)}{at(a, re, im, c)}</g>
const name = (a: Plane, re: number, im: number, text: string, dx = 16, dy = 8, end = false, c = INK) => t(X_(a, re) + dx, Y_(a, im) + dy, text, { a: end ? 'end' : 'start', b: true, s: 24, c })
const root = (x: number, y: number, c: string) => p(`M${x - 9} ${y - 9}l18 18m0-18l-18 18`, { c, w: 5 })

/** Plano das raízes: a metade esquerda em verde, a direita em laranja. */
const S: Plane = { x: 170, y: 160, u: 40, l: 3, r: 2, d: 3, t: 3 }
const roots = (marks: [number, number, string][]) => <g>
  {r(30, 20, 140, 280, { r: 0, f: OKBG })}{r(170, 20, 100, 280, { r: 0, f: MARK })}{p('M30 160H270M170 20V300', { c: MUTE, w: 2.5 })}{marks.map(([re, im, c], i) => <g key={i}>{root(X_(S, re), Y_(S, im), c)}</g>)}
</g>
const time = (ys: [number, number], to: number): Area => ({ x: 330, y: 40, w: 262, h: 236, xs: [0, to], ys })
const fall = time([0, 1.1], 5), grow = time([0, 8], 4), ripple = time([-1.05, 1.05], 8)
const cross2: Area = { x: 50, y: 34, w: 510, h: 256, xs: [-5.6, 0.8], ys: [-3, 6.5] }
const touch: Area = { x: 50, y: 34, w: 510, h: 256, xs: [-4.6, 1], ys: [-1.6, 6.5] }
const away: Area = { x: 24, y: 30, w: 246, h: 260, xs: [-4, 2], ys: [-1, 12] }
const up: Area = { x: 250, y: 24, w: 246, h: 116, xs: [0, 360], ys: [-1, 1] }
const down: Area = { x: 250, y: 190, w: 246, h: 116, xs: [0, 360], ys: [-1, 1] }
const rad = (d: number) => (d * Math.PI) / 180
const wide: Plane = { x: 160, y: 236, u: 64, l: 2, r: 6, d: 1, t: 3 }
const mid: Plane = { x: 310, y: 164, u: 58, l: 4, r: 4, d: 2, t: 2 }
const row = (x: number, y: number, a: string, b: ReactNode, c = INK) => <g>{t(x, y, a, { a: 'start', c: INK2 })}{t(x, y + 36, b, { a: 'start', b: true, s: 28, c })}</g>

export default {
  'Três para o lado, dois para cima': solo('Plano com o ponto 3 mais 2 j. Uma linha anda 3 para o lado e outra sobe 2', <>
    {grid(wide)}{legs(wide, 3, 2)}{at(wide, 3, 2)}{name(wide, 3, 2, '3 + 2j', 16, -8)}{t(X_(wide, 1.5), 268, '3', { b: true, s: 25, c: ACC })}{t(X_(wide, 3) + 14, 180, '2', { a: 'start', b: true, s: 25, c: AMBER })}
    {at(wide, 0, 2, AMBER)}{t(146, 116, '2j', { a: 'end', b: true, s: 24, c: AMBER })}
  </>),
  'Somar é andar': solo('Do centro, uma seta vai até 3 mais j. Dali, outra anda 1 para o lado e 2 para cima, e chega a 4 mais 3 j', <>
    {grid(wide)}{arrow(160, 236, X_(wide, 3) - 8, Y_(wide, 1) + 3, INK, 4.5)}{seg(X_(wide, 3), Y_(wide, 1), X_(wide, 4), Y_(wide, 1), ACC, 6)}{seg(X_(wide, 4), Y_(wide, 1), X_(wide, 4), Y_(wide, 3), AMBER, 6)}{arrow(X_(wide, 3), Y_(wide, 1), X_(wide, 4) - 6, Y_(wide, 3) + 12, OK, 4.5)}
    {at(wide, 3, 1)}{at(wide, 4, 3, OK)}{name(wide, 3, 1, '3 + j', -4, 34)}{name(wide, 4, 3, '4 + 3j', 16, 4, false, OK)}{t(X_(wide, 4) + 14, Y_(wide, 2) + 8, '2', { a: 'start', b: true, s: 25, c: AMBER })}{t(X_(wide, 4) + 12, Y_(wide, 1) + 26, '1', { a: 'start', b: true, s: 25, c: ACC })}
  </>),
  'O espelho': solo('Os pontos 3 mais 2 j e 3 menos 2 j. Um é o reflexo do outro no eixo de lado', <>
    {grid({ ...mid, x: 194, l: 2, r: 6 })}{(() => { const a = { ...mid, x: 194 }; return <>{legs(a, 3, 2)}{seg(X_(a, 3), a.y, X_(a, 3), Y_(a, -2), AMBER, 6, '10 9')}{seg(78, a.y, 542, a.y, ACC, 4)}{at(a, 3, 2)}{at(a, 3, -2)}{name(a, 3, 2, '3 + 2j', 18, 10)}{name(a, 3, -2, '3 − 2j', 18, 4)}{t(536, 152, 'espelho', { a: 'end', b: true, c: ACC })}</> })()}
  </>),
  'A raiz que faltava': duo('Na reta, 3 e menos 3 ao quadrado dão 9. No plano, 3 j e menos 3 j, acima e abaixo do centro, dão menos 9',
    side('Na reta', <>{p('M14 160H286', { c: MUTE, w: 3 })}{[-3, 0, 3].map((n) => <g key={n}>{p(`M${150 + n * 36} 152v16`, { c: MUTE, w: 3 })}{t(150 + n * 36, 198, String(n).replace('-', '−'), { b: n !== 0 })}</g>)}{spot(42, 160)}{spot(258, 160)}{[42, 258].map((x) => <g key={x}>{arrow(x, 142, x, 98)}{t(x, 84, '9', { b: true, s: 27 })}</g>)}{t(150, 290, 'nenhum dá −9', { b: true, c: BAD })}</>),
    side('No plano', <>{p('M14 150H286M150 22V278', { c: MUTE, w: 2.5 })}{seg(150, 150, 150, 42, AMBER, 6)}{seg(150, 150, 150, 258, AMBER, 6)}{spot(150, 42)}{spot(150, 258)}{t(168, 50, '3j', { a: 'start', b: true, s: 25 })}{t(168, 266, '−3j', { a: 'start', b: true, s: 25 })}{t(150, 314, 'os dois dão −9', { b: true, c: OK })}</>)),
  'Quatro vezes seguidas': solo('Quatro pontos em volta do centro: 2, 2 j, menos 2 e menos 2 j. Setas curvas vão de um ao seguinte', <>
    {grid(mid)}{[0, 90, 180, 270].map((a) => <g key={a}>{turn(310, 164, 116, a + 9, a + 81, INK2, 3.5)}{spot(...around(310, 164, 116, a))}</g>)}
    {t(442, 156, '2', { a: 'start', b: true, s: 26 })}{t(328, 34, '2j', { a: 'start', b: true, s: 26 })}{t(178, 156, '−2', { a: 'end', b: true, s: 26 })}{t(328, 302, '−2j', { a: 'start', b: true, s: 26 })}{t(406, 78, 'vezes j', { a: 'start', c: INK2, b: true })}
  </>),
  'Um ponto fora do eixo': solo('O ponto 3 mais j vira menos 1 mais 3 j. O 3, que media o lado, passa a medir a altura', <>
    {(() => { const a: Plane = { x: 280, y: 246, u: 66, l: 4, r: 5, d: 1, t: 3 }; return <>{grid(a)}{legs(a, 3, 1)}{legs(a, -1, 3)}{arm(a, 3, 1)}{arm(a, -1, 3)}{turn(a.x, a.y, 84, 26, 100)}{name(a, 3, 1, '3 + j', 18, 2)}{name(a, -1, 3, '−1 + 3j', -16, 10, true)}
      {t(X_(a, 1.7), a.y + 34, '3', { b: true, s: 26, c: ACC })}{t(X_(a, -1) - 14, Y_(a, 1.5) + 8, '3', { a: 'end', b: true, s: 26, c: AMBER })}</> })()}
  </>),
  'Vezes −1': solo('O ponto 2 mais j vai para menos 2 menos j, do outro lado do centro, à mesma distância', <>
    {grid(mid)}{arm(mid, 2, 1)}{arm(mid, -2, -1)}{turn(310, 164, 58, 32, 200)}{name(mid, 2, 1, '2 + j', 18, 4)}{name(mid, -2, -1, '−2 − j', -18, 12, true)}{t(310, 38, 'meia volta', { b: true, c: INK2 })}
  </>),
  'Vezes 2': solo('O ponto 1 mais j vai para 2 mais 2 j, na mesma linha que sai do centro, duas vezes mais longe', <>
    {(() => { const a: Plane = { x: 190, y: 276, u: 110, l: 1, r: 3, d: 0, t: 2 }; return <>{grid(a)}{seg(a.x, a.y, X_(a, 2), Y_(a, 2), MUTE, 3, '9 8')}{arm(a, 1, 1)}{arrow(X_(a, 1) + 12, Y_(a, 1) - 12, X_(a, 2) - 12, Y_(a, 2) + 12, OK, 5)}{at(a, 2, 2, OK)}{name(a, 1, 1, '1 + j', 18, 12)}{name(a, 2, 2, '2 + 2j', 18, 10, false, OK)}</> })()}
  </>),

  'O endereço de 1 + j': solo('O ponto 1 mais j. O lado mede 1, a altura mede 1, a distância até o centro é raiz de 2 e o ângulo é 45 graus', <>
    {p('M80 72V258M80 72H266', { c: MUTE, w: 2.5, d: '8 7' })}{p('M40 258H310M80 292V34', { c: MUTE, w: 2.5 })}{seg(80, 258, 266, 258, ACC, 7)}{seg(266, 258, 266, 72, AMBER, 7)}{seg(80, 258, 266, 72, INK, 5)}{arc(80, 258, 50, 0, 45)}{spot(266, 72)}
    {t(156, 248, '45°', { b: true, c: INK2 })}{t(173, 292, '1', { b: true, s: 27, c: ACC })}{t(282, 174, '1', { a: 'start', b: true, s: 27, c: AMBER })}{t(150, 152, '√2', { b: true, s: 27 })}{t(282, 66, '1 + j', { a: 'start', b: true, s: 25 })}
    {row(410, 120, 'módulo', '√2 ≈ 1,41')}{row(410, 214, 'ângulo', '45°', INK2)}
  </>),
  'O caminho de volta': solo('Um braço de tamanho 2 a 60 graus. O lado mede 1 e a altura, 1,73', <>
    {p('M30 274H300M70 304V24', { c: MUTE, w: 2.5 })}{seg(70, 274, 192, 274, ACC, 7)}{seg(192, 274, 192, 62.7, AMBER, 7)}{seg(70, 274, 192, 62.7, INK, 5)}{arc(70, 274, 40, 0, 60)}{spot(192, 62.7)}
    {t(140, 262, '60°', { b: true, c: INK2 })}{t(116, 160, '2', { b: true, s: 27 })}{t(131, 308, '1', { b: true, s: 27, c: ACC })}{t(208, 176, '1,73', { a: 'start', b: true, s: 25, c: AMBER })}
    {row(350, 98, 'lado', '2 · cos 60° = 1', ACC)}{row(350, 200, 'altura', '2 · sen 60° ≈ 1,73', AMBER)}
  </>),
  'Olhe de que lado está': duo('O ponto menos 3 mais 4 j está no alto, à esquerda. O ângulo de menos 53 graus aponta para o lado oposto. O de 127 graus aponta para ele',
    ...([false, true].map((yes) => (yes ? good : bad)(yes ? '127°' : '−53°', <>
      {p('M14 170H286M160 20V316', { c: MUTE, w: 2.5 })}{yes ? seg(160, 170, 76, 58, OK, 5) : arrow(160, 170, 244, 282, BAD, 5)}{turn(160, 170, 52, 0, yes ? 122 : -48)}{spot(76, 58)}{t(60, 40, '−3 + 4j', { b: true })}
    </>)) as [ReturnType<typeof good>, ReturnType<typeof good>])),
  'Cada conta no seu formato': duo('Para somar, o ponto aparece com o lado e a altura. Para multiplicar, com o braço e o ângulo',
    side('Somar', <>{ico(Plus, 60, 60, 60, INK, 2.5)}{p('M40 250H280M60 270V120', { c: MUTE, w: 2.5 })}{seg(60, 250, 220, 250, ACC, 7)}{seg(220, 250, 220, 130, AMBER, 7)}{spot(220, 130)}{t(150, 310, 'lado e altura', { b: true })}</>),
    side('Multiplicar', <>{ico(X, 60, 60, 60, INK, 2.5)}{p('M40 250H280M60 270V120', { c: MUTE, w: 2.5 })}{seg(60, 250, 220, 130, INK, 6)}{turn(60, 250, 74, 0, 33, INK2, 4)}{spot(220, 130)}{t(150, 310, 'módulo e ângulo', { b: true })}</>)),
  'Um passo sempre de lado': solo('Pontos em volta de um círculo. De cada um sai uma seta de velocidade, em ângulo reto com o braço', <>
    {p('M150 165H470M310 12V318', { c: MUTE, w: 2 })}{o(310, 165, 112, { c: STRONG, w: 3 })}
    {list(6, (i) => { const a = 30 + i * 60, [x, y] = around(310, 165, 112, a), dx = -Math.sin(rad(a)) * 62, dy = -Math.cos(rad(a)) * 62; return <>{i === 0 && <>{seg(310, 165, x, y, INK, 5)}{p(`M${x - 14 * Math.cos(rad(a))} ${y + 14 * Math.sin(rad(a))}l${dx * 0.23} ${dy * 0.23}l${14 * Math.cos(rad(a))} ${-14 * Math.sin(rad(a))}`, { c: INK2, w: 2.5 })}</>}{arrow(x, y, x + dx, y + dy, OK, 4.5)}{spot(x, y)}</> })}
    {t(436, 88, 'velocidade', { a: 'start', b: true, c: OK })}{t(334, 192, 'braço', { a: 'start', b: true })}
  </>),
  'Meia volta': solo('Um ponto sai de 1, à direita, percorre metade do círculo e para em menos 1, à esquerda', <>
    {p('M140 192H480M310 66V318', { c: MUTE, w: 2.5 })}{p('M196 192a114 114 0 0 0 228 0', { c: STRONG, w: 3 })}{turn(310, 192, 114, 0, 173, OK, 7)}{spot(424, 192, MUTE)}{spot(196, 192)}
    {t(440, 226, '1', { a: 'start', b: true, s: 28 })}{t(180, 226, '−1', { a: 'end', b: true, s: 28 })}{t(310, 48, 'π radianos', { b: true, s: 25, c: OK })}
  </>),
  'Dois giros seguidos': solo('Um braço de módulo 2 a 30 graus e outro de módulo 1,5 a 45 graus. O produto tem módulo 3, e o ângulo é um depois do outro, 75 graus', <>
    {p('M30 122H190M30 292H190M330 292H610', { c: MUTE, w: 2.5 })}
    {(() => { const A = around(40, 122, 110, 30), B = around(40, 292, 82.5, 45), C = around(400, 292, 248, 75); return <>
      {seg(40, 122, ...A, INK, 5)}{arc(40, 122, 48, 0, 30, INK2, 4)}{spot(...A)}{t(154, 72, '2 e 30°', { a: 'start', b: true })}{ico(X, 70, 172, 38, INK2, 2.5)}
      {seg(40, 292, ...B, OK, 5)}{arc(40, 292, 36, 0, 45, OK, 4)}{spot(...B, OK)}{t(116, 240, '1,5 e 45°', { a: 'start', b: true, c: OK })}{arrow(262, 176, 330, 176)}
      {arc(400, 292, 74, 0, 30, INK2, 5)}{arc(400, 292, 74, 30, 75, OK, 5)}{seg(400, 292, ...around(400, 292, 98, 30), MUTE, 2.5, '6 6')}{seg(400, 292, ...C, INK, 5)}{spot(...C)}{t(482, 62, '3 e 75°', { a: 'start', b: true, s: 25 })}{t(494, 274, '30°', { a: 'start', c: INK2 })}{t(466, 216, '+ 45°', { a: 'start', b: true, c: OK })}
    </> })()}
  </>),
  'As duas sombras': solo('Um ponto gira no círculo. A altura dele desenha um seno, e a medida de lado desenha um cosseno', <>
    {p('M14 165H226M120 59V271', { c: MUTE, w: 2 })}{o(120, 165, 92, { c: STRONG, w: 3 })}{(([x, y]) => <>{seg(120, 165, x, 165, ACC, 6)}{seg(x, 165, x, y, AMBER, 6)}{seg(120, 165, x, y, INK, 4)}{spot(x, y)}</>)(around(120, 165, 92, 50))}{turn(120, 165, 34, 0, 44)}
    {axes(up)}{curve(up, (d) => Math.sin(rad(d)), { c: AMBER })}{dot(up, 50, Math.sin(rad(50)), INK)}{axes(down)}{curve(down, (d) => Math.cos(rad(d)), { c: ACC })}{dot(down, 50, Math.cos(rad(50)), INK)}
    {t(516, 68, 'seno', { a: 'start', b: true, c: AMBER })}{t(516, 292, 'cosseno', { a: 'start', b: true, c: ACC })}
  </>),

  'Duas na reta': solo('Uma parábola cruza o eixo horizontal em menos 4 e em menos 1', <>
    {axes(cross2)}{curve(cross2, (x) => x * x + 5 * x + 4, { c: INK, from: -5.45, to: 0.45 })}{dot(cross2, -4, 0, ACC, 10)}{dot(cross2, -1, 0, ACC, 10)}{t(px(cross2, -4) - 18, py(cross2, 0) + 32, '−4', { a: 'end', b: true, s: 26, c: ACC })}{t(px(cross2, -1) + 14, py(cross2, 0) + 32, '−1', { a: 'start', b: true, s: 26, c: ACC })}
  </>),
  'Uma repetida': solo('Uma parábola encosta no eixo horizontal num ponto só, em menos 2, e volta a subir', <>
    {axes(touch)}{curve(touch, (x) => x * x + 4 * x + 4, { c: INK, from: -4.5, to: 0.5 })}{dot(touch, -2, 0, ACC, 11)}{t(px(touch, -2), py(touch, 0) + 38, '−2, duas vezes', { b: true, s: 25, c: ACC })}
  </>),
  'Fora da reta': duo('A parábola fica toda acima do eixo horizontal. No plano, as raízes estão em menos 1 mais 2 j e menos 1 menos 2 j',
    side('A curva', <>{axes(away)}{curve(away, (x) => x * x + 2 * x + 5, { c: INK, from: -3.6, to: 1.6 })}{t(150, 318, 'não toca o eixo')}</>),
    side('O plano', <>{p('M14 150H286M190 20V280', { c: MUTE, w: 2.5 })}{seg(136, 42, 136, 258, LINE, 3, '7 7')}{root(136, 42, ACC)}{root(136, 258, ACC)}{t(116, 50, '−1 + 2j', { a: 'end', b: true })}{t(116, 266, '−1 − 2j', { a: 'end', b: true })}{t(150, 318, 'um par de raízes')}</>)),
  'Das raízes ao polinômio': solo('Dois fatores, um com menos 2 j e o outro com mais 2 j, são multiplicados. O resultado é x ao quadrado mais 2 x mais 5', <>
    {[['− 2j', 40], ['+ 2j', 206]].map(([j, y]) => <g key={j}>{r(20, y as number, 230, 78, { r: 14, c: STRONG, w: 3 })}{t(135, (y as number) + 49, <>x + 1 <tspan fill={AMBER} fontWeight={600}>{j}</tspan></>, { s: 28 })}</g>)}
    {ico(X, 135, 162, 44, INK2, 2.5)}{arrow(270, 162, 336, 162)}{r(354, 116, 246, 92, { r: 14, f: OKBG, c: OK, w: 3 })}{t(477, 172, 'x² + 2x + 5', { b: true, s: 30 })}
  </>),
  'À esquerda, some': solo('Duas raízes na metade esquerda do plano, em menos 1 e em menos 3. As duas curvas caem para zero, e a de menos 3 cai antes', <>
    {roots([[-1, 0, INK], [-3, 0, OK]])}{t(126, 134, '−1', { b: true, s: 24 })}{t(44, 134, '−3', { b: true, s: 24, c: OK })}
    {axes(fall, 'tempo')}{curve(fall, (x) => Math.exp(-x), { c: INK })}{curve(fall, (x) => Math.exp(-3 * x), { c: OK, d: '10 8' })}{t(430, 160, 'raiz −1', { a: 'start', b: true })}
  </>),
  'À direita, cresce': solo('Uma raiz na metade direita do plano, em 0,5. A curva sobe cada vez mais depressa', <>
    {roots([[0.5, 0, BAD]])}{t(206, 134, '0,5', { a: 'start', b: true, s: 24, c: BAD })}{axes(grow, 'tempo')}{curve(grow, (x) => Math.exp(x / 2), { c: BAD })}{dot(grow, 0, 1, BAD)}
  </>),
  'Com altura, oscila': solo('Um par de raízes à esquerda, uma acima e outra abaixo do eixo. A curva é uma onda que encolhe', <>
    {roots([[-0.5, 3, ACC], [-0.5, -3, ACC]])}{p('M150 54V266', { c: AMBER, w: 3, d: '7 7' })}{t(132, 48, '−0,5 + 3j', { a: 'end', b: true, s: 21 })}{t(132, 288, '−0,5 − 3j', { a: 'end', b: true, s: 21 })}
    {axes(ripple)}{curve(ripple, (x) => Math.exp(-x / 2), { c: MUTE, w: 2.5, d: '8 7' })}{curve(ripple, (x) => -Math.exp(-x / 2), { c: MUTE, w: 2.5, d: '8 7' })}{curve(ripple, (x) => Math.exp(-x / 2) * Math.cos(3 * x))}{t(596, 312, 'tempo', { a: 'end', c: INK2 })}
  </>),
  'Em cima do eixo': solo('Um par de raízes em cima do eixo de pé, em 2 j e menos 2 j. A curva é uma onda que não muda de altura', <>
    {roots([[0, 2, ACC], [0, -2, ACC]])}{t(190, 80, '2j', { a: 'start', b: true, s: 24 })}{t(190, 256, '−2j', { a: 'start', b: true, s: 24 })}
    {axes(ripple)}{curve(ripple, (x) => Math.cos(2 * x))}{span(px(ripple, 0), px(ripple, Math.PI), 292)}{t(px(ripple, Math.PI / 2), 322, '3,14 s', { b: true, c: INK2 })}
  </>),
} satisfies Drawings
