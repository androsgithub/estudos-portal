import { useEffect, useState } from 'react'
import { subjectOf, type Module } from '@/lib/content'
import { shuffle } from '@/lib/quiz'
import { Button, CardStage, Flashcard, Steps } from '@/ui/bits'
import { Line, Rich } from '@/ui/Rich'
import { Origin } from '@/ui/Source'
import { Visual } from '@/ui/Visual'

/** Folhear: todos os cartões, misturados, para ver e testar sem dar nota nem mexer nos prazos. */
export function Browse({ mods, exit }: { mods: Module[]; exit: string }) {
  const [list] = useState(() => shuffle(mods.flatMap((module) => module.cards.map((card) => ({ card, module })))))
  const [at, setAt] = useState(0)
  const [open, setOpen] = useState(false)
  const { card, module } = list[at]
  const last = at === list.length - 1

  const go = (to: number) => {
    setAt(to)
    setOpen(false)
    scrollTo(0, 0)
  }
  const forward = () => (open ? go(last ? 0 : at + 1) : setOpen(true))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || document.querySelector('dialog[open], [role=dialog]')) return
      if (e.key === 'ArrowLeft' && at > 0) go(at - 1)
      else if (e.key === 'ArrowRight') go(last ? 0 : at + 1)
      else if ((e.key === ' ' || e.key === 'Enter') && !(e.target as HTMLElement).closest('a, button')) {
        e.preventDefault()
        forward()
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  })

  const visual = card.visual && <div className="w-full max-w-120"><Visual v={card.visual} /></div>
  const front = card.visualPosition === 'front'
  return (
    <div className="flex min-h-dvh flex-col">
      <title>Folhear cartões · Estudos</title>
      <Steps exit={exit} label="Sair dos cartões" n={at + 1} of={list.length} />
      <CardStage
        actions={
          <div className="flex gap-2.5">
            <Button disabled={!at} onClick={() => go(at - 1)} className="min-h-15">Anterior</Button>
            <Button main onClick={forward} className="min-h-15 flex-1">{open ? (last ? 'Voltar ao primeiro' : 'Próximo') : 'Mostrar resposta'}</Button>
          </div>
        }
      >
        <div aria-live="polite">
          <Flashcard key={card.id} color={module.color} label={subjectOf(module).title} front={<Line text={card.front} />}>
            {(open || (visual && front)) && (
              <>
                {front && visual}
                {open && (
                  <div className="reveal flex flex-col gap-4">
                    <Rich text={card.back} className="md:text-lg big:text-[1.375rem]" />
                    {!front && visual}
                    <Origin module={module} id={card.id} />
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
