import { modules } from './content'
import type { Progress } from './progress'
import { plural } from './text'
import type { QuizSession } from './quiz'
import { speechToday } from './speech'
import { cardMinutes, dayCards, dayStudy, SPEECH_MINUTES, studiedToday, studyMinutes, weekName } from './today'

/** Os avisos do dia. Hora "HH:MM", ou null para não avisar. Ficam só no aparelho: cada celular tem os seus. */
export interface ReminderSettings {
  study: string | null
  /** Só toca se ainda faltar alguma coisa do dia. */
  late: string | null
}
const KEY = 'estudos_avisos_v1'
export const DEFAULTS: ReminderSettings = { study: '19:00', late: '21:30' }
export function getReminders(): ReminderSettings {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
  } catch {
    return DEFAULTS
  }
}
export const saveReminders = (s: ReminderSettings) => localStorage.setItem(KEY, JSON.stringify(s))

export interface Reminder {
  id: number
  at: Date
  title: string
  body: string
}

/** Sem abrir o app, os avisos param depois de duas semanas. */
const DAYS = 14

const join = (list: string[]) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} e ${list.at(-1)}`)

/** O que falta fazer no dia de `now`, como na página Hoje. */
function left(p: Progress, quizzes: Record<string, QuizSession | undefined>, swaps: number, now: number) {
  const names: string[] = []
  let minutes = 0
  const cards = dayCards(modules, p, now).length
  if (cards) {
    names.push(plural(cards, 'cartão', 'cartões'))
    minutes += cardMinutes(cards)
  }
  if (!studiedToday(p, now)) {
    const { unit } = dayStudy(p, quizzes, swaps)
    names.push(`“${weekName(unit)}”`)
    minutes += studyMinutes(unit)
  }
  if (!speechToday(p, now).done) {
    names.push('os exercícios de fala')
    minutes += SPEECH_MINUTES
  }
  return { names, minutes }
}

/**
 * Os avisos a agendar, a partir do progresso de agora. São refeitos a cada mudança: dia feito não avisa.
 * O segundo aviso só vale para hoje e amanhã: quem está longe do app recebe um por dia, e não dois.
 */
export function planReminders(p: Progress, quizzes: Record<string, QuizSession | undefined>, s: ReminderSettings, swaps = 0, now = Date.now()): Reminder[] {
  const list: Reminder[] = []
  for (let day = 0; day < DAYS; day++) {
    const on = (time: string) => {
      const [h, m] = time.split(':').map(Number)
      const d = new Date(now)
      return new Date(d.getFullYear(), d.getMonth(), d.getDate() + day, h, m)
    }
    const add = (time: string | null, kind: number, title: string, start: string) => {
      if (!time) return
      const at = on(time)
      if (at.getTime() <= now) return
      // Hoje vale o que falta agora; nos outros dias, o que vai faltar naquela hora.
      const { names, minutes } = left(p, quizzes, day ? 0 : swaps, day ? at.getTime() : now)
      if (names.length) {
        const what = start + join(names)
        list.push({ id: (at.getFullYear() * 10000 + (at.getMonth() + 1) * 100 + at.getDate()) * 10 + kind, at, title, body: `${what[0].toUpperCase()}${what.slice(1)}. Uns ${minutes} minutos.` })
      }
    }
    add(s.study, 1, 'Hora de estudar', '')
    if (day < 2) add(s.late, 2, 'Ainda dá tempo de estudar', 'Falta: ')
  }
  return list
}
