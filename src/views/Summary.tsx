import { Lightbulb } from 'lucide-react'
import { Link } from 'react-router'
import type { Module } from '@/lib/content'
import { plural } from '@/ui/bits'
import { Contents, ModulePage } from '@/ui/ModulePage'
import { Line } from '@/ui/Rich'
import { chip, LessonLink } from '@/ui/Source'

export function Summary({ module: m }: { module: Module }) {
  return (
    <ModulePage module={m} tab="Resumo">
      <div className="flex gap-9">
        <Contents module={m} />
        <div className="-mt-5 min-w-0 flex-1 @2xl:max-w-190 @min-[94rem]:mt-0 @min-[94rem]:grid @min-[94rem]:max-w-390 @min-[94rem]:grid-cols-2 @min-[94rem]:gap-x-12 @min-[94rem]:self-start @min-[126rem]:max-w-none @min-[126rem]:grid-cols-3">
          {m.topics.map((t, i) => (
            <section key={t.title} id={`assunto-${i + 1}`} className="scroll-mt-2 border-line py-4 not-first:border-t md:py-5 @min-[94rem]:border-t">
              <h2 className="text-[17px] leading-snug font-semibold md:text-lg">{t.title}</h2>
              <p className="mt-1.5 text-ink2"><Line text={t.text} /></p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {t.from && <LessonLink module={m} from={t.from} />}
                {t.examples.length > 0 && <Link to={`/${m.key}/exemplos?assunto=${i + 1}`} className={chip}><Lightbulb size={16} strokeWidth={1.75} className="text-mute" />{plural(t.examples.length, 'exemplo', 'exemplos')}</Link>}
              </div>
            </section>
          ))}
        </div>
      </div>
    </ModulePage>
  )
}
