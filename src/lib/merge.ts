import type { Attempt, Mastery, ModuleProgress, Note, Progress } from './progress'
import type { CardState } from './fsrs'

export interface CloudRows {
  modules: ModuleProgress[]
  mastery: Mastery[]
  flashcards: CardState[]
  attempts: Attempt[]
  notes: Note[]
}

// O banco devolve a data como "+00:00" e o navegador grava com "Z": compare sempre o instante, nunca o texto.
const time = (iso?: string | null) => (iso ? Date.parse(iso) || 0 : 0)

function newest<T>(local: Record<string, T>, rows: T[], id: (r: T) => string, when: (r: T) => string | null) {
  const out = { ...local }
  for (const r of rows) if (!out[id(r)] || time(when(r)) > time(when(out[id(r)]))) out[id(r)] = r
  return out
}

/** Só as colunas que o site usa: descarta id, user_id e outras que o banco acrescenta. */
const pick = {
  modules: ({ module_key, status, starred, last_score_pct, best_score_pct, attempts_count, updated_at }: ModuleProgress): ModuleProgress => ({
    module_key, status, starred, attempts_count, updated_at,
    last_score_pct: last_score_pct == null ? null : Number(last_score_pct),
    best_score_pct: best_score_pct == null ? null : Number(best_score_pct),
  }),
  mastery: ({ question_id, module_key, wrong_streak, times_answered, times_wrong, needs_review, last_answered_at }: Mastery): Mastery => ({
    question_id, module_key, wrong_streak, times_answered, times_wrong, needs_review, last_answered_at,
  }),
  flashcards: ({ card_id, module_key, stability, difficulty, reps, lapses, state, due_at, last_reviewed_at }: CardState): CardState => ({
    card_id, module_key, stability: Number(stability), difficulty: Number(difficulty), reps, lapses, state, due_at, last_reviewed_at,
  }),
  attempts: ({ quiz_key, mode, total_questions, correct_count, score_pct, duration_sec, answers_json, created_at }: Attempt): Attempt => ({
    quiz_key, mode, total_questions, correct_count, duration_sec, created_at, score_pct: Number(score_pct), answers_json: answers_json ?? [],
  }),
  notes: ({ note_key, body, updated_at }: Note): Note => ({ note_key, body, updated_at }),
}

export const TWO_DEVICES = '--- Escrito em outro aparelho ---'

/** Nota não é "vale a mais recente": se os dois lados escreveram, ficam os dois textos. */
function mergeNote(local: Note | undefined, row: Note): Note {
  const cloud = { ...pick.notes(row), base: row.updated_at }
  if (!local || time(local.updated_at) === time(local.base)) return cloud
  if (time(local.base) === time(row.updated_at)) return local
  if (cloud.body.includes(local.body)) return cloud
  const updated_at = new Date(Math.max(time(local.updated_at), time(row.updated_at)) + 1).toISOString()
  const body = local.body.includes(cloud.body) ? local.body : `${local.body}\n\n${TWO_DEVICES}\n\n${cloud.body}`
  return { note_key: row.note_key, body, updated_at, base: row.updated_at }
}

/** Junta aparelho e nuvem: em cada item vale o mais recente. */
export function merge(p: Progress, c: CloudRows): Progress {
  // Uma tentativa por instante. O portal antigo duplicava as já enviadas; isto também limpa essas cópias.
  const attempts = new Map<number, Attempt>()
  for (const a of p.attempts) if (!attempts.has(time(a.created_at))) attempts.set(time(a.created_at), a)
  for (const a of c.attempts) attempts.set(time(a.created_at), { ...pick.attempts(a), synced: true })
  return {
    modules: newest(p.modules, c.modules.map(pick.modules), (r) => r.module_key, (r) => r.updated_at),
    mastery: newest(p.mastery, c.mastery.map(pick.mastery), (r) => r.question_id, (r) => r.last_answered_at),
    flashcards: newest(p.flashcards, c.flashcards.map(pick.flashcards), (r) => r.card_id, (r) => r.last_reviewed_at),
    attempts: [...attempts.values()].sort((a, b) => time(b.created_at) - time(a.created_at)).slice(0, 100),
    notes: { ...p.notes, ...Object.fromEntries(c.notes.map((r) => [r.note_key, mergeNote(p.notes[r.note_key], r)])) },
  }
}

/** O que o aparelho tem de mais novo que a nuvem, ou que ela não tem. */
export function pending(p: Progress, c: CloudRows): CloudRows {
  const newer = <T,>(local: Record<string, T>, rows: T[], id: (r: T) => string, when: (r: T) => string | null) => {
    const cloud = new Map(rows.map((r) => [id(r), time(when(r))]))
    return Object.values(local).filter((r) => !cloud.has(id(r)) || time(when(r)) > cloud.get(id(r))!)
  }
  return {
    modules: newer(p.modules, c.modules, (r) => r.module_key, (r) => r.updated_at).map(pick.modules),
    mastery: newer(p.mastery, c.mastery, (r) => r.question_id, (r) => r.last_answered_at).map(pick.mastery),
    flashcards: newer(p.flashcards, c.flashcards, (r) => r.card_id, (r) => r.last_reviewed_at).map(pick.flashcards),
    attempts: p.attempts.filter((a) => !a.synced).map(pick.attempts),
    notes: newer(p.notes, c.notes, (r) => r.note_key, (r) => r.updated_at).map(pick.notes),
  }
}
