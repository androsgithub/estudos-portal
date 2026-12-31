/** Pinta só o que ajuda a ler: comentário, texto entre aspas e palavra da linguagem. Não é um analisador de verdade. */
const WORDS = {
  csharp: 'abstract as async await base bool break case catch class const continue decimal default do double else enum event explicit false finally for foreach get global if implicit in init int interface internal is lock long nameof namespace new not null object operator or out override params private protected public readonly record ref required return sealed set static string struct switch this throw true try typeof using var virtual void when where while with yield',
  sql: 'add all alter analyze and as asc begin between by case check coalesce column commit concurrently conflict constraint create cross default delete desc distinct do drop else end exists explain extract false filter for foreign from full generated group having if in index inner insert into interval is join key left like limit locked not nothing null numeric offset on or order over partition policy primary recursive references returning right rollback select set skip table then timestamptz to true union unique update using values view when where with',
  ts: 'as async await break case catch class const continue default do else export extends false finally for from function if implements import in instanceof interface let new null of private public readonly return static switch this throw true try type typeof undefined var void while',
  html: 'const function let null return script var',
  sh: 'case do done elif else esac fi for function if in then until while',
  json: 'false null true',
  yaml: 'false null true',
  txt: '',
}
type Lang = keyof typeof WORDS
const COMMENT: Partial<Record<Lang, string>> = { sql: '--.*', sh: '(?<=^|\\s)#.*', yaml: '(?<=^|\\s)#.*', html: '<!--[\\s\\S]*?-->|(?<!:)\\/\\/.*', csharp: '\\/\\/.*', ts: '\\/\\/.*' }
const TEXT: Record<Lang, string> = {
  csharp: '\\$?"""[\\s\\S]*?"""|\\$"(?:\\{\\{|\\{[^{}]*\\}|\\\\.|[^"\\\\\\n{])*"|@?"(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])\'',
  sql: "'(?:''|[^'])*'",
  ts: '`(?:\\\\.|[^`\\\\])*`|"(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\'',
  html: '"[^"\\n]*"|\'[^\'\\n]*\'',
  sh: '"(?:\\\\.|[^"\\\\])*"|\'[^\']*\'',
  json: '"(?:\\\\.|[^"\\\\\\n])*"',
  yaml: '"[^"\\n]*"|\'[^\'\\n]*\'',
  txt: '(?!)',
}

export function paint(text: string, lang: Lang): { text: string; kind?: 'comment' | 'text' | 'word' }[] {
  const words = new Set(WORDS[lang].split(' '))
  const all = new RegExp(`(?<comment>${COMMENT[lang] ?? '(?!)'})|(?<text>${TEXT[lang]})|(?<word>[\\p{L}_][\\p{L}\\d_]*)`, 'gmu')
  const out: ReturnType<typeof paint> = []
  let last = 0
  for (const m of text.matchAll(all)) {
    const kind = m.groups?.comment ? 'comment' : m.groups?.text ? 'text' : words.has(lang === 'sql' ? m[0].toLowerCase() : m[0]) ? 'word' : undefined
    if (!kind) continue
    if (m.index > last) out.push({ text: text.slice(last, m.index) })
    out.push({ text: m[0], kind })
    last = m.index + m[0].length
  }
  if (last < text.length) out.push({ text: text.slice(last) })
  return out
}
