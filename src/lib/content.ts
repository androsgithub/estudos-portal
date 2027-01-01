import catalog from '../../data/catalog.json'
import type { Training } from './training'

export type Visual =
  | { type: 'image'; title?: string; src: string; alt?: string; caption?: string }
  | { type: 'svg'; preset: string; title?: string; caption?: string }
  | { type: 'code'; code: string; title?: string; lang?: string }
  | { type: 'chart'; chartType: 'bar'; title?: string; subtitle?: string; unit?: string; targetLine?: number | null; items: { label: string; sub?: string; value: number }[] }
  | { type: 'chart'; chartType: 'line'; title?: string; subtitle?: string; xLabel?: string; yUnit?: string; yMax?: number; points: { x: string; y: number }[] }
  /** Curvas e pontos num plano. `mark` é polo (x), zero (o) ou ponto. `equal` usa a mesma escala nos dois eixos, para círculo não virar ovo. */
  | { type: 'plot'; title?: string; alt: string; x: [number, number]; y: [number, number]; xLabel?: string; yLabel?: string; xTicks?: number[]; yTicks?: number[]; equal?: boolean; curves?: { points: [number, number][]; label?: string; dash?: boolean; tone?: 1 | 2 | 3 }[]; marks?: { x: number; y: number; mark: 'x' | 'o' | 'dot'; label?: string }[] }

export interface Question {
  id: string
  concept: string
  question: string
  scenario?: string
  assertions?: { first: string; second: string }
  options: string[]
  answerIndex?: number
  answerIndices?: number[]
  keepOptionOrder?: boolean
  explanation: string
  visual?: Visual
  explanationVisual?: Visual
  /** Página que confirma a resposta: documentação ou artigo, aberta e lida antes de entrar aqui. Com `partial`, confirma só a regra, e não o caso da questão. */
  reference?: { title: string; by: string; url: string; partial?: true }
  week?: number
}

export interface Card {
  id: string
  front: string
  back: string
  tag: string
  visual?: Visual
  visualPosition?: 'front' | 'back'
  week?: number
}

export interface Video {
  title: string
  duration: string
  /** Id do YouTube. Vazio = ainda não enviado: o vídeo não aparece no site. */
  youtube: string
  cover?: string
  week?: number
}

/** "5@8:25" é a aula 5 aos 8 minutos e 25 segundos. Em matéria sem aulas, o id do vídeo da `shelf` no lugar do número. */
export type Ref = string

export interface Example {
  title: string
  text: string
  /** Exemplo com `from` veio da aula; sem ele, foi criado para o site. */
  from?: Ref
  /** O mesmo exemplo em código, inteiro e em uso. `out` é a saída real, copiada de quando ele rodou. */
  code?: { lang: 'csharp' | 'sql' | 'ts' | 'html' | 'sh' | 'json' | 'yaml' | 'txt'; text: string; out?: string }
}

export interface Topic {
  /** Nome em src/ui/topicIcons.ts. */
  icon: string
  title: string
  text: string
  /** Vazio em matéria sem aulas. */
  from?: Ref
  image?: string
  imageAlt?: string
  examples: Example[]
  /** Começa em 1. A posição do assunto no arquivo é o endereço dele e não muda: assunto novo entra no fim, e a tela ordena pela semana. */
  week?: number
}

export interface Reading {
  title: string
  by: string
  url?: string
  parts: { text: string; from: Ref }[]
}

/** Vídeos e leituras de outras pessoas. `why` diz para que serve; sem `week`, vale para o módulo todo. */
export interface Shelf {
  /** `at` é o minuto em que começa a parte útil; `captions` liga a legenda em português. */
  videos: { title: string; by: string; youtube: string; length: string; at?: string; captions?: boolean; why: string; week?: number }[]
  /** `open` é o texto do link, quando não é um livro em PDF. `pages` só quando o livro permite reproduzir: a página como está, com o crédito, e as frases dela em texto, para o celular. */
  books: { title: string; by: string; url: string; why: string; open?: string; pages?: BookPage[]; week?: number; kind?: 'livro' | 'pdf' | 'artigo' | 'documentação' }[]
}
export interface BookPage {
  name: string
  page: number
  image: string
  lines: string[]
}

export interface Lesson {
  n: number
  title: string
  youtube: string
  length: string
  /** Minuto → do que a aula trata ali. */
  passages: Record<string, string>
}

export interface Module {
  key: string
  /** Cada semana é um módulo menor, com o que é só dela. Vazio em módulo sem semanas, e nas próprias semanas. */
  weeks: Module[]
  /** Só nas semanas: a linha embaixo do título. */
  detail?: string
  /** Aulas que pertencem ao módulo. Vazio em matéria sem aulas próprias: nela, `course` traz só as aulas citadas como origem. */
  lessons: number[]
  /** Treino em voz alta, em módulo de fala. */
  training?: Training
  topics: Topic[]
  readings: Reading[]
  shelf?: Shelf
  /** Id da questão ou do cartão → trechos de aula. Lista vazia: não está nas aulas. */
  sources: Record<string, Ref[]>
  /** O que a questão ou o cartão diz além da aula citada. */
  extras?: Record<string, string>
  /** O que precisa estar feito antes de o módulo entrar em Hoje: outro módulo ou uma semana dele. */
  after?: string[]
  title: string
  cover: string
  /** Cor de fundo da capa. Acompanha o módulo na faixa, nas perguntas e nos cartões. */
  color: string
  coverAlt: string
  videos: Video[]
  questions: Question[]
  cards: Card[]
}

