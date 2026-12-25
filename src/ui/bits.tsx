import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'
import { Icon } from './Icon'

const look = (main?: boolean) =>
  `inline-flex min-h-11 items-center justify-center rounded-md border px-5 font-medium whitespace-nowrap transition-colors duration-150 ${main ? 'border-acc bg-acc text-acc-ink hover:border-acc-hover hover:bg-acc-hover' : 'border-strong bg-bg text-ink hover:bg-panel'}`

export const Button = ({ main, className = '', ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { main?: boolean }) => <button type="button" {...p} className={`${look(main)} ${className}`} />
export const ButtonLink = ({ main, className = '', ...p }: LinkProps & { main?: boolean }) => <Link {...p} className={`${look(main)} ${className}`} />
export const Title = ({ children, className = '' }: { children: ReactNode; className?: string }) => <h1 className={`font-serif font-bold leading-tight text-balance ${className}`}>{children}</h1>

/** Topo das questões e dos cartões: sair, andamento e contagem. */
export function Steps({ exit, label, n, of }: { exit: string; label: string; n: number; of: number }) {
  return (
    <header className="flex min-h-15 items-center gap-4 px-2 pr-4 md:px-8">
      <Link to={exit} aria-label={label} className="flex size-11 flex-none items-center justify-center rounded-md text-ink2 hover:bg-panel"><Icon name="close" /></Link>
      <div className="h-1 flex-1 overflow-hidden rounded-full bg-line">
        <div className="h-full origin-left rounded-full bg-acc transition-transform duration-200" style={{ transform: `scaleX(${n / of})` }} />
      </div>
      <span className="flex-none text-sm text-mute tabular-nums">{n} de {of}</span>
    </header>
  )
}

export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`
