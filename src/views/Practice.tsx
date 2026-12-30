import { useEffect, useState, type ReactNode } from 'react'
import type { Module } from '@/lib/content'
import { deleteRecording, loadRecording, saveRecording, type Recording } from '@/lib/recordings'
import { addTally, getTallies, limitOf, mostCommon, openTraining, passed, saveTraining, session, setCurrentPart, talkAudio, total, type Kind, type Step, type Training } from '@/lib/training'
import { Button, ButtonLink, CardStage, Flashcard, plural, Steps, Title } from '@/ui/bits'
import { RecordingPlayer, RecordingTime, useRecorder } from '@/ui/Recording'
import { Rich } from '@/ui/Rich'

const deviations = (n: number) => (n ? plural(n, 'desvio', 'desvios') : 'nenhum desvio')
const big = 'min-h-15 w-full'

/** Gravações desta visita, para o treino seguir mesmo se o navegador não deixar guardar. */
const kept = new Map<string, Recording>()
const keep = (key: string, r: Recording) => {
  kept.set(key, r)
  void saveRecording(key, r).catch(() => {})
}
const drop = (key: string) => {
  kept.delete(key)
  return deleteRecording(key).catch(() => {})
}
/** `undefined` enquanto procura; `null` se não há gravação. */
function useRecording(key: string) {
  const [found, setFound] = useState<Recording | null | undefined>(() => kept.get(key))
  useEffect(() => {
    if (kept.has(key)) return
    let gone = false
    void loadRecording(key).catch(() => undefined).then((r) => { if (!gone) setFound(r ?? null) })
    return () => void (gone = true)
  }, [key])
  return found
}

interface TaskProps {
  color: string
  step: Step
  last: boolean
  onNext: () => void
}

function SpeakTask({ color, step, last, onNext }: TaskProps) {
  const [open, setOpen] = useState(false)
  const hidden = step.answer && !open
  return (
    <CardStage actions={<Button main autoFocus onClick={() => (hidden ? setOpen(true) : onNext())} className={big}>{hidden ? 'Conferir' : last ? 'Terminar' : 'Próxima'}</Button>}>
      <div aria-live="polite">
        <Flashcard color={color} label={step.label} front={step.text}>
          {step.answer && open && <div className="reveal"><Rich text={step.answer} className="text-[1.0625rem] md:text-lg big:text-[1.5rem]" /></div>}
        </Flashcard>
      </div>
    </CardStage>
  )
}

function RecordTask({ color, step, last, onNext, audio, minutes }: TaskProps & { audio: string; minutes: number }) {
  const [done, setDone] = useState<Recording>()
  const { state, seconds, start, stop } = useRecorder(minutes * 60, (r) => {
    keep(audio, r)
    setDone(r)
  })
  const on = state === 'on'
  const failed = state === 'failed'
  // Sem gravação aqui, a de outro dia não pode aparecer na hora de contar.
  const outside = () => void drop(audio).then(onNext)
  let below: ReactNode
  if (on) below = <RecordingTime seconds={seconds} limit={minutes * 60} />
  else if (done && state === 'idle') below = <RecordingPlayer recording={done} />
  else if (failed) below = <p role="alert" className="text-ink2">O navegador não liberou o microfone. Libere nas permissões do site e tente de novo, ou use o gravador do celular.</p>
  return (
    <CardStage
      actions={
        <div className="flex flex-col gap-2">
          {on ? (
            <Button key="stop" main autoFocus onClick={stop} className={big}>Parar</Button>
          ) : done ? (
            <Button key="next" main autoFocus onClick={onNext} className={big}>{last ? 'Terminar' : 'Próxima'}</Button>
          ) : (
            <Button key="start" main autoFocus disabled={state === 'asking'} onClick={() => void start()} className={big}>{failed ? 'Tentar de novo' : 'Gravar'}</Button>
          )}
          {done && !on ? (
            <Button disabled={state === 'asking'} onClick={() => void start()} className="w-full border-0">Gravar de novo</Button>
          ) : (
            <Button onClick={outside} className={`w-full border-0 ${on ? 'invisible' : ''}`}>{last ? 'Terminar sem gravar aqui' : 'Gravei em outro lugar'}</Button>
          )}
        </div>
      }
    >
      <Flashcard color={color} label={step.label} front={step.text}>{below}</Flashcard>
    </CardStage>
  )
}

