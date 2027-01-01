import { Bell, BookMarked, LogIn, LogOut, Menu, NotebookPen, Search, Shuffle, Smartphone, Star, Sun, type LucideIcon } from 'lucide-react'
import { createContext, use, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { signOut, useAccount } from '@/lib/cloud'
import { isNative } from '@/lib/native'
import { modules, subjects } from '@/lib/content'
import { useProgress } from '@/lib/progress'
import { Tools } from './Tools'

const row = 'flex min-h-11 w-full items-center gap-2.5 rounded-md px-2.5 py-1 text-left leading-snug text-ink hover:bg-line md:pointer-fine:min-h-9.5'
const Item = ({ to, icon: Icon, here, children }: { to: string; icon: LucideIcon; here?: boolean; children: ReactNode }) => (
  <Link to={to} aria-current={here || undefined} className={`${row} ${here ? 'bg-line font-semibold' : ''}`}>
    <Icon size={18} strokeWidth={1.75} className={`flex-none ${here ? '' : 'text-mute'}`} />
    {children}
  </Link>
)
const Group = ({ name, children }: { name: string; children: ReactNode }) => (
  <section>
    <h2 className="px-2.5 pt-5 pb-1.5 text-[0.8125rem] text-mute">{name}</h2>
    {children}
  </section>
)

function Nav() {
  const { pathname } = useLocation()
  const progress = useProgress()
  const account = useAccount()
  const starred = modules.filter((m) => progress.modules[m.key]?.starred)
  return (
    <nav aria-label="Principal" className="flex h-full flex-col overflow-y-auto bg-panel px-3 py-4 text-[0.9375rem] md:text-sm">
      <Link to="/" className="px-2.5 pt-1 pb-3.5 font-serif text-[1.1875rem] font-bold">Estudos</Link>
      <Link to="/busca" className="mb-2.5 flex min-h-11 items-center gap-2.5 rounded-md border border-field bg-bg px-2.5 text-mute md:pointer-fine:min-h-9.5"><Search size={18} strokeWidth={1.75} />Buscar</Link>
      <Item to="/" icon={Sun} here={pathname === '/'}>Hoje</Item>
      <Item to="/praticar" icon={Shuffle} here={pathname === '/praticar'}>Praticar</Item>
      <Item to="/notas" icon={NotebookPen} here={pathname.startsWith('/notas')}>Minhas notas</Item>
      {starred.length > 0 && <Group name="Favoritos">{starred.map((m) => <Item key={m.key} to={`/${m.key}`} icon={Star} here={pathname === `/${m.key}`}>{m.title}</Item>)}</Group>}
      <Group name="Matérias">
        {subjects.map((s) => (
          <Item key={s.id} to={`/${s.id}`} icon={BookMarked} here={pathname === `/${s.id}` || (pathname.startsWith(`/${s.id}/`) && !starred.some((m) => pathname === `/${m.key}`))}>{s.title}</Item>
        ))}
      </Group>
      <div className="mt-auto pt-5">
        <Item to="/app" icon={isNative ? Bell : Smartphone} here={pathname === '/app'}>{isNative ? 'Avisos' : 'App para Android'}</Item>
        {account ? (
          <>
            <p className="truncate px-2.5 pb-1 text-ink2" title={account.email}>{account.email}</p>
            {account.failed && <p className="px-2.5 pb-1 text-[0.8125rem] leading-snug text-mute">Sem sincronizar agora. Tudo salvo neste aparelho.</p>}
            <button type="button" onClick={signOut} className={row}><LogOut size={18} strokeWidth={1.75} className="text-mute" />Sair</button>
          </>
        ) : (
          <Item to="/entrar" icon={LogIn}>Entrar</Item>
        )}
      </div>
    </nav>
  )
}

const MenuContext = createContext<(e: MouseEvent) => void>(() => {})
/** Botão que abre o menu no celular. */
export const OpenMenu = ({ children }: { children: ReactNode }) => (
  <button type="button" aria-label="Abrir menu" onClick={use(MenuContext)} className="-ml-2 flex size-11 flex-none items-center justify-center md:hidden">{children}</button>
)

/** Moldura do início, do módulo, das notas e da busca. No celular a barra lateral vira menu. `tools`: o botão flutuante. */
export function Shell({ children, top = true, tools = true }: { children: ReactNode; top?: boolean; tools?: boolean }) {
  const { key } = useLocation()
  // Aberto só nesta tela: trocar de tela fecha o menu.
  const [openAt, setOpenAt] = useState<string | null>(null)
  const opener = useRef<HTMLElement>(null)
  return (
    <div className="flex min-h-dvh">
      <div className="sticky top-0 hidden h-dvh w-60 flex-none md:block"><Nav /></div>
      <MenuContext value={(e) => { opener.current = e.currentTarget as HTMLElement; setOpenAt(key) }}>
      <div className="flex min-w-0 flex-1 flex-col">
        {top && (
          <header className="sticky top-0 z-20 flex min-h-15 bg-bg items-center justify-between px-2 md:hidden">
            <div className="pl-2"><OpenMenu><Menu size={22} strokeWidth={1.75} /></OpenMenu></div>
            <Link to="/busca" aria-label="Buscar" className="flex size-11 items-center justify-center"><Search size={22} strokeWidth={1.75} /></Link>
          </header>
        )}
        {children}
      </div>
      </MenuContext>
      {tools && <Tools />}
      <Sheet open={openAt === key} onOpenChange={(open) => !open && setOpenAt(null)}>
        <SheetContent onCloseAutoFocus={(e) => { e.preventDefault(); opener.current?.focus() }} side="left" showCloseButton={false} aria-describedby={undefined} className="w-75 max-w-[85vw] gap-0 border-0 data-[state=closed]:duration-150 data-[state=open]:duration-200 md:hidden">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <Nav />
        </SheetContent>
      </Sheet>
    </div>
  )
}
