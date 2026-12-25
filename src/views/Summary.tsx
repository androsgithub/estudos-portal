import { Link } from 'react-router'
import type { Module } from '@/lib/content'
import { plural } from '@/ui/bits'
import { Contents, ModulePage } from '@/ui/ModulePage'
import { NoteBox } from '@/ui/NoteBox'
import { Line } from '@/ui/Rich'
import { LessonLink } from '@/ui/Source'

export function Summary({ module: m }: { module: Module }) {
  return (
    <ModulePage module={m} tab="Resumo">
      <div className="flex gap-9">
        <Contents module={m} />
        <div className="-mt-5 min-w-0 flex-1 @2xl:max-w-170">
          {m.topics.map((t, i) => (
            <section key={t.title} id={`assunto-${i + 1}`} className="scroll-mt-2 border-line py-4 not-first:border-t md:py-5">
              <h2 className="text-[17px] leading-snug font-semibold md:text-lg">{t.title}</h2>
              <p className="mt-1.5 text-ink2"><Line text={t.text} /></p>
              <div className="mt-1 flex flex-wrap gap-x-6 text-sm">
                <LessonLink module={m} from={t.from} />
                <Link to={`/${m.key}/exemplos?assunto=${i + 1}`} className="inline-flex min-h-11 items-center text-acc hover:underline md:min-h-8">{plural(t.examples.length, 'exemplo', 'exemplos')}</Link>
              </div>
            </section>
          ))}
        </div>
        <NoteBox note={m.key} label="Minhas notas" className="sticky top-6 hidden h-120 w-70 flex-none self-start @4xl:flex" />
      </div>
    </ModulePage>
  )
}
