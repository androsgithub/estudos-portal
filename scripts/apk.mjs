// Gera um APK em apk/Estudos-teste.apk, sem publicar. Uso: npm run apk
// Com `npm run apk -- --controle`, o computador pode controlar a página pelo cabo ou no emulador.
import { copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { buildApk, buildWeb, checkTools, nativeHash, root, versionNow } from './android.mjs'

checkTools()
const version = versionNow()
buildWeb(version, process.argv.includes('--controle'))
const built = buildApk(version, nativeHash())
mkdirSync(join(root, 'apk'), { recursive: true })
copyFileSync(built, join(root, 'apk', 'Estudos-teste.apk'))
console.log(`Pronto: apk/Estudos-teste.apk (${version})`)
