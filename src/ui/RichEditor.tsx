import { shift } from '@floating-ui/dom'
import { Node } from '@tiptap/core'
import { Highlight } from '@tiptap/extension-highlight'
import { Image } from '@tiptap/extension-image'
import { TaskItem, TaskList } from '@tiptap/extension-list'
import { Placeholder } from '@tiptap/extensions'
import { EditorContent, useEditor, useEditorState, type Editor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Suggestion, { exitSuggestion, type SuggestionProps } from '@tiptap/suggestion'
import { Bold, FileText, Heading, Highlighter, ImagePlus, Link as LinkIcon, List, ListTodo, Plus, Quote, type LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router'
import { imageUrl, uploadImage } from '@/lib/cloud'
import { modules } from '@/lib/content'
import { REF, type DocNode } from '@/lib/doc'
import { getNotes, liveNotes, refTarget, titleOf, writeNote } from '@/lib/notes'
import { fold } from '@/lib/text'
import { TopicIcon } from './ModulePage'

/** O que aparece depois de digitar [[ */
interface Choice {
  to: string
  label: string
  kind: 'nota' | 'resumo' | 'nova'
  icon?: string
}
type Popup = { props: SuggestionProps<Choice, Choice>; at: number; box: HTMLElement; close: () => void }

function choices(query: string, self: string): Choice[] {
  const words = fold(query).split(/\s+/).filter(Boolean)
  const fits = (text: string) => words.every((w) => fold(text).includes(w))
  const notes = liveNotes(getNotes()).filter((n) => n.id !== self && fits(titleOf(n)))
  const topics = modules.flatMap((m) => m.topics.map((t, i) => ({ to: `${m.key}#${i + 1}`, label: t.title, kind: 'resumo' as const, icon: t.icon }))).filter((t) => fits(t.label))
  const name = query.trim()
  const known = notes.some((n) => fold(titleOf(n)) === fold(name))
  return [
    ...notes.slice(0, 5).map((n) => ({ to: n.id, label: titleOf(n), kind: 'nota' as const })),
    ...topics.slice(0, 5),
    ...(name && !known ? [{ to: '', label: name, kind: 'nova' as const }] : []),
  ]
}

/** Ligação a outra nota ou a um assunto do resumo. O nome mostrado é sempre o atual. */
const RefNode = Node.create({
  name: REF,
  group: 'inline',
  inline: true,
  atom: true,
  addAttributes: () => ({ to: { default: '' }, label: { default: '' } }),
  parseHTML: () => [{ tag: 'span[data-ref]', getAttrs: (el) => ({ to: el.dataset.ref, label: el.textContent }) }],
  renderHTML: ({ node }) => ['span', { 'data-ref': node.attrs.to }, node.attrs.label],
  renderText: ({ node }) => node.attrs.label,
  addNodeView: () => ({ node }) => {
    const dom = document.createElement('span')
    const target = refTarget(getNotes(), node.attrs.to)
    dom.className = target ? 'ref' : 'ref gone'
    dom.dataset.ref = node.attrs.to
    dom.textContent = target?.label ?? node.attrs.label
    if (!target) dom.title = 'Esta nota foi apagada'
    return { dom }
  },
})

const StoredImage = Image.extend({
  addNodeView: () => ({ node }) => {
    const img = document.createElement('img')
    img.alt = node.attrs.alt ?? ''
    void imageUrl(String(node.attrs.src ?? '')).then((url) => {
      if (url) img.src = url
      else img.alt = 'Imagem indisponível: entre na conta ou confira a internet.'
    })
    return { dom: img }
  },
}).configure({ allowBase64: false })

function buildExtensions(noteId: string, popup: RefObject<Popup | null>, show: (p: Popup | null) => void) {
  const set = (p: Popup | null) => {
    popup.current = p
    show(p)
  }
  const Linking = RefNode.extend({
    addProseMirrorPlugins() {
      return [
        Suggestion<Choice, Choice>({
          editor: this.editor,
          char: '[[',
          allowSpaces: true,
          allowedPrefixes: null,
          // Perto da borda, a lista desliza para dentro da tela.
          floatingUi: { middleware: [shift({ padding: 12 })] },
          items: ({ query }) => choices(query, noteId),
          command: ({ editor, range, props }) => {
            let { to } = props
            if (props.kind === 'nova') {
              to = crypto.randomUUID()
              writeNote(to, { title: props.label.slice(0, 300), module_key: getNotes().notes[noteId]?.module_key ?? null })
            }
            editor.chain().focus().insertContentAt(range, [{ type: REF, attrs: { to, label: props.label } }, { type: 'text', text: ' ' }]).run()
          },
          render: () => ({
            onStart: (props) => {
              const box = document.createElement('div')
              box.style.zIndex = '60'
              // Dentro de uma janela, o resto da página não recebe cliques; esta lista recebe.
              box.style.pointerEvents = 'auto'
              set({ props, at: 0, box, close: props.mount(box) })
            },
            onUpdate: (props) => popup.current && set({ ...popup.current, props, at: 0 }),
            onExit: () => {
              popup.current?.close()
              set(null)
            },
            onKeyDown: ({ event }) => {
              const p = popup.current
              if (!p?.props.items.length) return false
              const n = p.props.items.length
              if (event.key === 'ArrowDown') set({ ...p, at: (p.at + 1) % n })
              else if (event.key === 'ArrowUp') set({ ...p, at: (p.at + n - 1) % n })
              else if (event.key === 'Enter' || event.key === 'Tab') p.props.command(p.props.items[p.at])
              else return false
              return true
            },
          }),
        }),
      ]
    },
  })
  return [
    StarterKit.configure({ heading: { levels: [2, 3] }, link: { openOnClick: true, autolink: true, defaultProtocol: 'https' } }),
    Highlight,
    TaskList,
    TaskItem.configure({ nested: true }),
    StoredImage,
    Linking,
    Placeholder.configure({ placeholder: 'Escreva aqui. Use [[ para ligar a outra nota.' }),
  ]
}

const Tool = ({ icon: Icon, name, on, run }: { icon: LucideIcon; name: string; on?: boolean; run: () => void }) => (
  <button type="button" title={name} aria-label={name} aria-pressed={on} onMouseDown={(e) => e.preventDefault()} onClick={run} className="flex h-11 min-w-0 flex-1 items-center justify-center rounded-md text-ink2 transition-colors duration-150 hover:bg-accent aria-pressed:bg-line aria-pressed:text-ink md:size-11 md:flex-none md:pointer-fine:size-9">
    <Icon size={18} strokeWidth={1.75} />
  </button>
)

function Toolbar({ editor, onImage }: { editor: Editor; onImage: (files: File[]) => void }) {
  const file = useRef<HTMLInputElement>(null)
  const on = useEditorState({
    editor,
    selector: ({ editor: e }) => {
      const at = (name: string) => e.isFocused && e.isActive(name)
      return { heading: at('heading'), bold: at('bold'), highlight: at('highlight'), list: at('bulletList'), tasks: at('taskList'), quote: at('blockquote') }
    },
  })
  const c = () => editor.chain().focus()
  return (
    <div role="toolbar" aria-label="Formatação" className="flex justify-between md:justify-start">
      <Tool icon={Heading} name="Título" on={on.heading} run={() => c().toggleHeading({ level: 2 }).run()} />
      <Tool icon={Bold} name="Negrito" on={on.bold} run={() => c().toggleBold().run()} />
      <Tool icon={Highlighter} name="Destaque" on={on.highlight} run={() => c().toggleHighlight().run()} />
      <Tool icon={List} name="Lista" on={on.list} run={() => c().toggleBulletList().run()} />
      <Tool icon={ListTodo} name="Tarefas" on={on.tasks} run={() => c().toggleTaskList().run()} />
      <Tool icon={Quote} name="Citação" on={on.quote} run={() => c().toggleBlockquote().run()} />
      <Tool icon={ImagePlus} name="Imagem" run={() => file.current?.click()} />
      <Tool icon={LinkIcon} name="Ligar a outra nota" run={() => c().insertContent('[[').run()} />
      <input ref={file} type="file" accept="image/*" multiple hidden onChange={(e) => { onImage([...(e.target.files ?? [])]); e.target.value = '' }} />
    </div>
  )
}

const KIND = { nota: 'nota', resumo: 'resumo', nova: 'criar nota' }

function Suggestions({ popup: { props, at, box } }: { popup: Popup }) {
  if (!props.items.length) return null
  return createPortal(
    <div role="listbox" aria-label="Notas e assuntos" className="w-85 max-w-[calc(100vw-24px)] rounded-lg border bg-popover p-1.5 text-[0.9375rem] leading-tight shadow-lg">
      {props.items.map((c, i) => (
        <button key={c.kind + c.to} type="button" role="option" aria-selected={i === at} onMouseDown={(e) => e.preventDefault()} onClick={() => props.command(c)} className={`flex min-h-11 w-full items-center gap-2.5 rounded-md px-2.5 text-left hover:bg-accent ${i === at ? 'bg-accent' : ''}`}>
          {c.icon ? <TopicIcon name={c.icon} /> : c.kind === 'nova' ? <Plus size={18} strokeWidth={1.75} className="flex-none text-mute" /> : <FileText size={18} strokeWidth={1.75} className="flex-none text-mute" />}
          <span className="min-w-0 flex-1 truncate">{c.label}</span>
          <span className="flex-none text-[0.8125rem] text-mute">{KIND[c.kind]}</span>
        </button>
      ))}
    </div>,
    box,
  )
}

const SAVE_AFTER = 500

/** Use com key={id}: cada nota tem o seu editor, que salva sozinho e ao sair. */
export default function RichEditor({ id, doc, onSave, onDirty, onNotice, focus, bar }: {
  id: string
  doc: DocNode | null
  onSave: (doc: DocNode) => void
  onDirty: (dirty: boolean) => void
  onNotice: (text: string) => void
  /** Recebe a função que põe o cursor no começo do texto (Enter no título). */
  focus: RefObject<(() => void) | null>
  /** Onde a barra de formatação é desenhada. */
  bar: HTMLElement | null
}) {
  const navigate = useNavigate()
  const popup = useRef<Popup | null>(null)
  const [shown, setShown] = useState<Popup | null>(null)
  // Esc fecha só a lista. Vem antes da janela em volta, que também fecharia.
  const listing = !!shown
  useEffect(() => {
    if (!listing) return
    const onEsc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.isComposing || !current.current) return
      e.preventDefault()
      e.stopPropagation()
      exitSuggestion(current.current.view)
    }
    addEventListener('keydown', onEsc, true)
    return () => removeEventListener('keydown', onEsc, true)
  }, [listing])
  const callbacks = useRef({ onSave, onDirty, onNotice })
  useEffect(() => void (callbacks.current = { onSave, onDirty, onNotice }))
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const latest = useRef<DocNode | null>(null)
  const current = useRef<Editor | null>(null)

  const [flush] = useState(() => () => {
    clearTimeout(timer.current)
    if (!latest.current) return
    callbacks.current.onSave(latest.current)
    latest.current = null
    callbacks.current.onDirty(false)
  })
  const [addImages] = useState(() => async (files: File[], pos?: number) => {
    const images = files.filter((f) => f.type.startsWith('image/'))
    for (const f of images) {
      callbacks.current.onNotice('Enviando imagem…')
      try {
        const src = await uploadImage(id, f)
        callbacks.current.onNotice('')
        const e = current.current
        if (!e || e.isDestroyed) return
        // O cursor vai para a linha de baixo: com a imagem selecionada, a próxima letra a apagaria.
        const image = { type: 'image', attrs: { src, alt: f.name.replace(/\.\w+$/, '') } }
        if (pos === undefined) e.chain().focus().insertContent(image).createParagraphNear().run()
        else e.chain().focus().insertContentAt(pos, image).createParagraphNear().run()
      } catch (err) {
        callbacks.current.onNotice((err as Error).message)
        return
      }
    }
  })

  const editor = useEditor(
    {
      extensions: buildExtensions(id, popup, setShown),
      content: (doc as object) ?? '',
      editorProps: {
        attributes: { class: 'doc min-h-50 flex-1', 'aria-label': 'Texto da nota' },
        handlePaste: (_view, event) => {
          const files = [...(event.clipboardData?.files ?? [])].filter((f) => f.type.startsWith('image/'))
          if (!files.length) return false
          void addImages(files)
          return true
        },
        handleDrop: (view, event) => {
          const files = [...((event as DragEvent).dataTransfer?.files ?? [])].filter((f) => f.type.startsWith('image/'))
          if (!files.length) return false
          event.preventDefault()
          void addImages(files, view.posAtCoords({ left: event.clientX, top: event.clientY })?.pos)
          return true
        },
      },
      onUpdate: ({ editor: e }) => {
        latest.current = e.getJSON() as DocNode
        callbacks.current.onDirty(true)
        clearTimeout(timer.current)
        timer.current = setTimeout(flush, SAVE_AFTER)
      },
      onBlur: flush,
    },
    [],
  )
  useEffect(() => {
    current.current = editor
    focus.current = () => editor?.commands.focus('start')
  }, [editor, focus])

  // Fechar a aba ou trocar de nota antes do meio segundo não perde nada.
  useEffect(() => {
    addEventListener('pagehide', flush)
    return () => {
      removeEventListener('pagehide', flush)
      flush()
    }
  }, [flush])

  // Mudança vinda de outro aparelho ou de outra aba, quando não estou escrevendo aqui.
  useEffect(() => {
    if (!editor || editor.isDestroyed || editor.isFocused || latest.current || !doc) return
    try {
      if (JSON.stringify(editor.getJSON()) !== JSON.stringify(editor.schema.nodeFromJSON(doc).toJSON())) editor.commands.setContent(doc as object, { emitUpdate: false })
    } catch {
      // Documento de uma versão mais nova do site: mantém o que está na tela.
    }
  }, [doc, editor])

  if (!editor || editor.isDestroyed) return null
  return (
    <>
      {bar && createPortal(<Toolbar editor={editor} onImage={(files) => void addImages(files)} />, bar)}
      <EditorContent
        editor={editor}
        className="flex flex-1 flex-col"
        onClick={(e) => {
          const to = (e.target as HTMLElement).closest<HTMLElement>('[data-ref]')?.dataset.ref
          const path = to && refTarget(getNotes(), to)?.path
          if (path) navigate(path)
        }}
      />
      {shown && <Suggestions popup={shown} />}
    </>
  )
}
