import { Coffee, Database, FileText, HardDrive, Mail, Moon, Search, Server, ShieldCheck, Tag, User } from 'lucide-react'
import { ACC, AMBER, arrow, bad, BAD, BG, cross, duo, good, ico, INK, INK2, LINE, list, MARK, MUTE, o, OK, OKBG, p, PANEL, person, r, seal, SEL, side, solo, STRONG, t, tick, type Drawings } from '../kit'

/** Texto de código, com letra de largura fixa. */
const mono = (x: number, y: number, text: string, c = INK, s = 22, a: 'start' | 'middle' | 'end' = 'start') => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} style={{ fontFamily: 'ui-monospace, Consolas, monospace', whiteSpace: 'pre' }}>{text}</text>
/** Passo com uma marca: feito, recusado ou desfeito. */
const step = (y: number, text: string, state: 'ok' | 'erro' | 'desfeito') => <g>
  {r(24, y, 252, 54, { r: 12, f: state === 'ok' ? OKBG : state === 'erro' ? MARK : PANEL, c: state === 'ok' ? OK : state === 'erro' ? BAD : MUTE, d: state === 'desfeito' ? '7 6' : undefined, w: 3 })}
  {t(44, y + 35, text, { a: 'start', c: state === 'desfeito' ? INK2 : INK })}{state === 'erro' ? cross(248, y + 27) : state === 'ok' ? tick(248, y + 27) : null}</g>
/** Mensagem numerada da fila. */
const mail = (x: number, y: number, n: number, c: string, f: string) => <g>{r(x, y, 80, 66, { r: 10, f, c, w: 3 })}{ico(Mail, x + 28, y + 33, 28, c)}{t(x + 58, y + 41, String(n), { b: true, s: 24 })}</g>

