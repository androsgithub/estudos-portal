import { describe, expect, it } from 'vitest'
import { findModule } from './content'
import type { Progress } from './progress'
import { planReminders } from './reminders'
import { speechSteps } from './speech'

const NOON = new Date(2027, 0, 10, 12).getTime()
const empty: Progress = { modules: {}, attempts: [], mastery: {}, flashcards: {} }
const settings = { study: '19:00', late: '21:30' }
const iso = new Date(NOON - 60_000).toISOString()
const studied = { 'linux/01-fundamentos/semana/1': { module_key: 'linux/01-fundamentos/semana/1', status: 'done', starred: false, last_score_pct: 90, best_score_pct: 90, attempts_count: 1, updated_at: iso } }
const spoken = Object.fromEntries(speechSteps.map((s) => [s.items[0].id, { card_id: s.items[0].id, module_key: 'eloquencia/fala', stability: 3, difficulty: 5, reps: 1, lapses: 0, state: 'review' as const, due_at: new Date(NOON + 3 * 864e5).toISOString(), last_reviewed_at: iso }]))

describe('avisos', () => {
  it('avisa todo dia por duas semanas, e o segundo aviso só hoje e amanhã', () => {
    const list = planReminders(empty, {}, settings, 0, NOON)
    expect(list.filter((r) => r.at.getHours() === 19)).toHaveLength(14)
    expect(list.filter((r) => r.at.getHours() === 21).map((r) => r.at.getDate())).toEqual([10, 11])
    expect(new Set(list.map((r) => r.id)).size).toBe(list.length)
    expect(Math.max(...list.map((r) => r.id))).toBeLessThan(2 ** 31)
  })
  it('diz o que falta e o tempo', () => {
    expect(planReminders(empty, {}, settings, 0, NOON)[0].body).toMatch(/^“.+” e os exercícios de fala\. Uns \d+ minutos\.$/)
  })
  it('hora que já passou e aviso desligado ficam de fora', () => {
    const night = new Date(2027, 0, 10, 20).getTime()
    expect(planReminders(empty, {}, settings, 0, night)[0].at).toEqual(new Date(2027, 0, 10, 21, 30))
    expect(planReminders(empty, {}, { study: null, late: null }, 0, NOON)).toEqual([])
  })
  it('tarefa feita sai do aviso de hoje; dia todo feito não avisa, mas amanhã sim', () => {
    const half = planReminders({ ...empty, modules: studied }, {}, settings, 0, NOON)[0]
    expect(half.at.getDate()).toBe(10)
    expect(half.body).toBe('Os exercícios de fala. Uns 2 minutos.')
    const all = planReminders({ ...empty, modules: studied, flashcards: spoken }, {}, settings, 0, NOON)
    expect(all[0].at.getDate()).toBe(11)
    // Os cartões da semana feita hoje entram amanhã.
    const cards = Math.min(20, findModule('linux/01-fundamentos')!.weeks[0].cards.length)
    expect(all[0].body).toContain(`${cards} cartões`)
  })
})
