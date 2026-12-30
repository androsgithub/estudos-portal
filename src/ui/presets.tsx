import type { ReactNode } from 'react'

/**
 * Desenhos citados pelas questões (`"type": "svg", "preset": "..."`).
 * Largura de 440 e letra de 15 para cima, para o texto continuar legível no celular. O desenho da pergunta nunca entrega a resposta:
 * nada de cor, rótulo ou destaque que aponte o certo.
 */
const T = ({ x, y, children, size = 15, fill = 'var(--ink)', bold, start }: { x: number; y: number; children: ReactNode; size?: number; fill?: string; bold?: boolean; start?: boolean }) => (
  <text x={x} y={y} fontSize={size} fill={fill} fontWeight={bold ? 600 : 400} textAnchor={start ? 'start' : 'middle'}>
    {children}
  </text>
)
const Box = (p: { x: number; y: number; w: number; h: number; r?: number; fill?: string; stroke?: string; sw?: number; dash?: string }) => (
  <rect x={p.x} y={p.y} width={p.w} height={p.h} rx={p.r ?? 6} fill={p.fill ?? 'none'} stroke={p.stroke} strokeWidth={p.sw ?? 1.5} strokeDasharray={p.dash} />
)
const Phone = ({ x, name, children }: { x: number; name: string; children: ReactNode }) => (
  <g>
    <T x={x + 95} y={20} bold>{name}</T>
    <Box x={x} y={34} w={190} h={330} r={20} fill="var(--bg)" stroke="var(--mute)" sw={2} />
    {children}
  </g>
)
const Thumb = ({ x, y }: { x: number; y: number }) => (
  <g>
    <circle cx={x} cy={y} r={20} fill="var(--panel)" stroke="var(--mute)" strokeWidth={1.5} strokeDasharray="4 3" />
    <T x={x} y={y + 38} size={15} fill="var(--mute)">polegar</T>
  </g>
)
const Monitor = ({ children }: { children: ReactNode }) => (
  <g>
    <Box x={4} y={4} w={432} h={252} r={10} fill="var(--bg)" stroke="var(--mute)" sw={2} />
    <T x={20} y={30} size={15} fill="var(--mute)" start>Monitor de 27 polegadas</T>
    <line x1={5} x2={435} y1={42} y2={42} stroke="var(--line)" strokeWidth={1.5} />
    <T x={356} y={70} fill="var(--bad)">Erro: CPF inválido</T>
    <Box x={20} y={98} w={150} h={30} stroke="var(--strong)" />
    <Box x={20} y={138} w={150} h={30} stroke="var(--strong)" />
    <Box x={20} y={196} w={96} h={36} fill="#2563eb" />
    <T x={68} y={219} fill="#fff" bold>Salvar</T>
    {children}
  </g>
)
const Contrast = ({ x, color, ratio, result }: { x: number; color: string; ratio: string; result: string }) => (
  <g>
    <Box x={x} y={2} w={140} h={150} r={8} fill="#fff" stroke="#e4e4e7" />
    <T x={x + 70} y={44} size={18} fill={color} bold>Texto {color}</T>
    <T x={x + 70} y={68} size={15} fill={color}>sobre #FFF</T>
    <T x={x + 70} y={112} size={18} fill="#18181b" bold>{ratio}</T>
    <T x={x + 70} y={135} size={15} fill="#3f3f46">{result}</T>
  </g>
)
const Arrow = ({ d, color, id }: { d: string; color: string; id: string }) => (
  <g>
    <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 10 5 0 9z" fill={color} />
    </marker>
    <path d={d} fill="none" stroke={color} strokeWidth={2.5} markerEnd={`url(#${id})`} />
  </g>
)

