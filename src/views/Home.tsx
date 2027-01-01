import { List } from 'lucide-react'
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
      <span className="block text-[0.9375rem] font-medium md:text-base">{m.title}</span>
      {m.videos.length > 0 && <span className="mt-0.5 block text-sm text-mute">{plural(m.videos.length, 'vídeo', 'vídeos')}</span>}
    </span>
  </Link>
)

export function Home({ subject }: { subject: Subject }) {
  const progress = useProgress()
  const { module: m, detail, resume, to } = nextModule(subject.modules, progress, useQuizzes(), currentPart)
  const others = subject.modules.filter((x) => x !== m)
  const hasCards = subject.modules.some((x) => x.cards.length)
  const due = dueCards(subject.modules, progress).length
  return (
    <Shell>
      <title>{`${subject.title} · Estudos`}</title>
      {/* Ocupa a largura toda, até o destaque e as capas caberem na altura; o que sobrar fica dos dois lados. */}
      <main className="@container mx-auto flex w-full max-w-[max(100rem,calc((100dvh-9rem)*2.3))] flex-col gap-4.5 px-5 pt-1 pb-24 md:gap-6 md:px-10 md:pt-7">
        <div className="flex flex-col gap-4 md:min-h-11 md:flex-row md:items-center md:justify-between">
          <Title className="text-[1.625rem] md:text-[1.75rem]">{subject.title}</Title>
          <div className="flex flex-wrap items-center gap-2.5">
          {subject.id === 'eloquencia' && <ButtonLink to="/fala" state={{ from: '/eloquencia' }}>Exercícios de fala</ButtonLink>}
          {subject.modules.some((x) => x.questions.length) && <ButtonLink to={`/${subject.id}/banco`}><List strokeWidth={1.75} className="text-mute" />Banco de questões</ButtonLink>}
          {due > 0 ? <ButtonLink to={`/${subject.id}/cartoes`}>Revisar {plural(due, 'cartão', 'cartões')}</ButtonLink> : hasCards && <p className="text-mute">Nenhum cartão para revisar hoje</p>}
          </div>
        </div>
        <div className={`flex flex-col gap-4.5 md:gap-5 ${others.length ? '@min-[93.75rem]:grid @min-[93.75rem]:grid-cols-[5fr_4fr]' : ''}`}>
          {/* O destaque inteiro leva ao módulo: a área do botão cobre tudo. */}
          <section className="tint relative flex items-center justify-between gap-3 overflow-hidden rounded-[16px] py-4 pr-3 pl-5 md:gap-5 lg:gap-8 md:py-3 md:pr-[8%] md:pl-12" style={{ backgroundColor: m.color }}>
            <div className="flex min-w-0 flex-1 flex-col items-start gap-2 md:gap-3.5">
              <h2 className="font-serif text-[1.375rem] leading-[1.15] font-bold text-balance md:max-w-130 md:text-[1.75rem] lg:text-[2.5rem] @min-[93.75rem]:text-[3.375rem] @min-[130rem]:max-w-190 @min-[130rem]:text-[4.75rem]">{m.title}</h2>
              <p className="text-[0.9375rem] leading-snug text-ink2 md:text-lg @min-[130rem]:text-2xl">{detail}</p>
              <ButtonLink main to={to} className="mt-1.5 after:absolute after:inset-0 md:h-12 md:px-6.5">{resume ? 'Continuar' : 'Estudar'}</ButtonLink>
            </div>
            <Scene module={m} className="w-[46%] max-w-42 md:w-[34%] md:max-w-88 @min-[93.75rem]:w-[44%] @min-[93.75rem]:max-w-130 @min-[130rem]:max-w-200" />
          </section>
          {others.length > 0 && (
            <ul className={`grid grid-cols-2 gap-x-3.5 gap-y-4.5 md:gap-5 ${others.length === 5 ? '@4xl:grid-cols-5 @min-[93.75rem]:grid-cols-3' : '@4xl:grid-cols-4 @min-[93.75rem]:grid-cols-2'}`}>
              {others.map((x) => <li key={x.key}><Cover module={x} /></li>)}
            </ul>
          )}
        </div>
      </main>
    </Shell>
  )
}
