import { useState } from 'react'
import type { Module } from '@/lib/content'
import { session, setCurrentPart, type Training } from '@/lib/training'
import { Button, ButtonLink, Steps, Title } from '@/ui/bits'
import { Rich } from '@/ui/Rich'

/** Treino em voz alta: uma tarefa por vez. */
export function Practice({ module: m, training, part: n }: { module: Module; training: Training; part: number }) {
  const part = training.parts[n]
  // Sorteado ao entrar.
  const [steps] = useState(() => session(training, part))
  const [at, setAt] = useState(0)
  const [open, setOpen] = useState(false)
  const step = steps[at]
  const hidden = step?.answer && !open
  const exit = `/${m.key}`

  const next = () => {
    if (hidden) return setOpen(true)
    // O diagnóstico é uma vez só: feito ele, a vez é da semana 1.
    if (at === steps.length - 1) setCurrentPart(m.key, Math.max(1, n))
    setAt(at + 1)
    setOpen(false)
    scrollTo(0, 0)
  }

  if (!step)
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-5 text-center">
        <title>Treino · Estudos</title>
        <div className="max-w-120">
          <Title className="text-[26px] md:text-[30px]">{part.steps ? 'Diagnóstico feito' : 'Treino feito'}</Title>
          <p className="mt-2 text-ink2">{part.end ?? 'Com no máximo 1 desvio na gravação em dois dias seguidos, passe para a próxima semana.'}</p>
        </div>
        <ButtonLink main to={part.steps ? `${exit}/notas` : exit}>{part.steps ? 'Abrir as notas' : 'Voltar'}</ButtonLink>
      </main>
    )

  return (
    <div className="flex min-h-dvh flex-col">
      <title>{`${part.title} · Estudos`}</title>
      <Steps exit={exit} label="Sair do treino" n={at + 1} of={steps.length} />
      <main className="mx-auto flex w-full max-w-150 flex-1 flex-col justify-center gap-5 px-5 py-4">
        <div>
          <p className="mb-2 text-mute">{step.label}</p>
          <h1 className="font-serif text-[23px] leading-snug font-bold text-pretty md:text-[28px]">{step.text}</h1>
        </div>
        {step.answer && open && (
          <div className="reveal border-t border-line pt-5">
            <Rich text={step.answer} className="text-[17px] text-ink2 md:text-lg" />
          </div>
        )}
      </main>
      <footer className="sticky bottom-0 mx-auto w-full max-w-150 bg-bg px-5 pt-3 pb-5 md:pb-10">
        <Button main autoFocus onClick={next} className="min-h-15 w-full">{hidden ? (part.steps ? 'Ver exemplos' : 'Conferir') : at === steps.length - 1 ? 'Terminar' : 'Próxima'}</Button>
      </footer>
    </div>
  )
}
