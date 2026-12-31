import { Car, Hand, Lightbulb, RotateCw, Thermometer, Zap } from 'lucide-react'
import type { ReactNode } from 'react'
import { ACC, AMBER, arrow, BAD, bad, BG, clock, cross, duo, good, ico, INK, INK2, list, MARK, MUTE, o, OK, p, r, SEL, side, solo, STRONG, t, type Drawings } from '../kit'
import { arc, around, axes, block, curve, damper, dot, mass, px, py, spring, sum, wall, type Area } from '../graficos'

const { exp } = Math
/** Expoente: `e` com o resto em cima. */
const up = (base: ReactNode, power: string) => <>{base}<tspan dy={-9} fontSize={18}>{power}</tspan></>
/** Fração desenhada: um texto em cima, a linha e outro embaixo. */
const frac = (x: number, y: number, w: number, top: ReactNode, under: ReactNode, c = INK) => <g>{t(x, y - 11, top, { b: true, s: 24, c })}{p(`M${x - w / 2} ${y}h${w}`, { c, w: 2.5 })}{t(x, y + 28, under, { b: true, s: 24, c })}</g>
/** Reta horizontal tracejada num valor do gráfico. */
const level = (a: Area, v: number, c = MUTE) => p(`M${a.x} ${py(a, v)}h${a.w}`, { c, w: 2.5, d: '8 7' })
/** Arco com seta no fim. */
const turn = (cx: number, cy: number, radius: number, from: number, to: number, c = ACC, w = 5) => {
  const [x, y] = around(cx, cy, radius, to), a = ((to + (to > from ? 90 : -90)) * Math.PI) / 180
  const tip = (d: number) => `${x - 15 * Math.cos(a + d)} ${y + 15 * Math.sin(a + d)}`
  return <g>{arc(cx, cy, radius, from, to, c, w)}{p(`M${tip(0.55)}L${x} ${y}L${tip(-0.55)}`, { c, w })}</g>
}
/** Capacitor em pé, com o fio de y1 a y2. */
const capacitor = (x: number, y1: number, y2: number) => { const m = (y1 + y2) / 2; return p(`M${x} ${y1}V${m - 8}M${x - 26} ${m - 8}h52M${x - 26} ${m + 8}h52M${x} ${m + 8}V${y2}`, { c: INK2, w: 3.5 }) }

const speed = (label: string, y: number, f: (x: number) => number, c: string): ReactNode => {
  const a: Area = { x: 30, y: 40, w: 240, h: 130, xs: [0, 6], ys: [70, 104] }
  return <>{level(a, 100)}{t(270, 38, '100 km/h', { a: 'end', c: INK2 })}{curve(a, f, { c })}
    {p('M20 296H110L190 226H282', { c: INK2, w: 4 })}{ico(Car, 60, 274, 44, INK)}{t(270, y, label, { a: 'end', c, b: true })}</>
}
const same = (equation: ReactNode, art: ReactNode) => {
  const a: Area = { x: 40, y: 210, w: 210, h: 90, xs: [0, 5], ys: [0, 1.1] }
  return <>{art}{t(150, 178, equation, { b: true, s: 25, c: ACC })}{axes(a)}{curve(a, (x) => 1 - exp(-x))}</>
}
const X3: [string, number, number][] = [['ẍ', 2, 0], ['5ẋ', 1, 1], ['4x', 0, 2]]

