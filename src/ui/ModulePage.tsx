import { BookOpen, ChevronLeft, GraduationCap, Library, Lightbulb, NotebookPen, Star } from 'lucide-react'
import { Fragment, useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router'
import { hasExamples, hasMaterials, inOrder, type Module } from '@/lib/content'
import { toggleStar, useProgress } from '@/lib/progress'
import { IconButton, Scene, Title } from './bits'
import { Shell } from './Shell'
import { TOPIC_ICONS } from './topicIcons'

const TABS = [
  ['', 'Estudar', GraduationCap],
  ['/resumo', 'Resumo', BookOpen],
  ['/exemplos', 'Exemplos', Lightbulb],
  ['/materiais', 'Materiais', Library],
  ['/notas', 'Notas', NotebookPen],
] as const

/** A faixa na cor do módulo, com título e estrela, e as partes dele. As abas ficam presas no alto ao rolar; no celular, também a barra com Voltar e a estrela, que mostra o título quando a faixa sai da tela. A altura é a mesma em todas, para as abas não mudarem de lugar. Exemplos e Materiais só aparecem quando existem. */
export function ModulePage({ module: m, tab, children }: { module: Module; tab?: string; children: ReactNode }) {
  const starred = !!useProgress().modules[m.key]?.starred
  const { pathname } = useLocation()
  const tabs = TABS.filter(([path]) => (path === '/exemplos' ? hasExamples(m) : path === '/materiais' ? hasMaterials(m) : true))
  const star = (className: string) => (
    <IconButton name={starred ? 'Favorito' : 'Favoritar'} onClick={() => toggleStar(m.key)} className={className}>
      <Star className="size-6 xl:size-5" strokeWidth={2} fill={starred ? 'currentColor' : 'none'} />
      <span className="hidden xl:inline">{starred ? 'Favorito' : 'Favoritar'}</span>
    </IconButton>
  )
  return (
    <Shell top={false}>
      <title>{`${tab ? `${tab} · ` : ''}${m.title} · Estudos`}</title>
      <header className="contents">
        <div className="tint sticky top-0 z-20 flex h-12 flex-none items-center gap-1 px-2 md:hidden" style={{ backgroundColor: m.color }}>
          <Link to={`/${m.key.split('/')[0]}`} aria-label="Voltar ao início" className="flex size-11 flex-none items-center justify-center rounded-md"><ChevronLeft size={22} strokeWidth={1.75} /></Link>
          <span aria-hidden="true" className="on-scroll min-w-0 flex-1 truncate font-medium">{m.title}</span>
          {star('')}
        </div>
        <div className="tint relative flex min-h-25 items-end gap-3 pr-14 pl-5 md:min-h-51 md:items-center md:gap-8 md:pr-[max(5.5rem,12%)] md:pl-10 xl:pr-[max(12.5rem,12%)] [@media(max-height:820px)]:md:min-h-37" style={{ backgroundColor: m.color }}>
          <Title className="min-w-0 flex-1 pt-1 pb-4.5 text-[1.375rem] md:py-5 md:text-[1.75rem] lg:text-[2.5rem] [@media(max-height:820px)]:lg:text-[2.125rem]">{m.title}</Title>
          <Scene module={m} className="w-24 self-center md:w-36 lg:w-46 [@media(max-height:820px)]:md:w-33" />
          {star('absolute top-4 right-6 hidden border xl:right-10 border-ink/60 bg-white/60 hover:bg-white/90 md:inline-flex md:pointer-fine:size-11 xl:w-auto! xl:px-4')}
        </div>
        <div className="sticky top-12 z-20 bg-bg md:top-0">
          <nav aria-label="Partes do módulo" className="mx-5 flex justify-between border-b border-line text-[clamp(13px,3.6vw,0.8125rem)] md:mx-10 md:gap-2 md:text-base lg:justify-start lg:gap-6.5">
            {tabs.map(([path, name, Icon]) => {
              const on = path ? pathname.startsWith(`/${m.key}${path}`) : pathname === `/${m.key}` || pathname.startsWith(`/${m.key}/semana/`)
              return (
                <Link key={path} to={`/${m.key}${path}`} aria-current={on ? 'page' : undefined} className={`-mb-px flex min-h-13 flex-col items-center justify-center gap-0.5 border-b-2 transition-colors duration-150 md:min-h-11.5 md:flex-row md:gap-2 ${on ? 'border-acc font-semibold' : 'border-transparent text-mute hover:text-ink'}`}>
                  <Icon strokeWidth={1.75} className="size-5 md:size-4.5" />
                  {name}
                </Link>
              )
            })}
          </nav>
        </div>
      </header>
      <main className="@container flex flex-1 flex-col px-5 pt-5 pb-24 md:px-10 md:pt-7">{children}</main>
    </Shell>
  )
}

export function TopicIcon({ name, className = 'text-mute' }: { name: string; className?: string }) {
  const Icon = TOPIC_ICONS[name]
  return <Icon size={18} strokeWidth={1.75} className={`flex-none ${className}`} />
}

/** Assunto que está no alto da tela. `ids`: os números dos assuntos, na ordem em que aparecem. */
function useCurrent(ids: string) {
  const [at, setAt] = useState(0)
  const wanted = useSearchParams()[0].get('assunto')
  useEffect(() => {
    const look = () => {
      const list = ids.split(' ')
      const n = list.length
      const chosen = list.indexOf(wanted ?? '') + 1
      const tops = list.map((id) => document.getElementById(`assunto-${id}`)?.getBoundingClientRect().top ?? Infinity)
      const passed = Math.max(1, tops.filter((top) => top < 120).length)
      const { scrollHeight } = document.documentElement
      const end = innerHeight + scrollY >= scrollHeight - 4 && scrollY > 0
      // Vale o assunto clicado quando ele não pode chegar sozinho ao alto: tudo cabe na tela, a página acabou, ou ele divide a linha com outro.
      const own = chosen >= 1 && (scrollHeight <= innerHeight + 4 || (end && chosen >= passed) || tops[chosen - 1] === tops[passed - 1])
      setAt((own ? chosen : end ? n : passed) - 1)
    }
    look()
    addEventListener('scroll', look, { passive: true })
    return () => removeEventListener('scroll', look)
  }, [ids, wanted])
  return at
}

/** Sumário: os assuntos do módulo, ao lado do texto. */
export function Contents({ module: m }: { module: Module }) {
  const list = inOrder(m)
  const at = useCurrent(list.map(({ i }) => i + 1).join(' '))
  return (
    <nav aria-label="Assuntos" className="sticky top-18 -ml-2.5 hidden w-64 flex-none flex-col gap-0.5 self-start overflow-y-auto text-[0.9375rem] @2xl:flex max-h-[calc(100dvh-6rem)]">
      {list.map(({ topic: t, i }, k) => (
        <Fragment key={t.title}>
          {t.week && t.week !== list[k - 1]?.topic.week && <p className="px-2.5 pt-3 pb-1 text-[0.8125rem] text-mute first:pt-0">Semana {t.week}</p>}
          <Link replace to={`?assunto=${i + 1}`} aria-current={k === at || undefined} className={`flex min-h-11 items-center gap-2.5 rounded-md pointer-fine:min-h-10 px-2.5 py-1 leading-tight hover:bg-panel ${k === at ? 'bg-panel font-semibold' : 'text-mute'}`}><TopicIcon name={t.icon} className="" />{t.title}</Link>
        </Fragment>
      ))}
    </nav>
  )
}
