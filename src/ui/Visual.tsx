import { X } from 'lucide-react'
import { useRef } from 'react'
import type { Visual as V } from '@/lib/content'
import { plain } from '@/lib/text'
import { PRESETS } from './presets'

type Chart = Extract<V, { type: 'chart' }>
const W = 440
const H = 250
const TOP = 26
const BASE = 200
const LEFT = 46

function Chart({ v }: { v: Chart }) {
  const line = v.chartType === 'line'
  const unit = (line ? v.yUnit : v.unit) ?? ''
  const target = line ? null : v.targetLine
  const data = line ? v.points.map((p) => ({ label: p.x, sub: '', value: p.y })) : v.items.map((d) => ({ sub: '', ...d }))
  const max = Math.max(...data.map((d) => d.value), target ?? 0, line ? (v.yMax ?? 0) : 0)
  const top = unit === '%' ? 100 : max
  const y = (n: number) => BASE - (n / top) * (BASE - TOP)
  const step = (W - LEFT - 6) / data.length
  const x = (i: number) => LEFT + step * (i + 0.5)
  const label = `${v.title ?? 'Gráfico'}: ${data.map((d) => `${d.label}, ${d.value}${unit}`).join('; ')}${target ? `; meta, ${target}${unit}` : ''}`
  return (
    <figure className="flex flex-col gap-3">
      {v.title && <figcaption className="text-[0.9375rem] font-semibold">{v.title}</figcaption>}
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="w-full">
        {[0, 0.5, 1].map((t) => (
          <g key={t}>
            <line x1={LEFT} x2={W} y1={y(top * t)} y2={y(top * t)} stroke="var(--line)" strokeWidth={1.5} />
            <text x={LEFT - 8} y={y(top * t) + 5} textAnchor="end" fontSize={15} fill="var(--mute)">{Math.round(top * t)}</text>
          </g>
        ))}
        {line && <polyline points={data.map((d, i) => `${x(i)},${y(d.value)}`).join(' ')} fill="none" stroke="var(--acc)" strokeWidth={2.5} strokeLinejoin="round" />}
        {data.map((d, i) => (
          <g key={d.label} textAnchor="middle">
            {line ? <circle cx={x(i)} cy={y(d.value)} r={5} fill="var(--acc)" stroke="var(--bg)" strokeWidth={2} /> : <rect x={x(i) - Math.min(56, step * 0.66) / 2} y={y(d.value)} width={Math.min(56, step * 0.66)} height={BASE - y(d.value)} rx={3} fill="var(--acc)" />}
            {/* Com meta, o número vai no pé da barra: em cima, a linha passaria por ele. */}
            {target ? (
              <text x={x(i)} y={BASE - 10} fontSize={15} fontWeight={600} fill="var(--acc-ink)">{d.value}{unit}</text>
            ) : (
              <text x={x(i)} y={y(d.value) - (line ? 12 : 7)} fontSize={15} fontWeight={600} fill="var(--ink)" stroke="var(--bg)" strokeWidth={4} paintOrder="stroke">{d.value}{unit === 'ms' ? '' : unit}</text>
            )}
            <text x={x(i)} y={BASE + 21} fontSize={15} fill="var(--ink)">{d.label}</text>
            {d.sub && <text x={x(i)} y={BASE + 39} fontSize={15} fill="var(--mute)">{d.sub}</text>}
          </g>
        ))}
        {target && (
          <g>
            <line x1={LEFT} x2={W} y1={y(target)} y2={y(target)} stroke="var(--ink)" strokeWidth={1.5} strokeDasharray="6 4" />
            <text x={W} y={y(target) - 6} textAnchor="end" fontSize={15} fontWeight={600} fill="var(--ink)" stroke="var(--bg)" strokeWidth={4} paintOrder="stroke">meta {target}{unit}</text>
          </g>
        )}
        {line && v.xLabel && <text x={(W + LEFT) / 2} y={H - 6} textAnchor="middle" fontSize={15} fill="var(--mute)">{plain(v.xLabel)}</text>}
      </svg>
    </figure>
  )
}

type Plot = Extract<V, { type: 'plot' }>
const TONES = ['var(--acc)', 'light-dark(#b45309, #fbbf24)', 'var(--ink2)']
const number = (n: number) => String(n).replace('.', ',').replace('-', '−')

