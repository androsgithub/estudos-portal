import { Link } from 'react-router'
import type { Module } from '@/lib/content'
import { plural } from '@/ui/bits'
import { Contents, ModulePage } from '@/ui/ModulePage'
import { NotePanel } from '@/ui/NotePanel'
import { Line } from '@/ui/Rich'
import { LessonLink } from '@/ui/Source'

export function Summary({ module: m }: { module: Module }) {
  return (
    <ModulePage module={m} tab="Resumo">
      <div className="flex gap-9">
        <Contents module={m} />
        <div className="-mt-5 min-w-0 flex-1 @2xl:max-w-190 @min-[112rem]:mt-0 @min-[112rem]:grid @min-[112rem]:max-w-none @min-[112rem]:grid-cols-2 @min-[112rem]:gap-x-12 @min-[112rem]:self-start">
          {m.topics.map((t, i) => (
            <section key={t.title} id={`assunto-${i + 1}`} className="scroll-mt-2 border-line py-4 not-first:border-t md:py-5 @min-[112rem]:border-t">
              <h2 className="text-[17px] leading-snug font-semibold md:text-lg">{t.title}</h2>
              <p className="mt-1.5 text-ink2"><Line text={t.text} /></p>
              <div className="mt-1 flex flex-wrap gap-x-6 text-sm">
                {t.from && <LessonLink module={m} from={t.from} />}
                {t.examples.length > 0 && <Link to={`/${m.key}/exemplos?assunto=${i + 1}`} className="inline-flex min-h-11 items-center text-acc hover:underline md:min-h-8">{plural(t.examples.length, 'exemplo', 'exemplos')}</Link>}
              </div>
            </section>
          ))}
        </div>
        <NotePanel key={m.key} module={m.key} className="hidden w-80 @min-[1080px]:flex @min-[1400px]:ml-auto @min-[1400px]:w-115 @min-[112rem]:w-130" />
      </div>
    </ModulePage>
  )
}
