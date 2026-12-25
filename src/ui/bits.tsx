import { X } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'
import { Button as Base } from '@/components/ui/button'

type Look = { main?: boolean }
export const Button = ({ main, ...p }: ComponentProps<'button'> & Look) => <Base type="button" size="lg" variant={main ? 'default' : 'outline'} {...p} />
export const ButtonLink = ({ main, className, children, ...p }: LinkProps & Look) => (
  <Base asChild size="lg" variant={main ? 'default' : 'outline'} className={className as string}><Link {...p}>{children}</Link></Base>
)
/** Botão só com ícone. O nome vai para quem usa leitor de tela e para a dica do mouse. */
export const IconButton = ({ name, ...p }: ComponentProps<typeof Base> & { name: string }) => <Base type="button" variant="ghost" size="icon" title={name} aria-label={name} {...p} />

export const Title = ({ children, className = '' }: { children: ReactNode; className?: string }) => <h1 className={`font-serif font-bold leading-tight text-balance ${className}`}>{children}</h1>

/** Topo das questões e dos cartões: sair, andamento e contagem. */
export function Steps({ exit, label, n, of }: { exit: string; label: string; n: number; of: number }) {
  return (
    <header className="flex min-h-15 items-center gap-4 px-2 pr-4 md:px-8">
      <Link to={exit} aria-label={label} className="flex size-11 flex-none items-center justify-center rounded-md text-ink2 hover:bg-panel"><X size={20} strokeWidth={1.75} /></Link>
      <div className="h-1 flex-1 overflow-hidden rounded-full bg-line">
        <div className="h-full origin-left rounded-full bg-acc transition-transform duration-200" style={{ transform: `scaleX(${n / of})` }} />
      </div>
      <span className="flex-none text-sm text-mute tabular-nums">{n} de {of}</span>
    </header>
  )
}

export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`