function Plot({ v }: { v: Plot }) {
  const left = 48, right = W - 14, top = 30
  const height = v.equal ? ((right - left) * (v.y[1] - v.y[0])) / (v.x[1] - v.x[0]) : 210
  const bottom = top + height
  const x = (n: number) => left + ((n - v.x[0]) / (v.x[1] - v.x[0])) * (right - left)
  const y = (n: number) => bottom - ((n - v.y[0]) / (v.y[1] - v.y[0])) * height
  const inside = (n: number, [lo, hi]: [number, number]) => n >= lo && n <= hi
  const names = (v.curves ?? []).map((c, i) => ({ ...c, color: TONES[(c.tone ?? i + 1) - 1] ?? TONES[0] }))
  return (
    <figure className="flex flex-col gap-3">
      {v.title && <figcaption className="text-[0.9375rem] font-semibold">{v.title}</figcaption>}
      <svg viewBox={`0 0 ${W} ${bottom + (v.xLabel ? 50 : 30)}`} role="img" aria-label={v.alt} className="mx-auto w-full max-w-[560px]">
        {(v.xTicks ?? []).map((n) => <g key={n}><line x1={x(n)} x2={x(n)} y1={top} y2={bottom} stroke="var(--line)" strokeWidth={1.5} /><text x={x(n)} y={bottom + 20} textAnchor="middle" fontSize={15} fill="var(--mute)">{number(n)}</text></g>)}
        {(v.yTicks ?? []).map((n) => <g key={n}><line x1={left} x2={right} y1={y(n)} y2={y(n)} stroke="var(--line)" strokeWidth={1.5} /><text x={left - 8} y={y(n) + 5} textAnchor="end" fontSize={15} fill="var(--mute)">{number(n)}</text></g>)}
        {inside(0, v.y) && <line x1={left} x2={right} y1={y(0)} y2={y(0)} stroke="var(--mute)" strokeWidth={1.5} />}
        {inside(0, v.x) && <line x1={x(0)} x2={x(0)} y1={top} y2={bottom} stroke="var(--mute)" strokeWidth={1.5} />}
        {names.map((c, i) => <polyline key={i} points={c.points.map(([a, b]) => `${x(a).toFixed(1)},${y(Math.min(v.y[1], Math.max(v.y[0], b))).toFixed(1)}`).join(' ')} fill="none" stroke={c.color} strokeWidth={3} strokeLinejoin="round" strokeDasharray={c.dash ? '7 6' : undefined} />)}
        {(v.marks ?? []).map((m, i) => (
          <g key={i} stroke="var(--acc)" strokeWidth={3.5} strokeLinecap="round">
            {m.mark === 'x' ? <path d={`M${x(m.x) - 7} ${y(m.y) - 7}l14 14m0-14l-14 14`} /> : <circle cx={x(m.x)} cy={y(m.y)} r={7} fill={m.mark === 'o' ? 'var(--bg)' : 'var(--acc)'} />}
            {m.label && <text x={x(m.x) + (m.x > (v.x[0] + v.x[1]) / 2 ? -13 : 13)} y={y(m.y) - 11} textAnchor={m.x > (v.x[0] + v.x[1]) / 2 ? 'end' : 'start'} fontSize={16} fontWeight={600} fill="var(--ink)" stroke="var(--bg)" strokeWidth={4} paintOrder="stroke">{m.label}</text>}
          </g>
        ))}
        {v.yLabel && <text x={left} y={16} fontSize={15} fill="var(--mute)">{v.yLabel}</text>}
        {v.xLabel && <text x={(left + right) / 2} y={bottom + 42} textAnchor="middle" fontSize={15} fill="var(--mute)">{v.xLabel}</text>}
      </svg>
      {names.some((c) => c.label) && (
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm text-ink2">
          {names.filter((c) => c.label).map((c) => <li key={c.label} className="flex items-center gap-2"><svg aria-hidden="true" viewBox="0 0 26 6" className="w-6.5"><line x1={1} x2={25} y1={3} y2={3} stroke={c.color} strokeWidth={3} strokeDasharray={c.dash ? '7 5' : undefined} /></svg>{c.label}</li>)}
        </ul>
      )}
    </figure>
  )
}

function Zoom({ src, alt }: { src: string; alt: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button type="button" aria-label={`Ampliar: ${alt}`} onClick={() => dialog.current?.showModal()} className="block w-full cursor-zoom-in overflow-hidden rounded-lg border border-line bg-white">
        <img src={src} alt={alt} className="mx-auto max-h-[52vh] w-auto max-w-full" />
      </button>
      <dialog ref={dialog} aria-label={alt} onClick={() => dialog.current?.close()} className="m-0 h-dvh max-h-none w-screen max-w-none overflow-auto bg-black/90 p-4 open:flex">
        <img src={src} alt={alt} className="m-auto max-w-none md:max-h-full md:max-w-full" />
        <button type="button" aria-label="Fechar imagem" className="fixed top-3 right-3 flex size-11 items-center justify-center rounded-full bg-white text-black"><X size={20} strokeWidth={1.75} /></button>
      </dialog>
    </>
  )
}

export function Visual({ v }: { v: V }) {
  if (v.type === 'image') return <Zoom src={v.src} alt={v.alt ?? v.title ?? v.caption ?? 'Imagem da aula'} />
  if (v.type === 'chart') return <Chart v={v} />
  if (v.type === 'plot') return <Plot v={v} />
  if (v.type === 'code')
    return (
      <pre aria-label={v.title ?? 'Código'} className="wrap-anywhere whitespace-pre-wrap rounded-lg border border-line bg-panel p-4 font-mono text-[0.8125rem] leading-relaxed text-ink">
        <code>{v.code}</code>
      </pre>
    )
  const p = PRESETS[v.preset]
  if (!p) return null
  return (
    <svg viewBox={`0 0 ${W} ${p.height}`} role="img" aria-label={[v.title, v.caption].filter(Boolean).join('. ')} className="mx-auto w-full max-w-[560px]">
      {p.draw}
    </svg>
  )
}
