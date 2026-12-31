import { ChefHat, Clock, Database, FileText, KeyRound, Lock, LockOpen, Mail, MailX, Monitor, Printer, Send, Utensils } from 'lucide-react'
import { ACC, AMBER, arrow, bad, BAD, BG, cross, duo, good, ico, INK, INK2, LINE, list, MARK, MUTE, o, OK, OKBG, p, PANEL, person, r, seal, SEL, solo, STRONG, t, tick, win, type Drawings } from '../kit'

/** Texto com letra de código. */
const mono = (x: number, y: number, text: string, c = INK, s = 22, a: 'start' | 'middle' | 'end' = 'middle') => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} style={{ fontFamily: 'ui-monospace, Consolas, monospace', whiteSpace: 'pre' }}>{text}</text>
/** Três caixas em pé, ligadas por setas: aba, método e banco. A última diz se o banco parou. */
const chain = (passed: boolean) => <>
  {r(40, 14, 220, 62, { r: 12, f: PANEL, c: STRONG })}{ico(Monitor, 74, 45, 34)}{t(100, 53, 'aba fechada', { a: 'start' })}{arrow(150, 80, 150, 112, AMBER, 4)}
  {r(40, 118, 220, 58, { r: 12, f: SEL, c: ACC, w: 3 })}{t(150, 154, 'seu método', { b: true })}
  {passed ? arrow(150, 180, 150, 212, AMBER, 4) : <>{p('M150 180V212', { c: MUTE, d: '6 6', w: 3 })}{cross(150, 196, 1)}</>}
  {r(40, 218, 220, 62, { r: 12, f: passed ? OKBG : MARK, c: passed ? OK : BAD, w: 3 })}{ico(Database, 74, 249, 36, passed ? OK : BAD)}{t(104, 257, passed ? 'parou' : 'trabalhando', { a: 'start', b: true })}
  {t(150, 314, passed ? 'o recado chegou' : 'para ninguém', { b: true, c: passed ? OK : BAD })}
</>
/** As voltas de um laço, uma embaixo da outra. */
const turns = (marks: (boolean | null)[]) => <>{marks.map((ok, i) => <g key={i}>{r(36, 18 + i * 60, 228, 48, { r: 10, f: ok === null ? BG : ok ? OKBG : MARK, c: ok === null ? MUTE : ok ? OK : BAD, w: 3, d: ok === null ? '8 7' : undefined })}{t(60, 50 + i * 60, `volta ${i + 1}`, { a: 'start', c: ok === null ? MUTE : INK, b: ok !== null })}{ok === null ? null : ok ? tick(232, 43 + i * 60) : cross(232, 42 + i * 60)}</g>)}</>