export const PRESETS: Record<string, { height: number; draw: ReactNode }> = {
  'docker-camadas': {
    height: 236,
    draw: (
      <>
        {[1, 2, 3, 4, 5].map((n) => (
          <g key={n}>
            <Box x={4 + (n - 1) * 88} y={34} w={80} h={62} fill="var(--sel)" stroke="var(--acc)" />
            <T x={44 + (n - 1) * 88} y={60}>site{n}</T>
            <T x={44 + (n - 1) * 88} y={83} bold>2 MB</T>
          </g>
        ))}
        <T x={220} y={18} fill="var(--acc)" bold>Camada de escrita de cada container</T>
        <Box x={4} y={108} w={432} h={76} fill="var(--panel)" stroke="var(--mute)" />
        <T x={220} y={140} bold>Imagem ubuntu: 80 MB</T>
        <T x={220} y={164} fill="var(--ink2)">só de leitura, uma vez no disco</T>
        <T x={220} y={222} size={17} bold>80 + 5 × 2 = 90 MB</T>
      </>
    ),
  },
  'docker-estados': {
    height: 196,
    draw: (
      <>
        {[['Rodando', 4], ['Parado', 164], ['Apagado', 324]].map(([name, x]) => (
          <g key={name}>
            <Box x={Number(x)} y={66} w={112} h={64} fill="var(--panel)" stroke="var(--mute)" />
            <T x={Number(x) + 56} y={104} size={17} bold>{name}</T>
          </g>
        ))}
        <Arrow id="parar" color="var(--ink2)" d="M70 58C100 28 180 28 206 56" />
        <Arrow id="voltar" color="var(--ink2)" d="M206 138C180 168 100 168 72 140" />
        <Arrow id="apagar" color="var(--ink2)" d="M282 98H316" />
        {[[138, 20, 1], [138, 184, 2], [299, 84, 3]].map(([x, y, n]) => <T key={n} x={x} y={y} size={20} bold>{n}</T>)}
      </>
    ),
  },
  'fitts-mobile-compare': {
    height: 372,
    draw: (
      <>
        <Phone x={10} name="Layout A">
          <Box x={24} y={56} w={62} h={22} r={4} fill="#2563eb" />
          <T x={55} y={72} size={15} fill="#fff" bold>Novo</T>
          <T x={92} y={72} size={15} fill="var(--mute)" start>22px</T>
          <Box x={66} y={222} w={122} h={38} fill="#b42318" />
          <T x={127} y={246} size={15} fill="#fff" bold>Apagar tudo</T>
          <Thumb x={152} y={296} />
        </Phone>
        <Phone x={240} name="Layout B">
          <Box x={344} y={56} w={72} h={26} r={4} stroke="var(--strong)" />
          <T x={380} y={74} size={15} fill="var(--ink2)">Menu ⋮</T>
          <Box x={256} y={208} w={158} h={52} fill="#2563eb" />
          <T x={335} y={232} size={15} fill="#fff" bold>+ Nova tarefa</T>
          <T x={335} y={250} size={15} fill="#fff">48px</T>
          <Thumb x={382} y={296} />
        </Phone>
      </>
    ),
  },
  'foveal-vision-screen': {
    height: 260,
    draw: (
      <Monitor>
        <circle cx={68} cy={214} r={34} fill="none" stroke="var(--acc)" strokeWidth={2} strokeDasharray="5 4" />
        <T x={112} y={219} size={15} fill="var(--ink2)" start>onde a pessoa clicou</T>
      </Monitor>
    ),
  },
  'foveal-vision-explained': {
    height: 260,
    draw: (
      <Monitor>
        <circle cx={68} cy={214} r={34} fill="var(--acc)" fillOpacity={0.16} stroke="var(--acc)" strokeWidth={2} />
        <T x={126} y={210} size={15} fill="var(--acc)" bold start>Fóvea (cerca de 2°)</T>
        <T x={126} y={229} size={15} fill="var(--ink2)" start>aqui o olho lê com nitidez</T>
        <Box x={274} y={50} w={160} h={30} stroke="var(--bad)" dash="5 4" />
        <T x={308} y={112} size={15} fill="var(--ink2)" bold>Visão periférica</T>
        <T x={308} y={131} size={15} fill="var(--ink2)">texto parado passa batido</T>
      </Monitor>
    ),
  },
  'norman-gulfs-diagram': {
    height: 250,
    draw: (
      <>
        <Box x={4} y={88} w={128} h={74} fill="var(--sel)" stroke="var(--acc)" />
        <T x={68} y={120} bold>Pessoa</T>
        <T x={68} y={141} size={15} fill="var(--ink2)">o que ela quer</T>
        <Box x={308} y={88} w={128} h={74} fill="var(--panel)" stroke="var(--mute)" />
        <T x={372} y={120} bold>Sistema</T>
        <T x={372} y={141} size={15} fill="var(--ink2)">o que ele fez</T>
        <Arrow id="ida" color="var(--acc)" d="M70 80C120 34 320 34 368 78" />
        <Arrow id="volta" color="var(--ok)" d="M370 170C320 216 120 216 72 172" />
        <T x={220} y={18} fill="var(--acc)" bold>Golfo da execução</T>
        <T x={220} y={70} size={15} fill="var(--ink2)">Como eu faço isso?</T>
        <T x={220} y={190} size={15} fill="var(--ink2)">Deu certo?</T>
        <T x={220} y={234} fill="var(--ok)" bold>Golfo da avaliação</T>
      </>
    ),
  },
  'ui-flaw-checkout': {
    height: 330,
    draw: (
      <>
        <Box x={2} y={2} w={436} h={326} r={10} fill="#fff" stroke="#d4d4d8" />
        <T x={22} y={32} size={15} fill="#18181b" bold start>Liquidação SPI: Mensagem ISO-20022 pacs.008</T>
        <line x1={3} x2={437} y1={48} y2={48} stroke="#e4e4e7" strokeWidth={1.5} />
        <T x={22} y={74} size={15} fill="#a8b0bb" start>DictKey EndToEnd</T>
        <Box x={22} y={84} w={396} h={38} r={4} fill="#fff" stroke="#ef4444" sw={2} />
        <T x={34} y={108} fill="#374151" start>ana@exemplo.com</T>
        <T x={22} y={138} size={15} fill="#71717a" start>Montante Fiduciário (BRL)</T>
        <Box x={22} y={170} w={396} h={38} r={4} fill="#fff" stroke="#22c55e" sw={2} />
        <T x={34} y={194} fill="#374151" start>150,00</T>
        <T x={22} y={240} size={15} fill="#8a8a93" start>efetivar pacs.008</T>
        <Box x={22} y={258} w={396} h={52} fill="#16a34a" />
        <T x={220} y={290} size={17} fill="#fff" bold>ENCERRAR MINHA CONTA</T>
      </>
    ),
  },
  'wcag-contrast-audit': {
    height: 154,
    draw: (
      <>
        <Contrast x={2} color="#999" ratio="2,85:1" result="reprova no AA" />
        <Contrast x={150} color="#767676" ratio="4,54:1" result="passa no AA" />
        <Contrast x={298} color="#595959" ratio="7,00:1" result="passa no AAA" />
      </>
    ),
  },
}
