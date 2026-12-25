import { Link } from 'react-router'
import type { Module, Subject } from '@/lib/content'
import { nextModule } from '@/lib/next'
import { dueCards, useProgress, useQuizzes } from '@/lib/progress'
import { currentPart } from '@/lib/training'
import { ButtonLink, plural, Scene, Title } from '@/ui/bits'
import { Shell } from '@/ui/Shell'

const Cover = ({ module: m }: { module: Module }) => (
  <Link to={`/${m.key}`} className="group flex flex-col gap-2.5 rounded-lg leading-snug">
    <span className="flex justify-center overflow-hidden rounded-lg py-[2%]" style={{ backgroundColor: m.color }}>
      <Scene module={m} className="w-[86%] transition-transform duration-200 group-hover:scale-104" />
    </span>
    <span>
      <span className="block text-[15px] font-medium md:text-base">{m.title}</span>
      {m.videos.length > 0 && <span className="mt-0.5 block text-sm text-mute">{plural(m.videos.length, 'vídeo', 'vídeos')}</span>}
    </span>
  </Link>
)

export function Home({ subject }: { subject: Subject }) {
  const progress = useProgress()
  const { module: m, detail, resume } = nextModule(subject.modules, progress, useQuizzes(), currentPart)
  const others = subject.modules.filter((x) => x !== m)
  const hasCards = subject.modules.some((x) => x.cards.length)
  const due = dueCards(subject.modules, progress).length
  return (
    <Shell>
      <title>Estudos</title>
      <main className="@container flex max-w-540 flex-col gap-4.5 px-5 pt-1 pb-24 md:gap-6 md:px-10 md:pt-7">
        <div className="flex flex-col gap-4 md:min-h-11 md:flex-row md:items-center md:justify-between">
          <Title className="text-[26px] md:text-[28px]">{subject.title}</Title>
          {due > 0 ? <ButtonLink to={`/${subject.id}/cartoes`}>Revisar {plural(due, 'cartão', 'cartões')}</ButtonLink> : hasCards && <p className="text-mute">Nenhum cartão para revisar hoje</p>}
        </div>
        <div className={`flex flex-col gap-4.5 md:gap-5 ${others.length ? '@min-[93.75rem]:grid @min-[93.75rem]:grid-cols-[5fr_4fr]' : ''}`}>
          <section className="tint flex items-center justify-between gap-3 overflow-hidden rounded-[16px] py-4 pr-3 pl-5 md:gap-8 md:py-3 md:pr-[8%] md:pl-12" style={{ backgroundColor: m.color }}>
            <div className="flex min-w-0 flex-1 flex-col items-start gap-2 md:gap-3.5">
              <h2 className="font-serif text-[22px] leading-[1.15] font-bold text-balance md:max-w-130 md:text-[40px] @min-[93.75rem]:text-[54px]">{m.title}</h2>
              <p className="text-[15px] leading-snug text-ink2 md:text-lg">{detail}</p>
              <ButtonLink main to={resume ? `/${m.key}/questoes` : `/${m.key}`} className="mt-1.5 md:h-12 md:px-6.5">{resume ? 'Continuar' : 'Estudar'}</ButtonLink>
            </div>
            <Scene module={m} className="w-[46%] max-w-42 md:w-[34%] md:max-w-88 @min-[93.75rem]:w-[44%] @min-[93.75rem]:max-w-130" />
          </section>
          {others.length > 0 && (
            <ul className="grid grid-cols-2 gap-x-3.5 gap-y-4.5 md:gap-5 @4xl:grid-cols-4 @min-[93.75rem]:grid-cols-2">
              {others.map((x) => <li key={x.key}><Cover module={x} /></li>)}
            </ul>
          )}
        </div>
      </main>
    </Shell>
  )
}
