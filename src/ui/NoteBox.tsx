import { useId } from 'react'
import { useAccount } from '@/lib/cloud'
import { useProgress, writeNote } from '@/lib/progress'

/** Caixa de nota: salva a cada letra, sem botão. */
export function NoteBox({ note, label, children, className = '' }: { note: string; label: string; children?: React.ReactNode; className?: string }) {
  const id = useId()
  const body = useProgress().notes[note]?.body ?? ''
  const failed = useAccount()?.failed
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <div className="flex min-h-9 items-center justify-between gap-3">
        {children}
        <label htmlFor={id} className={children ? 'sr-only' : 'font-semibold'}>{label}</label>
        {body && <span className="text-sm text-mute">{failed ? 'Salvo neste aparelho' : 'Salvo'}</span>}
      </div>
      <textarea id={id} value={body} maxLength={90000} onChange={(e) => writeNote(note, e.target.value)} className="min-h-80 w-full flex-1 resize-y rounded-md border border-field bg-transparent px-3.5 py-3 text-base leading-relaxed outline-none focus:border-acc" />
    </div>
  )
}
