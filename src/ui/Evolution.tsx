import { days, getTallies, type Day, type Training } from '@/lib/training'
import { plural } from './bits'

const rate = (n: number) => n.toLocaleString('pt-BR', { maximumFractionDigits: 1 })
const date = (day: string) => day.split('-').slice(1).reverse().join('/')
const SHOWN = 14

/** Uma barra por dia. O número e a data do primeiro e do último ficam à vista; o dos outros, ao passar o mouse ou tocar. */
function Bars({ list, max }: { list: Day[]; max: number }) {
  return (
    <ol className="flex pb-6">
      {list.map((d, i) => {
        const edge = i === 0 || i === list.length - 1 ? '' : 'invisible'
        return (
        <li key={d.day} tabIndex={0} className="group relative flex h-30 max-w-11 flex-1 flex-col items-center justify-end border-b border-strong px-px big:h-40">
          <span className={`text-sm tabular-nums ${edge}`} aria-hidden="true">{rate(d.rate)}</span>
          <span className="w-full max-w-6 rounded-t-[4px] bg-acc group-hover:bg-acc-hover" style={{ height: `${(d.rate / max) * 75}%`, minHeight: 2 }} />
          <span aria-hidden="true" className={`absolute top-full mt-1.5 text-sm text-mute tabular-nums ${edge}`}>{date(d.day)}</span>
          <span className="sr-only">{date(d.day)}: {rate(d.rate)} por minuto, {plural(d.count, 'desvio', 'desvios')}</span>
          <span aria-hidden="true" className={`pointer-events-none absolute bottom-full z-10 mb-1 hidden rounded-md border border-line bg-popover px-2.5 py-1.5 text-sm whitespace-nowrap group-hover:block group-focus:block ${i < 2 ? 'left-0' : i > list.length - 3 && list.length > 4 ? 'right-0' : ''}`}>
            <span className="font-semibold">{rate(d.rate)} por minuto</span> <span className="text-mute">em {date(d.day)}</span>
          </span>
        </li>
        )
      })}
    </ol>
  )
}

/** Desvios por minuto em cada dia, um quadro por tipo, todos na mesma escala. Só aparece depois da primeira contagem. */
export function Evolution({ module, training }: { module: string; training: Training }) {
  const tallies = getTallies(module)
  const rows = training.kinds.map((k, i) => ({ name: k.name, list: days(tallies, i).slice(-SHOWN) })).filter((r) => r.list.length)
  if (!rows.length) return null
  const max = Math.max(1, ...rows.flatMap((r) => r.list.map((d) => d.rate)))
  return (
    <section aria-labelledby="evolucao" className="mt-9 huge:[zoom:1.35] md:mt-12">
      <h2 id="evolucao" className="text-lg font-semibold md:text-xl">Desvios por minuto</h2>
      <p className="text-sm text-mute md:text-[0.9375rem]">Quanto menor, melhor. As contagens e as gravações ficam só neste aparelho.</p>
      <div className="mt-5 grid gap-x-14 gap-y-8 md:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))]">
        {rows.map(({ name, list }) => (
          <div key={name} className="max-w-140">
            <h3 className="mb-3 font-medium">{name}</h3>
            <Bars list={list} max={max} />
          </div>
        ))}
      </div>
    </section>
  )
}