export interface Subject {
  id: string
  title: string
  /** Aulas de onde o conteúdo saiu, quando há. */
  course?: { origin: string; playlist: string; lessons: Lesson[] }
  modules: Module[]
}

const banks = import.meta.glob<{ questions: Question[]; flashcards: Card[] }>(['../../data/*/*.json', '!**/aulas.json'], { eager: true, import: 'default' })
const courses = import.meta.glob<NonNullable<Subject['course']>>('../../data/*/aulas.json', { eager: true, import: 'default' })
const trainings = import.meta.glob<Training>('../../data/*/treino/*.json', { eager: true, import: 'default' })
type Study = Pick<Module, 'topics' | 'readings' | 'shelf' | 'sources' | 'extras'> & { weeks?: { title: string; detail: string }[] }
const studies = import.meta.glob<Study>('../../data/*/estudo/*.json', { eager: true, import: 'default' })

function file<T>(list: Record<string, T>, name: string): T {
  const found = list[`../../data/${name}.json`]
  if (!found) throw new Error(`Falta o arquivo data/${name}.json`)
  return found
}

/** O endereço da semana é o do módulo mais "/semana/2". Assim questões, resultado e cartões servem para os dois, cada um com a sua nota. */
function weeksOf(m: Module, weeks: NonNullable<Study['weeks']>): Module[] {
  return weeks.map(({ title, detail }, i) => {
    const own = <T extends { week?: number }>(list: T[]) => list.filter((x) => x.week === i + 1)
    return { ...m, key: `${m.key}/semana/${i + 1}`, title, detail, training: undefined, shelf: m.shelf && { videos: own(m.shelf.videos), books: own(m.shelf.books) }, topics: own(m.topics), videos: own(m.videos), questions: own(m.questions), cards: own(m.cards) }
  })
}
/** "linux/01-fundamentos/semana/2" → "linux/01-fundamentos" */
export const baseKey = (key: string) => key.split('/', 2).join('/')

export const subjects: Subject[] = catalog.subjects.map((s) => ({
  ...s,
  course: s.modules.some((m) => 'lessons' in m) ? file(courses, `${s.id}/aulas`) : courses[`../../data/${s.id}/aulas.json`],
  modules: s.modules.map((m) => {
    const training = trainings[`../../data/${m.key.replace('/', '/treino/')}.json`]
    // Módulo só com a trilha não tem questões nem cartões.
    const bank = banks[`../../data/${m.key}.json`] ?? { questions: [], flashcards: [] }
    const { weeks = [], ...study } = file(studies, m.key.replace('/', '/estudo/'))
    const module: Module = { ...m, weeks: [], lessons: ('lessons' in m && m.lessons) || [], training, ...study, videos: (m.videos as Video[]).filter((v) => v.youtube), questions: bank.questions, cards: bank.flashcards }
    return { ...module, weeks: weeksOf(module, weeks) }
  }),
}))

export const modules = subjects.flatMap((s) => s.modules)
const owners = new Map(modules.flatMap((m) => [...m.questions, ...m.cards].map((x) => [x.id, m] as const)))
/** O módulo de uma questão ou de um cartão. */
export const moduleOf = (id: string) => owners.get(id)
/** As questões de todas as matérias, para o sorteio de Praticar. Usa as mesmas telas de um módulo. */
export const mixed: Module = { key: 'praticar', title: 'Questões aleatórias', color: '#dfe3ea', cover: '', coverAlt: '', weeks: [], lessons: [], topics: [], readings: [], sources: {}, videos: [], cards: [], questions: modules.flatMap((m) => m.questions) }
export const findSubject = (id?: string) => subjects.find((s) => s.id === id)
export const findModule = (key: string) => modules.find((m) => m.key === key)
/** Os assuntos na ordem das semanas, com a posição que cada um tem no arquivo. */
export const inOrder = (m: Module) => m.topics.map((topic, i) => ({ topic, i })).sort((a, b) => (a.topic.week ?? 0) - (b.topic.week ?? 0))
export const hasExamples = (m: Module) => m.topics.some((t) => t.examples.length > 0)
/** Tem a aba Materiais: as aulas da matéria ou, sem elas, vídeos e livros. */
export const hasMaterials = (m: Module) => m.lessons.length > 0 || !!m.shelf
export const subjectOf = (m: Module) => findSubject(m.key.split('/')[0])!

/** Abre o trecho: "5@8:25" → aula 5, "8:25" e o nome dele. `label` e `detail` dizem de que aula ou vídeo ele é. */
export function passage(m: Module, ref: Ref) {
  const [n, at] = ref.split('@')
  // A questão de uma semana pode citar um vídeo indicado em outra.
  const video = (findModule(baseKey(m.key)) ?? m).shelf?.videos.find((v) => v.youtube === n)
  if (video) return { lesson: video, label: video.title, detail: video.by, at, name: video.title }
  const lesson = subjectOf(m).course?.lessons.find((l) => l.n === Number(n))
  if (!lesson) throw new Error(`Aula ${n} não existe (${ref})`)
  return { lesson, label: `Aula ${n}`, detail: `Aula ${n}`, at, name: lesson.passages[at] }
}
export const lessonUrl = (l: Pick<Lesson, 'youtube'>, at?: string) => `https://www.youtube.com/watch?v=${l.youtube}${at ? `&t=${seconds(at)}s` : ''}`
export const seconds = (at: string) => at.split(':').reduce((total, x) => total * 60 + Number(x), 0)
