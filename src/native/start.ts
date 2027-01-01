import { App } from '@capacitor/app'
import { startLogin } from './login'
import { LocalNotifications } from '@capacitor/local-notifications'
import { startBars } from './bars'
import { startReminders, syncReminders } from './reminders'
import { startUpdate } from './update'

const LAYER = '[role=dialog], [role=alertdialog], [role=menu], [role=listbox], [data-radix-popper-content-wrapper]'

/** Voltar fecha o que estiver aberto; em Hoje, sai do app; nas outras telas, volta uma. */
function back({ canGoBack }: { canGoBack: boolean }) {
  if (document.querySelector(LAYER)) {
    const target = document.activeElement ?? document.body
    target.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true, cancelable: true }))
  } else if (/^#?\/?$/.test(location.hash)) void App.minimizeApp()
  else if (canGoBack) history.back()
  else location.hash = '/'
}

const clearShown = () => void LocalNotifications.removeAllDeliveredNotifications().catch(() => {})

export function startNative() {
  startUpdate()
  startBars()
  startLogin()
  void App.addListener('backButton', back)
  // Tocar no aviso abre Hoje, também com o app fechado.
  void LocalNotifications.addListener('localNotificationActionPerformed', () => {
    location.hash = '/'
  })
  void App.addListener('resume', () => {
    clearShown()
    void syncReminders()
  })
  clearShown()
  void startReminders()
}
