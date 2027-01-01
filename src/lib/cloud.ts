import type { SupabaseClient } from '@supabase/supabase-js'
import { useSyncExternalStore } from 'react'
import { imagesOf, mapDoc, PRIVATE_IMAGE, PUBLIC_IMAGE, REF, type DocNode } from './doc'
import { addOld, getNotes, liveNotes, mergeNotes, pendingNotes, refTarget, saveNotes, setOnNoteChange, titleOf, type Note, type OldNote, type Published } from './notes'
import { failedLink, linkError } from './login'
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
const connect = () => (client ??= import('@supabase/supabase-js').then((m) => m.createClient(URL, PUBLIC_KEY, { auth: { flowType: 'pkce', detectSessionInUrl: false } })))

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
    db.from('notes').select('id, title, module_key, doc, created_at, updated_at, deleted'),
    db.from('published_notes').select('note_id, slug, note_updated_at'),
    db.from('study_notes').select('note_key, body, updated_at'),
  ])
  for (const r of results) if (r.error) throw r.error
  const [modules, mastery, flashcards, attempts, notes, published, oldNotes] = results.map((r) => r.data)
  const cloud = { modules, mastery, flashcards, attempts } as CloudRows

  const local = merge(getProgress(), cloud)
  saveProgress(local, true)

  const rows = notes as Note[]
  const mineNotes = addOld(mergeNotes(getNotes().notes, rows), oldNotes as OldNote[])
  saveNotes({ notes: mineNotes, published: Object.fromEntries((published as Published[]).map((p) => [p.note_id, p])) }, true)
  const sendNotes = pendingNotes(mineNotes, rows)

  const send = pending(local, cloud)
  const mine = <T extends object>(rows: T[]) => rows.map((r) => ({ ...r, user_id }))
  const writes = []
  if (send.modules.length) writes.push(db.from('study_module_progress').upsert(mine(send.modules), { onConflict: 'user_id,module_key' }))
  if (send.mastery.length) writes.push(db.from('question_mastery').upsert(mine(send.mastery), { onConflict: 'user_id,question_id' }))
  if (send.flashcards.length) writes.push(db.from('flashcard_fsrs_state').upsert(mine(send.flashcards), { onConflict: 'user_id,card_id' }))
  if (send.attempts.length) writes.push(db.from('quiz_attempts').insert(mine(send.attempts)))
  if (sendNotes.length) writes.push(db.from('notes').upsert(mine(sendNotes), { onConflict: 'user_id,id' }))
  for (const r of await Promise.all(writes)) if (r.error) throw r.error

  const sent = new Set(send.attempts.map((a) => a.created_at))
  const now = getProgress()
  saveProgress({ ...now, attempts: now.attempts.map((a) => (sent.has(a.created_at) ? { ...a, synced: true } : a)) }, true)

  const kept = { ...getNotes().notes }
  for (const n of sendNotes) kept[n.id] = { ...kept[n.id], base: n.updated_at }
  if (sendNotes.length) saveNotes({ notes: kept }, true)
  for (const n of sendNotes) if (n.deleted) await removeImages(db, user_id, n.id)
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
  const later = () => {
    if (!account) return
    clearTimeout(timer)
    timer = window.setTimeout(sync, 1500)
  }
  setOnLocalChange(later)
  setOnNoteChange(later)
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

/** O endereço do Google para entrar. Depois, ele volta para `back` com um código. */
export async function googleLink(back: string) {
  const settings = await fetch(`${URL}/auth/v1/settings`, { headers: { apikey: PUBLIC_KEY } }).then((r) => r.json(), () => null)
  if (!settings) throw new Error('Não deu para falar com o servidor. Confira a internet e tente de novo.')
  if (!settings.external?.google) throw new Error('O login com Google ainda não foi ligado no Supabase.')
  const db = await connect()
  const { data, error } = await db.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: back, skipBrowserRedirect: true } })
  if (error || !data.url) throw new Error('Não deu para abrir o login do Google. Tente de novo.')
  return data.url
}

