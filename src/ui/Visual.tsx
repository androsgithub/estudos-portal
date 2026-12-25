import { useRef } from 'react'
import type { Visual as V } from '@/lib/content'
import { plain } from '@/lib/text'
import { Icon } from './Icon'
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
      {v.title && <figcaption className="text-[15px] font-semibold">{v.title}</figcaption>}
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="w-full">
        {[0, 0.5, 1].map((t) => (
          <g key={t}>
            <line x1={LEFT} x2={W} y1={y(top * t)} y2={y(top * t)} stroke="var(--line)" strokeWidth={1.5} />
            <text x={LEFT - 8} y={y(top * t) + 5} textAnchor="end" fontSize={13} fill="var(--mute)">{Math.round(top * t)}</text>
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
              <text x={x(i)} y={y(d.value) - (line ? 12 : 7)} fontSize={14} fontWeight={600} fill="var(--ink)" stroke="var(--bg)" strokeWidth={4} paintOrder="stroke">{d.value}{unit === 'ms' ? '' : unit}</text>
            )}
            <text x={x(i)} y={BASE + 21} fontSize={13.5} fill="var(--ink)">{d.label}</text>
            {d.sub && <text x={x(i)} y={BASE + 39} fontSize={12.5} fill="var(--mute)">{d.sub}</text>}
          </g>
        ))}
        {target && (
          <g>
            <line x1={LEFT} x2={W} y1={y(target)} y2={y(target)} stroke="var(--ink)" strokeWidth={1.5} strokeDasharray="6 4" />
            <text x={W} y={y(target) - 6} textAnchor="end" fontSize={13} fontWeight={600} fill="var(--ink)" stroke="var(--bg)" strokeWidth={4} paintOrder="stroke">meta {target}{unit}</text>
          </g>
        )}
        {line && v.xLabel && <text x={(W + LEFT) / 2} y={H - 6} textAnchor="middle" fontSize={13} fill="var(--mute)">{plain(v.xLabel)}</text>}
      </svg>
    </figure>
  )
}

function Zoom({ src, alt }: { src: string; alt: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button type="button" aria-label="Ampliar imagem" onClick={() => dialog.current?.showModal()} className="block w-full cursor-zoom-in overflow-hidden rounded-lg border border-line bg-white">
        <img src={src} alt={alt} className="mx-auto max-h-[52vh] w-auto max-w-full" />
      </button>
      <dialog ref={dialog} aria-label={alt} onClick={() => dialog.current?.close()} className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/90 p-4 open:flex">
        <img src={src} alt={alt} className="m-auto max-h-full max-w-full" />
        <button type="button" aria-label="Fechar imagem" className="absolute top-3 right-3 flex size-11 items-center justify-center rounded-full bg-white text-black"><Icon name="close" /></button>
      </dialog>
    </>
  )
}

export function Visual({ v }: { v: V }) {
  if (v.type === 'image') return <Zoom src={v.src} alt={v.alt ?? v.title ?? v.caption ?? 'Imagem da aula'} />
  if (v.type === 'chart') return <Chart v={v} />
  if (v.type === 'code')
    return (
      <pre aria-label={v.title ?? 'Código'} className="wrap-anywhere whitespace-pre-wrap rounded-lg border border-line bg-panel p-4 font-mono text-[13px] leading-relaxed text-ink">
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
