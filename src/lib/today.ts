import { baseKey, findModule, subjects, type Module } from './content'
import { dayOf, today } from './day'
import { stoppedQuiz, type Next } from './next'
import { dueCards, gradeText, hasStarted, type Progress } from './progress'
import { shuffle, type QuizSession } from './quiz'
import { isSpeech } from './speech'

/** Cartões por dia na página Hoje. Em Praticar, não há limite. */
export const DAY_CARDS = 20
/** Módulos que se alternam, um por dia. */
const TOGETHER = 3

export const cardsToday = (p: Progress, now = Date.now()) => Object.values(p.flashcards).filter((c) => !isSpeech(c.card_id) && today(c.last_reviewed_at, now))

/** A revisão do dia: até 20, contando os já vistos hoje. O que foi visto hoje só volta amanhã, e os cartões novos da semana estudada hoje também esperam. */
export function dayCards(mods: Module[], p: Progress, now = Date.now()) {
  const seen = new Set(cardsToday(p, now).map((c) => c.card_id))
  const studiedNow = (m: Module, week?: number) => today(p.modules[`${m.key}/semana/${week}`]?.updated_at, now)
  return dueCards(mods, p, now)
    .filter(({ card, module }) => !seen.has(card.id) && (p.flashcards[card.id] || !studiedNow(module, card.week)))
    .slice(0, Math.max(0, DAY_CARDS - seen.size))
}

const units = (m: Module) => (m.weeks.length ? m.weeks : [m]).filter((u) => u.questions.length)
const graded = (u: Module, p: Progress) => p.modules[u.key]?.last_score_pct != null
const finished = (m: Module, p: Progress) => units(m).every((u) => graded(u, p))
const lastStudy = (m: Module, p: Progress) => Math.max(0, ...units(m).filter((u) => graded(u, p)).map((u) => Date.parse(p.modules[u.key].updated_at) || 0))
/** `after`, no catálogo: o que precisa estar feito antes, um módulo inteiro ou uma semana dele. */
const ready = (m: Module, p: Progress) =>
  (m.after ?? []).every((key) => {
    const base = findModule(baseKey(key))
    return !base || (key === base.key ? finished(base, p) : graded({ ...base, key }, p))
  })

/** Os módulos na ordem em que entram no dia. Primeiro os que se alternam (até 3, o parado há mais tempo na frente); depois os outros, para "Trocar". */
export function rotation(p: Progress, all = subjects): Module[] {
  const open = all.flatMap((s) => s.modules).filter((m) => !finished(m, p))
  const active = open.filter((m) => lastStudy(m, p) > 0).sort((a, b) => lastStudy(b, p) - lastStudy(a, p))
  const busy = new Set(active.map((m) => m.key.split('/')[0]))
  // De cada matéria, o primeiro módulo por fazer. Entra antes a matéria com menos módulos feitos, para todas aparecerem.
  const waiting = all
    .filter((s) => !busy.has(s.id))
    .flatMap((s) => {
      const first = s.modules.find((m) => !finished(m, p))
      return first && ready(first, p) ? [{ first, done: s.modules.indexOf(first) }] : []
    })
    .sort((a, b) => a.done - b.done)
    .map((x) => x.first)
  const now = active.slice(0, TOGETHER)
  const turn = [...now, ...waiting.slice(0, TOGETHER - now.length)].sort((a, b) => lastStudy(a, p) - lastStudy(b, p))
  return [...turn, ...active.slice(TOGETHER), ...waiting.filter((m) => !turn.includes(m))]
}

export interface DayStudy extends Next {
  /** A semana (ou o módulo sem semanas). */
  unit: Module
}

/** O estudo do dia. Questões paradas no meio vêm antes; `swaps` é quantas vezes a pessoa pediu para trocar. */
export function dayStudy(p: Progress, quizzes: Record<string, QuizSession | undefined>, swaps = 0, all = subjects): DayStudy {
  const mods = all.flatMap((s) => s.modules)
  // Só as semanas: as questões de um módulo inteiro, de antes delas, não dão nota a nenhuma.
  const stopped = stoppedQuiz(mods.flatMap(units), quizzes, 'module')
  const options = rotation(p, all).map((module): DayStudy => {
    const unit = units(module).find((u) => !graded(u, p))!
    return { module, unit, detail: about(module, unit), resume: false, to: `/${unit.key}` }
  })
  if (stopped) {
    const module = findModule(baseKey(stopped.unit.key))!
    const at = options.findIndex((o) => o.unit.key === stopped.unit.key)
    if (at >= 0) options.splice(at, 1)
    options.unshift({ module, unit: stopped.unit, detail: stopped.detail, resume: true, to: stopped.to })
  }
  if (options.length) return options[swaps % options.length]
  // Tudo feito: a semana de nota mais baixa.
  const score = (u: Module) => p.modules[u.key].last_score_pct!
  const unit = mods.flatMap(units).reduce((low, u) => (score(u) < score(low) ? u : low))
  return { module: findModule(baseKey(unit.key))!, unit, detail: `Sua nota mais baixa: ${gradeText(score(unit))}`, resume: false, to: `/${unit.key}` }
}
const about = (m: Module, u: Module) => `${u === m ? '' : `${u.title.split(':')[0]} de `}${m.title}`

/** A semana estudada hoje, a mais recente. */
export const studiedToday = (p: Progress, now = Date.now(), all = subjects) =>
  all
    .flatMap((s) => s.modules.flatMap(units))
    .filter((u) => graded(u, p) && today(p.modules[u.key].updated_at, now))
    .sort((a, b) => Date.parse(p.modules[b.key].updated_at) - Date.parse(p.modules[a.key].updated_at))[0]

/** "Semana 1: O ponto que gira" → "O ponto que gira" */
export const weekName = (u: Module) => {
  const name = u.title.replace(/^Semana \d+: /, '')
  return name[0].toUpperCase() + name.slice(1)
}
/** Uma ideia do tempo, não uma medida: 15 segundos por cartão, 1 minuto por questão e por assunto do resumo. */
export const cardMinutes = (n: number) => Math.max(1, Math.round(n / 4))
/** Cinco exercícios de fala. */
export const SPEECH_MINUTES = 2
export const studyMinutes = (u: Module) => u.questions.length + u.topics.length + u.videos.length

/** Quantas vezes a pessoa trocou o estudo hoje. Só neste aparelho. */
const SWAPS = 'estudos_hoje_v1'
export function getSwaps(now = Date.now()): number {
  try {
    const s = JSON.parse(localStorage.getItem(SWAPS) ?? '{}')
    return s.day === dayOf(now) ? s.swaps : 0
  } catch {
    return 0
  }
}
export function saveSwaps(swaps: number, now = Date.now()) {
  try {
    localStorage.setItem(SWAPS, JSON.stringify({ day: dayOf(now), swaps }))
  } catch {
    // Segue sem lembrar.
  }
}

/** O que já foi estudado: semanas com nota ou com algum cartão visto. */
export const studiedUnits = (mods: Module[], p: Progress) => mods.flatMap(units).filter((u) => hasStarted(u, p))

/** Questões sorteadas. As que a pessoa errou por último vêm antes das outras; a ordem em que aparecem é misturada. */
export function drawQuestions(from: Module[], p: Progress, n = 10) {
  const all = shuffle(from.flatMap((u) => u.questions))
  const wrong = (id: string) => (p.mastery[id]?.needs_review ? 0 : 1)
  return shuffle(all.sort((a, b) => wrong(a.id) - wrong(b.id)).slice(0, n))
}
