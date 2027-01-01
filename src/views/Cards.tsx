import { useEffect, useRef, useState } from 'react'
import type { Module } from '@/lib/content'
import { intervalText, newCard, review, type Grade } from '@/lib/fsrs'
import { dueCards, getProgress, gradeCard, useProgress } from '@/lib/progress'
import { dayCards } from '@/lib/today'
import { Button, ButtonLink, CardStage, Flashcard, plural, Steps, Title } from '@/ui/bits'
import { Line, Rich } from '@/ui/Rich'
import { Origin } from '@/ui/Source'
import { Visual } from '@/ui/Visual'

const GRADES: [Grade, string][] = [[1, 'Errei'], [2, 'Difícil'], [3, 'Bom'], [4, 'Fácil']]

/** `day`: só os de hoje, com o limite do dia. */
export function Cards({ mods, exit, day }: { mods: Module[]; exit: string; day?: boolean }) {
  const progress = useProgress()
  // A fila é montada ao entrar. O que você erra volta no fim dela.
  const [{ queue, total }, setQueue] = useState(() => {
    const due = (day ? dayCards : dueCards)(mods, getProgress())
    return { queue: due, total: due.length }
  })
  const [open, setOpen] = useState(false)
  const current = queue[0]
  const state = current && (progress.flashcards[current.card.id] ?? newCard(current.card.id, current.module.key))

  // O botão usado some: o foco vai para a resposta ou para o cartão novo, e o leitor de tela lê o que mudou.
  const front = useRef<HTMLDivElement>(null)
  const back = useRef<HTMLDivElement>(null)
  const moved = useRef(false)
  useEffect(() => {
    if (moved.current) (open ? back : front).current?.focus({ preventScroll: true })
  }, [open, queue])

  const answer = (grade: Grade) => {
    moved.current = true
    gradeCard(current.card.id, current.module.key, grade)
    setQueue((x) => ({ ...x, queue: grade === 1 ? [...x.queue.slice(1), x.queue[0]] : x.queue.slice(1) }))
    setOpen(false)
    scrollTo(0, 0)
  }

  const show = () => {
    moved.current = true
    setOpen(true)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!current || e.ctrlKey || e.metaKey || e.altKey || e.repeat || document.querySelector('dialog[open], [role=dialog]')) return
      if (!open && (e.key === ' ' || e.key === 'Enter') && !(e.target as HTMLElement).closest('a, button')) {
        e.preventDefault()
        show()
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
          <Title className="text-[1.625rem] md:text-[1.875rem]">{total ? 'Revisão feita' : 'Nada para revisar hoje'}</Title>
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
      <CardStage
        actions={open ? (
          <div className="grid grid-cols-4 gap-2 md:gap-2.5">
            {GRADES.map(([g, name]) => (
              <button key={g} type="button" onClick={() => answer(g)} className={`flex min-h-15 flex-col items-center justify-center rounded-md border leading-snug transition-colors duration-150 ${g === 3 ? 'border-acc bg-acc text-acc-ink hover:bg-acc-hover' : 'border-strong hover:bg-panel'}`}>
                <span className="font-medium">{name}</span>
                <span className="text-[0.8125rem]">{intervalText(review(state, g).minutes)}</span>
              </button>
            ))}
          </div>
        ) : (
          <Button main onClick={show} className="min-h-15 w-full">Mostrar resposta</Button>
        )}
      >
        <div ref={front} tabIndex={-1} className="outline-none">
        <Flashcard color={current.module.color} front={<Line text={card.front} />}>
          {(open || (visual && card.visualPosition === 'front')) && (
            <>
              {card.visualPosition === 'front' && visual}
              {open && (
                <div ref={back} tabIndex={-1} className="reveal flex flex-col gap-4 outline-none">
                  <Rich text={card.back} className="md:text-lg big:text-[1.375rem]" />
                  {card.visualPosition !== 'front' && visual}
                  <Origin module={current.module} id={card.id} />
                </div>
              )}
            </>
          )}
        </Flashcard>
        </div>
      </CardStage>
    </div>
  )
}
