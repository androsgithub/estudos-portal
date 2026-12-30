import { ArrowRight, Check } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import type { Module, Video } from '@/lib/content'
import { dueCards, gradeText, useProgress, useQuiz } from '@/lib/progress'
import { stillValid } from '@/lib/quiz'
import { plural } from './bits'
import { Player } from './Player'

interface StepProps {
  name: string
  detail: string
  to?: string
  action?: string
  main?: boolean
  /** Vira um bloco no PC. "low": mais baixo, para muitos caberem na tela. */
  block?: boolean | 'low'
  /** Nota de 0 a 100, quando já foi feito. */
  grade?: number | null
}

/**
 * O que há para fazer. A área toda é o link: alvo grande, fácil de acertar. A ação e a seta mostram que dá para clicar;
 * em azul, a principal. Sem `to`, é só um aviso.
 */
export function Step({ name, detail, block, to, action, main, grade }: StepProps) {
  const height = block === 'low' ? 'md:min-h-44 big:min-h-56' : 'md:min-h-56 big:min-h-72'
  const look = `flex min-h-20 items-center justify-between gap-4 border-line py-4 not-first:border-t md:py-5 ${block ? `md:flex-col md:items-start md:rounded-[16px] md:bg-panel md:not-first:border-0 md:px-6 md:py-6 big:p-9 ${height}` : ''}`
  const text = (
    <div>
      <h2 className={`font-semibold ${block ? 'text-pretty md:text-[1.375rem] md:leading-snug big:text-[1.75rem]' : 'md:text-lg'}`}>{name.replace(/^Semana (?=\d)/, 'Semana\u00a0')}</h2>
      <p className={`text-sm text-pretty text-mute ${block ? 'md:mt-1 md:text-base big:mt-2 big:text-lg' : 'md:text-[0.9375rem]'}`}>{detail}</p>
    </div>
  )
  if (!to) return <div className={look}>{text}</div>
  return (
    <Link to={to} className={`group ${look} transition-colors duration-150 ${block ? 'max-md:active:bg-panel md:ring-strong md:ring-inset md:hover:ring-1' : 'hover:bg-panel'}`}>
      {text}
      <span className={`flex flex-none items-center gap-3 ${block ? 'md:w-full md:justify-between big:text-lg' : ''}`}>
        {/* No celular não cabem os dois: a nota já diz que foi feito. */}
        <span className={`flex items-center gap-1.5 font-medium ${main ? 'text-acc' : 'text-ink2'} ${grade != null ? 'max-md:hidden' : ''}`}>
          {action}
          <ArrowRight size={18} strokeWidth={1.75} className="transition-transform duration-150 group-hover:translate-x-1" />
        </span>
        {grade != null && <span className="flex items-center gap-1.5 text-[0.9375rem] text-mute tabular-nums big:text-lg"><Check size={18} strokeWidth={1.75} />Nota {gradeText(grade)}</span>}
      </span>
    </Link>
  )
}

/** Blocos lado a lado no PC; no celular, uma lista. `small`: poucos, que dividem a largura toda. */
export const Blocks = ({ children, small }: { children: ReactNode; small?: boolean }) => (
  <div className={`border-line max-md:border-b huge:[zoom:1.35] md:grid md:gap-5 ${small ? 'md:grid-cols-[repeat(auto-fit,minmax(12.5rem,1fr))]' : 'md:grid-cols-[repeat(auto-fill,minmax(20rem,1fr))]'}`}>{children}</div>
)

/** Toca no próprio lugar. No celular, passa a ocupar a largura toda. */
function VideoTile({ video: v, playing, low, onPlay }: { video: Video; playing: boolean; low?: boolean; onPlay: () => void }) {
  return (
    <li className={playing ? 'col-span-2 md:w-[max(15.5rem,min(22.5rem,calc((100dvh-20rem)*9/16)))]' : low ? 'md:w-[clamp(11rem,calc((100dvh-36rem)*9/16),15.5rem)]' : 'md:w-62'}>
      <div className="relative aspect-9/16 overflow-hidden rounded-lg bg-panel">
        {playing ? (
          <Player id={v.youtube} title={v.title} />
        ) : (
          <button type="button" aria-label={`Assistir: ${v.title}`} onClick={onPlay} className="absolute inset-0 rounded-lg -outline-offset-2">
            {v.cover && <img src={v.cover} alt="" className="size-full object-cover" />}
            <span className="absolute inset-0 m-auto flex size-13 items-center justify-center rounded-full bg-white text-black">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
            </span>
          </button>
        )}
      </div>
      <p className="mt-2.5 text-[0.9375rem] leading-snug font-medium">{v.title}</p>
      <p className="text-sm text-mute tabular-nums">{v.duration}</p>
    </li>
  )
}

/** Os vídeos e, ao lado, o que há para fazer. Sem vídeo, os passos viram blocos na largura toda. `low`: há um título em cima, e o vídeo encolhe para caber na tela. */
export function Study({ videos, low, steps }: { videos: Video[]; low?: boolean; steps: (block: boolean) => ReactNode }) {
  const [playing, setPlaying] = useState('')
  if (!videos.length) return <Blocks small>{steps(true)}</Blocks>
  return (
    <div className="flex flex-col gap-5 md:flex-row md:flex-wrap md:items-start md:gap-x-14 md:gap-y-8">
      <ul aria-label="Vídeos" className="grid grid-cols-2 gap-3.5 md:flex md:flex-wrap md:gap-5">
        {videos.map((v) => <VideoTile key={v.youtube} video={v} low={low} playing={playing === v.youtube} onPlay={() => setPlaying(v.youtube)} />)}
      </ul>
      <div className="border-line max-md:border-b md:min-w-90 md:flex-1">{steps(false)}</div>
    </div>
  )
}

/** Questões e cartões de um módulo ou de uma semana. */
export function QuizAndCards({ module: m, block, main = true }: { module: Module; block: boolean; main?: boolean }) {
  const progress = useProgress()
  const quiz = useQuiz(m.key)
  const due = dueCards([m], progress).length
  const fresh = m.cards.length > 0 && m.cards.every((c) => !progress.flashcards[c.id])
  const stopped = quiz && stillValid(quiz, m.questions) ? quiz : null
  const last = progress.modules[m.key]?.last_score_pct
  return (
    <>
      {m.questions.length > 0 && (
        <Step
          block={block}
          name="Questões"
          detail={stopped ? `Parou na ${stopped.at + 1} de ${stopped.ids.length}` : last != null ? `${plural(m.questions.length, 'questão', 'questões')}, última nota ${gradeText(last)}` : `${plural(m.questions.length, 'questão', 'questões')}, nota no final`}
          to={`/${m.key}/questoes`}
          action={stopped ? 'Continuar' : 'Responder'}
          main={main}
        />
      )}
      {m.cards.length > 0 && <Step block={block} name="Cartões" detail={fresh ? plural(due, 'cartão novo', 'cartões novos') : due ? `${due} para revisar hoje` : 'Nenhum para revisar hoje'} to={due ? `/${m.key}/cartoes` : undefined} action="Revisar" />}
    </>
  )
}
