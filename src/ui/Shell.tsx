import { useEffect, useRef, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { signOut, useAccount } from '@/lib/cloud'
import { modules, subjects } from '@/lib/content'
import { useProgress } from '@/lib/progress'
import { Icon } from './Icon'

const item = 'flex min-h-11 items-center rounded-md px-2.5 py-1 leading-snug text-ink hover:bg-line md:min-h-9'

function Nav() {
  const { pathname } = useLocation()
  const progress = useProgress()
  const account = useAccount()
  const starred = modules.filter((m) => progress.modules[m.key]?.starred)
  const Group = ({ name, children }: { name: string; children: ReactNode }) => (
    <section>
      <h2 className="px-2.5 pt-5 pb-1.5 text-[13px] text-mute">{name}</h2>
      {children}
    </section>
  )
  return (
    <nav aria-label="Principal" className="flex h-full flex-col overflow-y-auto bg-panel px-3 py-4 text-[15px] md:text-sm">
      <Link to="/" className="px-2.5 pt-1 pb-4 font-serif text-[19px] font-bold">Estudos</Link>
      <Link to="/busca" className="flex min-h-11 items-center gap-2 rounded-md border border-strong bg-bg px-2.5 text-mute md:min-h-9"><Icon name="search" size={16} />Buscar</Link>
      {starred.length > 0 && <Group name="Favoritos">{starred.map((m) => <NavLink key={m.key} to={`/${m.key}`} className={({ isActive }) => `${item} ${isActive ? 'bg-line font-medium' : ''}`}>{m.title}</NavLink>)}</Group>}
      <Group name="Matérias">
        {subjects.map((s) => {
          const here = pathname === '/' || pathname === `/${s.id}` || (pathname.startsWith(`/${s.id}/`) && !starred.some((m) => pathname === `/${m.key}`))
          return <Link key={s.id} to={`/${s.id}`} aria-current={here ? 'true' : undefined} className={`${item} ${here ? 'bg-line font-medium' : ''}`}>{s.title}</Link>
        })}
      </Group>
      <div className="mt-auto pt-5">
        {account ? (
          <div className="px-2.5">
            <p className="truncate text-ink2" title={account.email}>{account.email}</p>
            {account.failed && <p className="mt-0.5 text-[13px] leading-snug text-mute">Sem sincronizar agora. Tudo salvo neste aparelho.</p>}
            <button type="button" onClick={signOut} className="-ml-2.5 flex min-h-11 items-center rounded-md px-2.5 text-ink2 hover:bg-line md:min-h-9">Sair</button>
          </div>
        ) : (
          <Link to="/entrar" className={item}>Entrar</Link>
        )}
      </div>
    </nav>
  )
}

/** Moldura do início, do módulo e da busca. No celular a barra lateral vira menu. */
export function Shell({ children, top = true }: { children: ReactNode; top?: boolean }) {
  const menu = useRef<HTMLDialogElement>(null)
  const { key } = useLocation()
  useEffect(() => menu.current?.close(), [key])
  return (
    <div className="flex min-h-dvh">
      <div className="sticky top-0 hidden h-dvh w-58 flex-none md:block"><Nav /></div>
      <div className="flex min-w-0 flex-1 flex-col">
        {top && (
          <header className="flex min-h-15 items-center justify-between px-2 md:hidden">
            <button type="button" aria-label="Abrir menu" onClick={() => menu.current?.showModal()} className="flex size-11 items-center justify-center"><Icon name="menu" size={22} /></button>
            <Link to="/busca" aria-label="Buscar" className="flex size-11 items-center justify-center"><Icon name="search" size={22} /></Link>
          </header>
        )}
        {children}
      </div>
      <dialog ref={menu} aria-label="Menu" onClick={(e) => e.target === menu.current && menu.current.close()} className="menu m-0 h-dvh max-h-none w-75 max-w-[85vw] text-ink md:hidden"><Nav /></dialog>
    </div>
  )
}
