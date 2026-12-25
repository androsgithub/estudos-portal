import { Link } from 'react-router'
import type { Subject } from '@/lib/content'
import { dueCards, useProgress } from '@/lib/progress'
import { ButtonLink, plural, Title } from '@/ui/bits'
import { Shell } from '@/ui/Shell'

export function Home({ subject }: { subject: Subject }) {
  const hasCards = subject.modules.some((m) => m.cards.length)
  const due = dueCards(subject.modules, useProgress()).length
  return (
    <Shell>
      <title>Estudos</title>
      <main className="flex flex-col gap-4.5 px-5 pt-1 pb-10 md:gap-7 md:px-10 md:pt-7 md:pb-12">
        <div className="flex flex-col gap-4.5 md:min-h-11 md:flex-row md:items-center md:justify-between">
          <Title className="text-[26px]">{subject.title}</Title>
          {due > 0 ? <ButtonLink main to={`/${subject.id}/cartoes`}>Revisar {plural(due, 'cartão', 'cartões')}</ButtonLink> : hasCards && <p className="text-mute">Nenhum cartão para revisar hoje</p>}
        </div>
        <ul className="grid grid-cols-2 gap-x-3.5 gap-y-4.5 md:grid-cols-[repeat(auto-fill,minmax(170px,1fr))] md:gap-5 min-[112rem]:grid-cols-[repeat(auto-fill,minmax(280px,1fr))] min-[112rem]:gap-7">
          {subject.modules.map((m) => (
            <li key={m.key}>
              <Link to={`/${m.key}`} className="group flex flex-col gap-2.5 rounded-lg leading-snug">
                <img src={m.cover} alt="" className="aspect-4/5 w-full rounded-lg object-cover transition-opacity duration-150 group-hover:opacity-90 md:aspect-2/3" />
                <span>
                  <span className="block text-[15px] font-medium">{m.title}</span>
                  {m.videos.length > 0 && <span className="mt-0.5 block text-sm text-mute">{plural(m.videos.length, 'vídeo', 'vídeos')}</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </Shell>
  )
}
