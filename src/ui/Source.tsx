import { ExternalLink, Play } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { lessonUrl, passage, seconds, type Lesson, type Module, type Ref } from '@/lib/content'
import { Player } from './Player'
import { Line } from './Rich'

/** Botão pequeno que leva a algo ligado ao texto: a aula, os exemplos. */
export const chip = 'inline-flex min-h-11 items-center gap-2 rounded-md border border-strong px-3 text-sm whitespace-nowrap text-ink transition-colors duration-150 hover:bg-accent md:pointer-fine:min-h-9'

/** Abre um vídeo numa janela, já no minuto certo. Com Ctrl ou o botão do meio, abre no YouTube. */
export function VideoLink({ youtube, at, name, detail, captions, className, children }: { youtube: string; at?: string; name: string; detail: string; captions?: boolean; className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const url = lessonUrl({ youtube }, at)
  return (
    <>
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        title={name}
        aria-haspopup="dialog"
        className={className}
        onClick={(e) => {
          if (e.ctrlKey || e.metaKey || e.shiftKey) return
          e.preventDefault()
          setOpen(true)
        }}
      >
        {children}
      </a>
      <Dialog open={open} onOpenChange={setOpen}>
        {/* A largura também respeita a altura da tela, para o vídeo caber inteiro. */}
        <DialogContent className="w-[min(64rem,calc(100vw-2rem),calc((100dvh-11rem)*16/9))] min-w-70">
          <div className="py-3 pr-14 pl-4 md:pl-5">
            <DialogTitle className="leading-snug font-semibold md:text-lg">{name}</DialogTitle>
            <DialogDescription className="text-sm text-mute">{detail}{at ? `, a partir de ${at}` : ''}</DialogDescription>
          </div>
          <div className="aspect-video bg-black"><Player id={youtube} start={at ? seconds(at) : 0} title={`${detail}: ${name}`} captions={captions} /></div>
          <div className="px-4 py-1.5 md:px-5">
            <a href={url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-ink2 hover:text-ink hover:underline"><ExternalLink size={16} strokeWidth={1.75} />Abrir no YouTube</a>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

export const Watch = ({ lesson, ...p }: { lesson: Lesson; at?: string; name: string; className?: string; children: ReactNode }) => <VideoLink youtube={lesson.youtube} detail={`Aula ${lesson.n}`} {...p} />

/** Botão que abre o trecho da aula. Nem todo minuto tem nome em aulas.json: `name` dá o da janela. */
export function LessonLink({ module, from, name }: { module: Module; from: Ref; name?: string }) {
  const { lesson, label, detail, at, name: known } = passage(module, from)
  return (
    <VideoLink youtube={lesson.youtube} detail={detail} at={at} name={name ?? known ?? lesson.title} className={`${chip} max-w-full py-1.5 max-md:whitespace-normal`}>
      <Play size={14} fill="currentColor" strokeWidth={0} className="flex-none text-acc" />
      {label}
      <span className="text-mute tabular-nums">{at}</span>
    </VideoLink>
  )
}

/** De onde veio a questão ou o cartão. Só depois da resposta: o nome do trecho pode entregar o gabarito. */
export function Origin({ module, id }: { module: Module; id: string }) {
  const refs = module.sources[id]
  if (!refs.length) {
    // Módulo sem aula em vídeo: a aula é um texto do cofre, uma por semana.
    const written = !Object.values(module.sources).some((r) => r.length)
    const week = [...module.questions, ...module.cards].find((x) => x.id === id)?.week
    return <p className="text-sm text-mute">{written && week ? `Da aula escrita da semana ${week}, no cofre.` : 'Não está nas aulas: é um complemento.'}</p>
  }
  return (
    <div className="flex flex-wrap items-center gap-2.5 text-sm text-mute">
      De onde veio:
      {refs.map((r) => <LessonLink key={r} module={module} from={r} />)}
      {module.extras?.[id] && <span className="w-full"><Line text={module.extras[id]} /></span>}
    </div>
  )
}
