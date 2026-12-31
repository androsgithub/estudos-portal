import { Bell, Database, DoorOpen, EyeOff, FileText, Fingerprint, Gift, Globe, Image, KeyRound, Lock, Monitor, PenLine, Server, ShieldCheck, Store, Truck, Upload } from 'lucide-react'
import { ACC, AMBER, arrow, bad, BAD, BG, cross, duo, good, ico, INK, INK2, LINE, list, MARK, MUTE, OK, OKBG, p, PANEL, person, r, SEL, side, solo, STRONG, t, tick, win, type Drawings } from '../kit'

/** Texto com letra de código. */
const mono = (x: number, y: number, text: string, c = INK, s = 22, a: 'start' | 'middle' | 'end' = 'middle') => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} style={{ fontFamily: 'ui-monospace, Consolas, monospace', whiteSpace: 'pre' }}>{text}</text>
/** Caixa com um texto no meio. */
const card = (x: number, y: number, w: number, h: number, text: string, c = STRONG, f = BG, b = true) => <g>{r(x, y, w, h, { r: 12, f, c, w: 3 })}{t(x + w / 2, y + h / 2 + 8, text, { b })}</g>

/** Desenhos dos exemplos de Defesas da API, pelo título do exemplo. */
export default {
  'A porta que ninguém olhou': duo('A versão 2 tem cadeado e alguém vigiando. A versão 1 está com a porta aberta e ninguém por perto',
    good('Versão 2', <>{ico(Lock, 92, 96, 100, OK)}{person(218, 74, 'feliz', 0.95)}{t(218, 178, 'o time', { b: true })}{card(40, 206, 220, 52, 'login e testes', OK, OKBG)}{t(150, 304, 'vigiada', { s: 26, b: true, c: OK })}</>),
    bad('Versão 1', <>{ico(DoorOpen, 92, 96, 112, BAD)}{r(162, 40, 116, 112, { r: 12, c: MUTE, d: '8 7' })}{t(220, 104, 'ninguém', { s: 21 })}{card(40, 206, 220, 52, 'ainda no ar', BAD, MARK)}{t(150, 304, 'esquecida', { s: 26, b: true, c: BAD })}</>)),
  'De que lado da linha': solo('Do lado de fora: a tela, o arquivo e a transportadora. No meio, a linha onde se confere. Do lado de dentro: a API e o banco', <>
    {t(110, 36, 'lado de fora', { b: true, c: AMBER, s: 24 })}{t(506, 36, 'lado de dentro', { b: true, c: OK, s: 24 })}
    {([['a tela', Monitor], ['um arquivo', Upload], ['a transportadora', Truck]] as const).map(([n, I], i) => <g key={n}>{r(12, 58 + i * 88, 236, 72, { r: 14, f: MARK, c: AMBER, w: 3 })}{ico(I, 46, 94 + i * 88, 38, AMBER)}{t(76, 102 + i * 88, n, { a: 'start', b: true, s: 21 })}{arrow(254, 94 + i * 88, 290, 94 + i * 88, AMBER, 4)}</g>)}
    {p('M322 22V250', { c: BAD, w: 5, d: '12 10' })}{ico(ShieldCheck, 322, 278, 44, BAD)}{t(322, 322, 'conferir', { b: true, c: BAD })}
    {arrow(354, 182, 398, 182, OK, 4)}{r(404, 58, 204, 248, { r: 16, f: OKBG, c: OK, w: 3 })}{ico(Server, 506, 104, 54, OK)}{t(506, 158, 'a API', { b: true })}{ico(Database, 506, 220, 54, OK)}{t(506, 276, 'o banco', { b: true })}
  </>),
  'Quanto a falha alcança': duo('Com o usuário dono do banco, a falha lê, altera e apaga. Com o usuário limitado, ela lê e altera, mas não apaga',
    bad('Usuário dono', <>{['ler', 'alterar', 'apagar'].map((x, i) => <g key={x}>{card(24, 20 + i * 76, 180, 60, x, BAD, MARK)}{tick(248, 50 + i * 76, 1.3, BAD)}</g>)}{t(150, 294, 'a falha leva tudo', { b: true, c: BAD, s: 24 })}</>),
    good('Usuário limitado', <>{['ler', 'alterar'].map((x, i) => <g key={x}>{card(24, 20 + i * 76, 180, 60, x, AMBER, MARK)}{tick(248, 50 + i * 76, 1.3, AMBER)}</g>)}{r(24, 172, 180, 60, { r: 12, c: MUTE, d: '8 7' })}{t(114, 210, 'apagar', { c: INK2 })}{ico(Lock, 248, 202, 40, OK)}{t(150, 294, 'a falha para aqui', { b: true, c: OK, s: 24 })}</>)),
  'Colado ou separado': duo('Colado, o texto da pessoa entra no meio do comando. Separado, o comando tem um espaço reservado e o texto vai ao lado, como valor',
    bad('Colado', <>{t(150, 30, 'o comando', { c: INK2 })}{r(14, 44, 272, 136, { r: 14, f: MARK, c: BAD, w: 3 })}{mono(30, 80, 'nome LIKE', INK, 22, 'start')}{mono(30, 116, "'%' OR 1=1", BAD, 23, 'start')}{mono(30, 152, "--%'", BAD, 23, 'start')}{arrow(150, 190, 150, 224, BAD)}{t(150, 256, 'virou ordem', { b: true, s: 25, c: BAD })}{t(150, 298, 'mostra tudo')}</>),
    good('Separado', <>{t(150, 30, 'o comando', { c: INK2 })}{r(14, 44, 272, 58, { r: 14, f: OKBG, c: OK, w: 3 })}{mono(150, 81, 'nome LIKE @p0', INK, 22)}{t(150, 136, 'o valor', { c: INK2 })}{r(14, 150, 272, 58, { r: 14, f: SEL, c: ACC, w: 3 })}{mono(150, 187, "' OR 1=1 --", ACC, 22)}{t(150, 256, 'é só um texto', { b: true, s: 25, c: OK })}{t(150, 298, 'não acha nada')}</>)),
  'A pasta que começa igual': solo('A comparação sem barra aceita manuais e também manuais-internos. Com a barra no fim, só manuais passa', <>
    {t(150, 36, 'compara sem a barra', { b: true, c: BAD })}{t(464, 36, 'compara com a barra', { b: true, c: OK })}{p('M308 16V316', { c: LINE, d: '6 7' })}
    {[['/manuais', BAD], ['/manuais/', OK]].map(([x, c], i) => <g key={x}>{r(16 + i * 314, 54, 274, 52, { r: 10, f: PANEL, c, w: 3 })}{mono(153 + i * 314, 88, x, c, 24)}</g>)}
    {[0, 1].map((i) => <g key={i}>
      {mono(18 + i * 314, 150, '/manuais/', OK, 21, 'start')}{mono(18 + i * 314, 178, 'garantia.txt', INK, 21, 'start')}{tick(264 + i * 314, 160, 1.3)}
      {p(`M${18 + i * 314} 200h270`, { c: LINE, w: 2 })}
      {mono(18 + i * 314, 234, '/manuais-internos/', BAD, 21, 'start')}{mono(18 + i * 314, 262, 'custos.txt', INK, 21, 'start')}{i === 0 ? tick(264, 262, 1.3, BAD) : cross(578, 262, 1.2, OK)}
    </g>)}
    {t(150, 314, 'o segredo passou', { b: true, c: BAD })}{t(464, 314, 'o segredo ficou', { b: true, c: OK })}
  </>),
  'A etiqueta e o conteúdo': duo('A etiqueta diz foto PNG, escrita por quem enviou. O conteúdo começa com a palavra script: não é foto',
    side('A etiqueta', <>{r(40, 26, 220, 150, { r: 14, f: SEL, c: ACC, w: 3 })}{ico(Image, 150, 72, 56, ACC)}{mono(150, 144, 'foto.png', ACC, 25)}{t(150, 222, 'quem escreveu?')}{t(150, 256, 'quem enviou', { b: true, s: 25, c: AMBER })}{t(150, 300, 'não prova nada', { c: INK2 })}</>),
    side('O conteúdo', <>{r(40, 26, 220, 150, { r: 14, f: MARK, c: BAD, w: 3 })}{ico(FileText, 150, 72, 56, BAD)}{mono(150, 144, '<script>', BAD, 25)}{t(150, 222, 'os primeiros bytes')}{t(150, 256, 'não é foto', { b: true, s: 25, c: BAD })}{t(150, 300, 'recusar', { b: true, c: OK })}</>)),
  'Texto ou marca': duo('Com innerHTML, a avaliação vira parte da página e roda. Com textContent, ela aparece escrita, sem rodar',
    bad('innerHTML', <>{win(<>{t(150, 84, 'Avaliações', { b: true })}{r(28, 104, 244, 92, { r: 12, f: MARK, c: BAD, w: 3 })}{ico(Bell, 72, 150, 48, BAD)}{t(178, 158, 'rodou', { s: 28, b: true, c: BAD })}{t(150, 242, 'com a sessão')}{t(150, 272, 'de quem abriu', { b: true })}</>)}</>),
    good('textContent', <>{win(<>{t(150, 84, 'Avaliações', { b: true })}{r(28, 104, 244, 92, { r: 12, f: OKBG, c: OK, w: 3 })}{mono(150, 142, '<img src=x', INK, 22)}{mono(150, 174, 'onerror=...>', INK, 22)}{t(150, 242, 'só letras')}{t(150, 272, 'na tela', { b: true, c: OK })}</>)}</>)),
  'O que o CORS não segura': solo('Outro site chama a API. A chamada chega e a API grava. A resposta volta, mas o navegador não deixa o outro site ler', <>
    {r(12, 84, 162, 150, { r: 16, f: MARK, c: AMBER, w: 3 })}{ico(Globe, 93, 134, 64, AMBER)}{t(93, 204, 'outro site', { b: true })}
    {r(446, 84, 162, 150, { r: 16, f: SEL, c: ACC, w: 3 })}{ico(Server, 527, 134, 64, ACC)}{t(527, 204, 'a sua API', { b: true })}
    {t(310, 96, 'chama', { b: true, c: BAD })}{arrow(184, 118, 436, 118, BAD, 4)}
    {t(310, 246, 'resposta', { b: true, c: OK })}{arrow(436, 202, 262, 202, OK, 4)}{r(220, 168, 30, 68, { r: 6, f: OK })}{cross(200, 202, 1)}
    {t(527, 278, 'gravou', { s: 27, b: true, c: BAD })}{t(182, 278, 'não consegue ler', { s: 24, b: true, c: OK })}
  </>),
  'A moldura invisível': duo('A pessoa vê um botão de brinde. Por cima, transparente, está o botão confirmar da loja. Com frame-ancestors none, a loja não aparece na moldura',
    bad('Por cima, sem ver', <>{win(<>{ico(Gift, 150, 92, 62, AMBER)}{card(56, 138, 188, 60, 'ganhe já', AMBER, MARK)}{r(40, 126, 222, 84, { r: 12, f: 'none', c: BAD, d: '9 7', w: 3 })}{t(150, 244, 'confirmar', { b: true, c: BAD, s: 25 })}{t(150, 288, 'o clique vai para a loja')}</>)}</>),
    good("frame-ancestors 'none'", <>{win(<>{ico(Gift, 150, 92, 62, AMBER)}{card(56, 138, 188, 60, 'ganhe já', AMBER, MARK)}{ico(Store, 118, 238, 44, OK)}{cross(176, 238, 1.3, OK)}{t(150, 288, 'a loja não abre ali', { b: true, c: OK })}</>)}</>)),
  'Três ferramentas': solo('Hash: diz se mudou e não volta. Cifra: esconde e volta com a chave. Assinatura: todos leem, e prova quem escreveu', <>
    {([['Hash', 'mudou?', ['não volta', 'sem chave'], Fingerprint, AMBER, MARK], ['Cifra', 'esconde', ['volta ao texto', 'com a chave'], EyeOff, ACC, SEL], ['Assinatura', 'quem foi?', ['todos leem', 'com a chave'], PenLine, OK, OKBG]] as const).map(([n, d, l, I, c, f], i) => <g key={n}>
      {r(10 + i * 204, 12, 192, 306, { r: 16, f, c, w: 3 })}{ico(I, 106 + i * 204, 62, 56, c)}{t(106 + i * 204, 130, n, { s: 27, b: true, c })}{t(106 + i * 204, 174, d, { s: 25, b: true })}{l.map((x, k) => <g key={x}>{t(106 + i * 204, 232 + k * 42, x)}</g>)}</g>)}
  </>),
  'O chaveiro que foi junto': duo('Com as chaves dentro do contêiner velho, elas somem com ele. Com as chaves em um volume, o contêiner novo usa as mesmas',
    bad('Dentro do contêiner', <>{r(20, 24, 118, 150, { r: 14, c: MUTE, d: '9 7', w: 3 })}{t(79, 58, 'velho', { c: INK2 })}{ico(KeyRound, 79, 112, 56, MUTE)}{cross(79, 112, 2.4)}{card(162, 24, 118, 150, 'novo', ACC, SEL)}{t(150, 226, 'as chaves sumiram', { b: true, c: BAD, s: 24 })}{t(150, 274, 'todos deslogados')}</>),
    good('Em um volume', <>{r(20, 24, 118, 86, { r: 14, c: MUTE, d: '9 7', w: 3 })}{t(79, 74, 'velho', { c: INK2 })}{card(162, 24, 118, 86, 'novo', ACC, SEL)}{arrow(221, 164, 221, 118, OK, 4)}{r(62, 170, 218, 72, { r: 14, f: OKBG, c: OK, w: 3 })}{ico(KeyRound, 104, 206, 46, OK)}{t(200, 214, 'as chaves', { b: true })}{t(150, 292, 'ninguém percebe', { b: true, c: OK, s: 24 })}</>)),
  'Apagar não troca': solo('O primeiro commit tem a chave. O segundo a apagou, mas o histórico ainda mostra o primeiro. Trocar a chave é o que resolve', <>
    {p('M92 84H330', { c: STRONG, w: 6 })}
    {([[92, BAD, MARK, 'entrou', 'a chave'], [330, AMBER, BG, 'apagou', 'o arquivo']] as const).map(([x, c, f, a, b], i) => <g key={a}><circle cx={x} cy={84} r={34} fill={f} stroke={c} strokeWidth={4} />{i === 0 ? ico(KeyRound, x, 84, 40, c) : cross(x, 84, 1.1, c)}{t(x, 152, a, { b: true })}{t(x, 180, b)}</g>)}
    {r(16, 214, 388, 98, { r: 14, f: MARK, c: BAD, w: 3 })}{t(210, 250, 'o histórico ainda mostra', { b: true, c: BAD })}{mono(210, 288, 'chave-falsa-123', INK, 24)}
    {p('M424 24V312', { c: LINE, d: '6 7' })}{r(444, 24, 166, 288, { r: 16, f: OKBG, c: OK, w: 3 })}{ico(KeyRound, 527, 78, 62, OK)}{t(527, 146, 'trocar', { s: 28, b: true, c: OK })}{t(527, 192, 'a antiga')}{t(527, 220, 'não abre mais')}{t(527, 280, 'resolve', { s: 25, b: true })}
  </>),
  'Todos com o mesmo IP': duo('Sem configurar, três clientes passam pelo proxy e a API vê um IP só. Configurada, a API vê três IPs diferentes',
    bad('Sem configurar', <>{list(3, (i) => <g>{person(38, 38 + i * 78, 'triste', 0.6)}{arrow(72, 44 + i * 78, 112, 100 + i * 20, INK2)}</g>)}{card(116, 92, 78, 76, 'proxy', AMBER, MARK)}{arrow(197, 130, 217, 130, BAD, 4)}{r(222, 78, 74, 104, { r: 12, f: BG, c: BAD, w: 3 })}{t(259, 142, '1 IP', { b: true, c: BAD })}{t(150, 300, 'um limite para todos', { b: true, c: BAD })}</>),
    good('Configurada', <>{list(3, (i) => <g>{person(38, 38 + i * 78, 'feliz', 0.6)}{arrow(72, 44 + i * 78, 112, 100 + i * 20, INK2)}</g>)}{card(116, 92, 78, 76, 'proxy', AMBER, MARK)}{arrow(197, 130, 217, 130, OK, 4)}{r(222, 78, 74, 104, { r: 12, f: OKBG, c: OK, w: 3 })}{t(259, 142, '3 IPs', { b: true, c: OK })}{t(150, 300, 'um limite para cada', { b: true, c: OK })}</>)),
  'Quem escreveu o endereço': solo('O cabeçalho X-Forwarded-For tem dois IPs. O primeiro foi escrito por quem chamou e pode ser inventado. O último foi escrito pelo seu proxy e vale', <>
    {mono(310, 40, 'X-Forwarded-For', INK2, 24)}
    {r(24, 62, 270, 74, { r: 14, f: MARK, c: BAD, w: 3 })}{mono(159, 108, '1.2.3.4', BAD, 30)}{t(310, 114, ',', { s: 34, b: true })}{r(326, 62, 270, 74, { r: 14, f: OKBG, c: OK, w: 3 })}{mono(461, 108, '203.0.113.5', OK, 30)}
    {arrow(159, 190, 159, 146, BAD, 4)}{arrow(461, 190, 461, 146, OK, 4)}
    {t(159, 222, 'escrito por quem chamou', { b: true })}{t(461, 222, 'escrito pelo seu proxy', { b: true })}
    {cross(54, 282, 1.3)}{t(182, 290, 'pode ser mentira', { b: true, c: BAD, s: 24 })}{tick(374, 282, 1.3)}{t(484, 290, 'é este que vale', { b: true, c: OK, s: 24 })}
  </>),
  'As primeiras horas': solo('Quatro passos em ordem: cortar sessões e chaves, guardar os logs, medir quem foi atingido, avisar as pessoas e a ANPD', <>
    {([['cortar', 'sessões', 'e chaves', BAD, MARK], ['guardar', 'os logs,', 'a prova', AMBER, MARK], ['medir', 'quem e', 'quando', ACC, SEL], ['avisar', 'pessoas', 'e ANPD', OK, OKBG]] as const).map(([n, a, b, c, f], i) => <g key={n}>
      {r(6 + i * 154, 78, 140, 196, { r: 14, f, c, w: 3 })}<circle cx={76 + i * 154} cy={78} r={27} fill={c} />{t(76 + i * 154, 87, i + 1, { s: 26, b: true, c: BG })}{t(76 + i * 154, 150, n, { s: 25, b: true, c })}{t(76 + i * 154, 202, a, { s: 21 })}{t(76 + i * 154, 230, b, { s: 21 })}</g>)}
    {arrow(20, 310, 600, 310, INK2, 4)}{t(310, 36, 'nesta ordem', { b: true, s: 24 })}
  </>),
} satisfies Drawings
