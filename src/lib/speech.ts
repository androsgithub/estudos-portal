import bank from '../../data/eloquencia/fala/exercicios.json'
import { today } from './day'
import { isDue } from './fsrs'
import { gradeCard, type Progress } from './progress'
import { shuffle } from './quiz'

/** Um exercício de fala: uma tabela de sons com as cinco vogais, ou um texto. */
export interface Exercise {
  id: string
  say: string
  sounds?: string[]
  text?: string
  /** Falar por este tempo, com contagem na tela. */
  seconds?: number
}

export const VOWELS = ['a', 'e', 'i', 'o', 'u']
export const speechSteps: { name: string; items: Exercise[] }[] = bank.steps
/** O nome curto, para a lista do que embolou: "vr, zr, jr". */
export const shortName = (e: Exercise) => e.sounds?.join(', ') ?? e.text!

/**
 * Cada exercício é guardado como um cartão: "Embolou" vale Errei, "Saiu limpo" vale Bom.
 * Assim o prazo, a ida para a conta e a junção entre aparelhos já vêm prontos.
 */
const KEY = 'eloquencia/fala'
export const isSpeech = (cardId: string) => cardId.startsWith('fala-')
export const answerSpeech = (id: string, clean: boolean) => gradeCard(id, KEY, clean ? 3 : 1)

const doneToday = (p: Progress, id: string, now: number) => today(p.flashcards[id]?.last_reviewed_at, now)
const stumbled = (p: Progress, id: string) => !!p.flashcards[id] && p.flashcards[id].state !== 'review'

/** O que embolou vem antes; depois, o que nunca saiu ou já venceu; por último, o que saiu limpo há pouco. */
const order = (p: Progress, e: Exercise, now: number) => (stumbled(p, e.id) ? 0 : isDue(p.flashcards[e.id], now) ? 1 : 2)

/** Um exercício de cada tipo, do mais curto ao mais longo. Se a pessoa saiu no meio hoje, só os tipos que faltam. */
export function drawSpeech(p: Progress, now = Date.now()): Exercise[] {
  const left = speechSteps.filter((s) => !s.items.some((e) => doneToday(p, e.id, now)))
  return (left.length ? left : speechSteps).map(({ items }) => shuffle(items).sort((a, b) => order(p, a, now) - order(p, b, now))[0])
}

/** O que foi feito hoje. `done`: pelo menos um de cada tipo. */
export function speechToday(p: Progress, now = Date.now()) {
  const made = speechSteps.map((s) => s.items.filter((e) => doneToday(p, e.id, now)))
  const all = made.flat()
  return { done: made.every((x) => x.length), left: made.filter((x) => !x.length).length, total: all.length, clean: all.filter((e) => !stumbled(p, e.id)).length }
}
