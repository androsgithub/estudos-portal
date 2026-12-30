import type { Module } from '@/lib/content'
import { currentWeek } from '@/lib/next'
import { dueCards, useProgress, useQuizzes } from '@/lib/progress'
import { stillValid } from '@/lib/quiz'
import { currentPart, getTallies, openTraining } from '@/lib/training'
import { plural } from '@/ui/bits'
import { Evolution } from '@/ui/Evolution'
import { ModulePage } from '@/ui/ModulePage'
import { Blocks, QuizAndCards, Step, Study } from '@/ui/Study'

/** Uma parte do treino em voz alta. A 0 é o diagnóstico. */
function Part({ module: m, n, block }: { module: Module; n: number; block: boolean | 'low' }) {
  const p = m.training!.parts[n]
  const measured = getTallies(m.key).some((t) => t.part === 0)
  return <Step block={block} name={p.title} detail={p.detail} to={`/${m.key}/treino/${n}`} action={openTraining(m.key, n) ? 'Continuar' : p.talks ? (measured ? 'Refazer' : 'Fazer') : 'Treinar'} main={n === currentPart(m.key)} />
}

/** Um bloco por semana. Antes delas, o que ficou no meio, o diagnóstico e a revisão do dia. */
function Weeks({ module: m }: { module: Module }) {
  const progress = useProgress()
  const quizzes = useQuizzes()
  const stopped = (x: Module) => {
    const quiz = quizzes[x.key]
    return quiz && stillValid(quiz, x.questions) ? quiz : undefined
  }
  const due = dueCards([m], progress).length
  const whole = stopped(m)
  const now = m.training ? m.weeks[currentPart(m.key) - 1] : currentWeek(m, progress)
  return (
    <Blocks>
      {whole && <Step block="low" name="Questões do módulo" detail={`Parou na ${whole.at + 1} de ${whole.ids.length}`} to={`/${m.key}/questoes`} action="Continuar" />}
      {m.training && <Part module={m} n={0} block="low" />}
      {due > 0 && <Step block="low" name="Cartões" detail={`${due} para revisar hoje, das semanas que você já começou`} to={`/${m.key}/cartoes`} action="Revisar" main={!now && !m.training} />}
      {m.weeks.map((w, i) => {
        const grade = progress.modules[w.key]?.last_score_pct
        const open = stopped(w) || (m.training && openTraining(m.key, i + 1))
        return <Step key={w.key} block="low" name={w.title} detail={w.detail!} to={`/${w.key}`} action={open ? 'Continuar' : grade != null && !m.training ? 'Rever' : 'Estudar'} main={w === now} grade={open ? null : grade} />
      })}
    </Blocks>
  )
}

export function ModuleView({ module: m }: { module: Module }) {
  return (
    <ModulePage module={m}>
      {m.weeks.length > 0 ? (
        <Weeks module={m} />
      ) : (
        <Study
          videos={m.videos}
          steps={(block) => (
            <>
              {m.training?.parts.map((p, i) => <Part key={p.title} module={m} n={i} block={block} />)}
              {!m.training && !m.questions.length && (
                <>
                  <Step block={block} name="Trilha" detail={`${plural(m.topics.length, 'etapa', 'etapas')}, com uma pergunta em cada`} to={`/${m.key}/resumo`} action="Ver" main />
                  {m.shelf && <Step block={block} name="Materiais" detail={`${plural(m.shelf.videos.length, 'vídeo', 'vídeos')} e ${plural(m.shelf.books.length, 'leitura', 'leituras')}, na ordem da trilha`} to={`/${m.key}/materiais`} action="Ver" />}
                </>
              )}
              <QuizAndCards module={m} block={block} main={!m.training} />
            </>
          )}
        />
      )}
      {m.training && <Evolution module={m.key} training={m.training} />}
    </ModulePage>
  )
}
