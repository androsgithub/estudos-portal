import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useSearchParams } from 'react-router'
import type { Module } from '@/lib/content'
import { toggleStar, useProgress } from '@/lib/progress'
import { Title } from './bits'
import { Icon } from './Icon'
import { Shell } from './Shell'

const TABS = [['', 'Estudar'], ['/resumo', 'Resumo'], ['/exemplos', 'Exemplos'], ['/materiais', 'Materiais'], ['/notas', 'Notas']]

/** Título, estrela e as cinco partes do módulo. */
export function ModulePage({ module: m, tab, children }: { module: Module; tab?: string; children: ReactNode }) {
  const starred = !!useProgress().modules[m.key]?.starred
  return (
    <Shell top={false}>
      <title>{`${tab ? `${tab} · ` : ''}${m.title} · Estudos`}</title>
      <header className="px-5 md:px-10 md:pt-7">
        <div className="flex min-h-14 items-center gap-1 md:min-h-11 md:gap-3">
          <Link to={`/${m.key.split('/')[0]}`} aria-label="Voltar ao início" className="-ml-3 flex size-11 flex-none items-center justify-center text-ink2 md:hidden"><Icon name="back" size={22} /></Link>
          <Title className="flex-1 py-1.5 text-[20px] md:py-0 md:text-[30px]">{m.title}</Title>
          <button type="button" aria-label="Favorito" aria-pressed={starred} onClick={() => toggleStar(m.key)} className={`-mr-3 flex size-11 flex-none items-center justify-center rounded-md hover:bg-panel md:mr-0 ${starred ? 'text-acc' : 'text-mute'}`}>
            <Icon name="star" fill={starred ? 'currentColor' : 'none'} />
          </button>
        </div>
        <nav aria-label="Partes do módulo" className="flex justify-between border-b border-line text-sm md:mt-2 md:justify-start md:gap-7 md:text-base">
          {TABS.map(([path, name]) => (
            <NavLink key={path} end to={`/${m.key}${path}`} className={({ isActive }) => `-mb-px flex min-h-11 items-center border-b-2 transition-colors duration-150 ${isActive ? 'border-acc font-semibold' : 'border-transparent text-mute hover:text-ink'}`}>{name}</NavLink>
          ))}
        </nav>
      </header>
      <main className="@container flex flex-1 flex-col px-5 pt-5 pb-12 md:px-10 md:pt-7">{children}</main>
    </Shell>
  )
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
    <nav aria-label="Assuntos" className="sticky top-6 -ml-2.5 hidden w-50 flex-none self-start text-sm @2xl:block">
      {m.topics.map((t, i) => (
        <Link key={t.title} replace to={`?assunto=${i + 1}`} aria-current={i === at || undefined} className={`flex min-h-10 items-center rounded-md px-2.5 py-1.5 leading-tight hover:bg-panel ${i === at ? 'bg-panel font-semibold' : 'text-mute'}`}>{t.title}</Link>
      ))}
    </nav>
  )
}
