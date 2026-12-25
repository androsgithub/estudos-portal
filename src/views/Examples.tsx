import type { Module } from '@/lib/content'
import { Contents, ModulePage } from '@/ui/ModulePage'
import { LessonLink } from '@/ui/Source'

export function Examples({ module: m }: { module: Module }) {
  return (
    <ModulePage module={m} tab="Exemplos">
      <div className="flex gap-9">
        <Contents module={m} />
        <div className="-mt-5 min-w-0 flex-1 @2xl:max-w-190">
          {m.topics.map((t, i) => (
            <section key={t.title} id={`assunto-${i + 1}`} className="@container scroll-mt-2 border-line pt-4 pb-6 not-first:border-t md:pt-5 md:pb-7">
              <h2 className="text-[17px] leading-snug font-semibold md:text-lg">{t.title}</h2>
              <div className="mt-3.5 flex flex-col gap-4 @lg:flex-row @lg:gap-7">
                {t.image && <img src={t.image} alt={t.imageAlt} className="h-55 w-full flex-none rounded-lg object-cover @lg:h-63 @lg:w-50" />}
                <ul className="grid flex-1 content-start gap-x-7 gap-y-4 @lg:grid-cols-2 @lg:gap-y-5">
                  {t.examples.map((e) => (
                    <li key={e.title}>
                      <h3 className="leading-snug font-semibold">{e.title}</h3>
                      <p className="mt-0.5 text-ink2">{e.text}</p>
                      {e.from && <div className="text-sm"><LessonLink module={m} from={e.from} /></div>}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>
      </div>
    </ModulePage>
  )
}
