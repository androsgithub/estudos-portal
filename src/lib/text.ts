/** Texto das questões e cartões: **negrito**, *itálico*, `código`, ==marca==, $fórmula$ e listas. */
export type Inline = { kind: 'text' | 'strong' | 'em' | 'code' | 'mark' | 'math'; text: string; math?: MathPart[] }
/** Pedaço de fórmula: texto, expoente, índice ou fração. */
export type MathPart = string | { up: MathPart[] } | { down: MathPart[] } | { over: MathPart[]; under: MathPart[] }
export type Block = { kind: 'p' | 'ul' | 'ol'; items: Inline[][]; start?: number }

const SYMBOLS: [RegExp, string][] = [
  [/\\left|\\right/g, ''],
  [/\\dfrac/g, '\\frac'],
  [/\\text(?=\{)/g, ''],
  [/\\log/g, 'log'],
  [/\\cdot/g, '·'],
  [/\\times/g, '×'],
  [/\\leftrightarrow/g, '↔'],
  [/\\(?:to|rightarrow)/g, '→'],
  [/\\leq?(?![a-z])/g, '≤'],
  [/\\geq?(?![a-z])/g, '≥'],
  [/\\neq/g, '≠'],
  [/\\approx/g, '≈'],
  [/\\pm/g, '±'],
]

/** Lê `\frac{a}{b}`, `x^2`, `e^{-3t}` e `ω_n`. O resto é escrito com os próprios símbolos: ω, ∫, √, ẋ. */
function math(source: string): MathPart[] {
  const s = SYMBOLS.reduce((t, [from, to]) => t.replace(from, to), source).replace(/\s+/g, ' ').trim()
  let i = 0
  const group = (): MathPart[] => {
    if (s[i] !== '{') return [s[i++] ?? '']
    i++
    const parts = read()
    i++
    return parts
  }
  const read = (): MathPart[] => {
    const parts: MathPart[] = []
    const add = (text: string) => {
      if (typeof parts.at(-1) === 'string') parts.push((parts.pop() as string) + text)
      else parts.push(text)
    }
    while (i < s.length && s[i] !== '}') {
      if (s.startsWith('\\frac', i)) {
        i += 5
        parts.push({ over: group(), under: group() })
      } else if (s.startsWith('\\_', i)) {
        i += 2
        add('_')
      } else if (s[i] === '^' || s[i] === '_') {
        const up = s[i++] === '^'
        const inside = group()
        parts.push(up ? { up: inside } : { down: inside })
      } else if (s[i] === '{') parts.push(...group())
      else add(s[i++])
    }
    return parts
  }
  return read()
}

/** A fórmula numa linha só, para a busca e o leitor de tela. */
const flat = (parts: MathPart[]): string => {
  const wrap = (list: MathPart[]) => {
    const text = flat(list)
    return /^[\p{L}\p{N}.,]*$/u.test(text) ? text : `(${text})`
  }
  const small = (list: MathPart[], digits: string, mark: string) => {
    const text = flat(list)
    return /^\d+$/.test(text) ? text.replace(/\d/g, (d) => digits[Number(d)]) : mark + wrap(list)
  }
  return parts.map((x) => (typeof x === 'string' ? x : 'up' in x ? small(x.up, '⁰¹²³⁴⁵⁶⁷⁸⁹', '^') : 'down' in x ? small(x.down, '₀₁₂₃₄₅₆₇₈₉', '_') : `${wrap(x.over)}/${wrap(x.under)}`)).join('')
}

// O $ de "R$ 10,00" não abre fórmula: ela começa e termina colada no cifrão.
const TOKENS = /`([^`\n]+)`|(?<!R)\$\$?(?!\s)([^$\n]+?)(?<!\s)\$\$?|\*\*(.+?)\*\*|==([^=\n]+)==|(?<![\p{L}\p{N}*])\*(?!\s)([^*\n]+?)(?<!\s)\*(?![\p{L}\p{N}*])/gu

export function inline(source: string): Inline[] {
  const out: Inline[] = []
  let from = 0
  for (const m of source.matchAll(TOKENS)) {
    if (m.index > from) out.push({ kind: 'text', text: source.slice(from, m.index) })
    const [, code, formula, strong, mark, em] = m
    if (code != null) out.push({ kind: 'code', text: code })
    else if (formula != null) {
      const parts = math(formula)
      out.push({ kind: 'math', text: flat(parts), math: parts })
    }
    else if (strong != null) out.push({ kind: 'strong', text: plain(strong) })
    else if (mark != null) out.push({ kind: 'mark', text: plain(mark) })
    else out.push({ kind: 'em', text: plain(em) })
    from = m.index + m[0].length
  }
  if (from < source.length) out.push({ kind: 'text', text: source.slice(from) })
  return out
}

export function blocks(source: string): Block[] {
  const out: Block[] = []
  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trim()
    if (!line) continue
    const ul = /^[-•]\s+(.*)/.exec(line)
    const ol = /^(\d+)\.\s+(.*)/.exec(line)
    const kind = ul ? 'ul' : ol ? 'ol' : 'p'
    const item = inline(ul?.[1] ?? ol?.[2] ?? line)
    const last = out.at(-1)
    if (kind !== 'p' && last?.kind === kind) last.items.push(item)
    else out.push({ kind, items: [item], ...(ol && { start: Number(ol[1]) }) })
  }
  return out
}

/** Sem marcação: para a busca e para textos alternativos. */
export const plain = (s: string): string => inline(s).map((x) => x.text).join('')

/** Para comparar: sem acento e em minúsculas. */
export const fold = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`
