import { readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { modules, passage, seconds, subjects, type Question, type Visual } from './content'
import { intervalText, newCard, review } from './fsrs'
import { merge, pending, TWO_DEVICES } from './merge'
import type { Attempt, Note, Progress } from './progress'
import { isRight, rightAnswers, startQuiz, toggle } from './quiz'
import { blocks, inline, plain } from './text'
import { search } from './search'
import { oldLink } from './oldLinks'
import { PRESETS } from '../ui/presets'

const questions = modules.flatMap((m) => m.questions)
const cards = modules.flatMap((m) => m.cards)

describe('conteúdo', () => {
  it('tem as 65 questões e os 97 cartões, sem id repetido', () => {
    expect([questions.length, cards.length]).toEqual([65, 97])
    expect(new Set([...questions, ...cards].map((x) => x.id)).size).toBe(162)
  })
  it('toda questão tem gabarito dentro das alternativas', () => {
    for (const q of questions) {
      expect(rightAnswers(q).length, q.id).toBeGreaterThan(0)
      for (const i of rightAnswers(q)) expect(q.options[i], q.id).toBeTruthy()
    }
  })
  it('toda imagem existe e todo desenho tem versão nova', () => {
    const files = new Set(readdirSync('public/assets/ihc').map((f) => `./assets/ihc/${f}`))
    const visuals = [...questions.flatMap((q) => [q.visual, q.explanationVisual]), ...cards.map((c) => c.visual)].filter((v): v is Visual => !!v)
    expect(visuals.length).toBe(38)
    for (const v of visuals) {
      if (v.type === 'image') expect(files.has(v.src), v.src).toBe(true)
      if (v.type === 'svg') expect(PRESETS[v.preset], v.preset).toBeTruthy()
    }
  })
  it('nenhuma marcação sobra no texto', () => {
    const texts = [
      ...questions.flatMap((q) => [q.question, q.explanation, q.scenario ?? '', q.assertions?.first ?? '', q.assertions?.second ?? '', ...q.options]),
      ...cards.flatMap((c) => [c.front, c.back]),
    ]
    for (const t of texts)
      for (const b of blocks(t))
        for (const item of b.items) {
          const shown = item.filter((x) => x.kind !== 'code').map((x) => x.text).join('')
          expect(shown.replaceAll('R$', ''), t).not.toMatch(/\*\*|\$|\\[a-z]|==|`/)
        }
  })
})

describe('aulas, resumo e exemplos', () => {
  it('toda questão e todo cartão diz de onde veio, ou que não está nas aulas', () => {
    for (const m of modules) expect(Object.keys(m.sources).sort(), m.key).toEqual([...m.questions, ...m.cards].map((x) => x.id).sort())
    for (const m of modules) for (const id of Object.keys(m.extras ?? {})) expect(m.sources[id]?.length, id).toBeGreaterThan(0)
    // Conferidos um a um nas 21 aulas: nenhuma trata destes pontos.
    expect(modules.flatMap((m) => Object.keys(m.sources).filter((id) => !m.sources[id].length))).toEqual(['ihc-m1-q08', 'ihc-m1-fc13', 'ihc-m1-fc17', 'ihc-m3-fc10', 'ihc-m4-q07'])
  })
  it('todo trecho citado tem nome e cabe na duração da aula', () => {
    for (const m of modules) {
      for (const r of Object.values(m.sources).flat()) expect(passage(m, r).name, r).toBeTruthy()
      const cited = [...Object.values(m.sources).flat(), ...m.topics.flatMap((t) => [t.from, ...t.examples.flatMap((e) => e.from ?? [])]), ...m.readings.flatMap((r) => r.parts.map((p) => p.from))]
      for (const r of cited) expect(seconds(passage(m, r).at), r).toBeLessThan(seconds(passage(m, r).lesson.length))
    }
  })
  it('todo assunto tem texto essencial e ao menos 4 exemplos, e as aulas têm um módulo só', () => {
    for (const m of modules)
      for (const t of m.topics) {
        expect(plain(t.text).length, t.title).toBeLessThan(260)
        expect(t.examples.length, t.title).toBeGreaterThanOrEqual(4)
      }
    expect(modules.flatMap((m) => m.lessons)).toEqual(subjects[0].course.lessons.map((l) => l.n))
  })
})

describe('texto', () => {
  it('não confunde dinheiro com fórmula', () => {
    expect(inline('de R$ 10,00 até R$ 20,00')).toEqual([{ kind: 'text', text: 'de R$ 10,00 até R$ 20,00' }])
    expect(plain('$MT = a + b \\log_2\\left(1 + \\frac{D}{W}\\right)$')).toBe('MT = a + b log₂(1 + D/W)')
  })
})

describe('questões', () => {
  const multi = questions.find((q) => q.answerIndices) as Question
  const single = questions.find((q) => !q.answerIndices) as Question
  it('uma certa troca, várias certas somam, e clicar de novo desmarca', () => {
    expect(toggle(single, [0], 2)).toEqual([2])
    expect(toggle(single, [2], 2)).toEqual([])
    expect(toggle(multi, [2], 0)).toEqual([0, 2])
  })
  it('várias certas só vale com todas e só elas', () => {
    const right = rightAnswers(multi)
    expect(isRight(multi, [...right].reverse())).toBe(true)
    expect(isRight(multi, right.slice(1))).toBe(false)
    expect(isRight(multi, multi.options.map((_, i) => i))).toBe(false)
    expect(isRight(single, [])).toBe(false)
  })
  it('asserção mantém a ordem das alternativas; as outras continuam completas', () => {
    const s = startQuiz(questions, 'module')
    for (const q of questions) {
      const natural = q.options.map((_, i) => i)
      if (q.keepOptionOrder) expect(s.order[q.id]).toEqual(natural)
      expect([...s.order[q.id]].sort()).toEqual(natural)
    }
  })
})

describe('cartões', () => {
  const now = new Date('2026-12-25T12:00:00Z')
  const minutes = (c = newCard('c', 'm')) => ([1, 2, 3, 4] as const).map((g) => intervalText(review(c, g, now).minutes))
  it('usa os prazos do portal antigo', () => {
    expect(minutes()).toEqual(['10 min', '12 horas', '2 dias', '5 dias'])
    const seen = review(newCard('c', 'm'), 3, now).card
    expect(seen).toMatchObject({ reps: 1, stability: 2.5, state: 'review', due_at: '2026-12-27T12:00:00.000Z' })
    // dificuldade 5 → fator (11-5)*0,32+1,15 = 3,07 → 7,675 dias
    expect(review(seen, 3, now).card.stability).toBeCloseTo(7.675)
  })
})

describe('sincronização', () => {
  const empty: Progress = { modules: {}, attempts: [], mastery: {}, flashcards: {}, notes: {} }
  const cloudEmpty = { modules: [], attempts: [], mastery: [], flashcards: [], notes: [] }
  const card = (at: string, reps: number) => ({ ...newCard('c', 'm'), reps, last_reviewed_at: at })
  const attempt = (created_at: string, synced: boolean): Attempt => ({ quiz_key: 'm', mode: 'module', total_questions: 1, correct_count: 1, score_pct: 100, duration_sec: 1, answers_json: [], created_at, synced })

  it('vale o mais recente, venha de onde vier', () => {
    const p = { ...empty, flashcards: { c: card('2026-12-20T10:00:00Z', 5) } }
    const cloud = { ...cloudEmpty, flashcards: [card('2026-12-21T10:00:00+00:00', 1)] }
    expect(merge(p, cloud).flashcards.c.reps).toBe(1)
    expect(pending(merge(p, cloud), cloud).flashcards).toEqual([])
    const old = { ...cloudEmpty, flashcards: [card('2026-12-01T10:00:00+00:00', 9)] }
    expect(pending(merge(p, old), old).flashcards[0].reps).toBe(5)
  })
  it('não duplica tentativa por causa do formato da data', () => {
    const p = { ...empty, attempts: [attempt('2026-12-20T10:00:00.000Z', false), attempt('2026-12-20T10:00:00.000Z', true)] }
    const cloud = { ...cloudEmpty, attempts: [attempt('2026-12-20T10:00:00+00:00', false)] }
    expect(merge(p, cloud).attempts).toHaveLength(1)
    expect(pending(merge(p, cloud), cloud).attempts).toEqual([])
  })
  it('nota escrita em dois aparelhos guarda os dois textos', () => {
    const note = (body: string, updated_at: string, base?: string): Note => ({ note_key: 'm', body, updated_at, base })
    const [d1, d2, d3] = ['2026-12-20T10:00:00.000Z', '2026-12-21T10:00:00+00:00', '2026-12-22T10:00:00.000Z']
    const run = (local: Note, row: Note) => merge({ ...empty, notes: { m: local } }, { ...cloudEmpty, notes: [row] }).notes.m
    // Só um lado mudou: vale ele.
    expect(run(note('a', d1, d1), note('b', d2)).body).toBe('b')
    expect(run(note('a2', d3, d2), note('a', d2)).body).toBe('a2')
    // Os dois mudaram: nada se perde, e o resultado sobe para a nuvem.
    const both = run(note('daqui', d3, d1), note('de lá', d2))
    expect(both.body).toBe(`daqui\n\n${TWO_DEVICES}\n\nde lá`)
    const cloud = { ...cloudEmpty, notes: [note('de lá', d2)] }
    expect(pending({ ...empty, notes: { m: both } }, cloud).notes[0]).not.toHaveProperty('base')
    // Sincronizar de novo não repete o texto.
    const again = { ...cloudEmpty, notes: [note(both.body, both.updated_at)] }
    expect(run(both, again.notes[0]).body).toBe(both.body)
  })
})

describe('busca e links antigos', () => {
  it('ignora acento e maiúscula', () => {
    expect(search('HEURISTICA').cards.length).toBeGreaterThan(0)
    expect(search('fitts').questions.length).toBeGreaterThan(0)
    expect(search('conceitual').topics[0].path).toMatch(/^\/resumo\?assunto=\d+$/)
    expect(search('  ').cards).toEqual([])
  })
  it('leva o link dos cadernos à tela certa', () => {
    expect(oldLink('#module=ihc/01-fundamentos&tab=quiz')).toBe('#/ihc/01-fundamentos/questoes')
    expect(oldLink('#module=ihc/02-hcd&tab=flashcards')).toBe('#/ihc/02-hcd/cartoes')
    expect(oldLink('#module=ihc/02-hcd&tab=list')).toBe('#/ihc/02-hcd')
    expect(oldLink('#view=mixed')).toBe('#/')
    expect(oldLink('#/ihc')).toBeNull()
  })
})
