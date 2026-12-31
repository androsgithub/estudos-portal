import { Check, X } from 'lucide-react'
import { use } from 'react'
import type { Drawings, Panel } from '@/drawings/kit'

const files = import.meta.glob<Drawings>('../drawings/*/*.tsx', { import: 'default' })
const loaded = new Map<string, Promise<Drawings>>()
const NONE = Promise.resolve<Drawings>({})
/** Os desenhos de um módulo, baixados só quando alguém abre os exemplos dele. */
const drawingsOf = (key: string) => {
  if (!loaded.has(key)) loaded.set(key, files[`../drawings/${key}.tsx`]?.() ?? NONE)
  return loaded.get(key)!
}

const Label = ({ panel: { label, good } }: { panel: Panel }) => {
  const Icon = good === undefined ? null : good ? Check : X
  return <p className={`mb-1.5 flex items-start justify-center gap-1 text-center text-sm leading-tight font-semibold @lg:mb-3 @lg:text-lg ${good === undefined ? 'text-ink2' : good ? 'text-ok' : 'text-bad'}`}>{Icon && <Icon aria-label={good ? 'Certo:' : 'Errado:'} strokeWidth={2.5} className="mt-px size-4 flex-none @lg:size-5.5" />}{label}</p>
}

/**
 * O desenho do exemplo: uma cena só, ou duas lado a lado para comparar.
 * Cresce até onde a altura da tela deixa: 35rem é o que o resto da página ocupa.
 * Com `small`, fica menor, para o código do exemplo caber junto.
 */
export function ExampleArt({ module, title, small }: { module: string; title: string; small?: boolean }) {
  const drawing = use(drawingsOf(module))[title]
  if (!drawing) return null
  const [a, b] = drawing.panels
  return (
    <figure role="img" aria-label={drawing.alt} className="@container rounded-lg border border-line bg-[light-dark(#fafafa,#161618)] px-2 py-3.5 @lg:px-5 @lg:py-6">
      {b ? (
        <div className={`mx-auto grid w-full ${small ? 'max-w-[max(28rem,calc((100dvh-42rem)*2.1))]' : 'max-w-[max(44rem,calc((100dvh-35rem)*2.1))]'} grid-cols-2 items-end gap-3 @lg:gap-0 @lg:divide-x @lg:divide-line`}>
          {[a, b].map((panel, i) => (
            <div key={i} className="flex h-full flex-col justify-between @lg:px-[8%]">
              {panel.label && <Label panel={panel} />}
              <svg aria-hidden="true" viewBox="0 0 300 330" className="block w-full">{panel.art}</svg>
            </div>
          ))}
        </div>
      ) : (
        <div className={`mx-auto w-full ${small ? 'max-w-[max(31rem,calc((100dvh-42rem)*1.85))]' : 'max-w-[max(42rem,calc((100dvh-35rem)*1.85))]'}`}>
          {a.label && <Label panel={a} />}
          <svg aria-hidden="true" viewBox="0 0 620 330" className="block w-full">{a.art}</svg>
        </div>
      )}
    </figure>
  )
}
