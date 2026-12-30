import { ChevronLeft } from 'lucide-react'
import { Link } from 'react-router'
import type { Module } from '@/lib/content'
import { openTraining } from '@/lib/training'
import { plural } from '@/ui/bits'
import { ModulePage } from '@/ui/ModulePage'
import { QuizAndCards, Step, Study } from '@/ui/Study'

/** Tudo o que é de uma semana: o treino, se for módulo de fala, o resumo, os materiais, as questões e os cartões. */
export function WeekView({ module: m, week: w, n }: { module: Module; week: Module; n: number }) {
  const part = m.training?.parts[n]
  const examples = w.topics.reduce((sum, t) => sum + t.examples.length, 0)
  const { videos = [], books = [] } = w.shelf ?? {}
  const found = [videos.length && plural(videos.length, 'vídeo', 'vídeos'), books.length && plural(books.length, 'leitura', 'leituras')].filter(Boolean).join(' e ')
  return (
    <ModulePage module={m} tab={`Semana ${n}`}>
      <Link to={`/${m.key}`} className="-mt-2 -ml-2 flex min-h-11 items-center gap-1.5 self-start rounded-md pr-3 pl-1 text-mute hover:bg-panel hover:text-ink"><ChevronLeft size={18} strokeWidth={1.75} />Todas as semanas</Link>
      <div className="mt-2 mb-4 md:mt-3 md:mb-6">
        <h2 className="text-[1.375rem] leading-tight font-semibold text-balance md:text-[1.75rem] big:text-[2.125rem]">{w.title}</h2>
        <p className="mt-1 text-mute md:text-[1.0625rem] big:text-xl">{w.detail}</p>
      </div>
      <Study
        low
        videos={w.videos}
        steps={(block) => (
          <>
            {part && <Step block={block} name="Treino" detail={`5 frases, 3 perguntas e ${plural(part.minutes, 'minuto', 'minutos')} de gravação`} to={`/${m.key}/treino/${n}`} action={openTraining(m.key, n) ? 'Continuar' : 'Treinar'} main />}
            {w.topics.length > 0 && <Step block={block} name="Resumo" detail={examples ? `O essencial, com ${plural(examples, 'exemplo', 'exemplos')}` : 'O essencial da semana'} to={`/${m.key}/resumo?assunto=${m.topics.indexOf(w.topics[0]) + 1}`} action="Ler" main={!part && !w.questions.length} />}
            {!!found && <Step block={block} name="Materiais" detail={found} to={`/${m.key}/materiais?semana=${n}`} action="Ver" />}
            <QuizAndCards module={w} block={block} main={!part} />
          </>
        )}
      />
    </ModulePage>
  )
}
