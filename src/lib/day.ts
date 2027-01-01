/** O dia no aparelho da pessoa: "2026-12-26". */
export const dayOf = (when: string | number) => {
  const d = new Date(when)
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-')
}
export const today = (when: string | null | undefined, now = Date.now()) => !!when && dayOf(when) === dayOf(now)
/** A mesma hora, amanhã. */
export const tomorrow = (now = Date.now()) => new Date(now).setDate(new Date(now).getDate() + 1)
