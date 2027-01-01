import { readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { modules, passage, seconds, subjects, type Module, type Question, type Visual } from './content'
import { intervalText, newCard, review } from './fsrs'
import { publicDoc } from './cloud'
import type { DocNode } from './doc'
import { merge, pending } from './merge'
import { nextModule } from './next'
import { addOld, citing, findNotes, mergeNotes, OTHER_DEVICE, pendingNotes, refTarget, saveNotes, type Note } from './notes'
import { dueCards, type Attempt, type Progress } from './progress'
import { isRight, rightAnswers, startQuiz, toggle } from './quiz'
import { blocks, inline, plain } from './text'
import { findQuestions, search } from './search'
import { days, mostCommon, passed, session, type Tally } from './training'
import { oldLink } from './oldLinks'
import type { Drawings } from '../drawings/kit'
import { paint } from './paint'
import { PRESETS } from '../ui/presets'
import { TOPIC_ICONS } from '../ui/topicIcons'

const questions = modules.flatMap((m) => m.questions)
const cards = modules.flatMap((m) => m.cards)

describe('conteúdo', () => {
  it('nenhum id se repete, e nenhum dos primeiros sumiu: o progresso está preso a eles', () => {
    const ids = new Set([...questions, ...cards].map((x) => x.id))
    expect(ids.size).toBe(questions.length + cards.length)
    const first = { 'ihc-m1': [13, 18], 'ihc-m2': [13, 19], 'ihc-m3': [13, 18], 'ihc-m4': [13, 20], 'ihc-m5': [13, 22], 'linux-m1': [9, 12], 'docker-m1': [12, 14] }
    for (const [m, [q, c]] of Object.entries(first)) {
      const all = [...Array.from({ length: q }, (_, i) => `q${i + 1}`), ...Array.from({ length: c }, (_, i) => `fc${i + 1}`)]
      expect(all.map((x) => `${m}-${x.replace(/\d+/, (n) => n.padStart(2, '0'))}`).filter((id) => !ids.has(id))).toEqual([])
    }
  })
  it('toda questão tem gabarito dentro das alternativas', () => {
    for (const q of questions) {
      expect(rightAnswers(q).length, q.id).toBeGreaterThan(0)
      for (const i of rightAnswers(q)) expect(q.options[i], q.id).toBeTruthy()
    }
  })
  it('toda questão tem fonte, com nome, autor e endereço seguro', () => {
    for (const { id, reference: r } of questions) if (r) expect([r.title, r.by, /^https:\/\/\S+$/.test(r.url)], id).toEqual([expect.stringMatching(/\S/), expect.stringMatching(/\S/), true])
    // A única página achada para esta diz outra coisa.
    expect(questions.filter((q) => !q.reference).map((q) => q.id)).toEqual(['eloquencia-m2-q08'])
  })
  it('toda imagem existe e todo desenho tem versão nova', () => {
    const files = new Set(readdirSync('public/assets/ihc').map((f) => `./assets/ihc/${f}`))
    const visuals = [...questions.flatMap((q) => [q.visual, q.explanationVisual]), ...cards.map((c) => c.visual)].filter((v): v is Visual => !!v)
    expect(visuals.length).toBeGreaterThan(0)
    for (const v of visuals) {
      if (v.type === 'image') expect(files.has(v.src), v.src).toBe(true)
      if (v.type === 'svg') expect(PRESETS[v.preset], v.preset).toBeTruthy()
    }
  })
  it('a cor do módulo é o fundo da capa, para a cena não ter borda', () => {
    for (const m of modules) expect(readFileSync(m.cover.replace('./', 'public/'), 'utf8'), m.key).toContain(`<rect width="360" height="640" fill="${m.color}"/>`)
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
    // Conferidos um a um nas aulas e nos vídeos: nenhum trata destes pontos.
    const outside: Record<string, string> = {
      'ihc-m1': 'q08 fc13 fc17',
      'ihc-m3': 'fc10',
      'ihc-m4': 'q07',
      'ihc-m6': 'q47 q53 fc06 fc18 fc56 fc57',
      'linux-m1': 'q01 q02 q04 q05 q07 q08 fc01 fc02 fc03 fc04 fc05 fc06 fc08 fc12 q16 fc21 q18 q19 q20 q22 q23 q25 fc27 fc30 fc31 fc32 q33 fc36 q39 q40 q41 q42 fc52 fc53 q46 q47 q50 fc64 q58',
      'linux-m2': 'q06 q08 fc06 fc08 fc09 fc10 q11 q15 q16 fc16 fc19 fc20 q22 q23 fc24 fc26 fc28 fc29 fc30 q28 q29 q31 q32 fc38 fc39 fc40 q34 q38 q39 q40 fc43 fc44 fc48 fc49 q47 fc52 fc54 fc55 fc60',
      'ctl-m1': 'fc19 q17 fc21 fc22',
      'ctl-m2': 'fc10 fc30',
      'ctl-m3': 'fc05',
      'ctl-m4': 'fc26',
      'ctl-m5': 'fc26',
      'mat-m0': 'fc23 fc24 fc33 fc40',
      'mat-m1': 'q17 q18 fc02 fc21 fc22 fc23 fc24 fc25',
      'mat-m2': 'q03 q05 q07 q15 q16 fc07 fc08 fc09 fc10 fc17 fc19 fc20',
      'mat-m3': 'q02 q03 q04 fc05 fc06 fc07 q27 q31 fc38 fc39',
      'fis-m2': 'q02 fc01 fc02 fc05 fc09 fc27 fc40',
    }
    const known = Object.entries(outside).flatMap(([m, ids]) => ids.split(' ').map((id) => `${m}-${id}`))
    // Nos módulos de aula escrita, a aula está no cofre e nenhum item aponta para vídeo ou página.
    const written = modules.filter((m) => !Object.values(m.sources).some((r) => r.length)).map((m) => m.key.split('/')[0])
    expect([...new Set(written)]).toEqual(['csharp', 'banco-de-dados', 'padroes-de-codigo', 'testes', 'seguranca'].filter((id) => subjects.some((x) => x.id === id)))
    expect(modules.filter((m) => !written.includes(m.key.split('/')[0])).flatMap((m) => Object.keys(m.sources).filter((id) => !m.sources[id].length)).sort()).toEqual(known.sort())
  })
  it('toda leitura tem um tipo que o site sabe mostrar', () => {
    for (const m of modules) for (const b of m.shelf?.books ?? []) if (b.kind) expect(['livro', 'pdf', 'artigo', 'documentação'], b.title).toContain(b.kind)
  })
  it('todo trecho citado tem nome e cabe na duração da aula', () => {
    for (const m of modules) {
      for (const r of Object.values(m.sources).flat()) expect(passage(m, r).name, r).toBeTruthy()
      const cited = [...Object.values(m.sources).flat(), ...m.topics.flatMap((t) => [...(t.from ? [t.from] : []), ...t.examples.flatMap((e) => e.from ?? [])]), ...m.readings.flatMap((r) => r.parts.map((p) => p.from))]
      for (const r of cited) expect(seconds(passage(m, r).at), r).toBeLessThan(seconds(passage(m, r).lesson.length))
    }
  })
  it('todo assunto tem texto essencial e ao menos 4 exemplos, e as aulas têm um módulo só', () => {
    for (const m of modules)
      for (const t of m.topics) {
        expect(plain(t.text).length, t.title).toBeLessThan(260)
        if (m.lessons.length) expect(t.from && t.examples.length, t.title).toBeGreaterThanOrEqual(4)
      }
    expect(modules.flatMap((m) => m.topics).filter((t) => !TOPIC_ICONS[t.icon])).toEqual([])
    expect(modules.flatMap((m) => m.lessons)).toEqual(subjects.filter((s) => s.modules.some((m) => m.lessons.length)).flatMap((s) => s.course?.lessons.map((l) => l.n) ?? []))
  })
})

describe('semanas', () => {
  const weekly = modules.filter((m) => m.weeks.length)
  it('tudo tem semana, e toda semana tem assunto', () => {
    for (const m of weekly) {
      const inWeeks = (list: { week?: number }[]) => list.filter((x) => !x.week || !m.weeks[x.week - 1])
      expect([...inWeeks(m.topics), ...inWeeks(m.questions), ...inWeeks(m.cards), ...inWeeks(m.videos)], m.key).toEqual([])
      for (const w of m.weeks) expect(w.topics.length, w.key).toBeGreaterThan(0)
      m.weeks.forEach((w, i) => expect(w.title).toMatch(new RegExp(`^Semana ${i + 1}: \\S`)))
    }
  })
  it('no treino em voz alta, a semana é a parte de mesmo número', () => {
    for (const m of weekly) if (m.training) expect(m.weeks.map((w) => w.title)).toEqual(m.training.parts.slice(1).map((p) => p.title))
  })
  it('a origem de um item da semana é a mesma do módulo', () => {
    for (const m of weekly) for (const w of m.weeks) for (const x of [...w.questions, ...w.cards]) for (const r of m.sources[x.id]) expect(passage(w, r)).toEqual(passage(m, r))
  })
  it('cartão novo só entra na revisão do módulo depois que a semana começa; na semana, entra sempre', () => {
    const m = weekly[0]
    const [w] = m.weeks
    const none: Progress = { modules: {}, attempts: [], mastery: {}, flashcards: {} }
    const ids = (mods: typeof modules, p: Progress) => dueCards(mods, p).map((d) => d.card.id).sort()
    const own = w.cards.map((c) => c.id).sort()
    expect(ids([m], none)).toEqual([])
    expect(ids([w], none)).toEqual(own)
    expect(ids([m], { ...none, flashcards: { [own[0]]: newCard(own[0], m.key) } })).toEqual(own)
    expect(ids([m], { ...none, modules: { [w.key]: { module_key: w.key, status: '', starred: false, last_score_pct: 50, best_score_pct: 50, attempts_count: 1, updated_at: '' } } })).toEqual(own)
  })
})

describe('desenhos dos exemplos', () => {
  const files = import.meta.glob<Drawings>('../drawings/*/*.tsx', { import: 'default', eager: true })
  it('todo exemplo tem desenho com descrição, e nenhum desenho sobra', () => {
    for (const m of modules) {
      const drawings = files[`../drawings/${m.key}.tsx`] ?? {}
      expect(Object.keys(drawings).sort(), m.key).toEqual(m.topics.flatMap((t) => t.examples.map((e) => e.title)).sort())
      for (const [title, d] of Object.entries(drawings)) expect(d.alt.length, title).toBeGreaterThan(10)
    }
  })
})

describe('código dos exemplos', () => {
  const coded = modules.flatMap((m) => m.topics.flatMap((t) => t.examples.flatMap((e) => (e.code ? [{ at: `${m.key}: ${e.title}`, ...e.code }] : []))))
  it('é curto o bastante para ler na página, e a saída nunca é vazia', () => {
    for (const { at, text, out } of coded) {
      expect(text.trim(), at).toBe(text)
      expect(Math.max(...text.split('\n').map((l) => l.length)), at).toBeLessThanOrEqual(62)
      expect(text.split('\n').length, at).toBeLessThanOrEqual(34)
      if (out !== undefined) expect(out.trim(), at).not.toBe('')
    }
  })
  it('a pintura não perde nem troca letra', () => {
    for (const { at, text, lang } of coded) expect(paint(text, lang).map((x) => x.text).join(''), at).toBe(text)
    expect(paint('Diga($"a: {F(", ", x)}"); // fim', 'csharp').filter((x) => x.kind).map((x) => x.text)).toEqual(['$"a: {F(", ", x)}"', '// fim'])
  })
})

describe('vídeos e livros', () => {
  const shelves = modules.flatMap((m) => m.shelf ?? [])
  it('todo vídeo abre dentro da duração, e toda página de livro tem imagem e frases', () => {
    expect(shelves.length).toBeGreaterThan(0)
    for (const { videos, books } of shelves) {
      for (const v of videos) {
        expect(v.youtube, v.title).toMatch(/^[\w-]{11}$/)
        expect(seconds(v.at ?? '0:00'), v.title).toBeLessThan(seconds(v.length))
      }
      for (const b of books) {
        expect(b.url, b.title).toMatch(/^https:/)
        for (const p of b.pages ?? []) {
          expect(readFileSync(`public/${p.image}`).length, p.name).toBeGreaterThan(0)
          expect(p.lines.filter((l) => l.toLowerCase().includes(p.name)), p.name).toHaveLength(30)
        }
      }
    }
  })
})

describe('treino em voz alta', () => {
  const trainings = modules.flatMap((m) => m.training ?? [])
  it('toda parte vira um treino completo, sem tarefa repetida', () => {
    expect(trainings.length).toBeGreaterThan(0)
    for (const t of trainings)
      for (const p of t.parts) {
        const steps = session(t, p)
        expect(steps.every((s) => s.label && s.text), p.title).toBe(true)
        if (p.phrases) expect(steps[0].label, p.title).toBe(p.say)
        expect(new Set(steps.map((s) => s.label + s.text)).size, p.title).toBe(steps.length)
        expect([steps.length, steps.filter((s) => s.answer).length, steps.filter((s) => s.record).length], p.title).toEqual(p.talks ? [4, 0, 2] : [11, 5, 2])
        // Só se conta o que já foi gravado, e nenhuma gravação apaga outra do mesmo treino.
        const recorded = steps.flatMap((s) => s.record?.audio ?? [])
        expect(new Set(recorded).size).toBe(recorded.length)
        steps.forEach((s, i) => s.count && expect(steps.slice(0, i).some((x) => x.record?.audio === s.count!.audio), p.title).toBe(true))
      }
  })
  it('refazer o diagnóstico não apaga as gravações do primeiro', () => {
    for (const t of trainings) {
      const audios = (again: boolean) => session(t, t.parts[0], again).flatMap((s) => s.record?.audio ?? [])
      expect(audios(true).filter((a) => audios(false).includes(a))).toEqual([])
    }
  })
  const tally = (day: number, counts: Record<number, number>, seconds = 60, part = 1): Tally => ({ at: new Date(2026, 11, day, 23, 30).toISOString(), part, seconds, counts })
  it('junta as contagens do dia e compara por minuto', () => {
    expect(days([tally(2, { 0: 1 }), tally(1, { 0: 6, 1: 2 }, 120, 0), tally(1, { 0: 2, 1: 0 }, 120, 0)], 0)).toEqual([
      { day: '2026-12-01', count: 8, rate: 2 },
      { day: '2026-12-02', count: 1, rate: 1 },
    ])
    expect(days([tally(1, { 0: 6, 1: 2 })])[0].count).toBe(8)
  })
  it('só passa de semana com dois dias bons, em gravação quase inteira', () => {
    const week = { minutes: 1 }
    expect(passed([tally(1, { 0: 1 }), tally(1, { 0: 0 })], 1, week)).toBe(false)
    expect(passed([tally(1, { 0: 1 }), tally(3, { 0: 0 })], 1, week)).toBe(true)
    expect(passed([tally(1, { 0: 0 }), tally(2, { 0: 2 })], 1, week)).toBe(false)
    expect(passed([tally(1, { 0: 0 }), tally(2, { 0: 0 }, 10)], 1, week)).toBe(false)
    expect(passed([tally(1, { 0: 0 }), tally(2, { 0: 0 })], 2, week)).toBe(false)
  })
  it('a semana pode aceitar mais desvios, porque ninguém fala sem nenhum', () => {
    const list = [tally(1, { 0: 3 }), tally(2, { 0: 2 })]
    expect(passed(list, 1, { minutes: 1, limit: 3 })).toBe(true)
    expect(passed(list, 1, { minutes: 1, limit: 2 })).toBe(false)
  })
  it('todo tipo de desvio tem uma semana só dele', () => {
    for (const t of trainings) expect(t.parts.flatMap((p) => p.kind ?? []).sort()).toEqual(t.kinds.map((_, i) => i))
  })
  it('o diagnóstico aponta o desvio que mais apareceu', () => {
    const { kinds } = trainings[0]
    expect(mostCommon([tally(1, { 0: 2, 1: 0, 2: 3 }), tally(1, { 0: 1, 1: 0, 2: 4 })], kinds)).toEqual({ kind: 2, count: 7 })
    expect(mostCommon([tally(1, { 0: 0, 1: 0, 2: 0 })], kinds)).toBeUndefined()
  })
  it('toda frase tem o que conferir, sem o desvio que ela treina', () => {
    for (const [said, answer] of trainings.flatMap((t) => t.parts.flatMap((p) => p.phrases ?? []))) {
      expect(answer, said).toBeTruthy()
      expect(answer).not.toBe(said)
      expect(answer).not.toMatch(/nóis|a gente \w+mos\b|\btipo\b|\bné\b/i)
    }
  })
})

describe('texto', () => {
  it('lê fração, expoente e índice', () => {
    expect(inline('$\\frac{1}{s^2 + 5s + 4}$')[0].math).toEqual([{ over: ['1'], under: ['s', { up: ['2'] }, ' + 5s + 4'] }])
    expect(plain('$G(s) = \\frac{K}{s + 2}$, $e^{-3t}$ e $ω_n$')).toBe('G(s) = K/(s + 2), e^(-3t) e ω_n')
  })
  it('não confunde dinheiro com fórmula', () => {
    expect(inline('de R$ 10,00 até R$ 20,00')).toEqual([{ kind: 'text', text: 'de R$ 10,00 até R$ 20,00' }])
    expect(plain('$MT = a + b \\log_2\\left(1 + \\frac{D}{W}\\right)$')).toBe('MT = a + b log₂(1 + D/W)')
  })
})

describe('destaque do início', () => {
  // Sem as semanas, cada módulo vale por inteiro.
  const mods: Module[] = subjects[0].modules.map((m) => ({ ...m, weeks: [] }))
  const both = (i: number) => `${mods[i].questions.length} questões e ${mods[i].cards.length} cartões`
  const none: Progress = { modules: {}, attempts: [], mastery: {}, flashcards: {} }
  const graded = (scores: number[]): Progress => ({ ...none, modules: Object.fromEntries(scores.map((s, i) => [mods[i].key, { module_key: mods[i].key, status: '', starred: false, last_score_pct: s, best_score_pct: s, attempts_count: 1, updated_at: '' }])) })
  const pick = (p: Progress, quizzes = {}) => {
    const { module, detail, resume } = nextModule(mods, p, quizzes, () => 0)
    return [mods.indexOf(module), detail, resume]
  }
  it('sem nada feito, o primeiro; depois, o primeiro sem nota', () => {
    expect(pick(none)).toEqual([0, both(0), false])
    expect(pick(graded([90, 40]))).toEqual([2, both(2), false])
  })
  it('questões paradas vêm antes de tudo, e valem as mais recentes', () => {
    const at = (i: number, startedAt: number) => ({ [mods[i].key]: { ...startQuiz(mods[i].questions, 'module'), at: 3, startedAt } })
    expect(pick(graded([90]), { ...at(1, 10), ...at(3, 20) })).toEqual([3, `Você parou na questão 4 de ${mods[3].questions.length}`, true])
  })
  it('com todos feitos, o de nota mais baixa', () => {
    expect(pick(graded(mods.map((_, i) => [90, 40, 69.2, 100][i] ?? 80)))).toEqual([1, 'Sua nota mais baixa: 4', false])
  })
  it('com semanas, vai de uma em uma e volta para onde parou', () => {
    const m = subjects.flatMap((s) => s.modules).find((x) => x.weeks.length > 1 && !x.training && x.weeks.every((w) => w.questions.length))!
    const next = (scores: number[], quizzes = {}) => {
      const p = { ...none, modules: Object.fromEntries(scores.map((s, i) => [m.weeks[i].key, { module_key: m.weeks[i].key, status: '', starred: false, last_score_pct: s, best_score_pct: s, attempts_count: 1, updated_at: '' }])) }
      const { detail, resume, to } = nextModule([m], p, quizzes, () => 0)
      return [detail, resume, to]
    }
    expect(next([])).toEqual([m.weeks[0].title, false, `/${m.key}/semana/1`])
    expect(next([80])).toEqual([m.weeks[1].title, false, `/${m.key}/semana/2`])
    expect(next(m.weeks.map((_, i) => (i === 1 ? 40 : 90)))).toEqual(['Sua nota mais baixa: 4, na semana 2', false, `/${m.key}/semana/2`])
    const w = m.weeks[1]
    expect(next([], { [w.key]: { ...startQuiz(w.questions, 'module'), at: 2 } })).toEqual([`Você parou na questão 3 de ${w.questions.length}`, true, `/${w.key}/questoes`])
  })
  it('em matéria de treino, diz a parte da vez', () => {
    expect(nextModule(subjects[1].modules, none, {}, () => 1).detail).toBe('Semana 1: concordância')
  })
  it('em matéria só com trilha, diz quantas etapas ela tem', () => {
    expect(nextModule(subjects[2].modules.map((m) => ({ ...m, weeks: [], questions: [] })), none, {}, () => 0).detail).toBe(`Trilha de ${subjects[2].modules[0].topics.length} etapas`)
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
  const empty: Progress = { modules: {}, attempts: [], mastery: {}, flashcards: {} }
  const cloudEmpty = { modules: [], attempts: [], mastery: [], flashcards: [] }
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
})

describe('notas', () => {
  const [d1, d2, d3] = ['2026-12-20T10:00:00.000Z', '2026-12-21T10:00:00+00:00', '2026-12-22T10:00:00.000Z']
  const doc = (...content: DocNode[]): DocNode => ({ type: 'doc', content: [{ type: 'paragraph', content }] })
  const text = (t: string, bold = false): DocNode => ({ type: 'text', text: t, ...(bold && { marks: [{ type: 'bold' }] }) })
  const ref = (to: string, label: string): DocNode => ({ type: 'ref', attrs: { to, label } })
  const note = (body: string, updated_at: string, more: Partial<Note> = {}): Note => ({ id: 'a', title: 'Fitts', module_key: null, doc: doc(text(body)), created_at: d1, updated_at, deleted: false, ...more })
  const run = (local: Note, row: Note) => Object.values(mergeNotes({ a: local }, [row]))

  it('só um aparelho mudou: vale ele', () => {
    expect(run(note('x', d1, { base: d1 }), note('y', d2))).toMatchObject([{ doc: doc(text('y')), base: d2 }])
    expect(run(note('x2', d3, { base: d2 }), note('x', d2))).toMatchObject([{ doc: doc(text('x2')) }])
  })
  it('os dois mudaram: ficam as duas, e sincronizar de novo não cria outra', () => {
    const row = note('de lá', d2)
    const both = mergeNotes({ a: note('daqui', d3, { base: d1 }) }, [row])
    expect(Object.values(both).map((n) => n.title).sort()).toEqual(['Fitts', 'Fitts' + OTHER_DEVICE])
    const up = pendingNotes(both, [row])
    expect(up).toHaveLength(2)
    expect(up[0]).not.toHaveProperty('base')
    expect(Object.keys(mergeNotes(both, up))).toHaveLength(2)
    expect(pendingNotes(mergeNotes(both, up), up)).toEqual([])
  })
  it('percebe quando só o negrito mudou, e não quando só mudou a ordem dos campos', () => {
    expect(run(note('x', d3, { base: d1, doc: doc(text('x', true)) }), note('x', d2))).toHaveLength(2)
    expect(run(note('x', d3, { base: d1 }), note('x', d2, { doc: { content: doc(text('x')).content, type: 'doc' } }))).toHaveLength(1)
  })
  it('apagar aqui apaga lá, e nota apagada antes de subir nem sobe', () => {
    const gone = note('', d3, { base: d2, deleted: true, doc: null })
    expect(pendingNotes({ a: gone }, [note('x', d2)])).toMatchObject([{ deleted: true, doc: null }])
    expect(pendingNotes({ a: gone }, [])).toEqual([])
  })
  it('a nota antiga vira nota nova uma vez só', () => {
    const old = { note_key: 'ihc/01-fundamentos', body: 'linha 1\n\nlinha 2', updated_at: d1 }
    const once = addOld({}, [old, { ...old, body: '  ' }])
    expect(Object.values(once)).toMatchObject([{ title: modules[0].title, module_key: old.note_key }])
    expect(addOld(once, [old])).toEqual(once)
  })
  it('acha por texto sem acento, mostra quem cita e não leva a nota apagada', () => {
    const b = note('', d2, { id: 'b', title: 'Heurísticas', doc: doc(text('ver '), ref('a', 'Fitts')) })
    const s = { notes: { a: note('mão', d1), b, c: note('', d1, { id: 'c', deleted: true }) }, published: {} }
    expect(findNotes([s.notes.a, b], 'HEURISTICAS fitts')).toEqual([b])
    expect(citing(s, 'a')).toEqual([b])
    expect(refTarget(s, 'a')).toEqual({ path: '/notas/a', label: 'Fitts' })
    expect(refTarget(s, 'c')).toBeNull()
    expect(refTarget(s, 'ihc/01-fundamentos#1')?.path).toBe('/ihc/01-fundamentos/resumo?assunto=1')
    expect(refTarget(s, 'ihc/01-fundamentos#99')).toBeNull()
  })
  it('a cópia publicada não aponta para nota particular', () => {
    saveNotes({ notes: { a: note('x', d1, { title: 'Nome novo' }), b: note('x', d1, { id: 'b' }) }, published: { a: { note_id: 'a', slug: 'abc', note_updated_at: d1 } } }, true)
    const out = publicDoc(doc(ref('a', 'Nome velho'), ref('b', 'Fitts'), ref('ihc/01-fundamentos#1', 'x'), { type: 'image', attrs: { src: 'notas:u/b/1.webp' } }), () => 'publicas:1.webp')
    const got = out.content![0].content!.map((n) => n.attrs)
    expect(got[0]).toEqual({ label: 'Nome novo', to: 'n/abc' })
    expect(got[1]).toEqual({ label: 'Fitts', to: '' })
    expect(got[2]?.to).toBe('ihc/01-fundamentos#1')
    expect(got[3]?.src).toBe('publicas:1.webp')
    saveNotes({ notes: {}, published: {} }, true)
  })
})

describe('busca e links antigos', () => {
  it('ignora acento e maiúscula', () => {
    expect(search('HEURISTICA').cards.length).toBeGreaterThan(0)
    expect(search('fitts').questions.length).toBeGreaterThan(0)
    expect(search('conceitual').topics[0].path).toMatch(/^\/resumo\?assunto=\d+$/)
    expect(search('  ').cards).toEqual([])
  })
  it('o banco de questões procura também na resposta e na explicação, com as perguntas primeiro', () => {
    const { questions } = modules.find((m) => m.key === 'devops/01-docker')!
    const found = findQuestions(questions, 'KERNEL')
    expect(found[0].question).toMatch(/kernel/)
    expect(found.length).toBeGreaterThan(search('kernel').questions.filter((h) => h.module.key === 'devops/01-docker').length)
    expect(findQuestions(questions, 'xyzabc')).toEqual([])
  })
  it('leva o link dos cadernos à tela certa', () => {
    expect(oldLink('#module=ihc/01-fundamentos&tab=quiz')).toBe('#/ihc/01-fundamentos/questoes')
    expect(oldLink('#module=ihc/02-hcd&tab=flashcards')).toBe('#/ihc/02-hcd/cartoes')
    expect(oldLink('#module=ihc/02-hcd&tab=list')).toBe('#/ihc/02-hcd')
    expect(oldLink('#view=mixed')).toBe('#/')
    expect(oldLink('#/ihc')).toBeNull()
  })
})
