import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { readPublished, type PublicNote as Data } from '@/lib/cloud'
import { moduleName } from '@/lib/notes'
import { Button, Title } from '@/ui/bits'
import { DocView } from '@/ui/DocView'

/** Página de leitura de uma nota publicada. Abre sem conta. */
export function PublicNote() {
  const { slug = '' } = useParams()
  const [note, setNote] = useState<Data | null | 'loading' | 'error'>('loading')
  const [turn, setTurn] = useState(0)
  useEffect(() => {
    let here = true
    readPublished(slug).then((n) => here && setNote(n), () => here && setNote('error'))
    return () => void (here = false)
  }, [slug, turn])
  const module = note && typeof note === 'object' ? moduleName(note.module_key)?.title : undefined
  return (
    <div className="flex min-h-dvh flex-col">
      <title>{`${note && typeof note === 'object' ? `${note.title} · ` : ''}Estudos`}</title>
      <header className="sticky top-0 z-20 border-b bg-bg border-line px-5 py-4 md:px-10"><Link to="/" className="font-serif text-[1.1875rem] font-bold">Estudos</Link></header>
      <main className="mx-auto w-full max-w-190 flex-1 px-5 py-9 md:py-12">
        {note === 'loading' ? null : note === 'error' ? (
          <div className="flex flex-col items-start gap-4"><p>Sem conexão. A nota não abriu.</p><Button onClick={() => { setNote('loading'); setTurn(turn + 1) }}>Tentar de novo</Button></div>
        ) : !note ? (
          <p>Esta nota não está publicada. Confira o link com quem o enviou.</p>
        ) : (
          <article>
            <Title className="text-[1.875rem] md:text-[2.375rem]">{note.title}</Title>
            <p className="mt-2.5 mb-7 text-[0.9375rem] text-mute">{[module, new Date(note.published_at).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })].filter(Boolean).join(', ')}</p>
            <DocView doc={note.doc} />
          </article>
        )}
      </main>
    </div>
  )
}
