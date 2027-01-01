import { describe, expect, it } from 'vitest'
import { findModule, mixed, moduleOf, modules, subjects, type Module } from './content'
import { tomorrow } from './day'
import { newCard, review, type Grade } from './fsrs'
import type { Progress } from './progress'
import { rightAnswers, startQuiz } from './quiz'
import { drawSpeech, shortName, speechSteps, speechToday } from './speech'
import { dayCards, dayStudy, drawQuestions, rotation, studiedToday, studiedUnits, weekName } from './today'
import { getSettings } from './settings'

const DAY_CARDS = getSettings().cards

const none: Progress = { modules: {}, attempts: [], mastery: {}, flashcards: {} }
const noon = new Date(2027, 0, 1, 12).getTime()
const DAY = 86_400_000
const grade = (p: Progress, key: string, at: number, score = 80): Progress => ({ ...p, modules: { ...p.modules, [key]: { module_key: key, status: '', starred: false, last_score_pct: score, best_score_pct: score, attempts_count: 1, updated_at: new Date(at).toISOString() } } })
const see = (p: Progress, id: string, at: number, g: Grade = 3, key = 'x'): Progress => ({ ...p, flashcards: { ...p.flashcards, [id]: review(p.flashcards[id] ?? newCard(id, key), g, new Date(at)).card } })

describe('o estudo do dia', () => {
  it('todo pré-requisito existe', () => {
    for (const m of modules) for (const key of m.after ?? []) expect(modules.flatMap((x) => [x, ...x.weeks]).some((x) => x.key === key), key).toBe(true)
  })
  it('um dia de cada vez, chega a tudo, sem furar pré-requisito, e não larga nenhum no meio', () => {
    let p = none
    const seen: Module[] = []
    const last = new Map<string, number>()
    const weeks = modules.flatMap((m) => m.weeks)
    for (let d = 0; d < weeks.length; d++) {
      const { module, unit } = dayStudy(p, {})
      for (const key of module.after ?? []) for (const w of weeks.filter((w) => w.key === key || w.key.startsWith(`${key}/`))) expect(seen.map((x) => x.key), `${unit.key} antes de ${w.key}`).toContain(w.key)
      if (last.has(module.key)) expect(d - last.get(module.key)!, unit.key).toBeLessThanOrEqual(5)
      last.set(module.key, d)
      seen.push(unit)
      p = grade(p, unit.key, noon + d * DAY)
    }
    expect(new Set(seen).size).toBe(weeks.length)
    // Com tudo feito, a de nota mais baixa.
    expect(dayStudy(grade(p, weeks[7].key, noon, 30), {}).unit.key).toBe(weeks[7].key)
  })
  it('só três módulos se alternam, mesmo com mais começados, e trocar passa por todos', () => {
    let p = none
    const five = subjects.slice(0, 5).map((s) => s.modules[0])
    five.forEach((m, i) => (p = grade(p, m.weeks[0].key, noon + i * DAY)))
    expect(rotation(p).slice(0, 3)).toEqual(five.slice(2))
    const keys = rotation(p).map((_, i) => dayStudy(p, {}, i).unit.key)
    expect(new Set(keys).size).toBe(keys.length)
    expect(dayStudy(p, {}, keys.length).unit.key).toBe(keys[0])
  })
  it('questões paradas vêm antes, mas refazer as erradas não conta', () => {
    const w = subjects[3].modules[0].weeks[1]
    const stopped = { ...startQuiz(w.questions, 'module'), at: 2 }
    expect(dayStudy(none, { [w.key]: stopped })).toMatchObject({ resume: true, to: `/${w.key}/questoes`, detail: `Você parou na questão 3 de ${w.questions.length}` })
    expect(dayStudy(none, { [w.key]: { ...stopped, mode: 'errors_only' } }).resume).toBe(false)
  })
  it('sabe o que foi estudado hoje', () => {
    const w = modules[0].weeks[0]
    const p = grade(none, w.key, noon)
    expect(studiedToday(p, noon)?.key).toBe(w.key)
    expect(studiedToday(p, tomorrow(noon))).toBeUndefined()
    expect(weekName(w)).not.toMatch(/Semana/)
  })
})

