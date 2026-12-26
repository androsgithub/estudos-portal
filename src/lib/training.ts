import { shuffle } from './quiz'

/** Uma tarefa em voz alta. A resposta, quando há, só aparece depois de um toque. */
export interface Step {
  label: string
  text: string
  answer?: string
}

export interface Part {
  title: string
  detail: string
  /** O que fazer depois desta parte. Sem ele, vale a regra de passar de semana. */
  end?: string
  /** Tarefas fixas. Sem elas, o treino é sorteado a cada vez. */
  steps?: Step[]
  /** [informal, formal]. Sem elas, sorteia das outras partes. */
  phrases?: string[][]
  minutes?: number
  /** O que contar ao ouvir a gravação. */
  count?: string
}

export interface Training {
  parts: Part[]
  questions: string[]
  topics: string[]
}

/** O treino de uma parte: 5 frases, 3 perguntas e uma gravação feita duas vezes. */
export function session(t: Training, part: Part): Step[] {
  if (part.steps) return part.steps
  const phrases = part.phrases ?? t.parts.flatMap((p) => p.phrases ?? [])
  return [
    ...shuffle(phrases).slice(0, 5).map(([text, answer]) => ({ label: 'Diga em voz alta, do jeito formal', text, answer })),
    ...shuffle(t.questions).slice(0, 3).map((text) => ({ label: 'Responda em voz alta, com frases completas', text })),
    { label: `Fale ${part.minutes === 1 ? '1 minuto' : `${part.minutes} minutos`} e grave no celular`, text: shuffle(t.topics)[0] },
    { label: 'Ouça a gravação e conte', text: part.count! },
    { label: 'Última: grave de novo', text: 'O mesmo tema, mais devagar.' },
  ]
}

const KEY = 'estudos_treino_v1'
const read = (): Record<string, number> => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}')
  } catch {
    return {}
  }
}
/** A parte em que a pessoa está. Fica só neste aparelho. */
export const currentPart = (module: string) => read()[module] ?? 0
export function setCurrentPart(module: string, part: number) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...read(), [module]: part }))
  } catch {
    // Sem espaço ou sem permissão: o treino funciona igual, só não lembra a semana.
  }
}

const OPEN = 'estudos_treino_aberto_v1'
interface Open {
  steps: Step[]
  at: number
}
const opened = (): Record<string, Open> => {
  try {
    return JSON.parse(localStorage.getItem(OPEN) ?? '{}')
  } catch {
    return {}
  }
}
/** O treino deixado no meio, com as mesmas frases. Fica só neste aparelho. */
export function openTraining(module: string, part: number): Open | undefined {
  const o = opened()[`${module}/${part}`]
  return o && o.at > 0 && o.at < o.steps.length ? o : undefined
}
export function saveTraining(module: string, part: number, open: Open | null) {
  const others = opened()
  delete others[`${module}/${part}`]
  try {
    localStorage.setItem(OPEN, JSON.stringify(open ? { ...others, [`${module}/${part}`]: open } : others))
  } catch {
    // Sem espaço ou sem permissão: o treino recomeça do início.
  }
}
