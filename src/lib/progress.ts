import { useSyncExternalStore } from 'react'
import { baseKey, moduleOf, type Module, type Question } from './content'
import { isDue, newCard, review, type CardState, type Grade } from './fsrs'
import { isRight, type QuizSession } from './quiz'

/** Tudo o que o aluno faz. Mesmo formato e mesma chave do portal antigo: o progresso de lá aparece aqui. */
export interface ModuleProgress {
  module_key: string
  status: string
  starred: boolean
  last_score_pct: number | null
  best_score_pct: number | null
  attempts_count: number
  updated_at: string
}

export interface Mastery {
  question_id: string
  module_key: string
  wrong_streak: number
  times_answered: number
  times_wrong: number
  needs_review: boolean
  last_answered_at: string
}

export interface Answer {
  question_id: string
  module_key: string
  chosen_index: number | string
  correct_index: number | string
  is_correct: boolean
  /** Alternativas marcadas, na ordem do arquivo. As tentativas do portal antigo não têm. */
  chosen?: number[]
}

export interface Attempt {
  quiz_key: string
  mode: string
  total_questions: number
  correct_count: number
  score_pct: number
  duration_sec: number
  answers_json: Answer[]
  created_at: string
  synced?: boolean
}

export interface Progress {
  modules: Record<string, ModuleProgress>
  attempts: Attempt[]
  mastery: Record<string, Mastery>
  flashcards: Record<string, CardState>
}

export const KEY = 'estudos_hub_state_v1'
const QUIZ_KEY = 'estudos_questoes_v1'

function read<T extends object>(key: string, empty: T): T {
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(key) ?? '{}') }
  } catch {
    return empty
  }
}

let progress: Progress = read(KEY, { modules: {}, attempts: [], mastery: {}, flashcards: {} })
let quizzes: Record<string, QuizSession> = read(QUIZ_KEY, {})

const listeners = new Set<() => void>()
/** Chamado a cada mudança, também nas que vêm da conta. Devolve como parar. */
export const subscribe = (fn: () => void) => {
  listeners.add(fn)
  return () => void listeners.delete(fn)
}
/** Quem leva as mudanças para a nuvem se inscreve aqui; sem conta, ninguém escuta. */
let onLocalChange = () => {}
export const setOnLocalChange = (fn: () => void) => void (onLocalChange = fn)

export function saveProgress(next: Progress, fromCloud = false) {
  progress = next
  localStorage.setItem(KEY, JSON.stringify(progress))
  listeners.forEach((fn) => fn())
  if (!fromCloud) onLocalChange()
}

// Outra aba aberta: usa o que ela acabou de salvar, em vez de gravar por cima.
if (typeof window !== 'undefined')
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) progress = read(KEY, progress)
    else if (e.key === QUIZ_KEY) quizzes = read(QUIZ_KEY, {})
    else return
    listeners.forEach((fn) => fn())
  })

export const getProgress = () => progress
export const useProgress = () => useSyncExternalStore(subscribe, getProgress)

export const getQuiz = (key: string): QuizSession | undefined => quizzes[key]
export const getQuizzes = () => quizzes
export const useQuizzes = () => useSyncExternalStore(subscribe, getQuizzes)
export const useQuiz = (key: string) => useSyncExternalStore(subscribe, () => quizzes[key])
export function saveQuiz(key: string, session: QuizSession | null) {
  quizzes = { ...quizzes }
  if (session) quizzes[key] = session
  else delete quizzes[key]
  localStorage.setItem(QUIZ_KEY, JSON.stringify(quizzes))
  listeners.forEach((fn) => fn())
}

const blankModule = (module_key: string): ModuleProgress => ({
  module_key,
  status: 'todo',
  starred: false,
  last_score_pct: null,
  best_score_pct: null,
  attempts_count: 0,
  updated_at: new Date(0).toISOString(),
})

export function toggleStar(key: string) {
  const m = progress.modules[key] ?? blankModule(key)
  saveProgress({ ...progress, modules: { ...progress.modules, [key]: { ...m, starred: !m.starred, updated_at: new Date().toISOString() } } })
}

