/** Endereço do portal antigo (`#module=…&tab=…`, `#view=…`) → endereço novo. */
export function oldLink(hash: string): string | null {
  if (!/^#(module|view|tab)=/.test(hash)) return null
  const params = new URLSearchParams(hash.slice(1))
  const module = params.get('module')
  if (!module) return '#/'
  const screen = { quiz: '/questoes', flashcards: '/cartoes' }[params.get('tab') ?? ''] ?? ''
  return `#/${module}${screen}`
}