/** Manda um link de entrada por e-mail. Só para quem já tem conta. */
export async function sendLink(email: string, back: string) {
  const db = await connect()
  const { error } = await db.auth.signInWithOtp({ email, options: { shouldCreateUser: false, emailRedirectTo: back } })
  if (error) throw new Error(linkError(error))
}

/** Troca o código que veio do Google ou do e-mail pela sessão. Só funciona no aparelho que pediu. */
export async function enterWithCode(code: string) {
  const db = await connect()
  const { data, error } = await db.auth.exchangeCodeForSession(code)
  if (error) throw new Error(error.name === 'AuthRetryableFetchError' ? 'Sem conexão para concluir o login. Tente de novo.' : failedLink)
  setAccount({ email: data.user.email ?? '', failed: false })
  void sync()
}

export async function signOut() {
  setAccount(null)
  const db = await connect()
  await db.auth.signOut({ scope: 'local' })
  localStorage.removeItem(SESSION)
}

// ---- Imagens e publicação das notas ----

const BUCKET = 'notas'
const OPEN_BUCKET = 'notas-publicas'

/** Nota apagada: apaga também as imagens dela, menos as que outra nota ainda usa. */
async function removeImages(db: SupabaseClient, user: string, note: string) {
  const used = new Set(liveNotes(getNotes()).flatMap((n) => imagesOf(n.doc)))
  for (const bucket of [BUCKET, OPEN_BUCKET]) {
    const { data } = await db.storage.from(bucket).list(`${user}/${note}`, { limit: 1000 })
    const paths = (data ?? []).map((f) => `${user}/${note}/${f.name}`).filter((p) => bucket === OPEN_BUCKET || !used.has(p))
    if (paths.length) await db.storage.from(bucket).remove(paths)
  }
}