/** Desenhos dos exemplos de Assíncrono e concorrência, pelo título do exemplo. */
export default {
  'O garçom não espera na cozinha': duo('Com .Result, o garçom fica parado ao lado da cozinha, e as duas mesas esperam. Com await, a cozinha trabalha e o garçom atende a outra mesa',
    bad('.Result', <>{ico(ChefHat, 74, 62, 72, AMBER)}{t(74, 124, 'cozinha')}{person(190, 58, 'neutra', 0.9)}{t(190, 152, 'parado', { b: true, c: BAD })}{[80, 220].map((x) => <g key={x}>{person(x, 206, 'triste', 0.7, MUTE)}</g>)}{t(150, 304, 'as mesas esperam', { b: true, c: BAD })}</>),
    good('await', <>{ico(ChefHat, 74, 62, 72, AMBER)}{t(74, 124, 'cozinha')}{ico(Utensils, 202, 62, 52, OK)}{t(202, 124, 'cuida sozinha', { s: 21 })}{person(76, 206, 'feliz', 0.8, OK)}{arrow(122, 214, 166, 214, OK, 4)}{person(220, 206, 'feliz', 0.7, MUTE)}{t(150, 304, 'e ele atende outra', { b: true, c: OK })}</>)),
  'Uma de cada vez ou juntas': solo('Em fila, três cotações de 1 segundo terminam em 3 segundos. Juntas, as três terminam em 1 segundo', <>
    {t(18, 34, 'uma de cada vez', { a: 'start', b: true })}{t(18, 172, 'juntas', { a: 'start', b: true })}
    {list(3, (i) => <g>{r(18 + i * 150, 50, 144, 44, { r: 8, f: MARK, c: AMBER, w: 3 })}{t(90 + i * 150, 80, `cotação ${i + 1}`)}</g>)}
    {arrow(18, 116, 466, 116, INK2)}{t(546, 82, '3 segundos', { b: true, c: AMBER, s: 24 })}
    {list(3, (i) => <g>{r(18, 186 + i * 42, 144, 36, { r: 8, f: OKBG, c: OK, w: 3 })}{t(90, 212 + i * 42, `cotação ${i + 1}`)}</g>)}
    {p('M168 180V312', { c: OK, w: 3, d: '7 7' })}{t(244, 252, '1 segundo', { b: true, c: OK, s: 24 })}{t(452, 252, 'o tempo da mais lenta')}
  </>),
  'A tarefa sem dono': duo('Sem await, o e-mail falha e a tela diz tudo certo. Com await, o erro chega ao programa, que anota e tenta outra vez',
    bad('Sem await', <>{win(<>{seal(58, 88, true, 0.9)}{t(92, 96, 'Tudo certo!', { a: 'start', b: true })}{p('M24 134H276', { c: LINE })}{ico(MailX, 150, 194, 84, BAD)}{t(150, 270, 'o e-mail falhou')}{t(150, 300, 'e ninguém viu', { b: true, c: BAD })}</>)}</>),
    good('Com await', <>{win(<>{ico(MailX, 84, 104, 70, BAD)}{arrow(130, 104, 184, 104, AMBER, 4)}{ico(FileText, 224, 104, 62, AMBER)}{t(84, 166, 'falhou')}{t(224, 166, 'log')}{r(36, 196, 228, 54, { r: 10, f: OKBG, c: OK, w: 3 })}{t(150, 231, 'tentar de novo', { b: true })}{t(150, 296, 'o erro chega em você', { b: true, c: OK })}</>)}</>)),
  'O pedido de parar': duo('A aba foi fechada. Sem passar o token, o banco continua trabalhando para ninguém. Passando o token, o banco para',
    bad('Token esquecido', chain(false)), good('Token passado', chain(true))),
  'O motivo estava no corpo': duo('Só com o status, o log mostra 422 e uma interrogação. Lendo o corpo, mostra 422 e o motivo: limite de 10 por hora',
    bad('Só o status', <>{win(<>{t(28, 82, 'log', { a: 'start', c: INK2 })}{mono(150, 158, '422', BAD, 56)}{t(150, 236, 'recusou.', { b: true })}{t(150, 276, 'por quê?', { b: true, c: BAD })}</>)}</>),
    good('Com o corpo', <>{win(<>{t(28, 82, 'log', { a: 'start', c: INK2 })}{mono(150, 138, '422', INK, 44)}{r(28, 166, 244, 84, { r: 12, f: OKBG, c: OK, w: 3 })}{t(150, 201, 'limite de 10', { b: true })}{t(150, 232, 'consultas por hora', { b: true })}{t(150, 294, 'agora dá para agir', { c: OK, b: true })}</>)}</>)),
  '200 com um não dentro': solo('Por fora, a resposta traz um 200 verde. Dentro, a mensagem diz: em manutenção. A loja que só olha por fora grava frete zero', <>
    {r(16, 70, 210, 150, { r: 14, f: OKBG, c: OK, w: 3 })}{p('M18 78L121 156L224 78', { c: OK, w: 3 })}{t(121, 204, '200', { b: true, s: 36, c: OK })}{t(121, 262, 'por fora', { b: true })}
    {arrow(236, 146, 278, 146)}
    {r(290, 50, 316, 190, { r: 14, f: BG, c: BAD, w: 3 })}{t(448, 96, 'Estamos em', { s: 26 })}{t(448, 132, 'manutenção.', { s: 26, b: true })}{lines2(330, 164)}{seal(576, 218, false, 0.9)}{t(448, 282, 'por dentro', { b: true, c: BAD })}
  </>),
  'A torneira que se fecha': duo('Nos dois casos o arquivo abre e dá erro no meio. Sem using, ele fica aberto. Com using, ele é fechado',
    bad('Sem using', <>{step(24, 'abre o arquivo', ACC, SEL)}{arrow(150, 82, 150, 106)}{step(112, 'dá erro', BAD, MARK)}{p('M150 170V194', { c: MUTE, d: '6 6', w: 3 })}{r(40, 200, 220, 72, { r: 12, f: BG, c: BAD, w: 3 })}{ico(LockOpen, 78, 236, 40, BAD)}{t(110, 244, 'ficou aberto', { a: 'start', b: true })}{t(150, 310, 'o próximo não lê', { c: BAD, b: true })}</>),
    good('Com using', <>{step(24, 'abre o arquivo', ACC, SEL)}{arrow(150, 82, 150, 106)}{step(112, 'dá erro', BAD, MARK)}{arrow(150, 170, 150, 194, OK, 4)}{r(40, 200, 220, 72, { r: 12, f: OKBG, c: OK, w: 3 })}{ico(Lock, 78, 236, 40, OK)}{t(110, 244, 'fechou', { a: 'start', b: true })}{t(150, 310, 'o próximo lê normal', { c: OK, b: true })}</>)),
  'Um por vez na impressora': duo('Sem trava, as etiquetas de Ana e Beto saem uma por cima da outra. Com trava, sai a de Ana, e a de Beto espera',
    bad('Sem trava', <>{ico(Printer, 150, 66, 92, INK2)}{r(62, 130, 176, 96, { r: 6, c: BAD, w: 3 })}{t(144, 174, 'Ana, Rua A', { b: true, c: ACC })}{t(156, 192, 'Beto, Rua B', { b: true, c: AMBER })}{t(150, 278, 'as duas na mesma folha', { b: true, c: BAD })}</>),
    good('Com trava', <>{ico(Printer, 88, 66, 92, INK2)}{r(18, 130, 140, 66, { r: 6, f: OKBG, c: OK, w: 3 })}{t(88, 170, 'Ana, Rua A', { b: true })}{ico(Lock, 188, 84, 44, OK)}{r(172, 130, 118, 66, { r: 6, f: BG, c: MUTE, w: 3, d: '8 7' })}{t(231, 170, 'Beto', { c: INK2, b: true })}{t(231, 228, 'espera', { c: INK2 })}{t(88, 228, 'imprime', { c: OK, b: true })}{t(150, 278, 'uma folha para cada', { b: true, c: OK })}</>)),
  'A chave ficou lá dentro': solo('Uma pessoa está dentro da sala com a única chave. Ela mesma pede a chave na porta de dentro, e espera por si mesma para sempre', <>
    {r(14, 24, 372, 226, { r: 18, f: PANEL, c: ACC, w: 4 })}{t(200, 60, 'imprimir o lote', { b: true, c: ACC })}
    {person(96, 126, 'triste', 1)}{ico(KeyRound, 182, 150, 46, OK)}{t(96, 236, 'tem a chave', { b: true, c: OK })}
    {r(228, 92, 140, 138, { r: 14, f: MARK, c: BAD, w: 3 })}{ico(Lock, 298, 132, 46, BAD)}{t(298, 184, 'imprimir', { b: true })}{t(298, 214, 'uma')}
    {ico(Clock, 500, 96, 84, BAD)}{t(500, 180, 'pede a chave', { b: true })}{t(500, 212, 'que já é dela')}{t(310, 300, 'espera por si mesma, para sempre', { b: true, c: BAD })}
  </>),
  'Um erro não encerra o turno': duo('Sem try, a volta 2 dá erro e as outras não acontecem. Com try, a volta 2 dá erro e as voltas 3 e 4 seguem',
    bad('Sem try', <>{turns([true, false, null, null])}{t(150, 300, 'o programa parou', { b: true, c: BAD })}</>),
    good('Com try', <>{turns([true, false, true, true])}{t(150, 300, 'anota e segue', { b: true, c: OK })}</>)),
  'Acordou cedo demais': solo('Na linha do tempo, o job chega 160 milissegundos antes das 10 horas. O painel marca sucesso, e o e-mail continua parado', <>
    {arrow(20, 96, 600, 96, INK2)}{p('M420 58V134', { c: ACC, w: 4 })}{t(420, 40, '10h: hora do e-mail', { b: true, c: ACC })}
    {o(256, 96, 16, { f: AMBER })}{t(214, 40, 'o job acorda', { b: true, c: AMBER })}{p('M278 122H414M290 114L278 122L290 130M402 114L414 122L402 130', { c: AMBER, w: 3 })}{t(346, 156, '160 ms', { b: true, c: AMBER })}
    {r(24, 194, 268, 112, { r: 14, f: OKBG, c: OK, w: 3 })}{t(158, 230, 'no painel')}{seal(76, 266, true, 0.85)}{t(108, 275, 'sucesso', { a: 'start', b: true, s: 26 })}
    {r(328, 194, 268, 112, { r: 14, f: MARK, c: BAD, w: 3 })}{t(462, 230, 'na fila de saída')}{ico(Mail, 382, 268, 46, BAD)}{t(414, 275, 'parado', { a: 'start', b: true, s: 26 })}
  </>),
  'Quatro horas de quem?': solo('Régua com as horas de Brasília, de 0h a 5h. A manutenção vai de meia-noite e meia às 2h. O cron de 4h em UTC cai à 1h, no meio dela', <>
    {r(20, 20, 262, 60, { r: 12, f: SEL, c: ACC, w: 3 })}{mono(151, 58, '0 4 * * * UTC', INK, 24)}{arrow(151, 86, 151, 150, ACC, 4)}{ico(Send, 151, 178, 36, ACC)}
    {r(95, 206, 157, 46, { r: 6, f: MARK, c: BAD, w: 3 })}
    {p('M36 252H592', { c: INK2, w: 3 })}{list(6, (i) => <g>{p(`M${42 + i * 106} 246V262`, { c: INK2, w: 3 })}{t(42 + i * 106, 290, `${i}h`, { b: i === 1 || i === 4, c: i === 1 ? BAD : INK })}</g>)}
    {t(174, 237, 'manutenção', { b: true, c: BAD })}{t(317, 320, 'horas em Brasília', { c: INK2, s: 21 })}
    {r(362, 20, 208, 60, { r: 12, f: BG, c: MUTE, w: 3, d: '8 7' })}{t(466, 58, 'você pensou aqui', { c: INK2 })}{p('M466 88V232M456 220L466 232L476 220', { c: MUTE, w: 3, d: '7 7' })}
  </>),
} satisfies Drawings

function step(y: number, text: string, c: string, f: string) { return <g>{r(40, y, 220, 56, { r: 12, f, c, w: 3 })}{t(150, y + 36, text, { b: true })}</g> }
function lines2(x: number, y: number) { return <g>{[190, 150].map((w, i) => <rect key={w} x={x} y={y + i * 24} width={w} height={9} rx={4} fill={STRONG} />)}</g> }
