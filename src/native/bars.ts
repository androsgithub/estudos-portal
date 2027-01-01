import { registerPlugin } from '@capacitor/core'
import { isDark, onSettings } from '@/lib/settings'

/** android/app/src/main/java/.../BarsPlugin.java */
const bars = registerPlugin<{ paint(o: { dark: boolean }): Promise<void> }>('Bars')

/** As barras do Android seguem o tema do app, também quando ele é diferente do tema do celular. */
export function startBars() {
  const paint = () => void bars.paint({ dark: isDark() }).catch(() => {})
  paint()
  onSettings(paint)
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paint)
}
