import { useSyncExternalStore } from 'react'
import { findModule, findSubject, subjectOf } from './content'
import { docText, refsOf, textToDoc, type DocNode } from './doc'
import { fold } from './text'

export interface Note {
  id: string
  title: string
  /** Módulo ("ihc/01-fundamentos"). Sem módulo: null. */
  module_key: string | null
  doc: DocNode | null
  created_at: string
  updated_at: string
  /** Apagada. O registro fica, sem o texto, para os outros aparelhos apagarem também. */
  deleted: boolean
  /** Versão da nuvem de onde este texto partiu. Só no aparelho: serve para notar edição em dois lugares. */
  base?: string
}

/** A nota está no ar neste endereço. `note_updated_at` diz qual versão dela foi publicada. */
export interface Published {
  note_id: string
  slug: string
  note_updated_at: string
}

interface Store {
  notes: Record<string, Note>
  published: Record<string, Published>
}

const KEY = 'estudos_notas_v1'
const OLD_KEY = 'estudos_hub_state_v1'
export const NO_TITLE = 'Sem título'
export const OTHER_DEVICE = ' (outro aparelho)'

const time = (iso?: string | null) => (iso ? Date.parse(iso) || 0 : 0)

/** Mesmo texto, mesmo id em qualquer aparelho: converter duas vezes não duplica a nota. */
export function stableId(text: string) {
  const hex = [0x811c9dc5, 0x01000193, 0x9e3779b9, 0x85ebca6b]
    .map((seed) => {
      let h = seed
      for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193) ^ (h >>> 15)
      return (h >>> 0).toString(16).padStart(8, '0')
    })
    .join('')
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-8${hex.slice(13, 16)}-8${hex.slice(17, 20)}-${hex.slice(20)}`
}

export interface OldNote {
  note_key: string
  body: string
  updated_at: string
}

/** Notas de texto simples da primeira versão do site viram notas novas. */
export function fromOld({ note_key, body, updated_at }: OldNote): Note {
  const module = findModule(note_key)
  return {
    id: stableId(`${note_key}\n${body}`),
    title: module?.title ?? findSubject(note_key)?.title ?? NO_TITLE,
    module_key: module ? note_key : null,
    doc: textToDoc(body),
    created_at: updated_at,
    updated_at,
    deleted: false,
  }
}
export const addOld = (notes: Record<string, Note>, old: OldNote[]) => {
  const out = { ...notes }
  for (const n of old) if (n.body?.trim()) out[stableId(`${n.note_key}\n${n.body}`)] ??= fromOld(n)
  return out
}

function read(): Store {
  let store: Store = { notes: {}, published: {} }
  try {
    store = { ...store, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
    const old = JSON.parse(localStorage.getItem(OLD_KEY) ?? '{}').notes as Record<string, OldNote> | undefined
    if (old) store.notes = addOld(store.notes, Object.values(old))
  } catch {
    // Sem armazenamento ou com dado estragado: começa vazio.
  }
  return store
}

let store = read()
let full = false
const listeners = new Set<() => void>()
const subscribe = (fn: () => void) => {
  listeners.add(fn)
  return () => void listeners.delete(fn)
}
const tell = () => listeners.forEach((fn) => fn())

let onLocalChange = () => {}
export const setOnNoteChange = (fn: () => void) => void (onLocalChange = fn)

export function saveNotes(next: Partial<Store>, fromCloud = false) {
  store = { ...store, ...next }
  try {
    localStorage.setItem(KEY, JSON.stringify(store))
    full = false
  } catch {
    full = true
  }
  tell()
  if (!fromCloud) onLocalChange()
}

if (typeof window !== 'undefined')
  window.addEventListener('storage', (e) => {
    if (e.key !== KEY) return
    store = read()
    tell()
  })

export const getNotes = () => store
export const useNotes = () => useSyncExternalStore(subscribe, getNotes)
/** O navegador recusou guardar: falta espaço. */
export const useNotesFull = () => useSyncExternalStore(subscribe, () => full)

export function writeNote(id: string, change: Partial<Pick<Note, 'title' | 'doc' | 'module_key'>>) {
  const now = new Date().toISOString()
  const old = store.notes[id] ?? { id, title: '', module_key: null, doc: null, created_at: now, updated_at: now, deleted: false }
  if (old.deleted) return
  saveNotes({ notes: { ...store.notes, [id]: { ...old, ...change, updated_at: now } } })
}

export function deleteNote(id: string) {
  const note = store.notes[id]
  if (!note) return
  const published = { ...store.published }
  delete published[id]
  saveNotes({ published, notes: { ...store.notes, [id]: { ...note, title: '', doc: null, deleted: true, updated_at: new Date().toISOString() } } })
}

/** As mais novas primeiro. A ordem não muda enquanto se escreve. */
export const liveNotes = (s: Store) => Object.values(s.notes).filter((n) => !n.deleted).sort((a, b) => time(b.created_at) - time(a.created_at))
export const titleOf = (n: Note) => n.title.trim() || NO_TITLE
export const citing = (s: Store, id: string) => liveNotes(s).filter((n) => n.id !== id && refsOf(n.doc).includes(id))
export const hasChanges = (n: Note, p: Published) => time(n.updated_at) > time(p.note_updated_at)

export function findNotes(list: Note[], query: string) {
  const words = fold(query).split(/\s+/).filter(Boolean)
  if (!words.length) return list
  return list.filter((n) => {
    const text = fold(`${titleOf(n)} ${docText(n.doc)}`)
    return words.every((w) => text.includes(w))
  })
}

/** Endereço de uma ligação: a nota ou o assunto do resumo. Nota apagada: null. */
export function refTarget(s: Store, to: string): { path: string; label: string } | null {
  if (to.includes('#')) {
    const [key, n] = to.split('#')
    const topic = findModule(key)?.topics[Number(n) - 1]
    return topic ? { path: `/${key}/resumo?assunto=${n}`, label: topic.title } : null
  }
  const note = s.notes[to]
  return note && !note.deleted ? { path: `/notas/${to}`, label: titleOf(note) } : null
}

export const moduleName = (key: string | null) => {
  const m = key ? findModule(key) : undefined
  return m ? { title: m.title, subject: subjectOf(m).title } : null
}

const pick = ({ id, title, module_key, doc, created_at, updated_at, deleted }: Note): Note => ({ id, title, module_key, doc, created_at, updated_at, deleted })
/** O banco devolve os campos do documento em outra ordem: compara sem depender dela. */
const flat = (doc: DocNode | null) =>
  JSON.stringify(doc, (_, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : 1))) : v))
const same = (a: Note, b: Note) => a.title === b.title && a.module_key === b.module_key && flat(a.doc) === flat(b.doc)

/** Junta aparelho e nuvem. Se os dois mudaram a mesma nota, ficam as duas: a de lá vira uma cópia. */
export function mergeNotes(local: Record<string, Note>, rows: Note[]) {
  const out = { ...local }
  for (const r of rows) {
    const mine = local[r.id]
    const cloud: Note = { ...pick(r), base: r.updated_at }
    if (!mine || (mine.base && time(mine.updated_at) === time(mine.base))) out[r.id] = cloud
    else if (time(mine.base) === time(r.updated_at)) continue
    else if (mine.deleted || same(mine, cloud)) out[r.id] = cloud
    else {
      const now = new Date(Math.max(time(mine.updated_at), time(r.updated_at)) + 1).toISOString()
      out[r.id] = { ...mine, base: r.updated_at, updated_at: now }
      if (r.deleted) continue
      const id = stableId(`${r.id}\n${time(r.updated_at)}`)
      out[id] ??= { ...pick(r), id, title: `${titleOf(r)}${OTHER_DEVICE}`.slice(0, 300) }
    }
  }
  return out
}

/** O que o aparelho tem e a nuvem ainda não. */
export function pendingNotes(local: Record<string, Note>, rows: Note[]) {
  const cloud = new Map(rows.map((r) => [r.id, time(r.updated_at)]))
  return Object.values(local).filter((n) => (cloud.has(n.id) ? time(n.updated_at) > cloud.get(n.id)! : !n.deleted)).map(pick)
}
