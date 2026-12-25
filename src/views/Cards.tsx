import { useEffect, useState } from 'react'
import type { Module } from '@/lib/content'
import { intervalText, newCard, review, type Grade } from '@/lib/fsrs'
import { dueCards, getProgress, gradeCard, useProgress } from '@/lib/progress'
import { ButtonLink, Button, plural, Steps, Title } from '@/ui/bits'
import { Line, Rich } from '@/ui/Rich'
import { Origin } from '@/ui/Source'
import { Visual } from '@/ui/Visual'

const GRADES: [Grade, string][] = [[1, 'Errei'], [2, 'Difícil'], [3, 'Bom'], [4, 'Fácil']]

export function Cards({ mods, exit }: { mods: Module[]; exit: string }) {
  const progress = useProgress()
  // A fila é montada ao entrar. O que você erra volta no fim dela.
  const [{ queue, total }, setQueue] = useState(() => {
    const due = dueCards(mods, getProgress())
    return { queue: due, total: due.length }
  })
  const [open, setOpen] = useState(false)
  const current = queue[0]
  const state = current && (progress.flashcards[current.card.id] ?? newCard(current.card.id, current.module.key))

  const answer = (grade: Grade) => {
    gradeCard(current.card.id, current.module.key, grade)
    setQueue((x) => ({ ...x, queue: grade === 1 ? [...x.queue.slice(1), x.queue[0]] : x.queue.slice(1) }))
    setOpen(false)
    scrollTo(0, 0)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!current || e.ctrlKey || e.metaKey || e.altKey || e.repeat || document.querySelector('dialog[open]')) return
      if (!open && (e.key === ' ' || e.key === 'Enter') && !(e.target as HTMLElement).closest('a, button')) {
        e.preventDefault()
        setOpen(true)
      } else if (open && '1234'.includes(e.key)) answer(Number(e.key) as Grade)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  })

  if (!current)
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-5 text-center">
        <title>Cartões · Estudos</title>
        <div>
          <Title className="text-[26px] md:text-[30px]">{total ? 'Revisão feita' : 'Nada para revisar hoje'}</Title>
          {total > 0 && <p className="mt-2 text-ink2">{plural(total, 'cartão revisado', 'cartões revisados')}</p>}
        </div>
        <ButtonLink main to={exit}>Voltar</ButtonLink>
      </main>
    )

  const { card } = current
  const visual = card.visual && <div className="w-full max-w-120"><Visual v={card.visual} /></div>
  return (
    <div className="flex min-h-dvh flex-col">
      <title>Cartões · Estudos</title>
      <Steps exit={exit} label="Sair da revisão" n={total - queue.length + 1} of={total} />
      <main className="mx-auto flex w-full max-w-150 flex-1 flex-col justify-center gap-5 px-5 py-4">
        <h1 className="font-serif text-[23px] leading-snug font-bold text-pretty md:text-[28px]"><Line text={card.front} /></h1>
        {card.visualPosition === 'front' && visual}
        {open && (
          <div className="reveal flex flex-col gap-5 border-t border-line pt-5">
            <Rich text={card.back} className="text-ink2" />
            {card.visualPosition !== 'front' && visual}
            <Origin module={current.module} id={card.id} />
          </div>
        )}
      </main>
      <footer className="sticky bottom-0 mx-auto w-full max-w-150 bg-bg px-5 pt-3 pb-5 md:pb-10">
        {open ? (
          <div className="grid grid-cols-4 gap-2">
            {GRADES.map(([g, name]) => (
              <button key={g} type="button" onClick={() => answer(g)} className={`flex min-h-15 flex-col items-center justify-center rounded-md border leading-snug transition-colors duration-150 ${g === 3 ? 'border-acc bg-acc text-acc-ink hover:bg-acc-hover' : 'border-strong hover:bg-panel'}`}>
                <span className="font-medium">{name}</span>
                <span className="text-[13px]">{intervalText(review(state, g).minutes)}</span>
              </button>
            ))}
          </div>
        ) : (
          <Button main onClick={() => setOpen(true)} className="min-h-15 w-full">Mostrar resposta</Button>
        )}
      </footer>
    </div>
  )
}