/** Um botão para cada tipo de desvio: um toque, um desvio. Só guarda depois de ouvir até o fim. */
function CountTask({ color, step, onNext, audio, minutes, kinds, onCount }: TaskProps & { audio: string; minutes: number; kinds: [number, Kind][]; onCount: (seconds: number, counts: Record<number, number>) => void }) {
  const recording = useRecording(audio)
  const [heard, setHeard] = useState(false)
  const [taps, setTaps] = useState<number[]>([])
  if (recording === undefined) return null
  const count = (k: number) => taps.filter((t) => t === k).length
  const save = () => {
    onCount(recording?.seconds ?? minutes * 60, Object.fromEntries(kinds.map(([k]) => [k, count(k)])))
    onNext()
  }
  const ready = heard || !recording
  return (
    <CardStage actions={ready ? <Button main onClick={save} className={big}>Guardar {plural(taps.length, 'desvio', 'desvios')}</Button> : <Button onClick={onNext} className={big}>Pular sem contar</Button>}>
      <Flashcard color={color} label={step.label} front={step.text}>
        {recording ? <RecordingPlayer main={!heard} recording={recording} onEnd={() => setHeard(true)} /> : <p className="text-ink2">Ouça a gravação que você fez em outro lugar.</p>}
        <div className={`grid gap-2.5 ${kinds.length > 1 ? 'md:grid-cols-3' : ''}`}>
          {kinds.map(([k, { name, examples }]) => (
            <button key={k} type="button" onClick={() => setTaps([...taps, k])} className="flex min-h-18 touch-manipulation items-center justify-between gap-3 rounded-[10px] border border-strong bg-bg px-4 py-3 text-left transition-colors duration-150 hover:bg-accent active:bg-sel md:min-h-24">
              <span>
                <span className="block font-semibold big:text-lg">{name}</span>
                <span className="block text-sm text-mute big:text-base">{examples}</span>
              </span>
              <span className="text-[1.625rem] font-semibold tabular-nums">{count(k)}</span>
            </button>
          ))}
        </div>
        <Button disabled={!taps.length} onClick={() => setTaps(taps.slice(0, -1))} className="self-start">Desfazer o último</Button>
      </Flashcard>
    </CardStage>
  )
}

/** A mesma fala no primeiro diagnóstico e agora. */
function Compare({ name, before, now }: { name: string; before: string; now: string }) {
  const a = useRecording(before)
  const b = useRecording(now)
  if (!a || !b) return null
  return (
    <section className="flex flex-col gap-3 rounded-[16px] bg-panel p-5 text-left">
      <h2 className="font-semibold">{name}</h2>
      <p className="text-sm text-mute">Na primeira vez</p>
      <RecordingPlayer recording={a} name={`${name}, na primeira vez`} />
      <p className="text-sm text-mute">Agora</p>
      <RecordingPlayer recording={b} name={`${name}, agora`} />
    </section>
  )
}