/** Foto de celular tem vários MB: vai no máximo com 1600 px de lado. GIF vai como está, para não perder o movimento. */
async function shrink(file: File): Promise<Blob> {
  if (file.type === 'image/gif') return file
  const picture = await createImageBitmap(file)
  const scale = Math.min(1, 1600 / Math.max(picture.width, picture.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(picture.width * scale)
  canvas.height = Math.round(picture.height * scale)
  canvas.getContext('2d')!.drawImage(picture, 0, 0, canvas.width, canvas.height)
  const small = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/webp', 0.85))
  if (!small) throw new Error('imagem')
  return small
}

/** Guarda a imagem na conta e devolve o endereço que vai no texto da nota. */
export async function uploadImage(note: string, file: File) {
  const db = await connect()
  const { data } = await db.auth.getSession()
  if (!data.session) throw new Error('Entre na sua conta para guardar imagens.')
  const image = await shrink(file).catch(() => {
    throw new Error('Não deu para abrir essa imagem.')
  })
  const path = `${data.session.user.id}/${note}/${crypto.randomUUID()}.${image.type.split('/')[1]}`
  const { error } = await db.storage.from(BUCKET).upload(path, image, { contentType: image.type, cacheControl: '31536000' })
  if (error) throw new Error('A imagem não foi enviada. Confira a internet e tente de novo.')
  return PRIVATE_IMAGE + path
}

const signed = new Map<string, Promise<string | null>>()
export function imageUrl(src: string): Promise<string | null> {
  if (src.startsWith(PUBLIC_IMAGE)) return Promise.resolve(`${URL}/storage/v1/object/public/${OPEN_BUCKET}/${src.slice(PUBLIC_IMAGE.length)}`)
  if (!src.startsWith(PRIVATE_IMAGE)) return Promise.resolve(src)
  const path = src.slice(PRIVATE_IMAGE.length)
  if (!signed.has(path)) {
    const link = connect()
      .then((db) => db.storage.from(BUCKET).createSignedUrl(path, 86400))
      .then((r) => r.data?.signedUrl ?? null, () => null)
    signed.set(path, link)
    // O link vale um dia. Se falhou, a próxima abertura tenta de novo.
    void link.then((u) => setTimeout(() => signed.delete(path), u ? 80_000_000 : 0))
  }
  return signed.get(path)!
}

/** A cópia que vai ao ar: títulos atuais nas ligações e nada que aponte para uma nota particular. */
export function publicDoc(doc: DocNode, image: (src: string) => string) {
  const s = getNotes()
  return mapDoc(doc, (n) => {
    if (n.type === 'image') return { ...n, attrs: { ...n.attrs, src: image(String(n.attrs?.src ?? '')) } }
    if (n.type !== REF) return n
    const to = String(n.attrs?.to ?? '')
    const label = refTarget(s, to)?.label ?? n.attrs?.label
    return { ...n, attrs: { label, to: to.includes('#') ? to : s.published[to] ? `n/${s.published[to].slug}` : '' } }
  })
}

/** Põe a nota no ar, ou troca a cópia que já está lá. */
export async function publishNote(id: string) {
  const db = await connect()
  const { data } = await db.auth.getSession()
  if (!data.session) throw new Error('Entre na sua conta para publicar.')
  const user = data.session.user.id
  await sync()
  if (account?.failed) throw new Error('Sem conexão. A nota continua salva e não foi publicada.')
  const note = getNotes().notes[id]
  if (!note || note.deleted) throw new Error('Esta nota foi apagada.')

  const fail = new Error('Não deu para publicar. Tente de novo.')
  const folder = `${user}/${id}`
  const open = db.storage.from(OPEN_BUCKET)
  const { data: there, error: listing } = await open.list(folder, { limit: 1000 })
  if (listing) throw fail
  const has = new Set(there.map((f) => f.name))
  const images = [...new Set(imagesOf(note.doc))]
  const name = (path: string) => path.split('/').at(-1)!
  for (const path of images) {
    if (has.has(name(path))) continue
    const { error } = await db.storage.from(BUCKET).copy(path, `${folder}/${name(path)}`, { destinationBucket: OPEN_BUCKET })
    if (error) throw fail
  }
  const doc = publicDoc(note.doc ?? { type: 'doc', content: [] }, (src) => (src.startsWith(PRIVATE_IMAGE) ? `${PUBLIC_IMAGE}${folder}/${name(src)}` : src))
  const { data: row, error } = await db
    .from('published_notes')
    .upsert({ user_id: user, note_id: id, title: titleOf(note), module_key: note.module_key, doc, note_updated_at: note.updated_at, published_at: new Date().toISOString() }, { onConflict: 'user_id,note_id' })
    .select('note_id, slug, note_updated_at')
    .single()
  if (error) throw fail
  saveNotes({ published: { ...getNotes().published, [id]: row as Published } }, true)

  const extra = [...has].filter((f) => !images.some((path) => name(path) === f))
  if (extra.length) await open.remove(extra.map((f) => `${folder}/${f}`))
}

export async function unpublishNote(id: string) {
  const db = await connect()
  const { data, error } = await db.from('published_notes').delete().eq('note_id', id).select('user_id')
  if (error) throw new Error('Sem conexão. A nota continua publicada.')
  const published = { ...getNotes().published }
  delete published[id]
  saveNotes({ published }, true)
  const user = data[0]?.user_id
  if (!user) return
  const { data: files } = await db.storage.from(OPEN_BUCKET).list(`${user}/${id}`, { limit: 1000 })
  if (files?.length) await db.storage.from(OPEN_BUCKET).remove(files.map((f) => `${user}/${id}/${f.name}`))
}

export interface PublicNote {
  title: string
  module_key: string | null
  doc: DocNode
  published_at: string
}

/** Lê uma nota publicada. Não precisa de conta. null: o link não existe ou a nota saiu do ar. */
export async function readPublished(slug: string): Promise<PublicNote | null> {
  const r = await fetch(`${URL}/rest/v1/rpc/read_published_note`, { method: 'POST', headers: { apikey: PUBLIC_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_slug: slug }) })
  if (!r.ok) throw new Error('rede')
  return ((await r.json()) as PublicNote[])[0] ?? null
}
