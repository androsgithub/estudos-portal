// Publica o site: confere, gera e envia o pacote pronto para o branch main, que é o que o GitHub Pages mostra.
// O código fica no branch codigo. Uso: npm run publicar
import { execFileSync, execSync } from 'node:child_process'
import { cpSync, existsSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')
const site = join(root, '.publicar')
const git = (args, cwd = root) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim()

if (git(['status', '--porcelain'])) {
  console.error('Há mudanças sem commit. Faça o commit antes de publicar.')
  process.exit(1)
}
const version = git(['rev-parse', '--short', 'HEAD'])
execSync('npm run lint && npm test && npm run build', { cwd: root, stdio: 'inherit' })

git(['fetch', 'origin', 'main'])
if (!existsSync(site)) git(['worktree', 'add', site, 'main'])
if (git(['status', '--porcelain'], site)) {
  console.error(`A pasta ${site} tem mudanças soltas. Resolva antes de publicar.`)
  process.exit(1)
}
git(['merge', '--ff-only', 'origin/main'], site)

for (const name of readdirSync(site)) if (name !== '.git') rmSync(join(site, name), { recursive: true, force: true })
cpSync(join(root, 'dist'), site, { recursive: true })
// O GitHub só roda tarefas agendadas que estão no branch principal.
cpSync(join(root, '.github'), join(site, '.github'), { recursive: true })
writeFileSync(join(site, '.nojekyll'), '')
writeFileSync(join(site, 'README.md'), '# Estudos\n\nSite pronto, no ar em https://androsgithub.github.io/estudos-portal/. O código está no branch [`codigo`](../../tree/codigo).\n')

git(['add', '-A'], site)
if (!git(['status', '--porcelain'], site)) {
  console.log('Nada mudou desde a última publicação.')
  process.exit(0)
}
git(['commit', '-m', `Publica o site (${version})`, ...process.argv.slice(2).flatMap((text) => ['-m', text])], site)
git(['push', 'origin', 'main'], site)
console.log('Enviado. O GitHub Pages leva cerca de 1 minuto para atualizar.')
