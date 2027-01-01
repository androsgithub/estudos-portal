/** O endereço do site, para links que saem do app. */
export const SITE = 'https://androsgithub.github.io/estudos-portal/'

/** Para onde o login volta no app. Está no AndroidManifest.xml e na lista de Redirect URLs do Supabase. */
export const LOGIN_BACK = 'io.github.androsgithub.estudos://login'

/** Rodando dentro do app de Android. O Capacitor põe este objeto na página antes do site. */
export const isNative = typeof window !== 'undefined' && !!(window as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.()

/** O que o app publicado tem de mais novo. Fica em `app/versao.json`, gravado por `npm run publicar`. */
export interface Package {
  versao: string
  nativo: string
  url: string
  sha256: string
  tamanho: number
}
export interface Manifest {
  web: Package
  apk: Package
}
export const readManifest = async (): Promise<Manifest> => {
  const r = await fetch(`${SITE}app/versao.json?t=${Date.now()}`, { cache: 'no-store' })
  if (!r.ok) throw new Error(`HTTP ${r.status}`)
  return r.json()
}
