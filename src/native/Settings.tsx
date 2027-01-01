import { App } from '@capacitor/app'
import { useEffect, useId, useState } from 'react'
import { Switch } from '@/components/ui/switch'
import { DEFAULTS, getReminders, saveReminders, type ReminderSettings } from '@/lib/reminders'
import { useUpdate, type UpdateState } from '@/lib/update'
import { Button, Title } from '@/ui/bits'
import { askPermission, readPermission, syncReminders, testReminder, type Permission } from './reminders'
import { checkUpdate, VERSION } from './update'

function Time({ name, detail, value, off, onChange }: { name: string; detail: string; value: string | null; off: string; onChange: (time: string | null) => void }) {
  const id = useId()
  return (
    <div className="flex items-center gap-4 border-b py-4">
      <div className="min-w-0 flex-1">
        <label htmlFor={id} className="font-medium">{name}</label>
        <p className="text-[0.9375rem] leading-snug text-mute">{detail}</p>
      </div>
      {value && <input type="time" aria-label={`Hora: ${name}`} value={value} onChange={(e) => e.target.value && onChange(e.target.value)} className="h-11 rounded-md border border-field bg-bg px-2.5 text-base tabular-nums" />}
      <Switch id={id} checked={!!value} onCheckedChange={(on) => onChange(on ? off : null)} />
    </div>
  )
}

const STEP: Record<UpdateState['step'], string> = {
  idle: '',
  searching: 'Procurando…',
  current: 'É a mais nova.',
  downloading: 'Baixando a versão nova…',
  ready: 'A versão nova está baixada. Ela entra sozinha quando você sair do app.',
  apk: 'Há uma versão nova do app para instalar.',
  installing: 'Baixando o app novo…',
  error: '',
}

/** A tela Avisos do app: as horas, a permissão do Android e a versão. */
export default function Settings() {
  const [times, setTimes] = useState(getReminders)
  const [permission, setPermission] = useState<Permission>()
  const [sent, setSent] = useState(false)
  const update = useUpdate()

  useEffect(() => {
    const read = () => void readPermission().then(setPermission)
    read()
    // Voltou das configurações do Android.
    const listener = App.addListener('resume', read)
    return () => void listener.then((l) => l.remove())
  }, [])

  const change = (part: Partial<ReminderSettings>) => {
    const next = { ...times, ...part }
    setTimes(next)
    saveReminders(next)
    void syncReminders()
  }
  const allow = async () => {
    setPermission(await askPermission())
    void syncReminders()
  }
  const test = async () => {
    await testReminder()
    setSent(true)
    setTimeout(() => setSent(false), 6000)
  }

  return (
    <>
      <Title className="text-[1.625rem] md:text-[2.125rem]">Avisos</Title>
      {permission === 'prompt' && (
        <div className="mt-4 flex flex-col items-start gap-3 rounded-[10px] bg-panel p-4">
          <p>O Android ainda não deixa o Estudos avisar.</p>
          <Button main onClick={allow}>Permitir avisos</Button>
        </div>
      )}
      {permission === 'denied' && <p className="mt-4 rounded-[10px] bg-panel p-4">Os avisos estão bloqueados. Libere em Configurações do Android, Apps, Estudos, Notificações.</p>}
      <div className="mt-2">
        <Time name="Hora de estudar" detail="O que tem para hoje e quanto tempo leva." value={times.study} off={DEFAULTS.study!} onChange={(study) => change({ study })} />
        <Time name="Se ainda faltar algo" detail="Só toca se o dia não estiver completo." value={times.late} off={DEFAULTS.late!} onChange={(late) => change({ late })} />
      </div>
      {permission === 'granted' && (
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <Button onClick={test} disabled={sent}>Testar aviso</Button>
          <p role="status" className="text-mute">{sent ? 'Chega em 5 segundos.' : ''}</p>
        </div>
      )}
      <section className="mt-10">
        <h2 className="font-serif text-[1.25rem] font-bold">Versão</h2>
        <p className="mt-1 text-mute">{VERSION}</p>
        <p role="status" className="mt-1">{update.error ?? STEP[update.step]}</p>
        <div className="mt-3">
          {update.run ? <Button main onClick={update.run}>{update.step === 'ready' ? 'Usar agora' : 'Instalar'}</Button> : <Button onClick={() => void checkUpdate()} disabled={['searching', 'downloading', 'installing'].includes(update.step)}>Procurar versão nova</Button>}
        </div>
      </section>
    </>
  )
}
