import { FileText, Play } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import type { BookPage, Module, Shelf as Items } from '@/lib/content'
import { ModulePage } from '@/ui/ModulePage'
import { Line } from '@/ui/Rich'
import { chip, VideoLink } from '@/ui/Source'

/** A página do livro numa janela. No celular, as frases dela em texto: a letra da imagem ficaria pequena demais. */
function PageButton({ page: p, book }: { page: BookPage; book: Items['books'][number] }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => setOpen(true)} className={chip}>
        <FileText size={16} strokeWidth={1.75} className="text-mute" />
        Frases com {p.name}
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-200">
          <div className="sticky top-0 border-b border-line bg-popover py-3 pr-14 pl-4 md:static md:pl-5">
            <DialogTitle className="leading-snug font-semibold md:text-lg">Frases com {p.name}</DialogTitle>
            <DialogDescription className="text-sm text-mute">{book.title}, página {p.page}</DialogDescription>
          </div>
          <img src={p.image} alt="" className="w-full max-md:hidden" />
          <ol className="list-decimal space-y-3 py-4 pr-4 pl-11 text-lg leading-snug marker:text-sm marker:text-mute md:sr-only">
            {p.lines.map((l) => <li key={l} className="pl-1">{l}</li>)}
          </ol>
          <p className="border-t border-line px-4 py-3 text-sm text-mute md:hidden">{book.by}</p>
        </DialogContent>
      </Dialog>
    </>
  )
}

const KINDS = { livro: 'Livro', pdf: 'PDF', artigo: 'Artigo', documentação: 'Documentação' }

function Videos({ list, title }: { list: Items['videos']; title: ReactNode }) {
  return (
    <section>
      {title}
      <ul>
        {list.map((v) => (
          <li key={v.youtube + v.at} className="border-t border-line">
            <VideoLink youtube={v.youtube} at={v.at} name={v.title} detail={v.by} captions={v.captions} className="group -mx-2 flex gap-3.5 rounded-md px-2 py-4 hover:bg-panel">
              <span className="mt-0.5 flex size-9 flex-none items-center justify-center rounded-full bg-panel text-acc group-hover:bg-accent"><Play size={16} fill="currentColor" strokeWidth={0} /></span>
              <span className="min-w-0 flex-1">
                <span className="block leading-snug font-semibold">{v.title}</span>
                <span className="mt-0.5 block text-sm text-mute">{v.by}. {v.at ? `Começa em ${v.at} de ${v.length}` : v.length}</span>
                <span className="mt-1.5 block text-ink2"><Line text={v.why} /></span>
              </span>
            </VideoLink>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Books({ list, title }: { list: Items['books']; title: ReactNode }) {
  return (
    <section>
      {title}
      <ul>
        {list.map((b) => (
          <li key={b.title + b.url} className="border-t border-line py-4">
            <h4 className="leading-snug font-semibold">{b.title}</h4>
            <p className="mt-0.5 text-sm text-mute">{b.kind && `${KINDS[b.kind]}. `}{b.by}</p>
            <p className="mt-1.5 text-ink2"><Line text={b.why} /></p>
            {b.pages && <div className="mt-3 flex flex-wrap gap-2.5">{b.pages.map((p) => <PageButton key={p.name} page={p} book={b} />)}</div>}
            <a href={b.url} target="_blank" rel="noreferrer" className="mt-1.5 inline-flex min-h-11 items-center text-acc hover:underline md:pointer-fine:min-h-8">{b.open ?? 'Abrir o livro (PDF grátis)'}</a>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Vídeos de um lado, leituras do outro. Com semanas, um grupo para cada; o que não é de nenhuma vem no fim. */
export function ShelfGroups({ module: m, shelf }: { module: Module; shelf: Items }) {
  const all = [...shelf.videos, ...shelf.books]
  const groups = m.weeks.map((w, i) => ({ n: i + 1, title: w.title }))
  if (all.some((x) => !x.week)) groups.push({ n: 0, title: m.weeks.length && all.some((x) => x.week) ? 'Para o módulo todo' : '' })
  return groups.map(({ n, title }) => {
    const videos = shelf.videos.filter((v) => (v.week ?? 0) === n)
    const books = shelf.books.filter((b) => (b.week ?? 0) === n)
    if (!videos.length && !books.length) return null
    const small = (name: string) => <h3 className="pb-3 font-semibold">{name}</h3>
    return (
      <section key={n} id={n ? `semana-${n}` : undefined} className="scroll-mt-28 not-first:mt-10 md:scroll-mt-16 md:not-first:mt-14">
        {title && <h2 className="pb-4 text-[1.25rem] leading-tight font-semibold text-balance md:text-2xl">{title}</h2>}
        <div className="flex w-full max-w-190 flex-col gap-8 @min-[62rem]:grid @min-[62rem]:max-w-390 @min-[62rem]:grid-cols-2 @min-[62rem]:items-start @min-[62rem]:gap-12 @min-[81rem]:gap-16">
          {videos.length > 0 && <Videos list={videos} title={small('Vídeos')} />}
          {books.length > 0 && <Books list={books} title={small(books.some((b) => b.open) ? 'Leituras' : 'Livros')} />}
        </div>
      </section>
    )
  })
}

/** Materiais em matéria sem aulas próprias. */
export function Shelf({ module: m, shelf }: { module: Module; shelf: Items }) {
  return (
    <ModulePage module={m} tab="Materiais">
      <div><ShelfGroups module={m} shelf={shelf} /></div>
    </ModulePage>
  )
}
