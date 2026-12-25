import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

/**
 * Peças dos desenhos dos exemplos.
 * Cada metade tem 300 x 330 e o desenho inteiro, 620 x 330. No celular a metade fica com uns 165 px:
 * texto com menos de 21 não dá para ler. As cores são as do site, para funcionar no tema escuro.
 */
export interface Panel {
  label?: string
  /** true: certo (verde). false: errado (vermelho). Sem valor: só um rótulo. */
  good?: boolean
  art: ReactNode
}
/** Uma metade ao lado da outra, ou um desenho só, na largura toda. */
export interface Drawing {
  alt: string
  panels: [Panel] | [Panel, Panel]
}
export type Drawings = Record<string, Drawing>

export const bad = (label: string, art: ReactNode): Panel => ({ label, good: false, art })
export const good = (label: string, art: ReactNode): Panel => ({ label, good: true, art })
export const side = (label: string, art: ReactNode): Panel => ({ label, art })
export const duo = (alt: string, a: Panel, b: Panel): Drawing => ({ alt, panels: [a, b] })
export const solo = (alt: string, art: ReactNode, label?: string): Drawing => ({ alt, panels: [{ art, label }] })

export const INK = 'var(--ink)', INK2 = 'var(--ink2)', MUTE = 'var(--mute)', LINE = 'var(--line)', STRONG = 'var(--strong)'
export const PANEL = 'var(--panel)', BG = 'var(--bg)', ACC = 'var(--acc)', ON = 'var(--acc-ink)', SEL = 'var(--sel)'
export const BAD = 'var(--bad)', OK = 'var(--ok)', OKBG = 'var(--ok-bg)', MARK = 'var(--mark)'
export const AMBER = 'light-dark(#b45309, #fbbf24)'

