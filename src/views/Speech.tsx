import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { findModule } from '@/lib/content'
import { getProgress } from '@/lib/progress'
import { answerSpeech, drawSpeech, shortName, VOWELS, type Exercise } from '@/lib/speech'
import { Button, ButtonLink, CardStage, Flashcard, Steps, Title } from '@/ui/bits'

const { color } = findModule('eloquencia/02-diccao-e-fluencia')!

/** Os sons com as cinco vogais: uma linha por vogal, para ler em voz alta de cima a baixo. */
const Sounds = ({ sounds }: { sounds: string[] }) => (
  <span className="mt-4 flex flex-col gap-2.5 text-[2.25rem] leading-tight md:mt-6 md:gap-3 md:text-[2.875rem] big:gap-4 big:text-[3.5rem]">
    {VOWELS.map((v) => (
      <span key={v} className="flex justify-evenly">
        {sounds.map((s) => <span key={s} className="min-w-[2.6em] text-center">{s}<span className="text-[#9a3412]">{v}</span></span>)}
      </span>
    ))}
  </span>
)

/** Conta o tempo da fala livre. Não grava nada: para isso há o treino do módulo. */
function Countdown({ seconds }: { seconds: number }) {
  const [end, setEnd] = useState<number>()
  const [left, setLeft] = useState(seconds)
  useEffect(() => {
    if (!end) return
    const timer = setInterval(() => {
      const s = Math.max(0, Math.ceil((end - Date.now()) / 1000))
      setLeft(s)
      if (!s) clearInterval(timer)
    }, 200)
    return () => clearInterval(timer)
  }, [end])
  const start = () => {
    setLeft(seconds)
    setEnd(Date.now() + seconds * 1000)
  }
  if (end && left) return <p role="timer" className="flex min-h-11 items-center text-[1.625rem] font-semibold tabular-nums">{left} s</p>
  return (
    <div className="flex min-h-11 items-center gap-4">
      <Button onClick={start}>{end ? 'Contar de novo' : `Contar ${seconds} segundos`}</Button>
      {end && <p role="status">Tempo!</p>}
    </div>
  )
}

/** Exercícios de fala: um de cada tipo, sorteados. A pessoa diz em voz alta e conta se embolou; o que embolou volta antes. */
export function Speech() {
  const exit: string = useLocation().state?.from ?? '/'
  const [list, setList] = useState<Exercise[]>(() => drawSpeech(getProgress()))
  const [answers, setAnswers] = useState<boolean[]>([])
  const at = answers.length
  const e = list[at]

  const answer = (clean: boolean) => {
    answerSpeech(e.id, clean)
    setAnswers([...answers, clean])
    scrollTo(0, 0)
  }
  useEffect(() => {
    const onKey = (k: KeyboardEvent) => {
      if (!e || k.ctrlKey || k.metaKey || k.altKey || k.repeat) return
      if (k.key === '1') answer(false)
      else if (k.key === '2') answer(true)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  })

  if (!e) {
    const missed = list.filter((_, i) => !answers[i])
    const clean = list.length - missed.length
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-5 py-10 text-center">
        <title>Fala · Estudos</title>
        <div className="flex max-w-130 flex-col gap-2">
          <Title className="text-[1.625rem] md:text-[1.875rem]">Fala feita</Title>
          <p role="status">{missed.length ? `${clean} de ${list.length} sem embolar.` : 'Nada embolou.'}</p>
          {missed.length > 0 && (
            <div className="mt-2">
              <p className="text-mute">Da próxima vez, estes vêm antes:</p>
              <ul className="mt-1 flex flex-col gap-1 font-medium">{missed.map((x) => <li key={x.id}>{shortName(x)}</li>)}</ul>
            </div>
          )}
        </div>
        <div className="flex flex-wrap justify-center gap-2.5">
          <ButtonLink main to={exit}>{exit === '/' ? 'Voltar para Hoje' : 'Voltar'}</ButtonLink>
          <Button onClick={() => { setList(drawSpeech(getProgress())); setAnswers([]) }}>Mais 5</Button>
        </div>
      </main>
    )
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <title>Fala · Estudos</title>
      <Steps exit={exit} label="Sair da fala" n={at + 1} of={list.length} />
      <p aria-live="polite" className="sr-only">{e.say}: {shortName(e)}</p>
      <CardStage
        actions={
          <div className="grid grid-cols-2 gap-2.5">
            <Button onClick={() => answer(false)} className="min-h-15">Embolou</Button>
            <Button main onClick={() => answer(true)} className="min-h-15">Saiu limpo</Button>
          </div>
        }
      >
        <Flashcard key={e.id} color={color} label={e.say} tall={!!e.sounds} front={e.sounds ? <Sounds sounds={e.sounds} /> : e.text}>
          {e.seconds && <Countdown seconds={e.seconds} />}
        </Flashcard>
      </CardStage>
    </div>
  )
}