export default {
  'Injeção eletrônica': solo('O valor ideal de oxigênio entra num comparador. O erro vai para a central, que muda o combustível do motor. A sonda mede o oxigênio na saída e devolve o valor ao comparador', <>
    {t(44, 96, 'ideal')}{arrow(16, 116, 86, 116)}{sum(106, 116, 18)}{arrow(126, 116, 180, 116)}{t(152, 76, 'erro', { c: BAD, b: true })}
    {block(184, 80, 120, 72, 'central')}{arrow(306, 116, 386, 116)}{t(346, 62, 'combustível')}{block(390, 80, 110, 72, 'motor', INK2)}
    {arrow(502, 116, 606, 116)}{t(556, 96, 'oxigênio')}
    {p('M552 116V250H382', { c: OK, w: 3 })}{arrow(552, 250, 382, 250, OK)}{block(250, 214, 128, 72, 'sonda', OK)}{p('M248 250H106V150', { c: OK, w: 3 })}{arrow(106, 170, 106, 138, OK)}
    {t(136, 158, '−', { s: 28, b: true })}
  </>),
  'Aberta ou fechada': duo('À esquerda, um relógio manda na torradeira, e o pão queima. À direita, um termômetro mede o forno e devolve a medida para ele',
    side('Malha aberta', <>{clock(150, 62, 44, 15, AMBER)}{arrow(150, 114, 150, 146)}{r(112, 156, 76, 60, { r: 14, f: '#5b3a1e' })}{r(76, 188, 148, 82, { r: 16, f: BG, c: INK2, w: 3 })}{cross(250, 176, 1.3)}{t(150, 312, 'ninguém vê o pão')}</>),
    side('Malha fechada', <>{ico(Thermometer, 150, 62, 84, OK)}{r(76, 188, 148, 82, { r: 16, f: BG, c: INK2, w: 3 })}{t(150, 237, 'forno', { b: true, s: 24 })}
      {p('M226 230H266V62H200', { c: OK, w: 4 })}{arrow(240, 62, 194, 62, OK, 4)}{p('M106 62H34V230', { c: OK, w: 4 })}{arrow(34, 230, 72, 230, OK, 4)}{t(150, 312, 'mede e corrige')}</>)),
  'O erro ao longo do tempo': solo('A temperatura da sala sobe até a linha da referência. A distância entre as duas, o erro, vai diminuindo', <>
    {(() => { const a: Area = { x: 40, y: 34, w: 540, h: 246, xs: [0, 5], ys: [0, 1.15] }, f = (x: number) => 1 - exp(-0.9 * x); return <>
      {axes(a, 'tempo')}{level(a, 1, OK)}{t(580, 52, 'referência', { a: 'end', c: OK, b: true })}{curve(a, f)}{t(px(a, 2.7), py(a, 0.72), 'temperatura da sala', { a: 'start', c: ACC, b: true })}
      {[0.35, 1, 1.9].map((x) => <g key={x}>{p(`M${px(a, x)} ${py(a, f(x)) - 6}V${py(a, 1) + 4}`, { c: BAD, w: 5 })}</g>)}{t(px(a, 0.35) + 14, py(a, 0.72), 'erro', { a: 'start', c: BAD, b: true })}
    </> })()}
  </>),
  'A subida na estrada': duo('Um carro chega a uma subida. Com o acelerador fixo, a velocidade cai e fica baixa. Medindo e corrigindo, ela cai um pouco e volta a 100',
    bad('Acelerador fixo', speed('fica em 80', 164, (x) => (x < 2 ? 100 : 80 + 20 * exp(-(x - 2) * 1.6)), BAD)),
    good('Mede e corrige', speed('volta a 100', 112, (x) => (x < 2 ? 100 : 100 - 22 * (x - 2) * exp(-(x - 2) * 1.6)), OK))),
  'As forças na massa': duo('À esquerda, a massa presa à parede por uma mola e um amortecedor, puxada por uma força. À direita, só a massa e três setas: f para a direita, kx e b x ponto para a esquerda',
    side('A montagem', <>{wall(26, 86, 134)}{spring(26, 118, 100)}{damper(26, 186, 100)}{mass(126, 90, 88, 116)}{o(148, 220, 12, { c: INK2, w: 3 })}{o(192, 220, 12, { c: INK2, w: 3 })}{p('M26 236H284', { c: MUTE, w: 3 })}{arrow(218, 148, 284, 148, AMBER, 5)}{t(252, 130, 'f', { b: true, s: 26, c: AMBER })}</>),
    side('As setas', <>{mass(112, 90, 88, 116)}{arrow(108, 118, 24, 118, ACC, 5)}{t(66, 102, 'kx', { b: true, s: 25, c: ACC })}{arrow(108, 186, 24, 186, OK, 5)}{t(66, 170, 'bẋ', { b: true, s: 25, c: OK })}{arrow(204, 148, 284, 148, AMBER, 5)}{t(246, 130, 'f', { b: true, s: 26, c: AMBER })}</>)),
  'Quem olha o quê': duo('À esquerda, a mola pouco esticada puxa pouco, e a muito esticada puxa muito. À direita, o amortecedor devagar freia pouco, e o rápido freia muito',
    side('Mola: distância', <>{wall(22, 24, 92)}{spring(22, 62, 80)}{mass(102, 34, 54, 56, '')}{arrow(156, 112, 128, 112, BAD, 5)}{t(222, 120, 'puxa pouco')}
      {wall(22, 186, 92)}{spring(22, 224, 186)}{mass(208, 196, 54, 56, '')}{arrow(262, 276, 142, 276, BAD, 5)}{t(202, 312, 'puxa muito')}</>),
    side('Amortecedor: pressa', <>{wall(22, 24, 92)}{damper(22, 62, 110)}{mass(132, 34, 54, 56, '')}{arrow(196, 62, 224, 62, INK2, 4)}{arrow(156, 112, 128, 112, BAD, 5)}{t(228, 120, 'freia pouco')}
      {wall(22, 186, 92)}{damper(22, 224, 110)}{mass(132, 196, 54, 56, '')}{arrow(196, 224, 284, 224, INK2, 4)}{arrow(186, 276, 66, 276, BAD, 5)}{t(152, 312, 'freia muito')}</>)),
  'Enchendo o capacitor': solo('À esquerda, uma fonte, um resistor R e um capacitor C em volta. À direita, a tensão no capacitor sobe depressa e depois devagar, até a tensão da fonte', <>
    {p('M50 144V90H76M190 90H230V120M230 220V256H50V196', { c: INK2, w: 3.5 })}{o(50, 170, 26, { c: AMBER, w: 4, f: MARK })}{t(50, 178, '+', { b: true, s: 26, c: AMBER })}{spring(76, 90, 114)}{t(133, 58, 'R', { b: true, s: 26 })}{capacitor(230, 118, 222)}{t(284, 178, 'C', { b: true, s: 26 })}
    {(() => { const a: Area = { x: 356, y: 50, w: 226, h: 220, xs: [0, 5], ys: [0, 1.15] }; return <>{axes(a, 'tempo', 'tensão em C')}{level(a, 1, AMBER)}{curve(a, (x) => 1 - exp(-x))}</> })()}
  </>),
  'Duas coisas, uma equação': duo('À esquerda, uma mola e um amortecedor. À direita, um resistor e um capacitor. As equações têm a mesma forma, e as duas curvas são iguais',
    side('Mola e amortecedor', same('bẋ + kx = f', <>{wall(50, 26, 110)}{spring(50, 52, 130)}{damper(50, 108, 130)}{r(180, 34, 14, 92, { r: 4, f: ACC })}{arrow(200, 80, 258, 80, AMBER, 5)}</>)),
    side('Resistor e capacitor', same(<>RCv̇ + v = v<tspan dy={7} fontSize={19}>i</tspan></>, <>{p('M36 52H62M168 52H214V56M214 128V136H36', { c: INK2, w: 3.5 })}{o(36, 52, 6, { f: AMBER })}{o(36, 136, 6, { f: AMBER })}{spring(62, 52, 106)}{capacitor(214, 54, 130)}{t(262, 100, 'C', { b: true, s: 24 })}{t(115, 92, 'R', { b: true, s: 24 })}</>))),
  'Um par de forças': solo('Entre o polo norte e o polo sul de um ímã, uma espira vista de frente. A força sobe do lado esquerdo e desce do lado direito, e a espira gira', <>
    {r(14, 66, 116, 200, { r: 14, f: MARK, c: AMBER, w: 3 })}{t(72, 182, 'N', { b: true, s: 44, c: AMBER })}{r(490, 66, 116, 200, { r: 14, f: SEL, c: ACC, w: 3 })}{t(548, 182, 'S', { b: true, s: 44, c: ACC })}
    {p('M212 166H408', { c: INK2, w: 9 })}{o(212, 166, 17, { f: BG, c: INK2, w: 5 })}{o(408, 166, 17, { f: BG, c: INK2, w: 5 })}{o(310, 166, 7, { f: INK2 })}
    {arrow(212, 142, 212, 50, BAD, 6)}{arrow(408, 190, 408, 282, BAD, 6)}{t(228, 66, 'força', { a: 'start', c: BAD, b: true })}{t(392, 282, 'força', { a: 'end', c: BAD, b: true })}
    {turn(310, 166, 62, 140, 40, OK, 5)}{turn(310, 166, 62, 320, 220, OK, 5)}
  </>),
  'Corrente vira torque': duo('Com 1 ampère, a seta de giro é curta, 0,1 newton metro. Com 2 ampères, ela tem o dobro do tamanho, 0,2 newton metro', ...([1, 2].map((n) => side(`${n} A`, <>
    {list(n, (i) => ico(Zap, 150 + (i - (n - 1) / 2) * 56, 44, 52, AMBER))}{o(150, 186, 58, { f: SEL, c: ACC, w: 4 })}{o(150, 186, 9, { f: ACC })}
    {turn(150, 186, 82, 90 + 35 * n, 90 - 35 * n, OK, 7)}{t(150, 306, `0,${n} N·m`, { b: true, s: 26, c: OK })}</>)) as [ReturnType<typeof side>, ReturnType<typeof side>])),
  'Girar gera tensão': solo('Uma mão gira o eixo de um motor. Dois fios saem dele para uma lâmpada acesa. Não há bateria', <>
    {ico(Hand, 76, 164, 96, INK2)}{ico(RotateCw, 176, 164, 58, OK, 2.2)}{p('M212 164H250', { c: INK2, w: 9 })}{r(250, 104, 140, 120, { r: 18, f: SEL, c: ACC, w: 4 })}{t(320, 172, 'motor', { b: true, s: 25, c: ACC })}
    {p('M392 136H474V150M392 192H474V178', { c: AMBER, w: 4 })}{o(530, 150, 62, { f: MARK })}{ico(Lightbulb, 530, 150, 96, AMBER, 1.8)}{t(320, 292, 'nenhuma bateria', { b: true, c: INK2 })}
  </>),
  'Duas equações, um motor': solo('Dois blocos, o elétrico e o mecânico. A corrente vai do elétrico para o mecânico. A tensão contrária volta do mecânico para o elétrico', <>
    {([['elétrica', 24, Zap, AMBER, MARK], ['mecânica', 436, RotateCw, ACC, SEL]] as const).map(([name, x, Icon, c, f]) => <g key={name}>{r(x, 70, 160, 190, { r: 18, f, c, w: 4 })}{ico(Icon, x + 80, 138, 76, c)}{t(x + 80, 230, name, { b: true, s: 24, c })}</g>)}
    {arrow(196, 122, 424, 122, INK, 5)}{t(310, 104, 'corrente', { b: true })}{arrow(424, 212, 196, 212, BAD, 5)}{t(310, 250, 'tensão contrária', { b: true, c: BAD })}
  </>),
  'Derivada é inclinação': solo('Uma curva em forma de morro com três retas encostadas. Na subida a reta aponta para cima, no topo ela é plana, na descida aponta para baixo', <>
    {(() => { const a: Area = { x: 30, y: 60, w: 560, h: 220, xs: [0, 4], ys: [0, 1.1] }, f = (x: number) => 1 - ((x - 2) / 2) ** 2, tan = (x: number, c: string, d: number) => p(`M${px(a, x - d)} ${py(a, f(x) - d * (2 - x) / 2)}L${px(a, x + d)} ${py(a, f(x) + d * (2 - x) / 2)}`, { c, w: 5 }); return <>
      {axes(a)}{curve(a, f, { c: STRONG })}{tan(0.8, OK, 0.45)}{tan(2, INK, 0.45)}{tan(3.2, BAD, 0.45)}{[0.8, 2, 3.2].map((x) => <g key={x}>{dot(a, x, f(x), INK)}</g>)}
      {t(px(a, 0.62), py(a, 0.88), 'positiva', { c: OK, b: true })}{t(px(a, 2), 50, 'zero', { b: true })}{t(px(a, 3.4), py(a, 0.88), 'negativa', { c: BAD, b: true })}
    </> })()}
  </>),
  'Sobra sempre a mesma parte': solo('Cinco barras, uma por segundo: 100%, 37%, 14%, 5% e 2%. Uma curva passa pelo topo delas', <>
    {(() => { const a: Area = { x: 66, y: 50, w: 480, h: 210, xs: [0, 4], ys: [0, 1] }; return <>
      {p('M20 260H600', { c: MUTE, w: 2 })}{list(5, (i) => <>{r(px(a, i) - 24, py(a, exp(-i)), 48, 210 * exp(-i), { r: 4, f: SEL, c: ACC })}{t(px(a, i) + (i ? 12 : 0), py(a, exp(-i)) - 14, `${Math.round(100 * exp(-i))}%`, { b: true })}{t(px(a, i), 292, `${i} s`, { c: INK2 })}</>)}{curve(a, (x) => exp(-x))}
    </> })()}
  </>),
  'O expoente desce': duo('À esquerda, a exponencial começa em 1 e cai até zero. À direita, a derivada dela começa em menos 2 e sobe até zero',
    side('A curva', <>{(() => { const a: Area = { x: 50, y: 60, w: 220, h: 230, xs: [0, 2.5], ys: [-2.2, 1.3] }; return <>{axes(a)}{curve(a, (x) => exp(-2 * x))}{t(34, py(a, 1) + 8, '1', { b: true })}{t(170, 100, up('e', '−2t'), { b: true, s: 28, c: ACC })}</> })()}</>),
    side('A derivada dela', <>{(() => { const a: Area = { x: 50, y: 60, w: 220, h: 230, xs: [0, 2.5], ys: [-2.2, 1.3] }; return <>{axes(a)}{curve(a, (x) => -2 * exp(-2 * x), { c: BAD })}{t(28, py(a, -2) + 8, '−2', { b: true })}{t(186, 250, up('−2e', '−2t'), { b: true, s: 28, c: BAD })}</> })()}</>)),
  'Pressa no expoente': solo('Duas curvas que caem de 1 até zero. A de expoente menos 4t chega bem antes da de expoente menos t', <>
    {(() => { const a: Area = { x: 50, y: 40, w: 530, h: 240, xs: [0, 4], ys: [0, 1.05] }; return <>{axes(a, 'tempo')}{curve(a, (x) => exp(-x), { c: AMBER })}{curve(a, (x) => exp(-4 * x))}{t(px(a, 1.05), py(a, 0.44), up('e', '−t'), { a: 'start', b: true, s: 28, c: AMBER })}{t(px(a, 0.5), py(a, 0.2), up('e', '−4t'), { a: 'start', b: true, s: 28, c: ACC })}</> })()}
  </>),
  'Ir e voltar': solo('Em cima, o caminho direto da equação à resposta está riscado. Embaixo, três passos: passar para s, quebrar em frações e voltar para o tempo', <>
    {block(16, 30, 170, 74, 'equação', INK2)}{block(434, 30, 170, 74, 'resposta', OK)}{p('M196 67H424', { c: MUTE, d: '9 8', w: 3 })}{cross(310, 67, 1.8)}
    {block(16, 226, 170, 74, 'X(s)')}{block(434, 226, 170, 74, 'frações')}{arrow(101, 112, 101, 218, ACC, 5)}{arrow(194, 263, 426, 263, ACC, 5)}{arrow(519, 218, 519, 112, ACC, 5)}
    {t(120, 172, 'passar para s', { a: 'start' })}{t(310, 246, 'álgebra')}{t(500, 172, 'voltar para t', { a: 'end' })}
  </>),
  'Derivada vira s': solo('Três linhas. x dois pontos vira s ao quadrado X. 5 x ponto vira 5 s X. 4 x vira 4 X', <>
    {X3.map(([name, n, i]) => <g key={name}>{r(60, 18 + i * 102, 150, 84, { r: 14, f: MARK, c: AMBER, w: 3 })}{t(135, 71 + i * 102, name, { b: true, s: 34, c: AMBER })}{arrow(226, 60 + i * 102, 354, 60 + i * 102, INK2, 5)}
      {r(370, 18 + i * 102, 190, 84, { r: 14, f: SEL, c: ACC, w: 3 })}{t(465, 71 + i * 102, n === 2 ? <>s<tspan dy={-11} fontSize={22}>2</tspan><tspan dy={11}> X</tspan></> : n ? '5s X' : '4 X', { b: true, s: 34, c: ACC })}</g>)}
  </>),
  'Entrada, bloco, saída': solo('A força F de s entra num bloco com a fração 1 sobre s ao quadrado mais 5s mais 4. Sai a posição X de s', <>
    {t(82, 118, 'F(s)', { b: true, s: 30, c: AMBER })}{t(82, 214, 'força', { c: INK2 })}{arrow(20, 160, 168, 160, AMBER, 5)}{r(180, 78, 260, 164, { r: 18, f: SEL, c: ACC, w: 4 })}
    {frac(310, 156, 200, '1', <>s<tspan dy={-9} fontSize={18}>2</tspan><tspan dy={9}> + 5s + 4</tspan></>, ACC)}{arrow(452, 160, 600, 160, OK, 5)}{t(526, 118, 'X(s)', { b: true, s: 30, c: OK })}{t(526, 214, 'posição', { c: INK2 })}
  </>),
  'Quebrar a fração': solo('Em cima, a fração 2 sobre s mais 1, s mais 2, s mais 4. Dela saem três: menos 1 sobre s mais 2, dois terços sobre s mais 1, um terço sobre s mais 4', <>
    {r(150, 10, 320, 104, { r: 16, f: MARK, c: AMBER, w: 3 })}{frac(310, 62, 260, '2', '(s+1)(s+2)(s+4)', AMBER)}
    {([['−1', 's + 2', 106], ['2/3', 's + 1', 310], ['1/3', 's + 4', 514]] as const).map(([a, b, x]) => <g key={b}>{arrow(310 + (x - 310) * 0.45, 124, 310 + (x - 310) * 0.8, 190, INK2, 4)}{r(x - 76, 204, 152, 112, { r: 16, f: SEL, c: ACC, w: 3 })}{frac(x, 260, 96, a, b, ACC)}</g>)}
    {t(208, 268, '+', { b: true, s: 30 })}{t(412, 268, '+', { b: true, s: 30 })}
  </>),
  'Três exponenciais somadas': solo('Três curvas finas, uma negativa e duas positivas, caem até zero. A soma delas, em traço grosso, sai de zero, sobe um pouco e volta a zero', <>
    {(() => { const a: Area = { x: 50, y: 20, w: 536, h: 290, xs: [0, 4], ys: [-1.05, 0.8] }; return <>{axes(a)}{curve(a, (x) => (2 / 3) * exp(-x), { c: OK, w: 3, d: '9 6' })}{curve(a, (x) => exp(-4 * x) / 3, { c: AMBER, w: 3, d: '9 6' })}{curve(a, (x) => -exp(-2 * x), { c: BAD, w: 3, d: '9 6' })}
      {curve(a, (x) => -exp(-2 * x) + (2 / 3) * exp(-x) + exp(-4 * x) / 3, { w: 6 })}{t(px(a, 0.55), py(a, 0.5), up('⅔ e', '−t'), { a: 'start', b: true, s: 25, c: OK })}{t(px(a, 0.5), py(a, -0.6), up('−e', '−2t'), { a: 'start', b: true, s: 25, c: BAD })}{t(px(a, 1.9), py(a, 0.24), 'soma', { a: 'start', b: true, s: 25, c: ACC })}</> })()}
  </>),
} satisfies Drawings
