import { ArrowRight, Lightbulb } from 'lucide-react'
import { Link, useLocation, useSearchParams } from 'react-router'
import { inOrder, type Module } from '@/lib/content'
import { plural } from '@/ui/bits'
import { Contents, ModulePage } from '@/ui/ModulePage'
import { Line } from '@/ui/Rich'
import { chip, LessonLink } from '@/ui/Source'

export function Summary({ module: m }: { module: Module }) {
  const { key } = useLocation()
  const list = inOrder(m)
  const chosen = Number(useSearchParams()[0].get('assunto'))
  return (
    <ModulePage module={m} tab="Resumo">
      <div className="flex gap-9">
        <Contents module={m} />
        <div className="-mt-5 min-w-0 flex-1 @2xl:max-w-190 @min-[94rem]:mt-0 @min-[94rem]:grid @min-[94rem]:max-w-390 @min-[94rem]:grid-cols-2 @min-[94rem]:gap-x-12 @min-[94rem]:self-start @min-[126rem]:max-w-none @min-[126rem]:grid-cols-3 @min-[170rem]:grid-cols-4">
          {list.map(({ topic: t, i }, k) => (
            <section key={t.title} id={`assunto-${i + 1}`} className="relative isolate scroll-mt-26 md:scroll-mt-14 border-line py-4 not-first:border-t md:py-5 @min-[94rem]:border-t">
              {/* Mostra por um instante qual assunto foi pedido. */}
              {chosen === i + 1 && <span key={key} aria-hidden="true" className="flash" />}
              {/* No primeiro assunto de cada semana, o caminho de volta para ela. */}
              {t.week && t.week !== list[k - 1]?.topic.week && (
                <Link to={`/${m.key}/semana/${t.week}`} className="-ml-2 mb-1 inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 text-[0.9375rem] text-mute hover:bg-panel pointer-fine:min-h-8">Semana {t.week}<ArrowRight size={16} strokeWidth={1.75} /></Link>
              )}
              <h2 className="text-[1.0625rem] leading-snug font-semibold md:text-lg">{t.title}</h2>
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
