import { BookOpen, ChevronLeft, GraduationCap, Library, Lightbulb, NotebookPen, Star } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router'
import { hasExamples, type Module } from '@/lib/content'
import { toggleStar, useProgress } from '@/lib/progress'
import { IconButton, Title } from './bits'
import { Shell } from './Shell'
import { TOPIC_ICONS } from './topicIcons'

const TABS = [
  ['', 'Estudar', GraduationCap],
  ['/resumo', 'Resumo', BookOpen],
  ['/exemplos', 'Exemplos', Lightbulb],
  ['/materiais', 'Materiais', Library],
  ['/notas', 'Notas', NotebookPen],
] as const

/** Título, estrela e as partes do módulo. Exemplos e Materiais só aparecem quando existem. */
export function ModulePage({ module: m, tab, children }: { module: Module; tab?: string; children: ReactNode }) {
  const starred = !!useProgress().modules[m.key]?.starred
  const { pathname } = useLocation()
  const tabs = TABS.filter(([path]) => (path === '/exemplos' ? hasExamples(m) : path === '/materiais' ? m.lessons.length > 0 : true))
  return (
    <Shell top={false}>
      <title>{`${tab ? `${tab} · ` : ''}${m.title} · Estudos`}</title>
      <header className="px-5 md:px-10 md:pt-7">
        <div className="flex min-h-14 items-center gap-1 md:min-h-11 md:gap-3">
          <Link to={`/${m.key.split('/')[0]}`} aria-label="Voltar ao início" className="-ml-3 flex size-11 flex-none items-center justify-center text-ink2 md:hidden"><ChevronLeft size={22} strokeWidth={1.75} /></Link>
          <Title className="flex-1 py-1.5 text-[20px] md:py-0 md:text-[30px]">{m.title}</Title>
          <IconButton name="Favorito" aria-pressed={starred} onClick={() => toggleStar(m.key)} className={`-mr-3 aria-pressed:bg-transparent md:mr-0 ${starred ? 'text-acc' : 'text-mute'}`}>
            <Star className="size-5" strokeWidth={1.75} fill={starred ? 'currentColor' : 'none'} />
          </IconButton>
        </div>
        <nav aria-label="Partes do módulo" className="flex justify-between border-b border-line text-[13px] md:mt-2 md:justify-start md:gap-6.5 md:text-base">
          {tabs.map(([path, name, Icon]) => {
            const on = path ? pathname.startsWith(`/${m.key}${path}`) : pathname === `/${m.key}`
            return (
              <Link key={path} to={`/${m.key}${path}`} aria-current={on ? 'page' : undefined} className={`-mb-px flex min-h-13 flex-col items-center justify-center gap-0.5 border-b-2 transition-colors duration-150 md:min-h-11.5 md:flex-row md:gap-2 ${on ? 'border-acc font-semibold' : 'border-transparent text-mute hover:text-ink'}`}>
                <Icon strokeWidth={1.75} className="size-5 md:size-4.5" />
                {name}
              </Link>
            )
          })}
        </nav>
      </header>
      <main className="@container flex flex-1 flex-col px-5 pt-5 pb-12 md:px-10 md:pt-7">{children}</main>
    </Shell>
  )
}

export function TopicIcon({ name, className = 'text-mute' }: { name: string; className?: string }) {
  const Icon = TOPIC_ICONS[name]
  return <Icon size={18} strokeWidth={1.75} className={`flex-none ${className}`} />
}

/** Assunto que está no alto da tela. */
function useCurrent(n: number) {
  const [at, setAt] = useState(0)
  const chosen = Number(useSearchParams()[0].get('assunto'))
  useEffect(() => {
    const look = () => {
      const passed = Array.from({ length: n }, (_, i) => document.getElementById(`assunto-${i + 1}`)).filter((el) => el && el.getBoundingClientRect().top < 120).length
      // No fim da página os últimos assuntos não chegam ao alto: vale o que foi clicado, ou o último.
      const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4 && scrollY > 0
      setAt(end ? (chosen >= passed && chosen <= n ? chosen : n) - 1 : Math.max(0, passed - 1))
    }
    look()
    addEventListener('scroll', look, { passive: true })
    return () => removeEventListener('scroll', look)
  }, [n, chosen])
  return at
}

/** Sumário: os assuntos do módulo, ao lado do texto. */
export function Contents({ module: m }: { module: Module }) {
  const at = useCurrent(m.topics.length)
  return (
    <nav aria-label="Assuntos" className="sticky top-6 -ml-2.5 hidden w-64 flex-none flex-col gap-0.5 self-start text-[15px] @2xl:flex">
      {m.topics.map((t, i) => (
        <Link key={t.title} replace to={`?assunto=${i + 1}`} aria-current={i === at || undefined} className={`flex min-h-10 items-center gap-2.5 rounded-md px-2.5 py-1 leading-tight hover:bg-panel ${i === at ? 'bg-panel font-semibold' : 'text-mute'}`}><TopicIcon name={t.icon} className="" />{t.title}</Link>
      ))}
    </nav>
  )
}
