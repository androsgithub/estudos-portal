// O app de Android: leva o site pronto (dist) para dentro do projeto android/, assina e gera o APK.
// Usado por publicar.mjs e por apk.mjs. Precisa do JDK 21 (JAVA_HOME) e do Android SDK (ANDROID_HOME).
import { execFileSync } from 'node:child_process'
import { createHash, randomBytes } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { zipSync } from 'fflate'

export const root = join(import.meta.dirname, '..')
const android = join(root, 'android')
const assets = join(android, 'app', 'src', 'main', 'assets', 'public')
const win = process.platform === 'win32'

/** No Windows, .bat e .cmd precisam do shell, e caminho com espaço vai entre aspas. */
function run(cmd, args, env) {
  const quote = (a) => (win && /\s/.test(a) ? `"${a}"` : a)
  execFileSync(quote(cmd), args.map(quote), { stdio: 'inherit', cwd: cmd.includes('gradlew') ? android : root, env: { ...process.env, ...env }, shell: win })
}

/** Data e hora: sempre cresce e se compara como texto. */
export function versionNow(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())}.${p(d.getHours())}${p(d.getMinutes())}`
}

export const sha256 = (data) => createHash('sha256').update(data).digest('hex')

function filesIn(dir, skip = () => false) {
  return readdirSync(dir).sort().flatMap((name) => {
    const path = join(dir, name)
    if (skip(name, path)) return []
    return statSync(path).isDirectory() ? filesIn(path, skip) : [path]
  })
}

/** Gera o site com a versão dentro e copia para o projeto Android. O teste deixa o computador controlar a página. */
export function buildWeb(version, test = false) {
  run('npm', ['run', 'build'], { VITE_VERSION: version })
  run('npx', ['cap', 'sync', 'android'], { APK_TESTE: test ? '1' : '' })
}

/** O site em um .zip, para o app já instalado baixar. */
export const webZip = () => Buffer.from(zipSync(Object.fromEntries(filesIn(assets).map((f) => [relative(assets, f).replaceAll('\\', '/'), readFileSync(f)])), { level: 9 }))

/** Impressão digital da parte nativa: o projeto Android (sem o site), a configuração e os plugins. Se mudar, o site novo só serve com um APK novo. */
export function nativeHash() {
  const skip = (name, path) => ['build', '.gradle', '.kotlin', '.idea', 'assets'].includes(name) || /^(local\.properties|keystore\.properties|.*\.jks)$/.test(name) || path.endsWith('.log')
  const h = createHash('sha256')
  for (const file of [...filesIn(android, skip), join(root, 'capacitor.config.ts')]) {
    const data = readFileSync(file)
    h.update(relative(root, file).replaceAll('\\', '/') + '\0')
    // Texto, sem a diferença de fim de linha entre computadores.
    h.update(file.endsWith('.jar') ? data : data.toString('utf8').replaceAll('\r\n', '\n'))
  }
  const { dependencies } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
  for (const name of Object.keys(dependencies).filter((n) => n.startsWith('@capacitor/')).sort()) h.update(`${name}@${JSON.parse(readFileSync(join(root, 'node_modules', name, 'package.json'), 'utf8')).version}\0`)
  return h.digest('hex').slice(0, 16)
}

/** A chave que assina o APK, criada uma vez. Fica fora do git: sem ela, o celular não aceita a versão nova por cima da antiga. */
function ensureKey() {
  const props = join(android, 'keystore.properties')
  if (existsSync(props)) return
  const pass = randomBytes(18).toString('base64url')
  execFileSync(join(process.env.JAVA_HOME, 'bin', 'keytool'), ['-genkeypair', '-keystore', join(android, 'estudos.jks'), '-alias', 'estudos', '-keyalg', 'RSA', '-keysize', '2048', '-validity', '10000', '-storepass', pass, '-keypass', pass, '-dname', 'CN=Estudos'], { stdio: 'ignore' })
  writeFileSync(props, `storeFile=estudos.jks\nstorePassword=${pass}\nkeyAlias=estudos\nkeyPassword=${pass}\n`)
  console.log('\nChave criada: android/estudos.jks e android/keystore.properties. Guarde uma cópia dos dois.')
}

/** Confere antes de começar: sem o SDK, o Gradle só avisa no fim. */
export function checkTools() {
  if (!existsSync(join(process.env.JAVA_HOME ?? '', 'bin'))) throw new Error('Falta o JDK 21 em JAVA_HOME.')
  if (!existsSync(join(process.env.ANDROID_HOME ?? '', 'platforms'))) throw new Error(`Falta o Android SDK em ANDROID_HOME (${process.env.ANDROID_HOME ?? 'não definido'}). Veja README.md.`)
}

export function buildApk(version, native) {
  checkTools()
  ensureKey()
  // Com acento no caminho da pasta temporária, o Gradle falha com "Unable to establish loopback connection".
  const tmp = win ? 'C:\\Temp\\estudos-gradle' : '/tmp/estudos-gradle'
  mkdirSync(tmp, { recursive: true })
  const code = Math.floor(Date.now() / 60_000)
  run(join(android, win ? 'gradlew.bat' : 'gradlew'), ['assembleRelease', `-PappVersionCode=${code}`, `-PappVersionName=${version}`, `-PappNativo=${native}`, '--console=plain', '-q'], { JAVA_TOOL_OPTIONS: `-Djava.io.tmpdir=${tmp} -Djdk.net.unixdomain.tmpdir=${tmp}` })
  return join(android, 'app', 'build', 'outputs', 'apk', 'release', 'app-release.apk')
}