/** Desenhos dos exemplos de PostgreSQL na prática, pelo título do exemplo. */
export default {
  'Tudo ou nada': duo('Sem transação, o pedido fica gravado e a baixa falha. Com transação, a baixa falha e o pedido também é desfeito',
    bad('Soltos', <>{step(40, 'pedido', 'ok')}{step(116, 'baixa', 'erro')}{t(150, 234, 'ficou o pedido')}{t(150, 270, 'pela metade', { b: true, c: BAD, s: 25 })}</>),
    good('Juntos', <>{r(10, 22, 280, 166, { r: 16, f: 'none', c: ACC, w: 3 })}{step(40, 'pedido', 'desfeito')}{step(116, 'baixa', 'erro')}{t(150, 234, 'não ficou nada')}{t(150, 270, 'dá para repetir', { b: true, c: OK, s: 25 })}</>)),
  'A venda que sumiu': solo('Havia 50. A primeira pessoa lê 50, vende 5 e grava 45. A segunda também leu 50, vende 3 e grava 47. Fica 47, e deviam sobrar 42', <>
    {r(20, 116, 104, 84, { r: 14, f: SEL, c: ACC, w: 3 })}{t(72, 170, '50', { b: true, s: 34, c: ACC })}
    {[[36, '− 5', '45', INK2], [196, '− 3', '47', AMBER]].map(([y, v, g, c]) => <g key={v as string}>{arrow(130, y === 36 ? 140 : 178, 176, (y as number) + 46)}{person(218, (y as number) + 28, 'neutra', 0.72, c as string)}
      {t(300, (y as number) + 54, v as string, { s: 27, b: true })}{arrow(334, (y as number) + 46, 376, (y as number) + 46)}{t(420, (y as number) + 56, g as string, { s: 32, b: true, c: c as string })}</g>)}
    {p('M392 81H448', { c: BAD, w: 4 })}{t(420, 122, 'apagado', { c: BAD, b: true, s: 21 })}
    {t(546, 74, 'devia', { c: OK, b: true })}{t(546, 118, '42', { s: 40, b: true, c: OK })}{t(546, 208, 'ficou', { c: BAD, b: true })}{t(546, 252, '47', { s: 40, b: true, c: BAD })}
  </>),
  'Quem lê não espera': solo('A janela 1 está mudando o preço de 189 para 199. A janela 2 lê agora e recebe 189, sem esperar', <>
    {t(110, 44, 'janela 1', { b: true, c: AMBER })}{r(16, 62, 188, 84, { r: 14, f: MARK, c: AMBER, w: 3 })}{t(110, 98, 'mudando...')}{t(110, 130, '199', { b: true, s: 25 })}
    {t(110, 196, 'janela 2', { b: true, c: OK })}{r(16, 214, 188, 84, { r: 14, f: OKBG, c: OK, w: 3 })}{t(110, 250, 'lê agora')}{t(110, 282, '189', { b: true, s: 25 })}
    {r(330, 24, 274, 284, { r: 18, f: PANEL, c: STRONG, w: 3 })}{t(467, 62, 'a mesma linha', { b: true })}
    {r(354, 84, 226, 82, { r: 12, f: MARK, c: AMBER, w: 3, d: '8 7' })}{t(467, 118, 'versão nova')}{t(467, 150, '199', { b: true, s: 25 })}{r(354, 198, 226, 82, { r: 12, f: OKBG, c: OK, w: 3 })}{t(467, 232, 'versão atual')}{t(467, 264, '189', { b: true, s: 25 })}
    {arrow(212, 108, 344, 122, AMBER)}{arrow(344, 242, 212, 254, OK)}
  </>),
  'Um número para cada um': duo('Lendo e somando fora do banco, as duas pessoas ficam com 42. Com um comando só, uma recebe 42, a outra espera e recebe 43',
    bad('Ler e somar', <>{r(94, 16, 112, 54, { r: 12, f: SEL, c: ACC, w: 3 })}{t(150, 53, '41', { b: true, s: 28, c: ACC })}{arrow(118, 78, 86, 112)}{arrow(182, 78, 214, 112)}{person(76, 142, 'neutra', 0.7)}{person(224, 142, 'neutra', 0.7)}{t(76, 240, '42', { b: true, s: 36, c: BAD })}{t(224, 240, '42', { b: true, s: 36, c: BAD })}{t(150, 292, 'iguais', { b: true, c: BAD, s: 25 })}</>),
    good('Um comando só', <>{r(94, 16, 112, 54, { r: 12, f: SEL, c: ACC, w: 3 })}{t(150, 53, '41', { b: true, s: 28, c: ACC })}{arrow(118, 78, 86, 112)}{p('M182 78L214 112', { c: MUTE, w: 3, d: '6 6' })}{person(76, 142, 'feliz', 0.7)}{person(224, 142, 'feliz', 0.7)}{t(76, 240, '42', { b: true, s: 36, c: OK })}{t(224, 240, '43', { b: true, s: 36, c: OK })}{t(150, 292, 'a 2ª espera', { b: true, c: OK, s: 25 })}</>)),
  'Cada um pega o seu': solo('Uma fila com as mensagens 1 a 6. O programa A tem na mão as mensagens 1, 2 e 3. O programa B pula essas e pega 4, 5 e 6', <>
    {list(6, (i) => mail(26 + i * 97, 34, i + 1, i < 3 ? ACC : OK, i < 3 ? SEL : OKBG))}
    {p('M26 122V136H300V122M163 136V164', { c: ACC, w: 3 })}{p('M317 122V136H591V122M454 136V164', { c: OK, w: 3 })}
    {r(56, 172, 214, 92, { r: 14, f: SEL, c: ACC, w: 3 })}{ico(Server, 90, 218, 36, ACC)}{t(186, 226, 'programa A', { b: true, c: ACC, s: 21 })}
    {r(347, 172, 214, 92, { r: 14, f: OKBG, c: OK, w: 3 })}{ico(Server, 381, 218, 36, OK)}{t(477, 226, 'programa B', { b: true, c: OK, s: 21 })}{t(454, 304, 'pulou 1, 2 e 3', { b: true })}{t(163, 304, 'chegou antes')}
  </>),
  'O abraço mortal': solo('A venda A segura o produto 1 e quer o 3. A venda B segura o produto 3 e quer o 1. Nenhuma anda', <>
    {person(80, 80, 'triste', 0.95, ACC)}{t(80, 184, 'venda A', { b: true, c: ACC })}{person(540, 80, 'triste', 0.95, AMBER)}{t(540, 184, 'venda B', { b: true, c: AMBER })}
    {r(196, 34, 96, 80, { r: 14, f: SEL, c: ACC, w: 4 })}{t(244, 86, '1', { b: true, s: 34, c: ACC })}{r(328, 34, 96, 80, { r: 14, f: MARK, c: AMBER, w: 4 })}{t(376, 86, '3', { b: true, s: 34, c: AMBER })}
    {p('M130 74H190', { c: ACC, w: 5 })}{p('M430 74H490', { c: AMBER, w: 5 })}{t(160, 58, 'tem', { b: true, c: ACC, s: 21 })}{t(460, 58, 'tem', { b: true, c: AMBER, s: 21 })}
    {p('M80 200V228H376V160', { c: ACC, w: 3, d: '8 7' })}{arrow(376, 150, 376, 122, ACC)}{p('M540 200V262H244V160', { c: AMBER, w: 3, d: '8 7' })}{arrow(244, 150, 244, 122, AMBER)}
    {t(140, 218, 'quer o 3', { c: ACC, b: true, s: 21 })}{t(470, 252, 'quer o 1', { c: AMBER, b: true, s: 21 })}{t(310, 308, 'ninguém anda', { b: true, c: BAD, s: 25 })}
  </>),
  'Ler tudo ou ir direto': duo('Sem índice, 1667 páginas lidas. Com índice, 69 páginas. As duas acham 67 pedidos',
    bad('Sem índice', <>{list(24, (i) => r(33 + (i % 6) * 40, 26 + Math.floor(i / 6) * 42, 32, 34, { r: 4, f: MARK, c: AMBER }))}{t(150, 238, '1667 páginas', { b: true, s: 28, c: BAD })}{t(150, 284, 'acha 67 pedidos')}</>),
    good('Com índice', <>{list(24, (i) => r(33 + (i % 6) * 40, 26 + Math.floor(i / 6) * 42, 32, 34, { r: 4, f: i === 9 ? OKBG : BG, c: i === 9 ? OK : LINE, w: i === 9 ? 4 : 2 }))}{t(150, 238, '69 páginas', { b: true, s: 28, c: OK })}{t(150, 284, 'acha 67 pedidos')}</>)),
  'A ordem das colunas': solo('O índice está ordenado por loja, depois status, depois data. Procurar por loja e status cai num bloco só. Procurar só pela data acha linhas espalhadas', <>
    {['loja', 'status', 'data'].map((x, i) => <g key={x}>{t(66 + i * 108, 36, x, { b: true, c: INK2 })}</g>)}
    {[[1, 'Confirm.', '3/mar'], [1, 'Confirm.', '9/jul'], [1, 'Exped.', '9/jul'], [2, 'Confirm.', '4/abr'], [2, 'Exped.', '9/jul']].map((row, i) => <g key={i}>{r(14, 50 + i * 50, 320, 42, { r: 8, f: i < 2 ? OKBG : BG, c: i < 2 ? OK : STRONG })}{row.map((c, k) => <g key={k}>{t(66 + k * 108, 78 + i * 50, String(c), { s: 21, c: k === 2 && c === '9/jul' ? BAD : INK, b: k === 2 && c === '9/jul' })}</g>)}</g>)}
    {p('M344 54H356V138H344', { c: OK, w: 3 })}{t(486, 82, 'loja 1, confirm.', { b: true, c: OK })}{t(486, 114, 'tudo junto')}{seal(388, 96, true, 0.6)}
    {t(486, 212, 'só 9/jul', { b: true, c: BAD })}{t(486, 244, 'espalhado')}{seal(388, 224, false, 0.6)}
  </>),
  'Só a parte que importa': duo('O índice inteiro guarda os cem quadrados. O índice parcial guarda só o quadrado a expedir. 7960 contra 80 kB',
    side('Índice inteiro', <>{list(100, (i) => r(50 + (i % 10) * 20, 20 + Math.floor(i / 10) * 20, 16, 16, { r: 3, f: i === 47 ? OK : STRONG }))}{t(150, 258, '7960 kB', { b: true, s: 28 })}{t(150, 294, 'todos os pedidos')}</>),
    side('Índice parcial', <>{r(48, 18, 200, 200, { r: 8, f: 'none', c: LINE, d: '6 6' })}{r(190, 100, 16, 16, { r: 3, f: OK })}{o(198, 108, 24, { c: OK, w: 3 })}{t(150, 258, '80 kB', { b: true, s: 28, c: OK })}{t(150, 294, 'só os a expedir')}</>)),
  'Coluna ou ficha': solo('Dois produtos. O preço de cada um está numa coluna. Na ficha, o moedor tem voltagem e o café tem torra', <>
    {t(116, 44, 'produto', { b: true, c: INK2 })}{t(286, 44, 'preço', { b: true, c: ACC })}{t(480, 44, 'ficha', { b: true, c: AMBER })}
    {[[Tag, 'Moedor', '189,00', 'voltagem: 220'], [Coffee, 'Café', '42,00', 'torra: média']].map(([I, n, v, d], i) => <g key={n as string} transform={`translate(0 ${64 + i * 96})`}>
      {r(14, 0, 200, 78, { r: 12, c: STRONG })}{ico(I as typeof Tag, 50, 39, 38, INK2)}{t(136, 47, n as string, { b: true })}{r(224, 0, 124, 78, { r: 12, f: SEL, c: ACC, w: 3 })}{t(286, 47, v as string, { b: true })}{r(358, 0, 248, 78, { r: 12, f: MARK, c: AMBER, w: 3, d: '9 7' })}{t(482, 47, d as string)}</g>)}
    {t(286, 296, 'soma', { b: true, c: ACC, s: 25 })}{t(482, 296, 'cada um tem a sua', { b: true, c: AMBER })}
  </>),
  'Cafe acha Café': duo('Buscando cafe, sem tirar o acento, nada aparece. Tirando o acento dos dois lados, aparece Café em grãos',
    bad('Como foi escrito', <>{r(24, 26, 252, 56, { r: 28, c: MUTE, w: 3 })}{ico(Search, 58, 54, 30, INK2)}{t(88, 62, 'cafe', { a: 'start', s: 25 })}{t(150, 138, 'cafe ≠ Café', { b: true, s: 27, c: BAD })}{r(24, 176, 252, 70, { r: 12, f: 'none', c: MUTE, d: '7 7' })}{t(150, 219, 'nenhum produto', { c: INK2 })}</>),
    good('Sem acentos', <>{r(24, 26, 252, 56, { r: 28, c: MUTE, w: 3 })}{ico(Search, 58, 54, 30, INK2)}{t(88, 62, 'cafe', { a: 'start', s: 25 })}{t(150, 138, 'cafe = cafe', { b: true, s: 27, c: OK })}{r(24, 176, 252, 70, { r: 12, f: OKBG, c: OK, w: 3 })}{ico(Coffee, 60, 211, 38, OK)}{t(166, 219, 'Café em grãos', { b: true })}</>)),
  'Texto não é número': duo('Como texto, 5 é comparado com 1, e 500 parece maior que 1000. Como número, 500 é menor que 1000',
    bad('Como texto', <>{mono(150, 72, "'500'", INK, 38, 'middle')}{mono(150, 158, "'1000'", INK, 38, 'middle')}{r(118, 38, 24, 46, { r: 6, f: 'none', c: BAD, w: 3 })}{r(107, 124, 24, 46, { r: 6, f: 'none', c: BAD, w: 3 })}{t(150, 226, 'só compara 5 e 1', { c: BAD, b: true })}{t(150, 282, '500 é maior?', { s: 25 })}</>),
    good('Como número', <>{t(80, 72, '500', { b: true, s: 34 })}{r(30, 92, 100, 30, { r: 6, f: OKBG, c: OK, w: 3 })}{t(80, 172, '1000', { b: true, s: 34 })}{r(30, 192, 200, 30, { r: 6, f: OKBG, c: OK, w: 3 })}{t(150, 282, '500 é menor', { b: true, c: OK, s: 25 })}</>)),
  'Abrir, preencher, fechar': solo('Três quadros. No primeiro, a coluna velha está cheia e a nova nasce vazia. No segundo, as duas estão cheias. No terceiro, só resta a nova', <>
    {['1. abrir', '2. preencher', '3. fechar'].map((x, k) => <g key={x} transform={`translate(${12 + k * 206} 0)`}>
      {t(92, 44, x, { b: true, c: k === 2 ? OK : ACC })}{r(0, 62, 184, 200, { r: 14, f: PANEL, c: STRONG })}
      {k < 2 ? <>{t(50, 94, 'velha', { s: 21, c: INK2 })}{list(4, (i) => r(16, 108 + i * 36, 68, 26, { r: 6, f: STRONG }))}</> : null}
      {t(k < 2 ? 134 : 92, 94, 'nova', { s: 21, b: true, c: OK })}{list(4, (i) => r(k < 2 ? 100 : 58, 108 + i * 36, 68, 26, k === 0 ? { r: 6, f: BG, c: MUTE, d: '5 5' } : { r: 6, f: OKBG, c: OK }))}
      {k < 2 && arrow(187, 162, 203, 162)}</g>)}
    {t(207, 304, 'até aqui, dá para voltar', { b: true })}{t(516, 304, 'sem volta', { b: true, c: AMBER })}
  </>),
  'Cada loja, as suas linhas': solo('O programa pede todos os pedidos e diz que é da loja 2. A política no banco deixa passar só as linhas da loja 2', <>
    {ico(User, 74, 118, 70, ACC)}{t(74, 182, 'programa', { b: true })}{t(74, 214, 'da loja 2', { c: ACC, b: true })}{arrow(130, 126, 204, 126)}{t(166, 92, 'todos?', { s: 21 })}
    {p('M250 24V300', { c: OK, w: 6 })}{o(250, 126, 38, { f: OKBG, c: OK, w: 3 })}{ico(ShieldCheck, 250, 126, 46, OK)}
    {[1, 2, 3, 2, 1].map((n, i) => <g key={i}>{r(330, 28 + i * 54, 180, 44, { r: 10, f: n === 2 ? OKBG : PANEL, c: n === 2 ? OK : MUTE, w: n === 2 ? 3 : 2, d: n === 2 ? undefined : '7 6' })}{t(420, 58 + i * 54, `loja ${n}`, { b: n === 2, c: n === 2 ? INK : INK2 })}{n === 2 && tick(548, 50 + i * 54)}</g>)}
  </>),
  'A foto das três da manhã': solo('Linha do tempo: a cópia é feita às 3 horas, o disco morre às 17 horas. O que entrou entre as duas se perde', <>
    {p('M40 190H580', { c: INK2, w: 4 })}{r(140, 170, 330, 40, { r: 8, f: MARK, c: BAD, w: 3 })}{t(305, 198, '14 horas perdidas', { b: true, c: BAD })}
    {o(140, 190, 13, { f: OK })}{ico(Moon, 104, 62, 34, OK)}{ico(Database, 158, 62, 50, OK)}{t(140, 130, 'cópia', { b: true, c: OK })}{t(140, 252, '3h', { b: true, s: 27 })}
    {o(470, 190, 13, { f: BAD })}{ico(HardDrive, 470, 62, 54, BAD)}{cross(470, 60, 1.6)}{t(470, 130, 'disco morre', { b: true, c: BAD })}{t(470, 252, '17h', { b: true, s: 27 })}
    {ico(FileText, 160, 298, 30, INK2)}{t(332, 306, 'o WAL guarda esse meio', { b: true })}
  </>),
} satisfies Drawings
