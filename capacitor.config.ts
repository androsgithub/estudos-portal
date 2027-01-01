import type { CapacitorConfig } from '@capacitor/cli'

// O app de Android é o próprio site dentro de um APK (Capacitor): abre e funciona sem internet, menos os vídeos.
const config: CapacitorConfig = {
  appId: 'io.github.androsgithub.estudos',
  appName: 'Estudos',
  webDir: 'dist',
  android: {
    // light-dark() no CSS pede Chrome 123. Com WebView mais velho, abre uma página que explica o que atualizar.
    minWebViewVersion: 123,
    // Só a versão de teste deixa o computador controlar a página.
    webContentsDebuggingEnabled: process.env.APK_TESTE === '1',
  },
  server: { errorPath: 'webview-antigo.html' },
  plugins: {
    LocalNotifications: { smallIcon: 'ic_stat_estudos', iconColor: '#2563eb' },
    SystemBars: { insetsHandling: 'native' },
  },
}

export default config
