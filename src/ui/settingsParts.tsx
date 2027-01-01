import type { ReactNode } from 'react'

/** Uma parte das configurações. */
export const Section = ({ name, children }: { name: string; children: ReactNode }) => (
  <section className="border-t py-6 first-of-type:border-t-0">
    <h2 className="mb-1 font-serif text-[1.25rem] font-bold">{name}</h2>
    {children}
  </section>
)

/** Nome e explicação de um lado, o controle do outro. Sem espaço, o controle desce. `htmlFor`: o controle que o nome aciona. */
export function Row({ name, detail, htmlFor, children }: { name: string; detail?: ReactNode; htmlFor?: string; children?: ReactNode }) {
  const Name = htmlFor ? 'label' : 'p'
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 py-3">
      <div className="min-w-0 flex-1 basis-32">
        <Name htmlFor={htmlFor} className="font-medium wrap-anywhere">{name}</Name>
        {detail && <p className="text-[0.9375rem] leading-snug text-mute">{detail}</p>}
      </div>
      {children && <div className="flex flex-none items-center gap-3">{children}</div>}
    </div>
  )
}
