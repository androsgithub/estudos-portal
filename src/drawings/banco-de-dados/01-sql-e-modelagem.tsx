import { Ban, BookOpen, Calendar, Package, Tag, User, UserX } from 'lucide-react'
import { ACC, AMBER, arrow, bad, BAD, BG, cross, duo, good, ico, INK, INK2, LINE, list, MARK, MUTE, o, OK, OKBG, p, PANEL, person, r, SEL, side, solo, STRONG, t, type Drawings } from '../kit'

/** Texto de código, com letra de largura fixa. */
const mono = (x: number, y: number, text: string, c = INK, s = 22, a: 'start' | 'middle' | 'end' = 'start') => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} style={{ fontFamily: 'ui-monospace, Consolas, monospace', whiteSpace: 'pre' }}>{text}</text>
type Cell = string | number
/** Tabela do banco: cabeçalho cinza e linhas. `look` pinta uma linha. */
const grid = (x: number, y: number, cols: number[], head: string[], rows: Cell[][], look: Record<number, { f?: string; c?: string }> = {}, h = 40) => {
  const w = cols.reduce((a, b) => a + b, 0), left = cols.map((_, i) => x + cols.slice(0, i).reduce((a, b) => a + b, 0))
  return <g>
    {r(x, y, w, h * (rows.length + 1), { r: 10, f: BG, c: MUTE })}{r(x, y, w, h, { r: 10, f: LINE, c: MUTE })}
    {head.map((c, i) => <g key={c}>{t(left[i] + cols[i] / 2, y + h * 0.68, c, { b: true, s: 21, c: INK2 })}</g>)}
    {rows.map((row, k) => <g key={k}>{look[k]?.f && r(x + 3, y + h * (k + 1) + 3, w - 6, h - 6, { r: 6, f: look[k].f })}
      {row.map((c, i) => <g key={i}>{t(left[i] + cols[i] / 2, y + h * (k + 1.68), String(c), { s: 21, c: look[k]?.c, b: !!look[k]?.c })}</g>)}</g>)}
  </g>
}

