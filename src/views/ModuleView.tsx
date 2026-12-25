import { useState, type ReactNode } from 'react'
import type { Module, Video } from '@/lib/content'
import { dueCards, gradeText, useProgress, useQuiz } from '@/lib/progress'
import { stillValid } from '@/lib/quiz'
import { currentPart } from '@/lib/training'
import { ButtonLink, plural } from '@/ui/bits'
import { ModulePage } from '@/ui/ModulePage'
import { Player } from '@/ui/Player'

/** Uma linha com o botão ao lado. `block` vira um bloco no PC. */
const Step = ({ name, detail, block, children }: { name: string; detail: string; block?: boolean; children?: ReactNode }) => (
  <div className={`flex min-h-20 items-center justify-between gap-4 border-line py-4 not-first:border-t md:py-5 ${block ? 'md:min-h-56 md:flex-col md:items-start md:rounded-[16px] md:bg-panel md:not-first:border-0 md:p-8 big:min-h-72 big:p-10' : ''}`}>
    <div>
      <h2 className={`font-semibold ${block ? 'md:text-2xl big:text-[28px]' : 'md:text-lg'}`}>{name}</h2>
      <p className={`text-sm text-mute ${block ? 'md:mt-1 md:text-base big:mt-2 big:text-lg' : 'md:text-[15px]'}`}>{detail}</p>
    </div>
    {children}
  </div>
)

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
      <p className="mt-2.5 text-[15px] leading-snug font-medium">{v.title}</p>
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
  const last = progress.modules[m.key]?.last_score_pct

  return (
    <ModulePage module={m}>
      <div className="flex flex-col gap-5 md:flex-row md:flex-wrap md:items-start md:gap-x-14 md:gap-y-8">
        {m.videos.length > 0 && (
          <ul aria-label="Vídeos" className="grid grid-cols-2 gap-3.5 md:flex md:flex-wrap md:gap-5">
            {m.videos.map((v) => <VideoTile key={v.youtube} video={v} playing={playing === v.youtube} onPlay={() => setPlaying(v.youtube)} />)}
          </ul>
        )}
        <div className={`border-line max-md:border-b md:min-w-90 md:flex-1 ${block ? 'md:grid md:grid-cols-[repeat(auto-fit,minmax(17rem,1fr))] md:gap-5' : ''}`}>
          {m.training?.parts.map((p, i) => (
            <Step key={p.title} block={block} name={p.title} detail={p.detail}>
              <ButtonLink main={i === currentPart(m.key)} aria-label={`${p.steps ? 'Fazer' : 'Treinar'}: ${p.title}`} to={`/${m.key}/treino/${i}`}>{p.steps ? 'Fazer' : 'Treinar'}</ButtonLink>
            </Step>
          ))}
          {m.questions.length > 0 && (
            <>
              <Step
                block={block}
                name="Questões"
                detail={stopped ? `Parou na ${stopped.at + 1} de ${stopped.ids.length}` : last != null ? `${plural(m.questions.length, 'questão', 'questões')}, última nota ${gradeText(last)}` : `${plural(m.questions.length, 'questão', 'questões')}, nota no final`}
              >
                <ButtonLink main to={`/${m.key}/questoes`}>{stopped ? 'Continuar' : 'Responder'}</ButtonLink>
              </Step>
              <Step block={block} name="Cartões" detail={due ? `${due} para revisar hoje` : 'Nenhum para revisar hoje'}>
                {due > 0 && <ButtonLink to={`/${m.key}/cartoes`}>Revisar</ButtonLink>}
              </Step>
            </>
          )}
        </div>
      </div>
    </ModulePage>
  )
}
