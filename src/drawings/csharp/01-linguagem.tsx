import { Database, FileText, Lock, Package, Search, Tag, Ticket } from 'lucide-react'
import { ACC, AMBER, arrow, bad, BAD, BG, cross, duo, good, ico, INK, INK2, LINE, list, MARK, MUTE, o, OK, OKBG, p, PANEL, r, seal, SEL, side, solo, STRONG, t, tick, win, type Drawings } from '../kit'

/** Texto com letra de código. */
const mono = (x: number, y: number, text: string, c = INK, s = 22, a: 'start' | 'middle' | 'end' = 'middle') => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} style={{ fontFamily: 'ui-monospace, Consolas, monospace', whiteSpace: 'pre' }}>{text}</text>
/** Relógio de parede marcando a hora cheia. */
const wall = (x: number, y: number, radius: number, hour: number, c: string) => {
  const a = (hour / 12) * Math.PI * 2
  return <g>{o(x, y, radius, { f: BG, c, w: 4 })}{list(12, (i) => <circle cx={x + radius * 0.82 * Math.sin((i / 6) * Math.PI)} cy={y - radius * 0.82 * Math.cos((i / 6) * Math.PI)} r={3} fill={MUTE} />)}{p(`M${x} ${y}V${y - radius * 0.66}`, { c, w: 4 })}{p(`M${x} ${y}L${x + radius * 0.46 * Math.sin(a)} ${y - radius * 0.46 * Math.cos(a)}`, { c, w: 7 })}</g>
}
/** Cartão de endereço, com duas linhas. */
const card = (x: number, y: number, c: string, f = BG) => <g>{r(x, y, 200, 84, { r: 12, f, c, w: 3 })}{t(x + 100, y + 36, 'Rua A')}{t(x + 100, y + 66, 'número 10')}</g>

