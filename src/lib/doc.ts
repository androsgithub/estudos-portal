/** Documento do TipTap, como fica guardado. */
export interface DocNode {
  type: string
  attrs?: Record<string, unknown>
  content?: DocNode[]
  marks?: { type: string; attrs?: Record<string, unknown> }[]
  text?: string
}

/** Ligação dentro do texto: outra nota (o id dela) ou um assunto do resumo ("ihc/01-fundamentos#3"). */
export const REF = 'ref'
/** Imagem guardada na conta: "notas:<caminho>". Na cópia publicada, "publicas:<caminho>". */
export const PRIVATE_IMAGE = 'notas:'
export const PUBLIC_IMAGE = 'publicas:'

const BLOCKS = new Set(['paragraph', 'heading', 'codeBlock'])

export function docText(node: DocNode | null | undefined): string {
  if (!node) return ''
  if (node.type === 'text') return node.text ?? ''
  if (node.type === REF) return String(node.attrs?.label ?? '')
  if (node.type === 'hardBreak') return '\n'
  const inside = (node.content ?? []).map(docText).join('')
  return BLOCKS.has(node.type) ? inside + '\n' : inside
}

export function* walk(node: DocNode | null | undefined): Generator<DocNode> {
  if (!node) return
  yield node
  for (const child of node.content ?? []) yield* walk(child)
}

export const refsOf = (doc: DocNode | null) => [...walk(doc)].filter((n) => n.type === REF).map((n) => String(n.attrs?.to ?? ''))
export const imagesOf = (doc: DocNode | null) =>
  [...walk(doc)].filter((n) => n.type === 'image').map((n) => String(n.attrs?.src ?? '')).filter((s) => s.startsWith(PRIVATE_IMAGE)).map((s) => s.slice(PRIVATE_IMAGE.length))

/** Troca nós por outros, sem mexer no original. */
export function mapDoc(node: DocNode, change: (n: DocNode) => DocNode): DocNode {
  const next = change(node)
  return next.content ? { ...next, content: next.content.map((c) => mapDoc(c, change)) } : next
}

export const textToDoc = (text: string): DocNode => ({
  type: 'doc',
  content: text.split(/\r?\n/).map((line) => (line ? { type: 'paragraph', content: [{ type: 'text', text: line }] } : { type: 'paragraph' })),
})
