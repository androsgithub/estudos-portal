import { ChevronDown, ExternalLink } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Module, Question, Visual as V } from '@/lib/content'
import { Assertions } from './Assertions'
import { Line, Rich } from './Rich'
import { Origin } from './Source'
import { Visual } from './Visual'

/** A explicação, o desenho dela e de onde veio. */
export const Why = ({ q, module, visual }: { q: Question; module: Module; visual?: V }) => (
  <div className="flex min-w-0 flex-col gap-2.5 xl:gap-3.5">
    <Rich text={q.explanation} className="text-ink2" />
    {visual && <div className="mt-1.5 max-w-130 xl:max-w-none"><Visual v={visual} /></div>}
    <Origin module={module} id={q.id} />
    {/* A última palavra leva o ícone junto: sozinho, ele cairia na linha de baixo. */}
    {q.reference && (
      <p className="text-sm text-mute">
        {q.reference.partial ? 'Leia mais' : 'Fonte'}: <a href={q.reference.url} target="_blank" rel="noreferrer" className="py-2 text-acc hover:underline">{q.reference.title.replace(/\S+$/, '')}<span className="whitespace-nowrap">{q.reference.title.match(/\S+$/)}<ExternalLink size={14} strokeWidth={1.75} className="ml-1 inline align-[-2px]" /></span></a> <span className="whitespace-nowrap">{q.reference.by}</span>
      </p>
    )}
  </div>
)

/** Questão fechada, só com a pergunta. Aberta: de um lado o enunciado e `children`, do outro `why`. A lista em volta precisa de `@container`. */
export const Fold = ({ q, why, children }: { q: Question; why: ReactNode; children: ReactNode }) => (
  <li className="border-line not-first:border-t">
    <details className="group">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-md py-3 leading-snug hover:text-ink2 group-open:font-semibold md:text-lg [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">
          <Line text={q.question} />
          {/* A pergunta das asserções é sempre a mesma: fechada, a primeira diz de qual se trata. */}
          {q.assertions && <span className="block text-base text-mute group-open:hidden"><Line text={q.assertions.first} /></span>}
        </span>
        <ChevronDown size={18} strokeWidth={1.75} className="flex-none text-mute transition-transform duration-150 group-open:rotate-180" />
      </summary>
      <div className="flex flex-col gap-4 pt-1 pb-6 @min-[62rem]:grid @min-[62rem]:grid-cols-2 @min-[62rem]:gap-16 @min-[62rem]:pb-9">
        <div className="flex min-w-0 flex-col gap-2.5 xl:gap-3.5">
          {q.scenario && <Rich text={q.scenario} className="text-ink2" />}
          <Assertions q={q} className="text-ink2" />
          {children}
        </div>
        {why}
      </div>
    </details>
  </li>
)
