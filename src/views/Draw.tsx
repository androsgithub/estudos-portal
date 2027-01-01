import { CircleQuestionMark, Layers, Mic, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { findSubject, mixed, modules, subjects } from '@/lib/content'
import { dueCards, saveQuiz, useProgress, useQuiz } from '@/lib/progress'
import { startQuiz, stillValid } from '@/lib/quiz'
import { drawQuestions, studiedUnits } from '@/lib/today'
import { Button, ButtonLink, plural, Title } from '@/ui/bits'
import { Shell } from '@/ui/Shell'

const ALL = 'todas'
const wide = 'w-full'

function Block({ icon: Icon, name, detail, children }: { icon: LucideIcon; name: string; detail: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2 rounded-[16px] border p-4.5 md:gap-3 md:p-7 big:min-h-96 big:gap-4 big:p-9">
      <div className="flex items-center gap-3 md:flex-col md:items-start">
        <Icon strokeWidth={1.75} className="size-5.5 flex-none text-mute md:size-6.5" />
        <h2 className="font-serif text-[1.375rem] leading-tight font-bold md:text-[1.6875rem] big:text-[2rem]">{name}</h2>
      </div>
      <p className="text-[0.9375rem] leading-snug text-ink2 md:text-base md:leading-normal big:text-lg">{detail}</p>
      <div className="mt-auto flex flex-col gap-2 pt-1.5 md:pt-3">{children}</div>
    </section>
  )
}

/** Praticar: questões sorteadas, cartões e fala, quando a pessoa quiser. A matéria e a opção ficam no endereço, para o Voltar manter. */
export function Draw() {
  const navigate = useNavigate()
  const progress = useProgress()
  const [params, setParams] = useSearchParams()
  const saved = useQuiz(mixed.key)
  const stopped = saved && stillValid(saved, mixed.questions) ? saved : null
  const subject = findSubject(params.get('materia') ?? '')
  const mods = subject?.modules ?? modules
  const query = subject ? `?materia=${subject.id}` : ''

  const studied = studiedUnits(mods, progress)
  const everything = !studied.length || params.has('novas')
  const pool = everything ? mods : studied
  const total = Math.min(10, pool.reduce((sum, m) => sum + m.questions.length, 0))
  const due = dueCards(mods, progress).length
  const cards = mods.reduce((sum, m) => sum + m.cards.length, 0)

  const set = (key: string, value: string | null) => {
    const next = new URLSearchParams(params)
    if (value === null) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }
  const draw = () => {
    saveQuiz(mixed.key, startQuiz(drawQuestions(pool, progress), 'mixed'))
    navigate('/praticar/questoes')
  }

  return (
    <Shell>
      <title>Praticar · Estudos</title>
      <main className="mx-auto flex w-full max-w-310 big:max-w-360 flex-1 flex-col gap-3.5 px-5 pt-1 pb-24 md:gap-6 md:px-10 md:pt-7 huge:[zoom:1.35] big:justify-center big:pt-0">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <Title className="text-[1.625rem] md:text-[2.125rem]">Praticar</Title>
          <Select value={subject?.id ?? ALL} onValueChange={(v) => set('materia', v === ALL ? null : v)}>
            <SelectTrigger aria-label="Matéria" className="min-w-60 max-md:w-full"><SelectValue /></SelectTrigger>
            <SelectContent position="popper" align="end">
              <SelectItem value={ALL}>Todas as matérias</SelectItem>
              {subjects.map((s) => <SelectItem key={s.id} value={s.id}>{s.title}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-3.5 md:grid-cols-[repeat(auto-fit,minmax(18rem,1fr))] md:gap-5">
          <Block
            icon={CircleQuestionMark}
            name={`${total} questões aleatórias`}
            detail={studied.length ? 'Do que você já estudou, com as que você errou primeiro. A nota sai no final.' : `Você ainda não estudou ${subject ? 'esta matéria' : 'nenhuma semana'}, então entram todas. A nota sai no final.`}
          >
            {studied.length > 0 && (
              <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 text-ink2">
                Incluir o que não estudei
                <Switch checked={params.has('novas')} onCheckedChange={(on) => set('novas', on ? '1' : null)} />
              </label>
            )}
            {stopped && <ButtonLink main to="/praticar/questoes" className={wide}>{`Continuar da ${stopped.at + 1} de ${stopped.ids.length}`}</ButtonLink>}
            <Button main={!stopped} onClick={draw} className={wide}>{stopped ? `Sortear outras ${total}` : 'Começar'}</Button>
          </Block>
          <Block icon={Layers} name="Cartões" detail={`${due ? `${due} para revisar.` : 'Nenhum para revisar agora.'} Folhear mostra todos, misturados, sem mudar os prazos.`}>
            {due > 0 && <ButtonLink to={`/praticar/cartoes${query}`} className={wide}>Revisar {plural(due, 'cartão', 'cartões')}</ButtonLink>}
            <ButtonLink to={`/praticar/folhear${query}`} className={wide}>Folhear {cards.toLocaleString('pt-BR')}</ButtonLink>
          </Block>
          <Block icon={Mic} name="Fala" detail="5 exercícios sorteados, uns 2 minutos. O que embolou volta antes.">
            <ButtonLink to="/fala" state={{ from: '/praticar' }} className={wide}>Sortear</ButtonLink>
          </Block>
        </div>
      </main>
    </Shell>
  )
}
