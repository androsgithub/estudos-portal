import { blocks, inline, type Inline } from '@/lib/text'

const Piece = ({ kind, text }: Inline) => {
  if (kind === 'strong') return <strong className="font-semibold text-ink">{text}</strong>
  if (kind === 'em') return <em>{text}</em>
  if (kind === 'mark') return <strong className="font-semibold text-ink">{text}</strong>
  if (kind === 'code') return <code className="rounded-sm bg-panel px-1 py-0.5 font-mono text-[.9em]">{text}</code>
  if (kind === 'math') return <span className="whitespace-nowrap italic">{text}</span>
  return text
}
const Pieces = ({ list }: { list: Inline[] }) => list.map((x, i) => <Piece key={i} {...x} />)

/** Uma linha só: perguntas e alternativas. */
export const Line = ({ text }: { text: string }) => <Pieces list={inline(text)} />

/** Parágrafos e listas: explicações e respostas. */
export function Rich({ text, className = '' }: { text: string; className?: string }) {
  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      {blocks(text).map((b, i) => {
        if (b.kind === 'p') return <p key={i}><Pieces list={b.items[0]} /></p>
        const items = b.items.map((x, k) => <li key={k}><Pieces list={x} /></li>)
        return b.kind === 'ul' ? (
          <ul key={i} className="flex list-disc flex-col gap-1.5 pl-5">{items}</ul>
        ) : (
          <ol key={i} start={b.start} className="flex list-decimal flex-col gap-1.5 pl-5">{items}</ol>
        )
      })}
    </div>
  )
}
