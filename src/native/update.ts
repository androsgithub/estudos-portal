import { App } from '@capacitor/app'
import { registerPlugin } from '@capacitor/core'
import { readManifest, type Package } from '@/lib/native'
import { getLogin } from '@/lib/login'
import { getUpdate, setUpdate } from '@/lib/update'
import { decide, type Installed } from './versions'

/** O plugin fica em android/app/src/main/java/.../UpdaterPlugin.java. */
interface Updater {
  info(): Promise<Installed>
  ready(o: { versao: string }): Promise<Installed>
  download(o: { url: string; sha256: string; versao: string }): Promise<Installed>
  apply(o: { caminho: string }): Promise<{ trocou: boolean }>
  installApk(o: { url: string; sha256: string }): Promise<{ instalando?: boolean; semPermissao?: boolean }>
}
const updater = registerPlugin<Updater>('Updater')

/** A versão deste site, a mesma do pacote e do versao.json. Fora do `npm run publicar`, "dev". */
export const VERSION: string = import.meta.env.VITE_VERSION || 'dev'

const EVERY = 30 * 60_000
let checked = 0
let running: Promise<void> | null = null

/** Procura versão nova. Site novo é baixado e entra sozinho; APK novo espera a pessoa tocar em Instalar. */
export function checkUpdate(): Promise<void> {
  running ??= look().finally(() => (running = null))
  return running
}
async function look() {
  setUpdate({ step: 'searching' })
  try {
    const manifest = await readManifest()
    checked = Date.now()
    const action = decide(manifest, VERSION, await updater.info())
    if (action.kind === 'apk') return setUpdate({ step: 'apk', run: () => void install(action.apk) })
    if (action.kind === 'none') return setUpdate({ step: 'current' })
    if (action.kind === 'download') {
      setUpdate({ step: 'downloading' })
      await updater.download({ url: action.web.url, sha256: action.web.sha256, versao: action.web.versao })
    }
    setUpdate({ step: 'ready', run: () => void updater.apply({ caminho: `/${location.hash}` }) })
  } catch {
    setUpdate({ step: 'error', error: 'Não deu para procurar. Confira a internet.' })
  }
}

async function install(apk: Package) {
  const again = () => void install(apk)
  setUpdate({ step: 'installing' })
  try {
    const r = await updater.installApk({ url: apk.url, sha256: apk.sha256 })
    setUpdate(r.semPermissao ? { step: 'apk', run: again, error: 'Libere “Permitir desta fonte” para o Estudos e tente de novo.' } : { step: 'apk', run: again })
  } catch {
    setUpdate({ step: 'apk', run: again, error: 'Não deu para baixar. Confira a internet e tente de novo.' })
  }
}

/** Dá para recarregar em segundo plano: nada sendo escrito, nenhuma janela aberta e nenhuma tarefa que recomeçaria do zero. */
function canReload() {
  if (getUpdate().step === 'installing' || getLogin().busy) return false
  if (document.activeElement?.matches('input, textarea, select, [contenteditable="true"]')) return false
  return !document.querySelector('[role=dialog], [role=alertdialog]') && !/\/(fala|folhear|cartoes|treino|notas)\b/.test(location.hash)
}

export function startUpdate() {
  // Confirma já: se uma versão nova não chegar aqui em 20 segundos, o app volta para a anterior.
  void updater.ready({ versao: VERSION }).catch(() => {})
  if (VERSION === 'dev') return
  ;(window as { canReload?: () => boolean }).canReload = canReload
  setTimeout(() => void checkUpdate(), 4000)
  void App.addListener('resume', () => {
    if (Date.now() - checked > EVERY) void checkUpdate()
  })
}