/** Desenhos dos exemplos de SQL e modelagem, pelo título do exemplo. */
export default {
  'O centavo que sobra': duo('Somando 0,1 com 0,2: em float8 dá 0,30000000000000004, e em numeric dá 0,3',
    bad('float8', <>{t(150, 70, '0,1 + 0,2', { s: 32, b: true })}{arrow(150, 92, 150, 134)}{r(12, 146, 276, 74, { r: 12, f: MARK, c: BAD, w: 3 })}{mono(150, 191, '0.30000000000000004', BAD, 23, 'middle')}{t(150, 276, 'o vizinho de 0,3', { b: true, c: BAD })}</>),
    good('numeric', <>{t(150, 70, '0,1 + 0,2', { s: 32, b: true })}{arrow(150, 92, 150, 134)}{r(12, 146, 276, 74, { r: 12, f: OKBG, c: OK, w: 3 })}{mono(150, 192, '0.3', OK, 28, 'middle')}{t(150, 276, 'a conta exata', { b: true, c: OK })}</>)),
  'Uma venda, dois meses': solo('Uma venda só. No relógio UTC são 0h30 de 1º de abril. No relógio de Brasília são 21h30 de 31 de março', <>
    {r(226, 18, 168, 60, { r: 14, f: SEL, c: ACC, w: 3 })}{t(310, 56, 'uma venda', { b: true, c: ACC, s: 25 })}{arrow(262, 84, 176, 122)}{arrow(358, 84, 444, 122)}
    {[['UTC', '1º de abril', '0h30', AMBER, MARK], ['Brasília', '31 de março', '21h30', OK, OKBG]].map(([a, d, h, c, f], i) => <g key={a} transform={`translate(${30 + i * 300} 130)`}>
      {r(0, 0, 260, 178, { r: 16, f, c, w: 3 })}{t(130, 38, a, { b: true, c })}{ico(Calendar, 44, 86, 44, c)}{t(154, 94, d, { b: true, s: 26 })}{t(130, 150, h, { s: 28 })}</g>)}
  </>),
  'O banco diz não': solo('Três linhas tentam entrar na tabela de pagamentos. O valor negativo para no check, o pedido 99 para na chave estrangeira e o código repetido para no unique', <>
    {[['valor: -5', 'check'], ['pedido: 99', 'chave estrangeira'], ['código repetido', 'unique']].map(([a, b], i) => <g key={a}>
      {r(12, 24 + i * 100, 190, 74, { r: 12, f: MARK, c: AMBER, w: 3 })}{t(107, 69 + i * 100, a, { b: true })}{arrow(210, 61 + i * 100, 250, 61 + i * 100, BAD)}
      {r(258, 24 + i * 100, 200, 74, { r: 12, f: PANEL, c: BAD, w: 3 })}{t(358, 69 + i * 100, b, { b: true, c: BAD })}</g>)}
    {p('M476 24V298', { c: BAD, w: 6 })}{ico(Ban, 546, 116, 70, BAD)}{t(546, 190, 'nada', { b: true })}{t(546, 220, 'entra', { b: true })}
  </>),
  'Quem some no JOIN': duo('Com join, a lista tem Ana, Bruno e Davi. Com left join, a Carla aparece com zero pedidos',
    bad('join', <>{grid(40, 24, [130, 90], ['cliente', 'pedidos'], [['Ana', 3], ['Bruno', 2], ['Davi', 1]], {}, 46)}{t(150, 256, 'e a Carla?', { b: true, c: BAD, s: 26 })}</>),
    good('left join', <>{grid(40, 24, [130, 90], ['cliente', 'pedidos'], [['Ana', 3], ['Bruno', 2], ['Carla', 0], ['Davi', 1]], { 2: { f: OKBG, c: OK } }, 46)}{t(150, 296, 'todos aparecem', { b: true, c: OK })}</>)),
  'O filtro no lugar errado': duo('Filtro no where: Carla e Davi são cortados. Filtro no on: eles ficam, com zero confirmados',
    bad('no where', <>{['Ana', 'Bruno', 'Carla', 'Davi'].map((n, i) => <g key={n}>{r(30, 20 + i * 58, 240, 48, { r: 10, f: i < 2 ? BG : MARK, c: i < 2 ? STRONG : BAD, d: i < 2 ? undefined : '7 6' })}{t(50, 51 + i * 58, n, { a: 'start', c: i < 2 ? INK : INK2 })}{i < 2 ? t(240, 51 + i * 58, '1', { b: true }) : cross(240, 44 + i * 58)}</g>)}{t(150, 292, 'cortou pessoas', { b: true, c: BAD })}</>),
    good('no on', <>{['Ana', 'Bruno', 'Carla', 'Davi'].map((n, i) => <g key={n}>{r(30, 20 + i * 58, 240, 48, { r: 10, f: i < 2 ? BG : OKBG, c: i < 2 ? STRONG : OK })}{t(50, 51 + i * 58, n, { a: 'start' })}{t(240, 51 + i * 58, i < 2 ? '1' : '0', { b: true, c: i < 2 ? INK : OK })}</g>)}{t(150, 292, 'cortou só pedidos', { b: true, c: OK })}</>)),
  'A ordem de verdade': solo('A consulta acontece nesta ordem: from, where, group by, having, select, order by. O select é o quinto', <>
    {['from', 'where', 'group by', 'having', 'select', 'order by'].map((x, i) => <g key={x}>
      {r(14 + (i % 3) * 206, 40 + Math.floor(i / 3) * 142, 180, 88, { r: 14, f: x === 'select' ? MARK : SEL, c: x === 'select' ? AMBER : ACC, w: 3 })}
      {t(34 + (i % 3) * 206, 72 + Math.floor(i / 3) * 142, String(i + 1), { b: true, c: x === 'select' ? AMBER : ACC })}{mono(108 + (i % 3) * 206, 98 + Math.floor(i / 3) * 142, x, INK, 25, 'middle')}
      {i % 3 < 2 && arrow(197 + (i % 3) * 206, 84 + Math.floor(i / 3) * 142, 217 + (i % 3) * 206, 84 + Math.floor(i / 3) * 142)}</g>)}
    {p('M516 134V156H104', { c: INK2, w: 3 })}{arrow(104, 156, 104, 178)}{t(310, 312, 'você escreve o select primeiro', { c: AMBER, b: true })}
  </>),
  'Cinco vezes dois': solo('5 movimentos ligados a 2 reservas formam 10 linhas. O saldo certo é 79 e a consulta mostra 158', <>
    {list(5, (i) => <g>{list(2, (k) => p(`M150 ${46 + i * 48}L292 ${94 + k * 96}`, { c: MUTE, w: 2 }))}{r(20, 28 + i * 48, 130, 36, { r: 8, f: SEL, c: ACC })}{t(85, 54 + i * 48, `movim. ${i + 1}`, { s: 21 })}</g>)}
    {list(2, (k) => <g>{r(292, 72 + k * 96, 130, 44, { r: 8, f: MARK, c: AMBER })}{t(357, 102 + k * 96, `reserva ${k + 1}`, { s: 21 })}</g>)}
    {t(221, 308, '5 × 2 = 10 linhas', { b: true, s: 25 })}
    {t(526, 80, 'certo', { c: OK, b: true })}{t(526, 122, '79', { s: 40, b: true, c: OK })}{t(526, 202, 'mostrou', { c: BAD, b: true })}{t(526, 246, '158', { s: 40, b: true, c: BAD })}
  </>),
  'Some antes de juntar': solo('Os 5 movimentos viram um total, 79. As 2 reservas viram um total, 3. Os dois totais se encontram: sobram 76', <>
    {list(5, (i) => r(20, 32 + i * 24, 116, 16, { r: 5, f: SEL, c: ACC }))}{t(78, 178, 'movimentos', { s: 21 })}{arrow(148, 88, 206, 88)}{r(216, 52, 130, 72, { r: 14, f: SEL, c: ACC, w: 3 })}{t(281, 99, '79', { b: true, s: 32, c: ACC })}
    {list(2, (i) => r(20, 226 + i * 24, 116, 16, { r: 5, f: MARK, c: AMBER }))}{t(78, 302, 'reservas', { s: 21 })}{arrow(148, 246, 206, 246)}{r(216, 210, 130, 72, { r: 14, f: MARK, c: AMBER, w: 3 })}{t(281, 257, '3', { b: true, s: 32, c: AMBER })}
    {arrow(356, 96, 426, 142)}{arrow(356, 238, 426, 192)}{r(436, 118, 164, 98, { r: 16, f: OKBG, c: OK, w: 3 })}{t(518, 154, 'disponível', { b: true, c: OK })}{t(518, 198, '76', { b: true, s: 34 })}
  </>),
  'Resumir ou acompanhar': duo('Com group by sobra uma linha, saldo 69. Com a janela ficam as quatro linhas, com o saldo de cada momento: 50, 49, 39 e 69',
    side('group by', <>{['+50', '−1', '−10', '+30'].map((x, i) => <g key={x}>{t(70, 62 + i * 46, x, { b: true, s: 24 })}{p(`M106 ${54 + i * 46}L160 ${122}`, { c: MUTE, w: 2 })}</g>)}{r(166, 88, 110, 68, { r: 12, f: SEL, c: ACC, w: 3 })}{t(221, 132, '69', { b: true, s: 30, c: ACC })}{t(150, 288, 'uma linha', { b: true })}</>),
    side('over', <>{[['+50', 50], ['−1', 49], ['−10', 39], ['+30', 69]].map(([x, s], i) => <g key={x}>{r(30, 26 + i * 56, 240, 46, { r: 10, c: i === 3 ? OK : STRONG, f: i === 3 ? OKBG : BG })}{t(80, 57 + i * 56, x, { s: 24 })}{arrow(130, 49 + i * 56, 166, 49 + i * 56)}{t(220, 57 + i * 56, String(s), { b: true, s: 24, c: i === 3 ? OK : INK })}</g>)}{t(150, 288, 'quatro linhas', { b: true })}</>)),
  'Retrato ou referência': solo('No cadastro, o moedor custava 179 e agora custa 189. No pedido de março está escrito 179, e continua assim', <>
    {r(20, 40, 256, 234, { r: 18, f: MARK, c: AMBER, w: 3 })}{t(148, 80, 'cadastro: muda', { b: true, c: AMBER })}{ico(Tag, 80, 158, 60, AMBER)}{t(186, 144, '179', { s: 28, c: MUTE })}{p('M160 134H212', { c: BAD, w: 3 })}{t(186, 190, '189', { s: 34, b: true })}{t(148, 248, 'o preço de hoje')}
    {r(344, 40, 256, 234, { r: 18, f: OKBG, c: OK, w: 3 })}{t(472, 80, 'pedido: não muda', { b: true, c: OK })}{ico(Package, 404, 158, 60, OK)}{t(512, 172, '179', { s: 38, b: true })}{t(472, 248, 'o preço de março')}
    {t(310, 164, '≠', { s: 40, b: true, c: INK2 })}
  </>),
  'Livro ou saldo': duo('O saldo guardado mostra só 69. O livro mostra compra de 50, venda de 1, transferência de 10 e compra de 30',
    side('Saldo', <>{r(60, 60, 180, 110, { r: 16, f: SEL, c: ACC, w: 3 })}{t(150, 134, '69', { s: 52, b: true, c: ACC })}{t(150, 226, 'por que 69?', { b: true, c: AMBER, s: 25 })}{t(150, 262, 'não dá para saber')}</>),
    side('Livro', <>{ico(BookOpen, 150, 36, 44, OK)}{[['compra', '+50'], ['venda', '−1'], ['transferência', '−10'], ['compra', '+30']].map(([a, q], i) => <g key={i}>{t(26, 98 + i * 42, a, { a: 'start' })}{t(274, 98 + i * 42, q, { a: 'end', b: true })}{p(`M24 ${108 + i * 42}H276`, { c: LINE, w: 2 })}</g>)}{t(26, 276, 'saldo', { a: 'start', b: true, c: OK })}{t(274, 276, '69', { a: 'end', b: true, c: OK, s: 27 })}</>)),
  'O e-mail de quem saiu': solo('A primeira Ana foi excluída, e a regra não olha para ela. A segunda Ana, ativa, entra com o mesmo e-mail. A terceira é recusada', <>
    {[[UserX, 'excluída', MUTE, PANEL, 'a regra não olha'], [User, 'ativa', OK, OKBG, 'entra'], [User, 'outra ativa', BAD, MARK, 'recusada']].map(([I, a, c, f, x], i) => <g key={a as string} transform={`translate(${14 + i * 202} 0)`}>
      {r(0, 34, 188, 200, { r: 16, f: f as string, c: c as string, w: 3, d: i === 0 ? '8 7' : undefined })}{ico(I as typeof User, 94, 88, 66, c as string)}{t(94, 156, 'ana@…', { b: true, s: 24 })}{t(94, 204, a as string, { c: i === 0 ? INK2 : INK })}
      {t(94, 284, x as string, { b: true, c: i === 0 ? INK2 : c as string, s: 21 })}</g>)}
  </>),
  'Quantas linhas?': solo('Esperava mudar 1 linha e o banco respondeu UPDATE 6. Com rollback, os preços voltam. Com commit, os seis ficam errados', <>
    {t(150, 48, 'eu esperava 1', { s: 25 })}{r(28, 70, 244, 78, { r: 14, f: MARK, c: AMBER, w: 3 })}{mono(150, 118, 'UPDATE 6', INK, 32, 'middle')}{person(150, 212, 'triste', 0.9, AMBER)}
    {arrow(284, 96, 356, 82, OK)}{arrow(284, 124, 356, 226, BAD)}
    {r(366, 36, 240, 104, { r: 16, f: OKBG, c: OK, w: 3 })}{mono(486, 78, 'rollback', OK, 27, 'middle')}{t(486, 116, 'tudo volta')}
    {r(366, 186, 240, 104, { r: 16, f: MARK, c: BAD, w: 3 })}{mono(486, 228, 'commit', BAD, 27, 'middle')}{t(486, 266, '6 preços errados')}
  </>),
  'Já existe ou não': solo('A linha da loja 1 em 2026 chega. A chave já existe? Se não, insere. Se sim, atualiza', <>
    {r(12, 116, 170, 90, { r: 14, f: SEL, c: ACC, w: 3 })}{t(97, 152, 'loja 1, 2026', { b: true, s: 21 })}{t(97, 186, 'número 5')}{arrow(190, 161, 232, 161)}
    {p('M318 78L400 161L318 244L236 161Z', { f: BG, c: INK2, w: 3 })}{t(318, 156, 'a chave')}{t(318, 184, 'existe?')}
    {arrow(374, 126, 434, 82, OK)}{t(386, 86, 'não', { b: true, c: OK })}{arrow(374, 196, 434, 240, AMBER)}{t(386, 252, 'sim', { b: true, c: AMBER })}
    {r(444, 40, 164, 80, { r: 14, f: OKBG, c: OK, w: 3 })}{t(526, 89, 'insere', { b: true, s: 25, c: OK })}{r(444, 202, 164, 80, { r: 14, f: MARK, c: AMBER, w: 3 })}{t(526, 251, 'atualiza', { b: true, s: 25, c: AMBER })}
  </>),
  'Rodar duas vezes': duo('Sem proteção, rodar duas vezes deixa quatro armazéns. Com not exists, a segunda vez grava zero e continuam dois',
    bad('Sem conferir', <>{list(4, (i) => <g>{r(40 + (i % 2) * 116, 40 + Math.floor(i / 2) * 84, 104, 70, { r: 10, f: i < 2 ? BG : MARK, c: i < 2 ? STRONG : BAD, w: 3 })}{t(92 + (i % 2) * 116, 83 + Math.floor(i / 2) * 84, `loja ${(i % 2) + 1}`)}</g>)}{t(150, 246, '2ª vez: mais 2')}{t(150, 286, 'repetiu', { b: true, c: BAD, s: 25 })}</>),
    good('not exists', <>{list(2, (i) => <g>{r(40 + i * 116, 40, 104, 70, { r: 10, f: OKBG, c: OK, w: 3 })}{t(92 + i * 116, 83, `loja ${i + 1}`)}</g>)}{o(150, 172, 34, { f: BG, c: OK, w: 3 })}{t(150, 182, '0', { b: true, s: 30, c: OK })}{t(150, 246, '2ª vez: nada')}{t(150, 286, 'continua certo', { b: true, c: OK, s: 25 })}</>)),
} satisfies Drawings