type TextLook = { s?: number; c?: string; b?: boolean; a?: 'start' | 'middle' | 'end' }
/** Texto. Centralizado em x, a não ser que `a` diga outra coisa. */
export const t = (x: number, y: number, text: ReactNode, o: TextLook = {}) => (
  <text x={x} y={y} fontSize={o.s ?? 22} fill={o.c ?? INK} fontWeight={o.b ? 600 : 400} textAnchor={o.a ?? 'middle'}>{text}</text>
)
type BoxLook = { r?: number; f?: string; c?: string; w?: number; d?: string }
export const r = (x: number, y: number, w: number, h: number, o: BoxLook = {}) => (
  <rect x={x} y={y} width={w} height={h} rx={o.r ?? 8} fill={o.f ?? BG} stroke={o.c} strokeWidth={o.w ?? 2} strokeDasharray={o.d} />
)
export const o = (x: number, y: number, radius: number, look: BoxLook = {}) => <circle cx={x} cy={y} r={radius} fill={look.f ?? 'none'} stroke={look.c} strokeWidth={look.w ?? 2} strokeDasharray={look.d} />
export const p = (d: string, look: BoxLook = {}) => <path d={d} fill={look.f ?? 'none'} stroke={look.c ?? (look.f ? undefined : INK)} strokeWidth={look.w ?? 2.5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={look.d} />
/** Ícone do Lucide, centralizado em x, y. */
export const ico = (Icon: LucideIcon, x: number, y: number, size = 48, c = INK, w = 1.6) => <Icon x={x - size / 2} y={y - size / 2} width={size} height={size} color={c} strokeWidth={w} />

/** Mão branca de contorno escuro. x, y é a ponta do dedo. */
export const hand = (x: number, y: number, k = 1) => (
  <g transform={`translate(${x - 20.9 * k} ${y - 3.8 * k}) scale(${1.9 * k})`} stroke="#18181b" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" fill="#fff">
    <path d="M8.5 10h11v8q0 3.500-4 3.500h-3q-2.500 0-4-2.500l-3-4 3-1.500z" stroke="none" />
    <path d="M22 14a8 8 0 0 1-8 8" />
    <path d="M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
    <path d="M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1" />
    <path d="M10 9.500V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10" transform="translate(4 0)" stroke="none" />
    <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.800 0-4.500-.860-5.990-2.340l-3.600-3.600a2 2 0 0 1 2.830-2.820L7 15" />
    <path d="M10 9.500V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10" />
  </g>
)

export const cross = (x: number, y: number, k = 1, c = BAD) => p(`M${x - 9 * k} ${y - 9 * k}l${18 * k} ${18 * k}M${x + 9 * k} ${y - 9 * k}l${-18 * k} ${18 * k}`, { c, w: 3.5 * Math.max(1, k * 0.8) })
export const tick = (x: number, y: number, k = 1, c = OK) => p(`M${x - 11 * k} ${y}l${8 * k} ${8 * k} ${14 * k}${-17 * k}`, { c, w: 3.5 * Math.max(1, k * 0.8) })
/** Certo ou errado num selo redondo. */
export const seal = (x: number, y: number, yes: boolean, k = 1) => <g>{o(x, y, 22 * k, { f: yes ? OK : BAD })}{yes ? tick(x, y, k, BG) : cross(x, y, k, BG)}</g>

/** Celular: a tela útil vai de x 62 a 238 e de y 26 a 306. */
export const phone = (inside: ReactNode, x = 0) => <g transform={`translate(${x} 0)`}>{r(54, 6, 192, 318, { r: 24, c: MUTE, w: 2.5 })}{inside}</g>
/** Janela de computador: conteúdo de y 52 em diante. */
export const win = (inside: ReactNode, x = 6, y = 10, w = 288, h = 310) => (
  <g>
    {r(x, y, w, h, { r: 12, c: MUTE, w: 2.5 })}
    {p(`M${x} ${y + 32}h${w}`, { c: LINE, w: 2 })}
    {[0, 1, 2].map((i) => <circle key={i} cx={x + 18 + i * 16} cy={y + 16} r={4.5} fill={STRONG} />)}
    {inside}
  </g>
)
export const btn = (x: number, y: number, w: number, text: string, look: { h?: number; f?: string; c?: string; s?: number; line?: boolean } = {}) => {
  const h = look.h ?? 48
  return <g>{r(x, y, w, h, look.line ? { c: STRONG } : { f: look.f ?? ACC })}{t(x + w / 2, y + h / 2 + (look.s ?? 22) * 0.35, text, { b: true, s: look.s, c: look.c ?? (look.line ? INK : ON) })}</g>
}
/** Campo de formulário: rótulo em cima, caixa embaixo. A caixa começa em y. */
export const field = (x: number, y: number, w: number, label: string, value = '', look: { bad?: boolean; on?: boolean } = {}) => (
  <g>
    {label && t(x, y - 9, label, { a: 'start', s: 21, c: INK2 })}
    {r(x, y, w, 42, { c: look.bad ? BAD : look.on ? ACC : STRONG, w: look.bad || look.on ? 2.5 : 2 })}
    {value && t(x + 12, y + 28, value, { a: 'start' })}
  </g>
)
/** Linhas cinzas no lugar de texto. */
export const lines = (x: number, y: number, w: number, n: number, gap = 18, c = STRONG) => <g>{Array.from({ length: n }, (_, i) => <rect key={i} x={x} y={y + i * gap} width={w - ((i * 37) % 31) * (w / 130)} height={8} rx={4} fill={c} />)}</g>
/** Pessoa: cabeça, ombros e a cara que está fazendo. x, y é o centro da cabeça. */
export const person = (x: number, y: number, mood: 'feliz' | 'neutra' | 'triste' = 'neutra', k = 1, c = INK2) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d="M-42 74v-8a30 30 0 0 1 30-30h24a30 30 0 0 1 30 30v8z" fill={c} />
    <circle r={27} fill="#f2c79b" stroke={c} strokeWidth={2.5} />
    <circle cx={-9} cy={-4} r={3} fill="#18181b" /><circle cx={9} cy={-4} r={3} fill="#18181b" />
    <path d={mood === 'feliz' ? 'M-10 8q10 9 20 0' : mood === 'triste' ? 'M-10 14q10-9 20 0' : 'M-9 10h18'} fill="none" stroke="#18181b" strokeWidth={2.5} strokeLinecap="round" />
  </g>
)
/** Balão de fala. A ponta sai de baixo, em `tail`. */
export const say = (x: number, y: number, w: number, text: string[], tail = x + 40, look: { f?: string; c?: string; s?: number } = {}) => {
  const h = 20 + text.length * 27
  return (
    <g>
      {r(x, y, w, h, { r: 14, f: look.f ?? BG, c: look.c ?? MUTE })}
      <path d={`M${tail - 10} ${y + h - 1}l4 18 16-18z`} fill={look.f ?? BG} stroke={look.c ?? MUTE} strokeWidth={2} strokeLinejoin="round" />
      <rect x={tail - 11} y={y + h - 5} width={26} height={5} fill={look.f ?? BG} />
      {text.map((line, i) => <text key={i} x={x + w / 2} y={y + 32 + i * 27} fontSize={look.s ?? 22} textAnchor="middle" fill={INK}>{line}</text>)}
    </g>
  )
}
export const arrow = (x1: number, y1: number, x2: number, y2: number, c = INK2, w = 3) => {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const tip = (d: number) => `${x2 - 13 * Math.cos(a + d)} ${y2 - 13 * Math.sin(a + d)}`
  return p(`M${x1} ${y1}L${x2} ${y2}M${tip(0.5)}L${x2} ${y2}L${tip(-0.5)}`, { c, w })
}
export const clock = (x: number, y: number, radius: number, minutes: number, c = INK2) => {
  const a = (minutes / 60) * Math.PI * 2
  return (
    <g>
      {o(x, y, radius, { f: BG, c, w: 3 })}
      <path d={`M${x} ${y}V${y - radius * 0.72}A${radius * 0.72} ${radius * 0.72} 0 ${minutes > 30 ? 1 : 0} 1 ${x + radius * 0.72 * Math.sin(a)} ${y - radius * 0.72 * Math.cos(a)}z`} fill={c} opacity={0.25} />
      {p(`M${x} ${y - radius * 0.72}V${y}L${x + radius * 0.72 * Math.sin(a)} ${y - radius * 0.72 * Math.cos(a)}`, { c, w: 3 })}
    </g>
  )
}
/** Caixa de marcar. */
export const box = (x: number, y: number, on: boolean, c = ACC) => <g>{r(x, y, 30, 30, { r: 7, f: on ? c : BG, c: on ? c : MUTE })}{on && tick(x + 15, y + 15, 0.75, BG)}</g>
/** Tecla do teclado. */
export const key = (x: number, y: number, w: number, text: string, h = 56) => <g>{r(x, y + 5, w, h, { r: 10, f: STRONG })}{r(x, y, w, h, { r: 10, c: MUTE })}{t(x + w / 2, y + h / 2 + 8, text, { b: true })}</g>
/** Barra de andamento. */
export const bar = (x: number, y: number, w: number, part: number, c = ACC, h = 18) => <g>{r(x, y, w, h, { r: h / 2, f: LINE })}{r(x, y, w * part, h, { r: h / 2, f: c })}</g>
export const list = (n: number, draw: (i: number) => ReactNode) => <>{Array.from({ length: n }, (_, i) => <g key={i}>{draw(i)}</g>)}</>
