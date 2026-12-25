import { Component, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'

/** Parte da tela é baixada só na hora de usar. Se a internet cair nessa hora, avisa em vez de ficar em branco. */
export class Broken extends Component<{ path: string; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError = () => ({ failed: true })
  componentDidUpdate(before: { path: string }) {
    if (this.state.failed && before.path !== this.props.path) this.setState({ failed: false })
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-5 text-center">
        <h1 className="text-xl font-semibold">Não deu para abrir esta tela</h1>
        <p className="text-ink2">Confira a internet. O que você escreveu continua salvo.</p>
        <Button onClick={() => location.reload()}>Tentar de novo</Button>
      </main>
    )
  }
}
