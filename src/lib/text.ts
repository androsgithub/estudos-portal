/** Texto das questões e cartões: **negrito**, *itálico*, `código`, ==marca==, $fórmula$ e listas. */
export type Inline = { kind: 'text' | 'strong' | 'em' | 'code' | 'mark' | 'math'; text: string }
export type Block = { kind: 'p' | 'ul' | 'ol'; items: Inline[][]; start?: number }

const SYMBOLS: [RegExp, string][] = [
  [/\\left|\\right/g, ''],
  [/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2'],
  [/\\text\{([^{}]+)\}/g, '$1'],
  [/\\log_\{?2\}?/g, 'log₂'],
  [/\\cdot/g, '·'],
  [/\\times/g, '×'],
  [/\\leftrightarrow/g, '↔'],
  [/\\(?:to|rightarrow)/g, '→'],
  [/\\leq?(?![a-z])/g, '≤'],
  [/\\geq?(?![a-z])/g, '≥'],
  [/\\neq/g, '≠'],
  [/\\approx/g, '≈'],
  [/\\pm/g, '±'],
  [/\\_/g, '_'],
]
const math = (s: string) => SYMBOLS.reduce((t, [from, to]) => t.replace(from, to), s).replace(/\s+/g, ' ').trim()

// O $ de "R$ 10,00" não abre fórmula: ela começa e termina colada no cifrão.
const TOKENS = /`([^`\n]+)`|(?<!R)\$\$?(?!\s)([^$\n]+?)(?<!\s)\$\$?|\*\*(.+?)\*\*|==([^=\n]+)==|(?<![\p{L}\p{N}*])\*(?!\s)([^*\n]+?)(?<!\s)\*(?![\p{L}\p{N}*])/gu

export function inline(source: string): Inline[] {
  const out: Inline[] = []
  let from = 0
  for (const m of source.matchAll(TOKENS)) {
    if (m.index > from) out.push({ kind: 'text', text: source.slice(from, m.index) })
    const [, code, formula, strong, mark, em] = m
    if (code != null) out.push({ kind: 'code', text: code })
    else if (formula != null) out.push({ kind: 'math', text: math(formula) })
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
