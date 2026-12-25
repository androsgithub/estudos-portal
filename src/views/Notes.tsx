import { useState } from 'react'
import { subjectOf, type Module } from '@/lib/content'
import { ModulePage } from '@/ui/ModulePage'
import { NoteBox } from '@/ui/NoteBox'

export function Notes({ module: m }: { module: Module }) {
  const subject = subjectOf(m)
  const [note, setNote] = useState(m.key)
  return (
    <ModulePage module={m} tab="Notas">
      <NoteBox note={note} label="Texto da nota" className="w-full max-w-190 flex-1 md:max-h-160">
        <label className="flex min-w-0 items-center gap-2.5 font-medium">
          Sobre
          <select value={note} onChange={(e) => setNote(e.target.value)} className="h-11 min-w-0 flex-1 truncate rounded-md border border-field bg-bg px-2.5 text-base font-normal">
            <option value={m.key}>Este módulo</option>
            <option value={subject.id}>{subject.title} (matéria toda)</option>
          </select>
        </label>
      </NoteBox>
    </ModulePage>
  )
}
