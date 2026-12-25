import { useState, type ReactNode } from 'react'
import type { Module } from '@/lib/content'
import { dueCards, gradeText, useProgress, useQuiz } from '@/lib/progress'
import { stillValid } from '@/lib/quiz'
import { currentPart } from '@/lib/training'
import { ButtonLink, plural } from '@/ui/bits'
import { ModulePage } from '@/ui/ModulePage'

const Step = ({ name, detail, children }: { name: string; detail: string; children?: ReactNode }) => (
  <div className="flex min-h-20 items-center justify-between gap-4 border-t border-line py-4">
    <div>
      <h2 className="font-semibold">{name}</h2>
      <p className="text-sm text-mute">{detail}</p>
    </div>
    {children}
  </div>
)

export function ModuleView({ module: m }: { module: Module }) {
  const progress = useProgress()
  const quiz = useQuiz(m.key)
  const [at, setAt] = useState(0)
  const [playing, setPlaying] = useState(false)
  const video = m.videos[at]
  const mine = progress.modules[m.key]
  const due = dueCards([m], progress).length
  const stopped = quiz && stillValid(quiz, m.questions) ? quiz : null
  const last = mine?.last_score_pct

  return (
    <ModulePage module={m}>
      <div className="flex flex-1 flex-col gap-4 md:flex-row md:flex-wrap md:items-center md:justify-center md:gap-14">
        <div className={`relative w-full flex-none overflow-hidden rounded-lg bg-panel md:aspect-9/16 md:h-auto md:w-80 ${playing ? 'aspect-9/16' : 'h-[46dvh] min-h-75'}`}>
          {playing && video ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.youtube}?autoplay=1&playsinline=1&rel=0`}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              className="size-full border-0"
            />
          ) : (
            <>
              <img src={video?.cover ?? m.cover} alt={video ? '' : `Capa em voxels: ${m.coverAlt}`} className="size-full object-cover" />
              {video && (
                <button type="button" aria-label={`Assistir: ${video.title}`} onClick={() => setPlaying(true)} className="absolute inset-0 flex items-center justify-center rounded-lg">
                  <span className="flex size-16 items-center justify-center rounded-full bg-white text-black">
                    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                  </span>
                </button>
              )}
            </>
          )}
        </div>

        <div className="flex w-full flex-1 flex-col gap-4 md:max-w-115 md:min-w-80 md:gap-7">
          {m.videos.length > 0 && (
            <section>
              <h2 className="mb-2 font-semibold md:mb-3">Vídeos</h2>
              <ul className="-mx-2.5 flex flex-col gap-1">
                {m.videos.map((v, i) => (
                  <li key={v.youtube}>
                    <button type="button" aria-pressed={i === at} onClick={() => { setAt(i); setPlaying(false) }} className={`flex min-h-11 w-full items-center justify-between gap-4 rounded-md px-2.5 text-left hover:bg-panel ${i === at ? 'bg-panel font-semibold' : ''}`}>
                      {v.title}
                      <span className="text-sm font-normal text-mute tabular-nums">{v.duration}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {m.training && (
            <div className="border-b border-line">
              {m.training.parts.map((p, i) => (
                <Step key={p.title} name={p.title} detail={p.detail}>
                  <ButtonLink main={i === currentPart(m.key)} aria-label={`${p.steps ? 'Fazer' : 'Treinar'}: ${p.title}`} to={`/${m.key}/treino/${i}`}>{p.steps ? 'Fazer' : 'Treinar'}</ButtonLink>
                </Step>
              ))}
            </div>
          )}
          {m.questions.length > 0 && <div className="border-b border-line">
            <Step
              name="Questões"
              detail={stopped ? `Parou na ${stopped.at + 1} de ${stopped.ids.length}` : last != null ? `${plural(m.questions.length, 'questão', 'questões')}, última nota ${gradeText(last)}` : `${plural(m.questions.length, 'questão', 'questões')}, nota no final`}
            >
              <ButtonLink main to={`/${m.key}/questoes`}>{stopped ? 'Continuar' : 'Responder'}</ButtonLink>
            </Step>
            <Step name="Cartões" detail={due ? `${due} para revisar hoje` : 'Nenhum para revisar hoje'}>
              {due > 0 && <ButtonLink to={`/${m.key}/cartoes`}>Revisar</ButtonLink>}
            </Step>
          </div>}
        </div>
      </div>
    </ModulePage>
  )
}
