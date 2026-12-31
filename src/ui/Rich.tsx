import { blocks, inline, type Inline, type MathPart } from '@/lib/text'

/** Letra de fórmula é inclinada; número, sinal e nome de função (sen, cos, log) ficam retos. */
const Letters = ({ text }: { text: string }) => text.split(/(\p{L}\p{M}*(?:\p{L}\p{M}*)*)/u).map((x, i) => (i % 2 && [...x.normalize('NFC')].length === 1 ? <i key={i}>{x}</i> : x))

const Formula = ({ parts }: { parts: MathPart[] }) =>
  parts.map((x, i) => {
    if (typeof x === 'string') return <Letters key={i} text={x} />
    if ('up' in x) return <sup key={i} className="text-[.72em]"><Formula parts={x.up} /></sup>
    if ('down' in x) return <sub key={i} className="text-[.72em]"><Formula parts={x.down} /></sub>
    return (
      <span key={i} className="mx-[.15em] inline-flex flex-col items-center align-middle text-[.88em] leading-tight">
        <span className="border-b border-current px-[.25em] pb-px"><Formula parts={x.over} /></span>
        <span className="px-[.25em] pt-px"><Formula parts={x.under} /></span>
      </span>
    )
  })

const Piece = ({ kind, text, math }: Inline) => {
  if (kind === 'strong') return <strong className="font-semibold text-ink">{text}</strong>
  if (kind === 'em') return <em>{text}</em>
  if (kind === 'mark') return <strong className="font-semibold text-ink">{text}</strong>
  if (kind === 'code') return <code className="rounded-sm bg-panel px-1 py-0.5 font-mono text-[.9em]">{text}</code>
  if (kind === 'math')
    return (
      <span className="whitespace-nowrap">
        <span className="sr-only">{text}</span>
        <span aria-hidden="true"><Formula parts={math ?? [text]} /></span>
      </span>
    )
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
