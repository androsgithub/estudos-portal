// Publica o site: confere, gera e envia o pacote pronto para o branch main, que é o que o GitHub Pages mostra.
// O código fica no branch codigo. Uso: npm run publicar
// Vai junto a versão para o app de Android: o site em um .zip e, se a parte nativa mudou, um APK novo.
// Cada APK tem a sua release no GitHub, como no Fila; os .zip ficam numa só, "atualizacoes".
// app/versao.json, no site, diz ao app qual é a mais nova.
import { execFileSync, execSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { buildApk, buildWeb, checkTools, nativeHash, root, sha256, versionNow, webZip } from './android.mjs'

const site = join(root, '.publicar')
const git = (args, cwd = root) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim()
const REPO = 'androsgithub/estudos-portal'
const ZIPS = 'atualizacoes'
const gh = (...args) => execFileSync('gh', [...args, '--repo', REPO], { encoding: 'utf8' }).trim()

if (git(['status', '--porcelain'])) {
  console.error('Há mudanças sem commit. Faça o commit antes de publicar.')
  process.exit(1)
}
const version = git(['rev-parse', '--short', 'HEAD'])
const app = versionNow()
execSync('npm run lint && npm test', { cwd: root, stdio: 'inherit' })
buildWeb(app)

git(['fetch', 'origin', 'main'])
if (!existsSync(site)) git(['worktree', 'add', site, 'main'])
if (git(['status', '--porcelain'], site)) {
  console.error(`A pasta ${site} tem mudanças soltas. Resolva antes de publicar.`)
  process.exit(1)
}
git(['merge', '--ff-only', 'origin/main'], site)

// O app: manda os arquivos antes de o versao.json apontar para eles.
const manifest = join(site, 'app', 'versao.json')
const before = existsSync(manifest) ? JSON.parse(readFileSync(manifest, 'utf8')) : {}
const native = nativeHash()
const out = join(root, 'apk')
mkdirSync(out, { recursive: true })
const pack = (tag, name, data) => {
  writeFileSync(join(out, name), data)
  return { versao: app, nativo: native, url: `https://github.com/${REPO}/releases/download/${tag}/${name}`, sha256: sha256(data), tamanho: data.length }
}
const next = { web: pack(ZIPS, `web-${app}.zip`, webZip()), apk: before.apk }
if (before.apk?.nativo !== native) {
  checkTools()
  next.apk = pack(`v${app}`, 'Estudos.apk', readFileSync(buildApk(app, native)))
  gh('release', 'create', `v${app}`, join(out, 'Estudos.apk'), '--target', 'main', '--title', `Estudos ${app}`, '--notes', 'App de Android do site de estudos, com avisos. Instale por cima do anterior: os dados ficam. O app já instalado avisa e baixa sozinho.')
}
try {
  gh('release', 'view', ZIPS)
} catch {
  // Prévia, para a mais recente ser sempre a do APK.
  gh('release', 'create', ZIPS, '--target', 'main', '--prerelease', '--title', 'Atualizações do app', '--notes', 'O app baixa estes arquivos sozinho. Para instalar, use a versão mais nova do Estudos.apk.')
}
gh('release', 'upload', ZIPS, join(out, `web-${app}.zip`), '--clobber')

for (const name of readdirSync(site)) if (name !== '.git') rmSync(join(site, name), { recursive: true, force: true })
cpSync(join(root, 'dist'), site, { recursive: true })
// O GitHub só roda tarefas agendadas que estão no branch principal.
cpSync(join(root, '.github'), join(site, '.github'), { recursive: true })
mkdirSync(join(site, 'app'), { recursive: true })
writeFileSync(manifest, JSON.stringify(next, null, 2) + '\n')
writeFileSync(join(site, '.nojekyll'), '')
writeFileSync(join(site, 'README.md'), '# Estudos\n\nSite pronto, no ar em https://androsgithub.github.io/estudos-portal/. O código está no branch [`codigo`](../../tree/codigo).\n')

git(['add', '-A'], site)
git(['commit', '-m', `Publica o site (${version})`, ...process.argv.slice(2).flatMap((text) => ['-m', text])], site)
git(['push', 'origin', 'main'], site)

// Guarda o que está no ar e a versão anterior, para quem estiver baixando agora.
const keep = new Set([next.web, before.web].filter(Boolean).map((p) => p.url.split('/').at(-1)))
for (const { name } of JSON.parse(gh('release', 'view', ZIPS, '--json', 'assets')).assets) if (!keep.has(name)) gh('release', 'delete-asset', ZIPS, name, '--yes')
for (const name of readdirSync(out)) if (/^web-\d/.test(name) && !keep.has(name)) rmSync(join(out, name))

console.log('Enviado. O GitHub Pages leva cerca de 1 minuto para atualizar.')
