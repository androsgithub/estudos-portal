import type { ReactNode } from 'react'
import { ACC, arrow, BG, INK2, MUTE, o, p, r, SEL, STRONG, t } from './kit'

/** Onde o gráfico fica no desenho e que valores cabem nele. */
export interface Area {
  x: number
  y: number
  w: number
  h: number
  /** Do menor ao maior valor de cada eixo. */
  xs: [number, number]
  ys: [number, number]
}
export const px = (a: Area, v: number) => a.x + ((v - a.xs[0]) / (a.xs[1] - a.xs[0])) * a.w
export const py = (a: Area, v: number) => a.y + a.h - ((v - a.ys[0]) / (a.ys[1] - a.ys[0])) * a.h
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

/** Eixos com seta. Passam pelo zero ou, se ele não couber, pela borda. */
export const axes = (a: Area, xName = '', yName = '') => {
  const x0 = px(a, clamp(0, ...a.xs)), y0 = py(a, clamp(0, ...a.ys))
  return (
    <g>
      {arrow(a.x, y0, a.x + a.w + 8, y0, MUTE, 2)}
      {arrow(x0, a.y + a.h, x0, a.y - 8, MUTE, 2)}
      {xName && t(a.x + a.w + 8, y0 + 26, xName, { a: 'end', s: 21, c: INK2 })}
      {yName && t(x0 + 10, a.y + 8, yName, { a: 'start', s: 21, c: INK2 })}
    </g>
  )
}
/** Curva de uma função. O que passa da área é cortado na borda. */
export const curve = (a: Area, f: (x: number) => number, look: { c?: string; w?: number; d?: string; from?: number; to?: number } = {}) => {
  const from = look.from ?? a.xs[0], to = look.to ?? a.xs[1]
  const points = Array.from({ length: 121 }, (_, i) => from + ((to - from) * i) / 120).map((x) => `${px(a, x).toFixed(1)} ${py(a, clamp(f(x), ...a.ys)).toFixed(1)}`)
  return p(`M${points.join('L')}`, { c: look.c ?? ACC, w: look.w ?? 4, d: look.d })
}
/** A mesma curva, só com os valores de cada amostra: vira escada. */
export const stairs = (a: Area, f: (x: number) => number, n: number, look: { c?: string; w?: number } = {}) => {
  const step = (a.xs[1] - a.xs[0]) / n
  const d = Array.from({ length: n }, (_, i) => `${i ? 'V' : `M${px(a, a.xs[0])} `}${py(a, clamp(f(a.xs[0] + i * step), ...a.ys)).toFixed(1)}H${px(a, a.xs[0] + (i + 1) * step).toFixed(1)}`)
  return p(d.join(''), { c: look.c ?? ACC, w: look.w ?? 4 })
}
export const dot = (a: Area, x: number, y: number, c = ACC, radius = 8) => o(px(a, x), py(a, y), radius, { f: c, c: BG, w: 2.5 })
/** Polo: um X. */
export const pole = (a: Area, x: number, y: number, c = ACC) => p(`M${px(a, x) - 9} ${py(a, y) - 9}l18 18m0-18l-18 18`, { c, w: 4.5 })
/** Zero: um círculo vazio. */
export const zero = (a: Area, x: number, y: number, c = ACC) => o(px(a, x), py(a, y), 10, { f: BG, c, w: 4 })

/** Mola deitada, de x a x + w. */
export const spring = (x: number, y: number, w: number, c = INK2) => {
  const n = 7, lead = w * 0.12, step = (w - 2 * lead) / n
  return p(`M${x} ${y}h${lead}${Array.from({ length: n }, (_, i) => `l${step / 2} ${i % 2 ? 14 : -14}l${step / 2} ${i % 2 ? -14 : 14}`).join('')}h${lead}`, { c, w: 3.5 })
}
/** Amortecedor deitado, de x a x + w: um pistão dentro de um copo. */
export const damper = (x: number, y: number, w: number, c = INK2) => p(`M${x} ${y}h${w * 0.35}M${x + w * 0.72} ${y - 16}H${x + w * 0.35}V${y + 16}H${x + w * 0.72}M${x + w * 0.55} ${y - 11}v22M${x + w * 0.55} ${y}H${x + w}`, { c, w: 3.5 })
/** Parede com riscos, à esquerda de x. */
export const wall = (x: number, y: number, h: number) => <g>{p(`M${x} ${y}v${h}`, { c: INK2, w: 4 })}{Array.from({ length: Math.floor(h / 18) }, (_, i) => <g key={i}>{p(`M${x} ${y + 6 + i * 18}l-12 12`, { c: MUTE, w: 2 })}</g>)}</g>
/** Massa: uma caixa com o nome. */
export const mass = (x: number, y: number, w: number, h: number, name = 'm') => <g>{r(x, y, w, h, { r: 8, f: SEL, c: ACC, w: 3 })}{t(x + w / 2, y + h / 2 + 9, name, { b: true, s: 25, c: ACC })}</g>
/** Bloco de um diagrama, com o texto no meio. */
export const block = (x: number, y: number, w: number, h: number, name: ReactNode, c = ACC) => <g>{r(x, y, w, h, { r: 8, f: c === ACC ? SEL : BG, c, w: 3 })}{t(x + w / 2, y + h / 2 + 8, name, { b: true, c })}</g>
/** Círculo de comparar: referência menos medida. */
export const sum = (x: number, y: number, radius = 16) => <g>{o(x, y, radius, { f: BG, c: INK2, w: 3 })}{p(`M${x - radius * 0.7} ${y - radius * 0.7}l${radius * 1.4} ${radius * 1.4}m0 ${-radius * 1.4}l${-radius * 1.4} ${radius * 1.4}`, { c: STRONG, w: 2 })}</g>
/** Ponto no círculo: ângulo em graus, contra o relógio a partir da direita. */
export const around = (cx: number, cy: number, radius: number, degrees: number): [number, number] => [cx + radius * Math.cos((degrees * Math.PI) / 180), cy - radius * Math.sin((degrees * Math.PI) / 180)]
/** Arco que marca um ângulo, de `from` a `to` graus. */
export const arc = (cx: number, cy: number, radius: number, from: number, to: number, c = INK2, w = 3) => {
  const [x1, y1] = around(cx, cy, radius, from), [x2, y2] = around(cx, cy, radius, to)
  return p(`M${x1} ${y1}A${radius} ${radius} 0 ${Math.abs(to - from) > 180 ? 1 : 0} ${to > from ? 0 : 1} ${x2} ${y2}`, { c, w })
}
