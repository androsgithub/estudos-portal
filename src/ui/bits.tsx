import { X } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'
import { Button as Base } from '@/components/ui/button'
import type { Module } from '@/lib/content'

type Look = { main?: boolean }
export const Button = ({ main, ...p }: ComponentProps<'button'> & Look) => <Base type="button" size="lg" variant={main ? 'default' : 'outline'} {...p} />
export const ButtonLink = ({ main, className, children, ...p }: LinkProps & Look) => (
  <Base asChild size="lg" variant={main ? 'default' : 'outline'} className={className as string}><Link {...p}>{children}</Link></Base>
)
/** Botão só com ícone. O nome vai para quem usa leitor de tela e para a dica do mouse. */
export const IconButton = ({ name, ...p }: ComponentProps<typeof Base> & { name: string }) => <Base type="button" variant="ghost" size="icon" title={name} aria-label={name} {...p} />

export const Title = ({ children, className = '' }: { children: ReactNode; className?: string }) => <h1 className={`font-serif font-bold leading-tight text-balance ${className}`}>{children}</h1>

/** A cena da capa, sem as sobras de cima e de baixo. O fundo dela é a cor do módulo: em cima dessa cor, a borda some. */
export const Scene = ({ module: m, className = '' }: { module: Module; className?: string }) => (
  <img src={m.cover} alt="" className={`aspect-[360/376] flex-none object-cover object-[50%_47.7%] ${className}`} />
)

/** Pergunta na cor do módulo; embaixo, o que vier com ela. Usado nos cartões, no treino e na fala. `tall`: a pergunta já é alta, e a folga diminui. */
export const Flashcard = ({ color, label, front, tall, children }: { color: string; label?: string; front: ReactNode; tall?: boolean; children?: ReactNode }) => (
  <article className="overflow-hidden rounded-[16px]">
    <div className={`tint px-6 md:px-14 big:px-18 ${children || tall ? 'py-10 md:py-14 big:py-18' : 'py-20 md:py-28 big:py-40'}`} style={{ backgroundColor: color }}>
      {label && <p className="mb-2 text-mute big:mb-3 big:text-xl">{label}</p>}
      <h1 className="font-serif text-[1.5rem] leading-[1.3] font-bold text-balance md:text-[2.125rem] big:text-[2.875rem]">{front}</h1>
    </div>
    {children && <div className="flex flex-col gap-5 bg-panel px-6 py-6 md:px-14 md:py-9 big:px-18 big:py-12">{children}</div>}
  </article>
)
/** Um cartão por vez: no PC os botões ficam logo abaixo dele; no celular ou com cartão comprido, no pé da tela. */
export const CardStage = ({ children, actions }: { children: ReactNode; actions: ReactNode }) => (
  <div className="mx-auto flex w-full max-w-215 flex-1 flex-col big:max-w-280 huge:[zoom:1.35] md:justify-center md:pb-15">
    <main className="flex flex-1 flex-col justify-center px-5 py-4 md:flex-none md:py-3">{children}</main>
    <footer className="sticky bottom-0 bg-bg px-5 pt-3 pb-5">{actions}</footer>
  </div>
)

/** Topo das questões e dos cartões, preso no alto: sair, andamento e contagem. `color`: a cor do módulo, quando há uma faixa logo abaixo. */
export function Steps({ exit, label, n, of, color }: { exit: string; label: string; n: number; of: number; color?: string }) {
  return (
    <header className={`sticky top-0 z-20 flex min-h-15 items-center gap-4 px-2 pr-4 md:px-8 ${color ? 'tint' : 'bg-bg'}`} style={{ backgroundColor: color }}>
      <Link to={exit} aria-label={label} className="flex size-11 flex-none items-center justify-center rounded-md text-ink2 hover:bg-panel"><X size={20} strokeWidth={1.75} /></Link>
      <div className="h-1 flex-1 overflow-hidden rounded-full bg-line">
        <div className="h-full origin-left rounded-full bg-acc transition-transform duration-200" style={{ transform: `scaleX(${n / of})` }} />
      </div>
      <span className="flex-none text-sm text-mute tabular-nums">{n} de {of}</span>
    </header>
  )
}

export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`
