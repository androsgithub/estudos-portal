import { useSyncExternalStore } from 'react'

/** As escolhas da pessoa, só neste aparelho. Os avisos ficam em `reminders.ts`. */
export type Theme = 'system' | 'light' | 'dark'
export interface Settings {
  theme: Theme
  /** Cartões por dia na página Hoje. Em Praticar, não há limite. */
  cards: number
}
/** O index.html também lê o tema daqui, antes de a página aparecer. */
const KEY = 'estudos_ajustes_v1'
const DEFAULTS: Settings = { theme: 'system', cards: 20 }
export const CARD_OPTIONS = [10, 20, 30, 40, 50]

function read(): Settings {
  try {
    const s = { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
    return { theme: ['light', 'dark'].includes(s.theme) ? s.theme : 'system', cards: CARD_OPTIONS.includes(s.cards) ? s.cards : DEFAULTS.cards }
  } catch {
    return DEFAULTS
  }
}
let settings = read()
const listeners = new Set<() => void>()
export const onSettings = (fn: () => void) => {
  listeners.add(fn)
  return () => void listeners.delete(fn)
}
const changed = () => {
  applyTheme()
  listeners.forEach((fn) => fn())
}

export const getSettings = () => settings
export const useSettings = () => useSyncExternalStore(onSettings, getSettings)
export function saveSettings(part: Partial<Settings>) {
  settings = { ...settings, ...part }
  localStorage.setItem(KEY, JSON.stringify(settings))
  changed()
}

const COLORS = { light: '#ffffff', dark: '#101012' }
export const isDark = () => (settings.theme === 'system' ? matchMedia('(prefers-color-scheme: dark)').matches : settings.theme === 'dark')

/** As cores usam light-dark(), que obedece ao color-scheme. Quem o fixa é o index.css, pelo `data-theme`. */
export function applyTheme() {
  const { theme } = settings
  document.documentElement.dataset.theme = theme
  document.querySelectorAll<HTMLMetaElement>('meta[name=theme-color]').forEach((m) => {
    m.content = COLORS[theme === 'system' ? (m.media.includes('dark') ? 'dark' : 'light') : theme]
  })
}

// Mudou em outra aba.
if (typeof window !== 'undefined')
  window.addEventListener('storage', (e) => {
    if (e.key !== KEY) return
    settings = read()
    changed()
  })
