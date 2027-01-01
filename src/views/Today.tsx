import { ArrowLeftRight, Check } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { findModule, modules, subjectOf, type Module } from '@/lib/content'
import { tomorrow } from '@/lib/day'
import { gradeText, useProgress, useQuizzes, type Progress } from '@/lib/progress'
import { speechSteps, speechToday } from '@/lib/speech'
import { cardMinutes, cardsToday, dayCards, dayStudy, getSwaps, saveSwaps, SPEECH_MINUTES, studiedToday, studyMinutes, weekName } from '@/lib/today'
import { useUpdate } from '@/lib/update'
import { Button, ButtonLink, plural, Scene, Title } from '@/ui/bits'
import { Shell } from '@/ui/Shell'

const speechModule = findModule('eloquencia/02-diccao-e-fluencia')!

interface Task {
  /** Matéria ou tipo, e o tempo. */
  kind: string
  title: string
  detail: string
  action: string
  to: string
  minutes: number
  /** Cor do módulo. Sem ela, o fundo é neutro. */
  color?: string
  art: (big: boolean) => ReactNode
  swap?: () => void
}

/** Até três capas de matérias diferentes, em leque, como cartões na mão. */
function Fan({ mods, big }: { mods: Module[]; big: boolean }) {
  const list = [...new Map(mods.map((m) => [subjectOf(m).id, m])).values()].slice(0, 3)
  const turn = [['-rotate-8'], ['-rotate-5', 'rotate-5'], ['-rotate-10', 'z-10 -translate-y-[6%]', 'rotate-10']][list.length - 1]
  return (
    <div aria-hidden="true" className={`flex flex-none justify-center py-3 ${big ? 'pr-2 md:py-5' : ''}`}>
      {list.map((m, i) => (
        <span key={m.key} style={{ backgroundColor: m.color }} className={`flex aspect-3/4 items-center justify-center rounded-[10px] border border-black/15 not-first:-ml-8 md:rounded-[14px] ${big ? 'w-17 md:w-22 lg:w-38 lg:not-first:-ml-14 xl:w-44 big:w-54' : 'w-15 md:w-20'} ${turn[i]}`}>
          <Scene module={m} className="w-[92%]" />
        </span>
      ))}
    </div>
  )
}

const sceneOf = (m: Module) => (big: boolean) => <Scene module={m} className={big ? 'w-36 md:w-[34%] md:max-w-88 big:max-w-110 huge:max-w-92' : 'w-26 md:w-36 big:w-46'} />

/** A tarefa da vez. A área toda é o link; "Trocar" fica por cima dela. */
function Hero({ task: t }: { task: Task }) {
  return (
    <section className={`relative flex items-center justify-between gap-3 overflow-hidden rounded-[16px] py-4 pr-3 pl-5 md:min-h-84 big:min-h-116 huge:min-h-100 big:pl-16 md:gap-8 md:py-5 md:pr-[6%] md:pl-12 ${t.color ? 'tint' : 'bg-panel'}`} style={{ backgroundColor: t.color }}>
      <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5 md:gap-3">
        <p className="text-[0.9375rem] text-ink2 md:text-base md:font-medium">{t.kind}</p>
        <h2 className="font-serif text-[1.375rem] leading-[1.15] font-bold text-balance md:text-[1.875rem] lg:text-[2.625rem] big:text-[3.25rem]">{t.title}</h2>
        <p className="text-[0.9375rem] leading-snug text-ink2 md:text-lg big:text-xl">{t.detail}</p>
        <div className="mt-1.5 flex flex-wrap gap-2 md:gap-2.5">
          <ButtonLink main to={t.to} className="after:absolute after:inset-0 md:h-12 md:px-6.5">{t.action}</ButtonLink>
          {t.swap && <Button onClick={t.swap} className="relative z-10 border-ink/40 bg-transparent max-md:px-3.5 md:h-12"><ArrowLeftRight strokeWidth={1.75} />Trocar</Button>}
        </div>
      </div>
      {t.art(true)}
    </section>
  )
}
const Tile = ({ task: t }: { task: Task }) => (
  <Link to={t.to} className={`group flex min-h-32 items-center justify-between gap-3 rounded-[16px] py-2.5 pr-3 pl-5 md:min-h-47 big:min-h-58 big:pl-9 md:gap-4 md:pr-5 md:pl-7 ${t.color ? 'tint' : 'bg-panel'}`} style={{ backgroundColor: t.color }}>
    <span className="flex min-w-0 flex-col gap-1 md:gap-1.5">
      <span className="text-[0.9375rem] text-ink2 md:text-base md:font-medium">{t.kind}</span>
      <span className="font-serif text-[1.3125rem] leading-tight font-bold text-balance group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4 md:text-[1.5625rem] big:text-[1.875rem]">{t.title}</span>
      <span className="leading-snug text-ink2 max-md:hidden">{t.detail}</span>
    </span>
    {t.art(false)}
  </Link>
)