/** Desenhos dos exemplos de A linguagem, pelo título do exemplo. */
export default {
  'Copiar ou apontar': duo('No struct, a vale 10 e b vale 99, cada um na sua caixa. Na class, a e b apontam para a mesma caixa, que vale 99',
    side('struct: duas caixas', <>{[['a', '10', ACC, SEL], ['b', '99', AMBER, MARK]].map(([n, v, c, f], i) => <g key={n}>{mono(60, 102 + i * 124, n, c, 34)}{r(104, 48 + i * 124, 150, 88, { r: 14, f, c, w: 3 })}{t(179, 104 + i * 124, v, { s: 36, b: true })}</g>)}{t(150, 304, 'mexer em b não toca em a')}</>),
    side('class: uma caixa só', <>{mono(56, 84, 'a', ACC, 34)}{mono(56, 224, 'b', AMBER, 34)}{arrow(78, 82, 138, 124, ACC)}{arrow(78, 206, 138, 164, AMBER)}{r(146, 98, 132, 92, { r: 14, f: MARK, c: AMBER, w: 3 })}{t(212, 156, '99', { s: 36, b: true })}{t(150, 304, 'mexer em b muda a')}</>)),
  'Dez centavos, três vezes': duo('Em double, 0,1 mais 0,1 mais 0,1 dá 0,30000000000000004. Em decimal, dá 0,3',
    bad('double', <>{list(3, (i) => <g>{o(62 + i * 88, 76, 34, { f: MARK, c: AMBER, w: 3 })}{t(62 + i * 88, 84, '0,1', { b: true })}{i < 2 && t(106 + i * 88, 86, '+', { b: true, s: 26 })}</g>)}{arrow(150, 124, 150, 162)}{r(16, 174, 268, 62, { r: 12, c: BAD, w: 3 })}{mono(150, 212, '0,30000000000000004', BAD, 21)}{t(150, 284, 'sobrou um pedacinho')}</>),
    good('decimal', <>{list(3, (i) => <g>{o(62 + i * 88, 76, 34, { f: OKBG, c: OK, w: 3 })}{t(62 + i * 88, 84, '0,1', { b: true })}{i < 2 && t(106 + i * 88, 86, '+', { b: true, s: 26 })}</g>)}{arrow(150, 124, 150, 162)}{r(76, 174, 148, 62, { r: 12, f: OKBG, c: OK, w: 3 })}{mono(150, 214, '0,3', INK, 28)}{t(150, 284, 'fecha certinho')}</>)),
  'O mesmo instante, dois relógios': solo('O relógio de Brasília marca 14h. O relógio em UTC marca 17h. É o mesmo momento, e o banco guarda 17h em UTC', <>
    {wall(106, 122, 76, 2, AMBER)}{t(106, 236, 'Brasília', { b: true, c: AMBER })}{t(106, 270, '14h', { s: 30, b: true })}
    {t(218, 134, '=', { s: 44, b: true })}
    {wall(330, 122, 76, 5, ACC)}{t(330, 236, 'UTC', { b: true, c: ACC })}{t(330, 270, '17h', { s: 30, b: true })}
    {arrow(418, 122, 470, 122, ACC)}{ico(Database, 540, 122, 100, ACC)}{t(540, 236, 'no banco', { b: true })}{t(540, 270, 'sempre UTC')}
  </>),
  'Uma porta só': duo('Com o status aberto, três setas de fora mudam o pedido como querem. Com o método, só há uma entrada, Confirmar, que confere antes',
    bad('Status aberto', <>{r(86, 104, 128, 104, { r: 14, f: MARK, c: AMBER, w: 3 })}{t(150, 150, 'pedido', { b: true })}{ico(Package, 150, 180, 34, AMBER)}{arrow(20, 60, 78, 108, BAD, 4)}{arrow(280, 60, 222, 108, BAD, 4)}{arrow(20, 252, 78, 204, BAD, 4)}{arrow(280, 252, 222, 204, BAD, 4)}{t(150, 298, 'qualquer um muda', { b: true, c: BAD })}</>),
    good('Status protegido', <>{r(128, 62, 156, 176, { r: 14, f: OKBG, c: OK, w: 4 })}{t(206, 104, 'pedido', { b: true })}{ico(Lock, 206, 136, 34, OK)}{r(118, 164, 152, 46, { r: 8, f: BG, c: OK, w: 3 })}{mono(194, 194, 'Confirmar', INK, 22)}{arrow(24, 187, 108, 187, OK, 4)}{t(150, 298, 'só entra pela regra', { b: true, c: OK })}</>)),
  'Iguais por dentro': duo('Dois cartões com Rua A, número 10. Como class, são diferentes. Como record, são iguais',
    side('class', <>{card(50, 30, AMBER, MARK)}{t(150, 164, '≠', { s: 48, b: true, c: AMBER })}{card(50, 186, AMBER, MARK)}{t(150, 310, 'são dois objetos', { b: true })}</>),
    side('record', <>{card(50, 30, OK, OKBG)}{t(150, 164, '=', { s: 48, b: true, c: OK })}{card(50, 186, OK, OKBG)}{t(150, 310, 'têm os mesmos dados', { b: true })}</>)),
  'A cópia que divide a lista': solo('O pedido P1 e a cópia P2 têm números diferentes, mas apontam para a mesma lista, com caneta e o lápis novo', <>
    {[['P1', 'original', ACC, SEL], ['P2', 'cópia', AMBER, MARK]].map(([n, k, c, f], i) => <g key={n}>{r(16, 30 + i * 150, 190, 110, { r: 14, f, c, w: 3 })}{t(111, 74 + i * 150, n, { s: 32, b: true })}{t(111, 114 + i * 150, k, { c, b: true })}</g>)}
    {arrow(214, 85, 338, 138, ACC, 4)}{arrow(214, 235, 338, 186, AMBER, 4)}
    {r(350, 62, 250, 198, { r: 16, f: PANEL, c: STRONG, w: 3 })}{t(475, 98, 'uma lista só', { b: true })}
    {r(372, 116, 206, 52, { r: 10, c: MUTE })}{t(475, 150, 'caneta')}{r(372, 184, 206, 52, { r: 10, f: MARK, c: AMBER, w: 3 })}{t(475, 218, '+ lápis', { b: true })}
    {t(475, 304, 'aparece nos dois', { b: true, c: AMBER })}
  </>),
  'A receita e o prato': duo('Com Where, o 40 acrescentado depois aparece no resultado: 20, 30 e 40. Com ToList, o resultado continua 20 e 30',
    side('Where: a receita', <>{ico(FileText, 60, 62, 60, ACC)}{t(104, 56, 'passa de 10', { a: 'start' })}{t(104, 86, 'entra', { a: 'start' })}{t(150, 146, 'chega um 40')}{arrow(150, 158, 150, 196, AMBER, 4)}{['20', '30', '40'].map((x, i) => <g key={x}>{r(30 + i * 84, 206, 72, 58, { r: 10, f: i < 2 ? SEL : MARK, c: i < 2 ? ACC : AMBER, w: 3 })}{t(66 + i * 84, 244, x, { b: true, s: 25 })}</g>)}{t(150, 304, 'ele entra na conta', { b: true, c: AMBER })}</>),
    side('ToList: o prato', <>{o(108, 72, 56, { f: BG, c: MUTE, w: 4 })}{o(108, 72, 40, { c: LINE, w: 2 })}{t(108, 80, '20  30', { b: true })}{t(228, 66, 'já está', {})}{t(228, 94, 'pronto', {})}{t(150, 160, 'chega um 40')}{r(222, 180, 62, 52, { r: 10, f: MARK, c: AMBER, w: 3 })}{t(253, 215, '40', { b: true, s: 25 })}{['20', '30'].map((x, i) => <g key={x}>{r(20 + i * 84, 206, 72, 58, { r: 10, f: OKBG, c: OK, w: 3 })}{t(56 + i * 84, 244, x, { b: true, s: 25 })}</g>)}{t(150, 304, 'ele fica de fora', { b: true, c: OK })}</>)),
  'Uma por uma ou direto': duo('Na List, a busca por C7 passa por todas as caixas até chegar nela. No Dictionary, a chave C7 leva direto à caixa',
    side('List', <>{list(8, (i) => <g>{r(24 + (i % 4) * 66, 58 + Math.floor(i / 4) * 104, 54, 50, { r: 8, f: i < 6 ? BG : i === 6 ? OKBG : BG, c: i < 6 ? AMBER : i === 6 ? OK : LINE, w: 3 })}{t(51 + (i % 4) * 66, 91 + Math.floor(i / 4) * 104, `C${i + 1}`, { b: i === 6, c: i === 7 ? MUTE : INK })}{i < 7 && t(51 + (i % 4) * 66, 48 + Math.floor(i / 4) * 104, i === 6 ? '7ª' : `${i + 1}ª`, { s: 21, c: i === 6 ? OK : AMBER })}</g>)}{t(150, 264, 'para achar C7:')}{t(150, 298, '7 olhadas', { b: true, c: AMBER, s: 26 })}</>),
    side('Dictionary', <>{r(20, 104, 84, 58, { r: 12, f: SEL, c: ACC, w: 3 })}{mono(62, 142, 'C7', ACC, 28)}{arrow(112, 133, 170, 133, OK, 4)}{list(4, (i) => <g>{r(182, 32 + i * 52, 96, 44, { r: 8, f: i === 2 ? OKBG : BG, c: i === 2 ? OK : LINE, w: 3 })}{t(230, 62 + i * 52, ['C5', 'C6', 'C7', 'C8'][i], { b: i === 2, c: i === 2 ? INK : MUTE })}</g>)}{t(150, 298, '1 olhada', { b: true, c: OK, s: 26 })}</>)),
  'Um monte por loja': solo('À esquerda, seis pedidos misturados de três lojas. À direita, três montes: Sul soma 17, Norte soma 5 e Leste soma 9', <>
    {[['10', 0], ['5', 1], ['4', 2], ['7', 0], ['3', 2], ['2', 2]].map(([v, k], i) => <g key={i}>{r(20 + (i % 2) * 82, 48 + Math.floor(i / 2) * 78, 68, 62, { r: 12, f: [SEL, MARK, OKBG][k as number], c: [ACC, AMBER, OK][k as number], w: 3 })}{t(54 + (i % 2) * 82, 87 + Math.floor(i / 2) * 78, v as string, { b: true, s: 25 })}</g>)}
    {t(95, 312, 'misturados')}{arrow(190, 156, 244, 156, INK2, 4)}
    {([['Sul', ['10', '7'], '17', ACC, SEL], ['Norte', ['5'], '5', AMBER, MARK], ['Leste', ['4', '3', '2'], '9', OK, OKBG]] as [string, string[], string, string, string][]).map(([n, v, s, c, f], i) => <g key={n}>
      {v.map((x, k) => <g key={x}>{r(266 + i * 118, 176 - k * 58, 102, 50, { r: 10, f, c, w: 3 })}{t(317 + i * 118, 209 - k * 58, x, { b: true })}</g>)}
      {t(317 + i * 118, 262, n, { b: true, c })}{t(317 + i * 118, 300, `= ${s}`, { b: true, s: 27 })}</g>)}
  </>),
  'A mesma caixa, outro conteúdo': solo('Três resultados. Frete deu certo e traz 25 reais. Pedido deu certo e traz o número 812. Cliente não deu e traz o motivo: não existe', <>
    {[['Frete', '25 reais', true], ['Pedido', 'número 812', true], ['Cliente', 'não existe', false]].map(([n, v, ok], i) => <g key={n as string}>
      {r(12 + i * 204, 34, 188, 236, { r: 16, f: ok ? OKBG : BG, c: ok ? OK : BAD, w: 3 })}{t(106 + i * 204, 74, 'Resultado de', { c: INK2 })}{t(106 + i * 204, 106, n as string, { b: true, s: 26 })}
      {seal(106 + i * 204, 156, ok as boolean, 1)}{t(106 + i * 204, 212, ok ? 'valor:' : 'motivo:', { c: INK2 })}{t(106 + i * 204, 244, v as string, { b: true })}</g>)}
    {t(310, 310, 'ou o valor, ou o motivo', { b: true })}
  </>),
  'A tabela do frete': solo('Um pacote de 3 quilos desce pela tabela. Até meio quilo: não serve. Até 30 quilos: serve, e custa 25. O resto nem é olhado', <>
    {ico(Package, 84, 126, 96, ACC)}{t(84, 212, '3 kg', { b: true, s: 30 })}{arrow(168, 40, 168, 178, ACC, 4)}
    {[['até 0,5 kg', '12 reais'], ['até 30 kg', '25 reais'], ['acima disso', 'conta à parte']].map(([a, b], i) => <g key={a}>
      {r(196, 20 + i * 100, 340, 80, { r: 14, f: i === 1 ? OKBG : BG, c: i === 1 ? OK : i === 0 ? AMBER : MUTE, w: 3, d: i === 2 ? '8 7' : undefined })}{t(216, 68 + i * 100, a, { a: 'start', b: i === 1, c: i === 2 ? INK2 : INK })}{t(520, 68 + i * 100, b, { a: 'end', b: i === 1, c: i === 1 ? OK : INK2 })}</g>)}
    {cross(576, 60, 1.2, AMBER)}{tick(576, 160, 1.4)}{t(576, 268, 'nem', { s: 21, c: INK2 })}{t(576, 292, 'olha', { s: 21, c: INK2 })}
  </>),
  'Vencido ou quebrado': duo('Cupom vencido: a tela explica que ele valia até ontem. Banco fora do ar: o erro vai para o log',
    side('Uso normal', <>{win(<>{ico(Ticket, 150, 104, 76, AMBER)}{t(150, 178, 'O cupom valia', { b: true })}{t(150, 208, 'até ontem.', { b: true })}{r(40, 238, 220, 54, { r: 10, f: OKBG, c: OK })}{t(150, 273, 'resultado', { b: true, c: OK })}</>)}</>),
    side('Defeito', <>{ico(Database, 88, 92, 92, INK2)}{cross(88, 92, 2.4)}{arrow(150, 92, 196, 92, BAD, 4)}{ico(FileText, 240, 92, 76, BAD)}{t(88, 180, 'fora do ar')}{t(240, 180, 'log', { b: true })}{r(46, 238, 208, 54, { r: 10, f: MARK, c: BAD })}{t(150, 273, 'exceção', { b: true, c: BAD })}</>)),
  'A etiqueta e quem lê': solo('Três classes. Produto e Cliente têm a etiqueta Auditavel, Carrinho não tem. Uma lupa procura a etiqueta, e só Produto e Cliente entram no registro', <>
    {['Produto', 'Carrinho', 'Cliente'].map((n, i) => <g key={n}>{r(14, 20 + i * 100, 226, 80, { r: 14, f: i === 1 ? BG : SEL, c: i === 1 ? MUTE : ACC, w: 3 })}{t(34, 68 + i * 100, n, { a: 'start', b: true })}{i !== 1 && ico(Tag, 204, 60 + i * 100, 42, ACC)}</g>)}
    {arrow(250, 160, 288, 160)}{ico(Search, 344, 154, 92, INK)}{t(344, 236, 'um código', { b: true })}{t(344, 264, 'procura')}{arrow(400, 160, 436, 160)}
    {r(446, 66, 162, 188, { r: 14, f: OKBG, c: OK, w: 3 })}{t(527, 104, 'registro', { b: true, c: OK })}{t(527, 160, 'Produto')}{t(527, 204, 'Cliente')}
  </>),
  'O campo que sumiu': duo('O JSON traz valor 25.90 e a classe espera Preco. Sem required, Preco fica zero. Com required, a leitura avisa que falta o campo',
    bad('Sem avisar', <>{r(18, 36, 264, 62, { r: 12, f: PANEL, c: STRONG })}{mono(150, 75, '"valor": 25.90')}{p('M150 106V128', { c: MUTE, d: '6 6', w: 3 })}{cross(150, 146, 1, BAD)}{r(18, 170, 264, 62, { r: 12, f: MARK, c: BAD, w: 3 })}{mono(150, 210, 'Preco = 0', BAD, 26)}{t(150, 288, 'frete de graça', { b: true, c: BAD })}</>),
    good('Com required', <>{r(18, 36, 264, 62, { r: 12, f: PANEL, c: STRONG })}{mono(150, 75, '"valor": 25.90')}{p('M150 106V128', { c: MUTE, d: '6 6', w: 3 })}{cross(150, 146, 1, BAD)}{r(18, 170, 264, 78, { r: 12, f: OKBG, c: OK, w: 3 })}{t(150, 203, 'Erro na leitura:', { b: true })}{t(150, 233, 'falta o preço')}{t(150, 288, 'você fica sabendo', { b: true, c: OK })}</>)),
  'Ponto ou vírgula': solo('O texto 1.50 vai por dois caminhos. Lido como dado de sistema, vale 1 real e 50. Lido em português, vale 150 reais', <>
    {r(14, 112, 164, 96, { r: 14, f: SEL, c: ACC, w: 3 })}{mono(96, 172, '1.50', INK, 38)}{t(96, 248, 'chegou assim')}
    {arrow(188, 142, 262, 86, OK, 4)}{arrow(188, 180, 262, 238, BAD, 4)}
    {r(274, 24, 334, 118, { r: 14, f: OKBG, c: OK, w: 3 })}{t(296, 64, 'cultura fixa', { a: 'start' })}{t(296, 114, 'R$ 1,50', { a: 'start', b: true, s: 34 })}{seal(562, 83, true, 1.1)}
    {r(274, 182, 334, 118, { r: 14, f: MARK, c: BAD, w: 3 })}{t(296, 222, 'cultura do servidor', { a: 'start' })}{t(296, 272, 'R$ 150,00', { a: 'start', b: true, s: 34 })}{seal(562, 256, false, 1.1)}
  </>),
} satisfies Drawings
