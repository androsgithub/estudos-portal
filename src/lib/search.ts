import { modules, type Module, type Question } from './content'
import { fold, plain } from './text'

export interface Hit {
  text: string
  module: Module
  /** Onde abrir, dentro do módulo. */
  path?: string
}

const index = (list: (m: Module) => { text: string; also?: string; path?: string }[]) =>
  modules.flatMap((module) => list(module).map(({ text, also = '', path }) => ({ text: plain(text), module, path, key: fold(plain(`${text} ${also}`)) })))

// Só a pergunta entra na busca: achar uma questão não pode entregar o gabarito.
const all = {
  videos: index((m) => [...m.videos.map((v) => ({ text: v.title })), ...(m.shelf?.videos.map((v) => ({ text: v.title, also: `${v.by} ${v.why}`, path: '/materiais' })) ?? [])]),
  topics: index((m) => m.topics.map((t, i) => ({ text: t.title, also: `${t.text} ${t.examples.map((e) => e.title).join(' ')}`, path: `/resumo?assunto=${i + 1}` }))),
  questions: index((m) => m.questions.map((q) => ({ text: q.question }))),
  cards: index((m) => m.cards.map((c) => ({ text: c.front, also: c.tag }))),
}

const wordsOf = (query: string) => fold(query).split(/\s+/).filter(Boolean)

/** A busca do banco de questões, onde a resposta já está à vista: olha tudo. Primeiro as que têm as palavras na própria pergunta. */
export function findQuestions(list: Question[], query: string) {
  const words = wordsOf(query)
  const has = (...texts: (string | undefined)[]) => {
    const key = fold(plain(texts.filter(Boolean).join(' ')))
    return words.every((w) => key.includes(w))
  }
  const found = list.filter((q) => has(q.question, q.scenario, q.assertions?.first, q.assertions?.second, ...q.options, q.explanation))
  const asked = new Set(found.filter((q) => has(q.question)))
  return [...asked, ...found.filter((q) => !asked.has(q))]
}

export function search(query: string): Record<keyof typeof all, Hit[]> {
  const words = wordsOf(query)
  const find = (list: (typeof all)['cards']) => (words.length ? list.filter((x) => words.every((w) => x.key.includes(w))) : [])
  return { videos: find(all.videos), topics: find(all.topics), questions: find(all.questions), cards: find(all.cards) }
}