interface Made {
  name: string
  detail: string
  to?: string
}
function Done({ name, detail, to }: Made) {
  const look = 'flex min-h-13 items-center gap-3 rounded-lg border px-4 py-2 leading-snug md:min-h-14 md:px-5'
  const inside = (
    <>
      <Check size={20} strokeWidth={2} className="flex-none text-ok" />
      <span className="min-w-0 flex-1 font-medium">{name}<span className="sr-only">, feito</span></span>
      <span className="flex-none text-[0.9375rem] text-mute">{detail}</span>
    </>
  )
  return to ? <Link to={to} className={`${look} hover:bg-panel`}>{inside}</Link> : <div className={look}>{inside}</div>
}

/** O que vem amanhã, em uma frase. */
function next(p: Progress, quizzes: ReturnType<typeof useQuizzes>) {
  const cards = dayCards(modules, p, tomorrow()).length
  const { module } = dayStudy(p, quizzes)
  return `Amanhã: ${cards ? `${plural(cards, 'cartão', 'cartões')} e ` : ''}${subjectOf(module).title}.`
}

/** O que estudar hoje: a revisão, uma semana de uma matéria e a fala. Uma tarefa por vez em destaque. */
export function Today() {
  const progress = useProgress()
  const quizzes = useQuizzes()
  const [swaps, setSwaps] = useState(getSwaps)
  const due = dayCards(modules, progress)
  const reviewed = cardsToday(progress).length
  const studied = studiedToday(progress)
  const speech = speechToday(progress)

  const tasks: Task[] = []
  const made: Made[] = []
  if (due.length) {
    const from = due.map((d) => d.module)
    const subjects = new Set(from.map((m) => subjectOf(m).id)).size
    const minutes = cardMinutes(due.length)
    tasks.push({ kind: `Revisão, ${minutes} min`, title: plural(due.length, 'cartão', 'cartões'), detail: subjects > 1 ? `De ${subjects} matérias, os mais atrasados primeiro` : subjectOf(from[0]).title, action: 'Revisar', to: '/hoje/cartoes', minutes, art: (big) => <Fan mods={from} big={big} /> })
  } else if (reviewed) made.push({ name: 'Revisão', detail: plural(reviewed, 'cartão', 'cartões') })

  if (studied) made.push({ name: weekName(studied), detail: `Nota ${gradeText(progress.modules[studied.key].last_score_pct!)}`, to: `/${studied.key}` })
  else {
    const { module, unit, detail, resume, to } = dayStudy(progress, quizzes, swaps)
    const minutes = studyMinutes(unit)
    tasks.push({
      kind: `${subjectOf(module).title}, ${minutes} min`, title: weekName(unit), detail, action: resume ? 'Continuar' : 'Estudar', to, minutes, color: module.color, art: sceneOf(module),
      swap: () => { saveSwaps(swaps + 1); setSwaps(swaps + 1) },
    })
  }

  if (speech.done) made.push({ name: 'Fala', detail: `${speech.clean} de ${speech.total} sem embolar` })
  else tasks.push({ kind: `Fala, ${SPEECH_MINUTES} min`, title: speech.left < speechSteps.length ? `${speech.left === 1 ? 'Falta' : 'Faltam'} ${plural(speech.left, 'exercício', 'exercícios')}` : `${speechSteps.length} exercícios sorteados`, detail: 'Sílabas, palavras e frases em voz alta', action: 'Começar', to: '/fala', minutes: SPEECH_MINUTES, color: speechModule.color, art: sceneOf(speechModule) })

  const update = useUpdate()
  const [now, ...later] = tasks
  const minutes = tasks.reduce((sum, t) => sum + t.minutes, 0)
  const date = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).replace('-feira', '')
  return (
    <Shell>
      <title>Hoje · Estudos</title>
      <main className={`mx-auto flex w-full flex-1 flex-col gap-3.5 px-5 pt-1 pb-24 md:gap-5 md:px-10 huge:[zoom:1.35] ${now ? 'max-w-310 md:pt-7 big:max-w-360 big:justify-center big:pt-0' : 'max-w-180 justify-center'}`}>
        {update.step === 'apk' && (
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-[10px] bg-sel px-4 py-2.5">
            <p>Há uma versão nova do app.</p>
            <Button onClick={update.run}>Instalar</Button>
          </div>
        )}
        <div className={now ? '' : 'mb-2'}>
          <Title className={now ? 'text-[1.625rem] md:text-[2.125rem]' : 'text-[1.875rem] md:text-[2.625rem]'}>{now ? 'Hoje' : 'Por hoje é só'}</Title>
          <p className="mt-0.5 text-mute">{now ? `${date[0].toUpperCase()}${date.slice(1)}. ${made.length ? 'Faltam uns' : 'Uns'} ${minutes} minutos.` : next(progress, quizzes)}</p>
        </div>
        {made.length > 0 && <div className="flex flex-col gap-2 md:gap-2.5">{made.map((d) => <Done key={d.name} {...d} />)}</div>}
        {now && <Hero task={now} />}
        {later.length > 0 && <div className={`grid gap-3.5 md:gap-5 ${later.length > 1 ? 'lg:grid-cols-2' : ''}`}>{later.map((t) => <Tile key={t.kind} task={t} />)}</div>}
        {!now && <ButtonLink to="/praticar" className="mt-2 self-start">Praticar mais</ButtonLink>}
      </main>
    </Shell>
  )
}
