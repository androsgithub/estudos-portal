import { shuffle } from './quiz'

/** Uma tarefa em voz alta. A resposta, quando há, só aparece depois de um toque. */
export interface Step {
  label: string
  text: string
  answer?: string
  /** Gravar por estes minutos. `audio` é o lugar da gravação. */
  record?: { audio: string; minutes: number }
  /** Ouvir a gravação daquele lugar e tocar a cada desvio destes tipos. */
  count?: { audio: string; minutes: number; kinds: number[] }
}

/** Um tipo de desvio. A posição dele na lista é o que fica guardado nas contagens: não mude a ordem. */
export interface Kind {
  name: string
  examples: string
}

export interface Part {
  title: string
  detail: string
  /** O que fazer depois desta parte, quando não há próxima semana. */
  end?: string
  /** Só no diagnóstico: as falas para gravar, antes de ouvir qualquer uma. */
  talks?: { name: string; text: string }[]
  /** O tipo de desvio da semana. Sem ele, conta todos e sorteia frases das outras partes. */
  kind?: number
  /** [o que dizer, o que conferir depois] */
  phrases?: string[][]
  /** O que fazer com as frases desta parte. */
  say?: string
  /** Desvios por minuto que ainda deixam passar de semana. Sem ele, 1. */
  limit?: number
  minutes: number
}

export interface Training {
  kinds: Kind[]
  parts: Part[]
  questions: string[]
  topics: string[]
}

/** O lugar da gravação de cada fala. A do primeiro diagnóstico nunca é trocada: serve para comparar. */
export const talkAudio = (talk: number, again: boolean) => `fala-${talk + 1}${again ? '-depois' : ''}`

/** O treino de uma parte: 5 frases, 3 perguntas e uma gravação feita duas vezes. No diagnóstico, só gravar e contar. */
export function session(t: Training, part: Part, again = false): Step[] {
  const { minutes } = part
  const kinds = part.kind === undefined ? t.kinds.map((_, i) => i) : [part.kind]
  if (part.talks)
    return [
      ...part.talks.map(({ text }, i) => ({ label: `Grave ${plural(minutes)}, sem se corrigir`, text, record: { audio: talkAudio(i, again), minutes } })),
      ...part.talks.map(({ name }, i) => ({ label: 'Ouça e toque a cada desvio', text: name, count: { audio: talkAudio(i, again), minutes, kinds } })),
    ]
  const phrases = (part.phrases ? [part] : t.parts).flatMap((p) => (p.phrases ?? []).map(([text, answer]) => ({ label: p.say ?? 'Diga em voz alta', text, answer })))
  const topic = shuffle(t.topics)[0]
  return [
    ...shuffle(phrases).slice(0, 5),
    ...shuffle(t.questions).slice(0, 3).map((text) => ({ label: 'Responda em voz alta, com frases completas', text })),
    { label: `Grave ${plural(minutes)} sobre o tema`, text: topic, record: { audio: 'antes', minutes } },
    { label: 'Ouça e toque a cada desvio', text: topic, count: { audio: 'antes', minutes, kinds } },
    { label: 'Última: grave de novo, mais devagar', text: topic, record: { audio: 'depois', minutes } },
  ]
}
const plural = (minutes: number) => (minutes === 1 ? '1 minuto' : `${minutes} minutos`)

/** O que a pessoa contou numa gravação. */
export interface Tally {
  at: string
  part: number
  seconds: number
  /** Tipo de desvio → quantas vezes. */
  counts: Record<number, number>
}
export interface Day {
  day: string
  count: number
  /** Desvios por minuto: compara gravações de tamanhos diferentes. */
  rate: number
}

/** O dia no aparelho da pessoa: "2026-12-26". */
const dayOf = (iso: string) => {
  const d = new Date(iso)
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-')
}
/** Junta as contagens de cada dia, do mais antigo ao mais recente. Sem `kind`, soma todos os tipos. */
export function days(tallies: Tally[], kind?: number): Day[] {
  const all = new Map<string, { count: number; seconds: number }>()
  for (const t of tallies) {
    if (kind !== undefined && !(kind in t.counts)) continue
    const d = all.get(dayOf(t.at)) ?? { count: 0, seconds: 0 }
    d.count += kind === undefined ? total(t) : t.counts[kind]
    d.seconds += t.seconds
    all.set(dayOf(t.at), d)
  }
  return [...all].sort(([a], [b]) => a.localeCompare(b)).map(([day, { count, seconds }]) => ({ day, count, rate: (count * 60) / Math.max(1, seconds) }))
}
export const total = (t: Tally) => Object.values(t.counts).reduce((sum, n) => sum + n, 0)

export const limitOf = (part: Pick<Part, 'limit'>) => part.limit ?? 1

/** Passa de semana sem estourar o limite nos dois últimos dias de treino dela. Gravação curta demais não conta. */
export function passed(tallies: Tally[], n: number, part: Pick<Part, 'minutes' | 'limit'>) {
  const last = days(tallies.filter((t) => t.part === n && t.seconds >= part.minutes * 45)).slice(-2)
  return last.length === 2 && last.every((d) => d.rate <= limitOf(part))
}

/** O tipo que mais apareceu nas contagens; no empate, o primeiro. Nada, se não apareceu nenhum. */
export function mostCommon(tallies: Tally[], kinds: Kind[]) {
  const sums = kinds.map((_, k) => tallies.reduce((sum, t) => sum + (t.counts[k] ?? 0), 0))
  const max = Math.max(...sums)
  return max > 0 ? { kind: sums.indexOf(max), count: max } : undefined
}

/** Tudo do treino fica só neste aparelho. Sem espaço ou sem permissão, ele funciona igual, só não lembra. */
function read<T>(key: string): Record<string, T> {
  try {
    return JSON.parse(localStorage.getItem(key) ?? '{}')
  } catch {
    return {}
  }
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Segue sem lembrar.
  }
}

const KEY = 'estudos_treino_v1'
/** A parte em que a pessoa está. */
export const currentPart = (module: string) => read<number>(KEY)[module] ?? 0
export const setCurrentPart = (module: string, part: number) => write(KEY, { ...read(KEY), [module]: part })

const OPEN = 'estudos_treino_aberto_v2'
interface Open {
  steps: Step[]
  at: number
  /** Quando começou: separa as contagens deste treino das anteriores. */
  since: string
}
/** O treino deixado no meio, com as mesmas frases. */
export function openTraining(module: string, part: number): Open | undefined {
  const o = read<Open>(OPEN)[`${module}/${part}`]
  return o && o.at > 0 && o.at < o.steps.length ? o : undefined
}
export function saveTraining(module: string, part: number, open: Open | null) {
  const others = read<Open>(OPEN)
  delete others[`${module}/${part}`]
  write(OPEN, open ? { ...others, [`${module}/${part}`]: open } : others)
}

const TALLIES = 'estudos_treino_contagens_v1'
export const getTallies = (module: string): Tally[] => read<Tally[]>(TALLIES)[module] ?? []
export const addTally = (module: string, tally: Tally) => write(TALLIES, { ...read<Tally[]>(TALLIES), [module]: [...getTallies(module), tally] })
