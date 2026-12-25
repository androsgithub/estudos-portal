import type { SupabaseClient } from '@supabase/supabase-js'
import { useSyncExternalStore } from 'react'
import { merge, pending, type CloudRows } from './merge'
import { getProgress, saveProgress, setOnLocalChange } from './progress'

// Chave pública: as linhas são protegidas por usuário no banco (RLS).
const URL = 'https://tpfaqyydsckvxmmlhfrc.supabase.co'
const PUBLIC_KEY = 'sb_publishable_Py2YGT_z4HQNEsH2gSw8Rw_bMUf1_3t'
const SESSION = 'sb-tpfaqyydsckvxmmlhfrc-auth-token'

export interface Account {
  email: string
  /** A última tentativa de sincronizar falhou. O progresso segue salvo no aparelho. */
  failed: boolean
}

let account: Account | null = savedAccount()
const listeners = new Set<() => void>()
const setAccount = (a: Account | null) => {
  account = a
  listeners.forEach((fn) => fn())
}
export const useAccount = () =>
  useSyncExternalStore(
    (fn) => {
      listeners.add(fn)
      return () => void listeners.delete(fn)
    },
    () => account,
  )

function savedAccount(): Account | null {
  try {
    const email = JSON.parse(localStorage.getItem(SESSION) ?? 'null')?.user?.email
    return email ? { email, failed: false } : null
  } catch {
    return null
  }
}

// O cliente do Supabase só é baixado por quem tem conta.
let client: Promise<SupabaseClient> | null = null
const connect = () => (client ??= import('@supabase/supabase-js').then((m) => m.createClient(URL, PUBLIC_KEY)))

let running: Promise<void> | null = null
let again = false

async function syncOnce() {
  const db = await connect()
  const { data } = await db.auth.getSession()
  if (!data.session) throw new Error('sem sessão')
  const user_id = data.session.user.id

  const results = await Promise.all([
    db.from('study_module_progress').select('*'),
    db.from('question_mastery').select('*'),
    db.from('flashcard_fsrs_state').select('*'),
    db.from('quiz_attempts').select('*').order('created_at', { ascending: false }).limit(100),
    db.from('study_notes').select('*'),
  ])
  for (const r of results) if (r.error) throw r.error
  const [modules, mastery, flashcards, attempts, notes] = results.map((r) => r.data)
  const cloud = { modules, mastery, flashcards, attempts, notes } as CloudRows

  const local = merge(getProgress(), cloud)
  saveProgress(local, true)

  const send = pending(local, cloud)
  const mine = <T extends object>(rows: T[]) => rows.map((r) => ({ ...r, user_id }))
  const writes = []
  if (send.modules.length) writes.push(db.from('study_module_progress').upsert(mine(send.modules), { onConflict: 'user_id,module_key' }))
  if (send.mastery.length) writes.push(db.from('question_mastery').upsert(mine(send.mastery), { onConflict: 'user_id,question_id' }))
  if (send.flashcards.length) writes.push(db.from('flashcard_fsrs_state').upsert(mine(send.flashcards), { onConflict: 'user_id,card_id' }))
  if (send.attempts.length) writes.push(db.from('quiz_attempts').insert(mine(send.attempts)))
  if (send.notes.length) writes.push(db.from('study_notes').upsert(mine(send.notes), { onConflict: 'user_id,note_key' }))
  for (const r of await Promise.all(writes)) if (r.error) throw r.error

  const sent = new Set(send.attempts.map((a) => a.created_at))
  const now = getProgress()
  const kept = { ...now.notes }
  for (const n of send.notes) kept[n.note_key] = { ...kept[n.note_key], base: n.updated_at }
  saveProgress({ ...now, attempts: now.attempts.map((a) => (sent.has(a.created_at) ? { ...a, synced: true } : a)), notes: kept }, true)
}

/** Uma sincronização por vez. Se algo mudar no meio, roda de novo no fim. */
export function sync(): Promise<void> {
  if (!account) return Promise.resolve()
  if (running) {
    again = true
    return running
  }
  running = syncOnce()
    .then(
      () => account && setAccount({ ...account, failed: false }),
      () => account && setAccount({ ...account, failed: true }),
    )
    .then(() => {
      running = null
      if (again) {
        again = false
        return sync()
      }
    })
  return running
}

let timer = 0
export function startCloud() {
  setOnLocalChange(() => {
    if (!account) return
    clearTimeout(timer)
    timer = window.setTimeout(sync, 1500)
  })
  window.addEventListener('online', sync)
  // Ao voltar para a aba, traz o que foi estudado em outro aparelho.
  document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && sync())
  sync()
}

export async function signIn(email: string, password: string) {
  const db = await connect()
  const { data, error } = await db.auth.signInWithPassword({ email, password })
  if (error) {
    if (error.code === 'invalid_credentials') throw new Error('E-mail ou senha não conferem.')
    if (error.code === 'email_not_confirmed') throw new Error('Confirme o e-mail pelo link que você recebeu e tente de novo.')
    throw new Error('O servidor não respondeu. Seu progresso continua salvo neste aparelho.')
  }
  setAccount({ email: data.user.email ?? email, failed: false })
  void sync()
}

export async function signOut() {
  setAccount(null)
  const db = await connect()
  await db.auth.signOut({ scope: 'local' })
  localStorage.removeItem(SESSION)
}
