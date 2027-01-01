import { useEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router'
import { findModule, findSubject, hasExamples, hasMaterials, mixed, modules } from './lib/content'
import { getQuiz } from './lib/progress'
import { stillValid } from './lib/quiz'
import { Broken } from './ui/Broken'
import { Settings } from './views/Settings'
import { Bank } from './views/Bank'
import { Browse } from './views/Browse'
import { Cards } from './views/Cards'
import { Draw } from './views/Draw'
import { Home } from './views/Home'
import { Examples } from './views/Examples'
import { Materials } from './views/Materials'
import { Shelf } from './views/Shelf'
import { ModuleView } from './views/ModuleView'
import { WeekView } from './views/WeekView'
import { ModuleNotes, Notes } from './views/Notes'
import { Practice } from './views/Practice'
import { PublicNote } from './views/PublicNote'
import { Quiz } from './views/Quiz'
import { Result } from './views/Result'
import { Search } from './views/Search'
import { SignIn } from './views/SignIn'
import { Speech } from './views/Speech'
import { Summary } from './views/Summary'
import { Today } from './views/Today'

const useModule = () => {
  const { subject, module } = useParams()
  return findModule(`${subject}/${module}`)
}
const Lost = () => <Navigate to="/" replace />

function SubjectRoute({ view }: { view?: 'cards' | 'bank' }) {
  const s = findSubject(useParams().subject)
  if (!s) return <Lost />
  if (view === 'cards') return <Cards mods={s.modules} exit={`/${s.id}`} />
  return view === 'bank' ? <Bank key={s.id} subject={s} /> : <Home subject={s} />
}
/** O sorteio é feito em Praticar; aqui só se responde ao que já foi sorteado. */
function MixedRoute() {
  const saved = getQuiz(mixed.key)
  return saved && stillValid(saved, mixed.questions) ? <Quiz module={mixed} /> : <Navigate to="/praticar" replace />
}
/** `?materia=linux`: só os cartões dela. */
function PickedCards({ browse }: { browse?: boolean }) {
  const id = new URLSearchParams(useLocation().search).get('materia')
  const mods = findSubject(id ?? '')?.modules ?? modules
  const exit = id ? `/praticar?materia=${id}` : '/praticar'
  return browse ? <Browse mods={mods} exit={exit} /> : <Cards mods={mods} exit={exit} />
}
/** A semana usa as mesmas telas do módulo, só com o que é dela. */
function WeekRoute({ view }: { view?: 'quiz' | 'result' | 'cards' }) {
  const m = useModule()
  const n = Number(useParams().week)
  const w = m?.weeks[n - 1]
  if (!m) return <Lost />
  if (!w) return <Navigate to={`/${m.key}`} replace />
  if (view && !(view === 'cards' ? w.cards : w.questions).length) return <Navigate to={`/${w.key}`} replace />
  if (view === 'quiz') return <Quiz key={w.key} module={w} />
  if (view === 'result') return <Result module={w} />
  if (view === 'cards') return <Cards key={w.key} mods={[w]} exit={`/${w.key}`} />
  return <WeekView key={w.key} module={m} week={w} n={n} />
}
function PracticeRoute() {
  const m = useModule()
  const part = Number(useParams().part)
  if (!m?.training?.parts[part]) return <Lost />
  return <Practice key={`${m.key}/${part}`} module={m} training={m.training} part={part} />
}
function ModuleRoute({ view }: { view?: 'quiz' | 'result' | 'cards' | 'summary' | 'examples' | 'materials' | 'notes' }) {
  const m = useModule()
  if (!m) return <Lost />
  // Nem todo módulo tem todas as partes: treino não tem questões, cartões nem exemplos.
  const missing = { quiz: !m.questions.length, result: !m.questions.length, cards: !m.cards.length, examples: !hasExamples(m), materials: !hasMaterials(m), summary: false, notes: false }
  if (view && missing[view]) return <Navigate to={`/${m.key}`} replace />
  if (view === 'quiz') {
    // Com semanas, as questões do módulo inteiro só servem para terminar as que ficaram no meio.
    const saved = getQuiz(m.key)
    if (m.weeks.length && !(saved && stillValid(saved, m.questions))) return <Navigate to={`/${m.key}`} replace />
    return <Quiz key={m.key} module={m} />
  }
  if (view === 'result') return <Result module={m} />
  if (view === 'cards') return <Cards key={m.key} mods={[m]} exit={`/${m.key}`} />
  if (view === 'summary') return <Summary module={m} />
  if (view === 'examples') return <Examples key={m.key} module={m} />
  if (view === 'materials') return m.shelf && !m.lessons.length ? <Shelf key={m.key} module={m} shelf={m.shelf} /> : <Materials key={m.key} module={m} />
  if (view === 'notes') return <ModuleNotes module={m} />
  return <ModuleView key={m.key} module={m} />
}

export function App() {
  const { pathname, search, key } = useLocation()
  const page = useRef('')
  // Tela nova começa no topo; `?assunto=3` leva ao assunto, também quando se clica nele de novo; `?semana=2`, aos materiais da semana.
  useEffect(() => {
    const params = new URLSearchParams(search)
    const target = document.getElementById(`assunto-${params.get('assunto')}`) ?? document.getElementById(`semana-${params.get('semana')}`)
    if (target) target.scrollIntoView()
    else if (page.current !== pathname) scrollTo(0, 0)
    page.current = pathname
  }, [pathname, search, key])
  return (
    <Broken path={pathname}>
    <Routes>
      <Route index element={<Today />} />
      <Route path="hoje/cartoes" element={<Cards day mods={modules} exit="/" />} />
      <Route path="fala" element={<Speech />} />
      <Route path="praticar" element={<Draw />} />
      <Route path="praticar/questoes" element={<MixedRoute />} />
      <Route path="praticar/resultado" element={<Result module={mixed} />} />
      <Route path="praticar/cartoes" element={<PickedCards />} />
      <Route path="praticar/folhear" element={<PickedCards browse />} />
      <Route path="configuracoes" element={<Settings />} />
      <Route path="app" element={<Navigate to="/configuracoes" replace />} />
      <Route path="busca" element={<Search />} />
      <Route path="entrar" element={<SignIn />} />
      <Route path="notas" element={<Notes />} />
      <Route path="notas/:note" element={<Notes />} />
      <Route path="n/:slug" element={<PublicNote />} />
      <Route path=":subject" element={<SubjectRoute />} />
      <Route path=":subject/cartoes" element={<SubjectRoute view="cards" />} />
      <Route path=":subject/banco" element={<SubjectRoute view="bank" />} />
      <Route path=":subject/:module" element={<ModuleRoute />} />
      <Route path=":subject/:module/resumo" element={<ModuleRoute view="summary" />} />
      <Route path=":subject/:module/exemplos/:example?" element={<ModuleRoute view="examples" />} />
      <Route path=":subject/:module/materiais" element={<ModuleRoute view="materials" />} />
      <Route path=":subject/:module/notas" element={<ModuleRoute view="notes" />} />
      <Route path=":subject/:module/questoes" element={<ModuleRoute view="quiz" />} />
      <Route path=":subject/:module/resultado" element={<ModuleRoute view="result" />} />
      <Route path=":subject/:module/cartoes" element={<ModuleRoute view="cards" />} />
      <Route path=":subject/:module/semana/:week" element={<WeekRoute />} />
      <Route path=":subject/:module/semana/:week/questoes" element={<WeekRoute view="quiz" />} />
      <Route path=":subject/:module/semana/:week/resultado" element={<WeekRoute view="result" />} />
      <Route path=":subject/:module/semana/:week/cartoes" element={<WeekRoute view="cards" />} />
      <Route path=":subject/:module/treino/:part" element={<PracticeRoute />} />
      <Route path="*" element={<Lost />} />
    </Routes>
    </Broken>
  )
}
