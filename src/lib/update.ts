import { useSyncExternalStore } from 'react'

/** A atualização do app de Android. Quem preenche é `native/update.ts`; no site, fica sempre "parado". */
export interface UpdateState {
  step: 'idle' | 'searching' | 'current' | 'downloading' | 'ready' | 'apk' | 'installing' | 'error'
  /** O que deu errado. */
  error?: string
  /** Usar a versão baixada, ou instalar o APK novo. */
  run?: () => void
}
let state: UpdateState = { step: 'idle' }
const listeners = new Set<() => void>()
export function setUpdate(next: UpdateState) {
  state = next
  listeners.forEach((fn) => fn())
}
export const getUpdate = () => state
export const useUpdate = () =>
  useSyncExternalStore((fn) => {
    listeners.add(fn)
    return () => void listeners.delete(fn)
  }, getUpdate)
