import { LocalNotifications } from '@capacitor/local-notifications'
import { getProgress, getQuizzes, subscribe } from '@/lib/progress'
import { getReminders, planReminders } from '@/lib/reminders'
import { onSettings } from '@/lib/settings'
import { getSwaps } from '@/lib/today'

const CHANNEL = 'estudar'
/** O aviso de teste não é apagado quando os outros são refeitos. */
const TEST_ID = 1

export type Permission = 'granted' | 'denied' | 'prompt'
const simple = (state: string): Permission => (state === 'granted' || state === 'denied' ? state : 'prompt')
export const readPermission = () => LocalNotifications.checkPermissions().then((p) => simple(p.display))
export const askPermission = () => LocalNotifications.requestPermissions().then((p) => simple(p.display))

/** Agenda de novo todos os avisos no próprio celular: tocam sem internet e com o app fechado. */
let last = Promise.resolve()
export const syncReminders = () =>
  (last = last.then(async () => {
    const { notifications: old } = await LocalNotifications.getPending()
    const ids = old.filter((n) => n.id !== TEST_ID).map(({ id }) => ({ id }))
    if (ids.length) await LocalNotifications.cancel({ notifications: ids })
    if ((await readPermission()) !== 'granted') return
    const list = planReminders(getProgress(), getQuizzes(), getReminders(), getSwaps())
    if (list.length)
      await LocalNotifications.schedule({
        notifications: list.map(({ id, at, title, body }) => ({ id, title, body, largeBody: body, channelId: CHANNEL, schedule: { at, allowWhileIdle: true }, autoCancel: true })),
      })
  }).catch((e) => console.warn('avisos', e)))

export const testReminder = () =>
  LocalNotifications.schedule({ notifications: [{ id: TEST_ID, title: 'Hora de estudar', body: 'Este é um teste. Os avisos estão funcionando.', channelId: CHANNEL, schedule: { at: new Date(Date.now() + 5000), allowWhileIdle: true } }] })

export async function startReminders() {
  await LocalNotifications.createChannel({ id: CHANNEL, name: 'Hora de estudar', description: 'O que falta no dia, nas horas que você escolheu', importance: 4, visibility: 1, vibration: true })
  if ((await readPermission()) === 'prompt') await askPermission()
  await syncReminders()
  let timer = 0
  const later = () => {
    clearTimeout(timer)
    timer = window.setTimeout(syncReminders, 1000)
  }
  subscribe(later)
  // Os cartões por dia mudam o texto do aviso.
  onSettings(later)
}
