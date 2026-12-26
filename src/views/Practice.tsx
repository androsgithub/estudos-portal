import { useState } from 'react'
import type { Module } from '@/lib/content'
import { openTraining, saveTraining, session, setCurrentPart, type Training } from '@/lib/training'
import { Button, ButtonLink, CardStage, Flashcard, Steps, Title } from '@/ui/bits'
import { Rich } from '@/ui/Rich'

/** Treino em voz alta: uma tarefa por vez. */
export function Practice({ module: m, training, part: n }: { module: Module; training: Training; part: number }) {
  const part = training.parts[n]
  // Sorteado ao entrar, ou o que ficou no meio.
  const [saved] = useState(() => openTraining(m.key, n))
  const [steps] = useState(() => saved?.steps ?? session(training, part))
  const [at, setAt] = useState(saved?.at ?? 0)
  const [open, setOpen] = useState(false)
  const step = steps[at]
  const hidden = step?.answer && !open
  const exit = `/${m.key}`

  const next = () => {
    if (hidden) return setOpen(true)
    // O diagnóstico é uma vez só: feito ele, a vez é da semana 1.
    const done = at === steps.length - 1
    if (done) setCurrentPart(m.key, Math.max(1, n))
    saveTraining(m.key, n, done ? null : { steps, at: at + 1 })
    setAt(at + 1)
    setOpen(false)
    scrollTo(0, 0)
  }

  if (!step)
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-5 text-center">
        <title>Treino · Estudos</title>
        <div className="max-w-120">
          <Title className="text-[1.625rem] md:text-[1.875rem]">{part.steps ? 'Diagnóstico feito' : 'Treino feito'}</Title>
          <p className="mt-2 text-ink2">{part.end ?? 'Com no máximo 1 desvio na gravação em dois dias seguidos, passe para a próxima semana.'}</p>
        </div>
        <ButtonLink main to={part.steps ? `${exit}/notas` : exit}>{part.steps ? 'Abrir as notas' : 'Voltar'}</ButtonLink>
      </main>
    )

  return (
    <div className="flex min-h-dvh flex-col">
      <title>{`${part.title} · Estudos`}</title>
      <Steps exit={exit} label="Sair do treino" n={at + 1} of={steps.length} />
      <CardStage actions={<Button main autoFocus onClick={next} className="min-h-15 w-full">{hidden ? (part.steps ? 'Ver exemplos' : 'Conferir') : at === steps.length - 1 ? 'Terminar' : 'Próxima'}</Button>}>
        <div aria-live="polite">
        <Flashcard color={m.color} label={step.label} front={step.text}>
          {step.answer && open && <div className="reveal"><Rich text={step.answer} className="text-[1.0625rem] md:text-lg big:text-[1.5rem]" /></div>}
        </Flashcard>
        </div>
      </CardStage>
    </div>
  )
}
