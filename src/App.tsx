import { useEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router'
import { findModule, findSubject, hasExamples, hasMaterials, subjects } from './lib/content'
import { Broken } from './ui/Broken'
import { Cards } from './views/Cards'
import { Home } from './views/Home'
import { Examples } from './views/Examples'
import { Materials } from './views/Materials'
import { Shelf } from './views/Shelf'
import { ModuleView } from './views/ModuleView'
import { ModuleNotes, Notes } from './views/Notes'
import { Practice } from './views/Practice'
import { PublicNote } from './views/PublicNote'
import { Quiz } from './views/Quiz'
import { Result } from './views/Result'
import { Search } from './views/Search'
import { SignIn } from './views/SignIn'
import { Summary } from './views/Summary'

const useModule = () => {
  const { subject, module } = useParams()
  return findModule(`${subject}/${module}`)
}
const Lost = () => <Navigate to="/" replace />

function SubjectRoute({ cards }: { cards?: boolean }) {
  const s = findSubject(useParams().subject)
  if (!s) return <Lost />
  return cards ? <Cards mods={s.modules} exit={`/${s.id}`} /> : <Home subject={s} />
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
  if (view === 'quiz') return <Quiz key={m.key} module={m} />
  if (view === 'result') return <Result module={m} />
  if (view === 'cards') return <Cards key={m.key} mods={[m]} exit={`/${m.key}`} />
  if (view === 'summary') return <Summary module={m} />
  if (view === 'examples') return <Examples key={m.key} module={m} />
  if (view === 'materials') return m.shelf ? <Shelf key={m.key} module={m} shelf={m.shelf} /> : <Materials key={m.key} module={m} />
  if (view === 'notes') return <ModuleNotes module={m} />
  return <ModuleView key={m.key} module={m} />
}

export function App() {
  const { pathname, search, key } = useLocation()
  const page = useRef('')
  // Tela nova começa no topo; `?assunto=3` leva ao assunto, também quando se clica nele de novo.
  useEffect(() => {
    const topic = document.getElementById(`assunto-${new URLSearchParams(search).get('assunto')}`)
    if (topic) topic.scrollIntoView()
    else if (page.current !== pathname) scrollTo(0, 0)
    page.current = pathname
  }, [pathname, search, key])
  return (
    <Broken path={pathname}>
    <Routes>
      <Route index element={<Home subject={subjects[0]} />} />
      <Route path="busca" element={<Search />} />
      <Route path="entrar" element={<SignIn />} />
      <Route path="notas" element={<Notes />} />
      <Route path="notas/:note" element={<Notes />} />
      <Route path="n/:slug" element={<PublicNote />} />
      <Route path=":subject" element={<SubjectRoute />} />
      <Route path=":subject/cartoes" element={<SubjectRoute cards />} />
      <Route path=":subject/:module" element={<ModuleRoute />} />
      <Route path=":subject/:module/resumo" element={<ModuleRoute view="summary" />} />
      <Route path=":subject/:module/exemplos/:example?" element={<ModuleRoute view="examples" />} />
      <Route path=":subject/:module/materiais" element={<ModuleRoute view="materials" />} />
      <Route path=":subject/:module/notas" element={<ModuleRoute view="notes" />} />
      <Route path=":subject/:module/questoes" element={<ModuleRoute view="quiz" />} />
      <Route path=":subject/:module/resultado" element={<ModuleRoute view="result" />} />
      <Route path=":subject/:module/cartoes" element={<ModuleRoute view="cards" />} />
      <Route path=":subject/:module/treino/:part" element={<PracticeRoute />} />
      <Route path="*" element={<Lost />} />
    </Routes>
    </Broken>
  )
}
