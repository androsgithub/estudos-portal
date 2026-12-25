/** Agenda dos cartões. As contas são as mesmas do portal antigo, para valer o progresso já salvo. */
export type Grade = 1 | 2 | 3 | 4

export interface CardState {
  card_id: string
  module_key: string
  stability: number
  difficulty: number
  reps: number
  lapses: number
  state: 'new' | 'learning' | 'review' | 'relearning'
  due_at: string
  last_reviewed_at: string | null
}

export const newCard = (card_id: string, module_key: string): CardState => ({
  card_id,
  module_key,
  stability: 0,
  difficulty: 5,
  reps: 0,
  lapses: 0,
  state: 'new',
  due_at: new Date(0).toISOString(),
  last_reviewed_at: null,
})

const HOUR = 60
const DAY = 24 * HOUR
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v))

export function review(prev: CardState, grade: Grade, now = new Date()): { card: CardState; minutes: number } {
  const isNew = prev.reps === 0 || prev.state === 'new'
  const difficulty = clamp((prev.difficulty || 5) + (3 - grade) * 0.85, 1, 10)
  let { stability, state, lapses } = prev
  let minutes = 10

  if (grade === 1) {
    lapses += 1
    stability = Math.max(0.25, (stability || 1) * 0.35)
    state = isNew ? 'learning' : 'relearning'
  } else if (isNew) {
    stability = { 2: 1, 3: 2.5, 4: 5 }[grade]
    state = grade === 2 ? 'learning' : 'review'
    minutes = { 2: 12 * HOUR, 3: 2 * DAY, 4: 5 * DAY }[grade]
  } else {
    const factor = (11 - difficulty) * 0.32 + 1.15
    if (grade === 2) stability = Math.max(1, stability * 1.25)
    else if (grade === 3) stability = Math.max(1.5, stability * factor)
    else stability = Math.max(2.5, stability * factor * 1.38)
    state = 'review'
    minutes = Math.max(1, Math.round(stability)) * DAY
  }

  return {
    minutes,
    card: {
      ...prev,
      stability,
      difficulty,
      lapses,
      state,
      reps: prev.reps + 1,
      last_reviewed_at: now.toISOString(),
      due_at: new Date(now.getTime() + minutes * 60_000).toISOString(),
    },
  }
}

const count = (n: number, one: string, many: string) => `${String(n).replace('.', ',')} ${n === 1 ? one : many}`

export function intervalText(minutes: number) {
  if (minutes < HOUR) return `${minutes} min`
  if (minutes < DAY) return count(Math.round(minutes / HOUR), 'hora', 'horas')
  const days = Math.round(minutes / DAY)
  if (days < 30) return count(days, 'dia', 'dias')
  if (days < 365) return count(Math.round(days / 30), 'mês', 'meses')
  return count(Math.round(days / 365), 'ano', 'anos')
}

export const isDue = (c: CardState | undefined, now = Date.now()) => !c || c.state === 'new' || Date.parse(c.due_at) <= now