describe('a revisão do dia', () => {
  const m = modules[0]
  const w = m.weeks[0]
  it('os cartões novos esperam o dia seguinte ao das questões', () => {
    const p = grade(none, w.key, noon)
    expect(dayCards([m], p, noon)).toEqual([])
    expect(dayCards([m], p, tomorrow(noon))).toHaveLength(Math.min(DAY_CARDS, w.cards.length))
  })
  it('passa por todas as matérias, para em 20 e conta os já vistos', () => {
    let p = none
    for (const x of modules.slice(0, 12)) p = grade(p, x.weeks[0].key, noon - DAY)
    const first = dayCards(modules, p, noon)
    expect(first).toHaveLength(DAY_CARDS)
    expect(dayCards(modules, p, noon, 10)).toEqual(first.slice(0, 10))
    for (const { card } of first.slice(0, 5)) p = see(p, card.id, noon)
    // O exercício de fala é guardado como cartão, mas não entra na conta.
    p = see(p, 'fala-frases-01', noon)
    expect(dayCards(modules, p, noon)).toHaveLength(DAY_CARDS - 5)
  })
  it('o cartão errado hoje não reabre a revisão de hoje', () => {
    const p = see(none, w.cards[0].id, noon, 1)
    expect(dayCards([m], p, noon + 3_600_000).some((d) => d.card.id === w.cards[0].id)).toBe(false)
    expect(dayCards([m], p, tomorrow(noon))[0].card.id).toBe(w.cards[0].id)
  })
})

describe('exercícios de fala', () => {
  const all = speechSteps.flatMap((s) => s.items)
  it('cada um tem id próprio e o que dizer', () => {
    expect(new Set(all.map((e) => e.id)).size).toBe(all.length)
    for (const e of all) {
      expect(e.id).toMatch(/^fala-/)
      expect(!!e.sounds !== !!e.text, e.id).toBe(true)
      expect(shortName(e).length).toBeGreaterThan(1)
    }
  })
  it('sorteia um de cada tipo, com o que embolou na frente', () => {
    const p = see(none, all[3].id, noon - DAY, 1)
    for (let i = 0; i < 20; i++) {
      const drawn = drawSpeech(p, noon)
      expect(drawn.map((e) => speechSteps.findIndex((s) => s.items.includes(e)))).toEqual([0, 1, 2, 3, 4])
      expect(drawn[0].id).toBe(all[3].id)
    }
  })
  it('sair no meio guarda o que falta, e o dia fecha com um de cada tipo', () => {
    let p = none
    for (const [i, e] of drawSpeech(p, noon).entries()) {
      expect(speechToday(p, noon)).toMatchObject({ done: false, left: 5 - i })
      expect(drawSpeech(p, noon)).toHaveLength(5 - i)
      p = see(p, e.id, noon, i ? 3 : 1)
    }
    expect(speechToday(p, noon)).toEqual({ done: true, left: 0, total: 5, clean: 4 })
    expect(speechToday(p, tomorrow(noon)).done).toBe(false)
    expect(drawSpeech(p, noon)).toHaveLength(5)
  })
})

describe('questões sorteadas', () => {
  it('só do que foi estudado, com as erradas dentro e sem repetir', () => {
    const [a, b] = [modules[0].weeks[0], modules[5].weeks[1]]
    const p = grade(grade(none, a.key, noon), b.key, noon)
    const wrong = b.questions.slice(0, 3)
    p.mastery = Object.fromEntries(wrong.map((q) => [q.id, { question_id: q.id, module_key: '', wrong_streak: 1, times_answered: 1, times_wrong: 1, needs_review: true, last_answered_at: '' }]))
    expect(studiedUnits(modules, p).map((u) => u.key).sort()).toEqual([a.key, b.key].sort())
    const drawn = drawQuestions(studiedUnits(modules, p), p)
    expect(new Set(drawn).size).toBe(Math.min(10, a.questions.length + b.questions.length))
    for (const q of wrong) expect(drawn).toContain(q)
  })
  it('toda questão sabe de que módulo é', () => {
    for (const q of mixed.questions) {
      expect(findModule(moduleOf(q.id)!.key)!.questions).toContain(q)
      expect(rightAnswers(q).length).toBeGreaterThan(0)
    }
  })
})
