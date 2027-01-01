import type { Manifest, Package } from '@/lib/native'

/** O que o plugin conta do app instalado. `proxima`: o site já baixado; `ruins`: os que não abriram neste celular. */
export interface Installed {
  versionName: string
  nativo: string
  proxima: string
  ruins: string[]
}
export type Action = { kind: 'none' } | { kind: 'apk'; apk: Package } | { kind: 'download' | 'downloaded'; web: Package }

/** Versão é data e hora ("2027.01.01.1830"): compara como texto. O site novo só serve para a mesma parte nativa; se ela mudou, precisa do APK. */
export function decide({ web, apk }: Manifest, running: string, app: Installed): Action {
  if (apk.nativo !== app.nativo && apk.versao > app.versionName) return { kind: 'apk', apk }
  if (web.nativo !== app.nativo || web.versao <= running || app.ruins.includes(web.versao)) return { kind: 'none' }
  return { kind: app.proxima === web.versao ? 'downloaded' : 'download', web }
}

/** "2027.01.01.1552" → "01/01/2027, 15h52" */
export const versionText = (version: string) => version.replace(/^(\d{4})\.(\d\d)\.(\d\d)\.(\d\d)(\d\d)$/, '$3/$2/$1, $4h$5')
