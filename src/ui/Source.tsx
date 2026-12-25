import { passage, type Module, type Ref } from '@/lib/content'

/** Link para a aula, já no minuto certo. */
export function LessonLink({ module, from }: { module: Module; from: Ref }) {
  const { lesson, at, name, url } = passage(module, from)
  return (
    <a href={url} target="_blank" rel="noreferrer" title={name} className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap text-acc hover:underline md:min-h-8">
      <svg aria-hidden="true" width="9" height="10" viewBox="0 0 9 10" fill="currentColor"><path d="M0 0v10l9-5z" /></svg>
      Aula {lesson.n}, {at}
    </a>
  )
}

/** De onde veio a questão ou o cartão. Só depois da resposta: o nome do trecho pode entregar o gabarito. */
export function Origin({ module, id }: { module: Module; id: string }) {
  const refs = module.sources[id]
  if (!refs.length) return <p className="text-sm text-mute">Não está nas aulas: é um complemento.</p>
  return (
    <p className="flex flex-wrap items-center gap-x-4 text-sm text-mute">
      De onde veio:
      {refs.map((r) => <LessonLink key={r} module={module} from={r} />)}
      {module.extras?.[id] && <span className="w-full">{module.extras[id]}</span>}
    </p>
  )
}