/** O que dizer no fim, e qual parte vem depois. */
function outcome(training: Training, key: string, n: number, since: string) {
  const part = training.parts[n]
  const tallies = getTallies(key)
  const mine = tallies.filter((t) => t.part === n && t.at >= since)
  if (part.talks) {
    const top = mostCommon(mine, training.kinds)
    // Nada apareceu: vale treinar tudo junto, na última semana. Sem contar, começa do começo.
    const next = top ? training.parts.findIndex((p) => p.kind === top.kind) : mine.length ? training.parts.length - 1 : 1
    const found = top ? `O que mais apareceu foi ${training.kinds[top.kind].name.toLowerCase()}: ${plural(top.count, 'vez', 'vezes')}.` : mine.length ? 'Nenhum desvio apareceu.' : 'Você não contou os desvios.'
    const each = top && mine.length === part.talks.length ? part.talks.map((t, i) => `${t.name}: ${deviations(total(mine[i]))}`) : []
    return { next, text: found, each, then: `Comece pela ${training.parts[next].title.toLowerCase()}.` }
  }
  const before = tallies.filter((t) => t.part === n && t.at < since).at(-1)
  const now = mine.at(-1)
  const text = now ? `Desta vez, ${deviations(total(now))}.${before ? ` No treino anterior, ${total(before) === 1 ? 'foi 1' : total(before) ? `foram ${total(before)}` : 'nenhum'}.` : ''}` : ''
  if (now && passed(tallies, n, part)) {
    const next = training.parts[n + 1]
    return { next: next ? n + 1 : n, text, then: `Você foi bem em dois dias de treino. ${next ? `Agora é a ${next.title.toLowerCase()}.` : part.end}` }
  }
  return { next: n, text, then: `Com no máximo ${deviations(limitOf(part))} por minuto em dois dias de treino seguidos, você passa de semana.` }
}

/** Treino em voz alta: uma tarefa por vez. */
export function Practice({ module: m, training, part: n }: { module: Module; training: Training; part: number }) {
  const part = training.parts[n]
  // Sorteado ao entrar, ou o que ficou no meio.
  const [open] = useState(() => openTraining(m.key, n) ?? { steps: session(training, part, getTallies(m.key).some((t) => t.part === n)), at: 0, since: new Date().toISOString() })
  const { steps, since } = open
  const [at, setAt] = useState(open.at)
  const [end, setEnd] = useState<ReturnType<typeof outcome>>()
  const step = steps[at]
  const exit = `/${m.weeks[n - 1]?.key ?? m.key}`
  const place = (audio: string) => `${m.key}/${n}/${audio}`

  const next = () => {
    if (at === steps.length - 1) {
      const o = outcome(training, m.key, n, since)
      setCurrentPart(m.key, o.next)
      saveTraining(m.key, n, null)
      setEnd(o)
    } else saveTraining(m.key, n, { steps, at: at + 1, since })
    setAt(at + 1)
    scrollTo(0, 0)
  }

  if (end)
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-5 py-10 text-center">
        <title>Treino · Estudos</title>
        <div className="flex max-w-120 flex-col gap-2">
          <Title className="text-[1.625rem] md:text-[1.875rem]">{part.talks ? 'Diagnóstico feito' : 'Treino feito'}</Title>
          {end.text && <p>{end.text}</p>}
          {end.each?.map((line) => <p key={line} className="text-ink2">{line}</p>)}
          <p className="font-medium">{end.then}</p>
        </div>
        {part.talks && steps.some((s) => s.record?.audio === talkAudio(0, true)) && (
          <div className="flex w-full max-w-120 flex-col gap-4">
            {part.talks.map((t, i) => <Compare key={t.name} name={t.name} before={place(talkAudio(i, false))} now={place(talkAudio(i, true))} />)}
          </div>
        )}
        <ButtonLink main to={exit}>Voltar</ButtonLink>
      </main>
    )

  const { record, count } = step
  const props = { color: m.color, step, last: at === steps.length - 1, onNext: next }
  return (
    <div className="flex min-h-dvh flex-col">
      <title>{`${part.title} · Estudos`}</title>
      <Steps exit={exit} label="Sair do treino" n={at + 1} of={steps.length} />
      {/* A tela da tarefa é trocada inteira: quem avisa o leitor de tela é esta linha, que fica. */}
      <p aria-live="polite" className="sr-only">{step.label}: {step.text}</p>
      {record ? (
        <RecordTask key={at} {...props} audio={place(record.audio)} minutes={record.minutes} />
      ) : count ? (
        <CountTask
          key={at}
          {...props}
          audio={place(count.audio)}
          minutes={count.minutes}
          kinds={count.kinds.map((k) => [k, training.kinds[k]])}
          onCount={(seconds, counts) => addTally(m.key, { at: new Date().toISOString(), part: n, seconds, counts })}
        />
      ) : (
        <SpeakTask key={at} {...props} />
      )}
    </div>
  )
}
