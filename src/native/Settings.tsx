import { App } from '@capacitor/app'
import { useEffect, useId, useState } from 'react'
import { Switch } from '@/components/ui/switch'
import { DEFAULTS, getReminders, saveReminders, type ReminderSettings } from '@/lib/reminders'
import { useUpdate, type UpdateState } from '@/lib/update'
import { Button } from '@/ui/bits'
import { Row, Section } from '@/ui/settingsParts'
import { askPermission, readPermission, syncReminders, testReminder, type Permission } from './reminders'
import { checkUpdate, VERSION } from './update'
import { versionText } from './versions'

/** `first`: a hora que volta quando o aviso é ligado de novo. */
function Time({ name, detail, value, first, onChange }: { name: string; detail: string; value: string | null; first: string; onChange: (time: string | null) => void }) {
  const id = useId()
  return (
    <Row name={name} detail={detail} htmlFor={id}>
      {value && <input type="time" aria-label={`Hora: ${name}`} value={value} onChange={(e) => e.target.value && onChange(e.target.value)} className="h-11 rounded-md border border-field bg-bg px-2.5 text-base tabular-nums" />}
      <Switch id={id} checked={!!value} onCheckedChange={(on) => onChange(on ? first : null)} />
    </Row>
  )
}

/** Os avisos: a permissão do Android e as horas. */
export function Reminders() {
  const [times, setTimes] = useState(getReminders)
  const [permission, setPermission] = useState<Permission>()
  const [sent, setSent] = useState(false)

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
    <Section name="Avisos">
      {permission === 'prompt' && <Row name="Avisos desligados" detail="O Android ainda não deixa o Estudos avisar."><Button main onClick={allow}>Ligar avisos</Button></Row>}
      {permission === 'denied' && <Row name="Avisos bloqueados" detail="Libere nas configurações do Android, em Apps, Estudos, Notificações." />}
      {permission === 'granted' && (
        <>
          <Time name="Hora de estudar" detail="O que tem para hoje e quanto tempo leva." value={times.study} first={DEFAULTS.study!} onChange={(study) => change({ study })} />
          <Time name="Se ainda faltar algo" detail="Só toca se o dia não estiver completo." value={times.late} first={DEFAULTS.late!} onChange={(late) => change({ late })} />
          <Row name="Testar" detail={<span role="status">{sent ? 'Chega em 5 segundos.' : 'Manda um aviso agora.'}</span>}><Button onClick={test} disabled={sent}>Testar aviso</Button></Row>
        </>
      )}
    </Section>
  )
}

const STEP: Record<UpdateState['step'], string> = {
  idle: 'O app se atualiza sozinho.',
  searching: 'Procurando…',
  current: 'É a mais nova.',
  downloading: 'Baixando a versão nova…',
  ready: 'A versão nova está baixada. Ela entra sozinha quando você sair do app.',
  apk: 'Há um app novo. O Android pede para você tocar em Instalar.',
  installing: 'Baixando o app novo…',
  error: '',
}

/** A versão do app e a atualização. */
export function Updates() {
  const update = useUpdate()
  const busy = ['searching', 'downloading', 'installing'].includes(update.step)
  return (
    <Section name="Atualizações">
      <Row name={`Versão de ${versionText(VERSION)}`} detail={<span role="status">{update.error ?? STEP[update.step]}</span>}>
        {update.run ? <Button main onClick={update.run}>{update.step === 'ready' ? 'Usar agora' : 'Instalar'}</Button> : <Button onClick={() => void checkUpdate()} disabled={busy}>Procurar agora</Button>}
      </Row>
    </Section>
  )
}
