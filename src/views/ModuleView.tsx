import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import type { Module, Video } from '@/lib/content'
import { dueCards, gradeText, useProgress, useQuiz } from '@/lib/progress'
import { stillValid } from '@/lib/quiz'
import { currentPart, getTallies, openTraining } from '@/lib/training'
import { plural } from '@/ui/bits'
import { Evolution } from '@/ui/Evolution'
import { ModulePage } from '@/ui/ModulePage'
import { Player } from '@/ui/Player'

/**
 * O que há para fazer. A área toda é o link: alvo grande, fácil de acertar. A ação e a seta mostram que dá para clicar;
 * em azul, a principal. `block` vira um bloco no PC. Sem `to`, é só um aviso.
 */
function Step({ name, detail, block, to, action, main }: { name: string; detail: string; block?: boolean; to?: string; action?: string; main?: boolean }) {
  const look = `flex min-h-20 items-center justify-between gap-4 border-line py-4 not-first:border-t md:py-5 ${block ? 'md:min-h-56 md:flex-col md:items-start md:rounded-[16px] md:bg-panel md:not-first:border-0 md:p-8 big:min-h-72 big:p-10' : ''}`
  const text = (
    <div>
      <h2 className={`font-semibold ${block ? 'md:text-2xl big:text-[1.75rem]' : 'md:text-lg'}`}>{name}</h2>
      <p className={`text-sm text-mute ${block ? 'md:mt-1 md:text-base big:mt-2 big:text-lg' : 'md:text-[0.9375rem]'}`}>{detail}</p>
    </div>
  )
  if (!to) return <div className={look}>{text}</div>
  return (
    <Link to={to} className={`group ${look} transition-colors duration-150 ${block ? 'max-md:active:bg-panel md:ring-strong md:ring-inset md:hover:ring-1' : 'hover:bg-panel'}`}>
      {text}
      <span className={`flex flex-none items-center gap-1.5 font-medium ${block ? 'big:text-lg' : ''} ${main ? 'text-acc' : 'text-ink2'}`}>
        {action}
        <ArrowRight size={18} strokeWidth={1.75} className="transition-transform duration-150 group-hover:translate-x-1" />
      </span>
    </Link>
  )
}

/** Toca no próprio lugar. No celular, passa a ocupar a largura toda. */
function VideoTile({ video: v, playing, onPlay }: { video: Video; playing: boolean; onPlay: () => void }) {
  return (
    <li className={playing ? 'col-span-2 md:w-[max(15.5rem,min(22.5rem,calc((100dvh-20rem)*9/16)))]' : 'md:w-62'}>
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

export function ModuleView({ module: m }: { module: Module }) {
  const progress = useProgress()
  const quiz = useQuiz(m.key)
  const [playing, setPlaying] = useState('')
  const due = dueCards([m], progress).length
  const stopped = quiz && stillValid(quiz, m.questions) ? quiz : null
  // Sem vídeo ao lado, o que há para fazer vira blocos na largura toda.
  const block = !m.videos.length
  const measured = getTallies(m.key).some((t) => t.part === 0)
  const last = progress.modules[m.key]?.last_score_pct

  return (
    <ModulePage module={m}>
      <div className="flex flex-col gap-5 md:flex-row md:flex-wrap md:items-start md:gap-x-14 md:gap-y-8">
        {m.videos.length > 0 && (
          <ul aria-label="Vídeos" className="grid grid-cols-2 gap-3.5 md:flex md:flex-wrap md:gap-5">
            {m.videos.map((v) => <VideoTile key={v.youtube} video={v} playing={playing === v.youtube} onPlay={() => setPlaying(v.youtube)} />)}
          </ul>
        )}
        <div className={`border-line max-md:border-b md:min-w-90 md:flex-1 ${block ? 'md:grid huge:[zoom:1.35] md:grid-cols-[repeat(auto-fit,minmax(17rem,1fr))] md:gap-5' : ''}`}>
          {m.training?.parts.map((p, i) => (
            <Step key={p.title} block={block} name={p.title} detail={p.detail} to={`/${m.key}/treino/${i}`} action={openTraining(m.key, i) ? 'Continuar' : p.talks ? (measured ? 'Refazer' : 'Fazer') : 'Treinar'} main={i === currentPart(m.key)} />
          ))}
          {!m.training && !m.questions.length && (
            <>
              <Step block={block} name="Trilha" detail={`${plural(m.topics.length, 'etapa', 'etapas')}, com uma pergunta em cada`} to={`/${m.key}/resumo`} action="Ver" main />
              {m.shelf && <Step block={block} name="Materiais" detail={`${plural(m.shelf.videos.length, 'vídeo', 'vídeos')} e ${plural(m.shelf.books.length, 'leitura', 'leituras')}, na ordem da trilha`} to={`/${m.key}/materiais`} action="Ver" />}
            </>
          )}
          {m.questions.length > 0 && (
            <>
              <Step
                block={block}
                name="Questões"
                detail={stopped ? `Parou na ${stopped.at + 1} de ${stopped.ids.length}` : last != null ? `${plural(m.questions.length, 'questão', 'questões')}, última nota ${gradeText(last)}` : `${plural(m.questions.length, 'questão', 'questões')}, nota no final`}
                to={`/${m.key}/questoes`}
                action={stopped ? 'Continuar' : 'Responder'}
                main
              />
              <Step block={block} name="Cartões" detail={due ? `${due} para revisar hoje` : 'Nenhum para revisar hoje'} to={due ? `/${m.key}/cartoes` : undefined} action="Revisar" />
            </>
          )}
        </div>
      </div>
      {m.training && <Evolution module={m.key} training={m.training} />}
    </ModulePage>
  )
}
