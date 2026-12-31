import type { Example } from '@/lib/content'
import { paint } from '@/lib/paint'

const TONE = { comment: 'text-mute', text: 'text-ok', word: 'text-acc' }
const box = 'overflow-x-auto px-3.5 py-3 font-mono text-[0.8125rem] leading-relaxed text-ink outline-none focus-visible:ring-2 focus-visible:ring-acc focus-visible:ring-inset @lg:px-5 @lg:py-4 @lg:text-sm'

/** O exemplo em código, inteiro e em uso, com a saída que ele deu ao rodar. */
export function ExampleCode({ code: { lang, text, out } }: { code: NonNullable<Example['code']> }) {
  return (
    <div className="@container overflow-hidden rounded-lg border border-line bg-[light-dark(#fafafa,#161618)]">
      {/* tabIndex: a linha comprida rola, e quem usa o teclado também precisa rolar. */}
      <pre tabIndex={0} aria-label="Código" className={box}><code>{paint(text, lang).map((x, i) => (x.kind ? <span key={i} className={TONE[x.kind]}>{x.text}</span> : x.text))}</code></pre>
      {out && (
        <div className="border-t border-line bg-panel">
          <p className="px-3.5 pt-2.5 text-sm font-semibold text-ink2 @lg:px-5">Saída</p>
          <pre tabIndex={0} aria-label="Saída" className={`${box} pt-1! @lg:pt-1!`}><samp className="font-mono">{out}</samp></pre>
        </div>
      )}
    </div>
  )
}