/** Já respondeu às questões da semana ou viu algum cartão dela. */
export const hasStarted = (week: Module, p: Progress) => p.modules[week.key]?.last_score_pct != null || week.cards.some((c) => p.flashcards[c.id])

/** Cartão nunca visto só entra na revisão do módulo depois que a semana dele começou. */
const inPlay = (m: Module, p: Progress) => (m.weeks.length ? m.weeks.filter((w) => hasStarted(w, p)).flatMap((w) => w.cards) : m.cards)

/** Vencidos primeiro, do mais atrasado ao mais recente; depois os que nunca foram vistos. */
export function dueCards(mods: Module[], p: Progress, now = Date.now()) {
  const due = mods.flatMap((m) => inPlay(m, p).map((card) => ({ card, module: m }))).filter(({ card }) => isDue(p.flashcards[card.id], now))
  const at = (id: string) => (p.flashcards[id] && p.flashcards[id].state !== 'new' ? Date.parse(p.flashcards[id].due_at) : Infinity)
  return due.map((d) => ({ ...d, at: at(d.card.id) })).sort((a, b) => (a.at === b.at ? 0 : a.at - b.at))
}

export function gradeCard(cardId: string, moduleKey: string, grade: Grade) {
  const { card } = review(progress.flashcards[cardId] ?? newCard(cardId, baseKey(moduleKey)), grade)
  saveProgress({ ...progress, flashcards: { ...progress.flashcards, [cardId]: card } })
}

/** `key` é o módulo ou uma semana dele: a nota fica em cada um; o acerto de cada questão, sempre no módulo de onde ela veio. */
export function finishQuiz(key: string, questions: Question[], session: QuizSession, now = new Date()) {
  const iso = now.toISOString()
  const answers = questions.map((q): Answer => {
    const chosen = session.answers[q.id] ?? []
    return {
      question_id: q.id,
      module_key: moduleOf(q.id)?.key ?? baseKey(key),
      chosen_index: q.answerIndices ? chosen.join(',') : (chosen[0] ?? -1),
      correct_index: q.answerIndices ? q.answerIndices.join(',') : q.answerIndex!,
      is_correct: isRight(q, chosen),
      chosen,
    }
  })
  const correct = answers.filter((a) => a.is_correct).length
  const pct = Math.round((correct / Math.max(1, answers.length)) * 1000) / 10

  const mastery = { ...progress.mastery }
  for (const a of answers) {
    const m = mastery[a.question_id]
    mastery[a.question_id] = {
      question_id: a.question_id,
      module_key: a.module_key,
      times_answered: (m?.times_answered ?? 0) + 1,
      times_wrong: (m?.times_wrong ?? 0) + (a.is_correct ? 0 : 1),
      wrong_streak: a.is_correct ? 0 : (m?.wrong_streak ?? 0) + 1,
      needs_review: !a.is_correct,
      last_answered_at: iso,
    }
  }

  // Refazer só as erradas não muda a nota do módulo.
  const modules = { ...progress.modules }
  if (session.mode === 'module') {
    const m = modules[key] ?? blankModule(key)
    modules[key] = {
      ...m,
      status: pct >= 80 ? 'done' : pct >= 50 ? 'in_progress' : 'review',
      last_score_pct: pct,
      best_score_pct: Math.max(m.best_score_pct ?? 0, pct),
      attempts_count: m.attempts_count + 1,
      updated_at: iso,
    }
  }

  const attempt: Attempt = {
    quiz_key: key,
    mode: session.mode,
    total_questions: answers.length,
    correct_count: correct,
    score_pct: pct,
    duration_sec: Math.max(1, Math.round((now.getTime() - session.startedAt) / 1000)),
    answers_json: answers,
    created_at: iso,
    synced: false,
  }
  saveProgress({ ...progress, modules, mastery, attempts: [attempt, ...progress.attempts].slice(0, 100) })
  saveQuiz(key, null)
}

/** 84,6% → "8,5"; 100% → "10". */
export const gradeText = (pct: number) => (Math.round(pct) / 10).toLocaleString('pt-BR', { maximumFractionDigits: 1 })
