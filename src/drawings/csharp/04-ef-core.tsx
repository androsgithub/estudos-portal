import { Ban, Calendar, Database, Eye, FileText, Link2Off, Monitor, PencilLine, Plus, Store, Tag, Trash2 } from 'lucide-react'
import { ACC, AMBER, arrow, bad, BAD, BG, cross, duo, good, ico, INK, INK2, LINE, list, MARK, MUTE, OK, OKBG, p, PANEL, person, r, seal, SEL, side, solo, STRONG, t, tick, type Drawings } from '../kit'

/** Texto com letra de código. */
const mono = (x: number, y: number, text: string, c = INK, s = 22, a: 'start' | 'middle' | 'end' = 'middle') => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} style={{ fontFamily: 'ui-monospace, Consolas, monospace', whiteSpace: 'pre' }}>{text}</text>
/** Caixa com um texto no meio. */
const card = (x: number, y: number, w: number, h: number, text: string, c = STRONG, f = BG, b = true) => <g>{r(x, y, w, h, { r: 12, f, c, w: 3 })}{t(x + w / 2, y + h / 2 + 8, text, { b })}</g>
/** Lista de status com a posição de cada um. A linha 2 fica marcada. */
const status = (names: string[], c: string) => <>{names.map((n, i) => <g key={n}>{r(26, 20 + i * 48, 248, 42, { r: 8, f: i === 2 ? MARK : BG, c: i === 2 ? c : LINE, w: i === 2 ? 3 : 2 })}{mono(48, 49 + i * 48, String(i), INK2, 22)}{t(78, 49 + i * 48, n, { a: 'start', b: i === 2 })}</g>)}</>
/** Quadradinhos de linhas do banco. */
const dots = (x: number, y: number, cols: number, rows: number, size: number, gap: number, f: string, c: string) => list(cols * rows, (i) => <rect x={x + (i % cols) * (size + gap)} y={y + Math.floor(i / cols) * (size + gap)} width={size} height={size} rx={2} fill={f} stroke={c} strokeWidth={1.5} />)

/** Desenhos dos exemplos de EF Core, pelo título do exemplo. */
export default {
  'O número que mudou de nome': duo('Na tabela está gravado 2. Antes, a posição 2 era expedido. Depois de um status novo no meio, a posição 2 é confirmado',
    side('Antes', <>{status(['rascunho', 'confirmado', 'expedido'], OK)}{ico(Database, 62, 260, 46, INK2)}{t(178, 258, 'gravado: 2', { b: true, s: 25 })}{t(178, 298, 'é expedido', { b: true, c: OK })}</>),
    side('Depois', <>{status(['rascunho', 'aguardando', 'confirmado', 'expedido'], BAD)}{ico(Database, 62, 260, 46, INK2)}{t(178, 258, 'gravado: 2', { b: true, s: 25 })}{t(178, 298, 'é confirmado', { b: true, c: BAD })}</>)),
  'Cada parte tem um destino': solo('A classe Pedido à esquerda e a tabela pedido à direita. O código vira texto, o status vira o nome, o endereço vira duas colunas', <>
    {r(12, 12, 226, 306, { r: 16, f: SEL, c: ACC, w: 3 })}{t(125, 48, 'classe Pedido', { b: true, c: ACC })}
    {r(356, 12, 252, 306, { r: 16, f: OKBG, c: OK, w: 3 })}{t(482, 48, 'tabela pedido', { b: true, c: OK })}
    {['Codigo', 'Status', 'Endereco'].map((x, i) => <g key={x}>{r(30, 72 + i * 72, 190, 50, { r: 10, c: ACC })}{mono(125, 105 + i * 72, x, INK, 23)}</g>)}
    {['codigo: texto', 'status: o nome', 'rua', 'cidade'].map((x, i) => <g key={x}>{r(374, 64 + i * 62, 216, 46, { r: 10, c: OK })}{mono(482, 94 + i * 62, x, INK, 22)}</g>)}
    {arrow(228, 95, 366, 87)}{arrow(228, 167, 366, 149)}{arrow(228, 236, 366, 211)}{arrow(228, 250, 366, 273)}
  </>),
  'Levar, recusar ou soltar': solo('Cascade: o pedido apagado leva os itens. Restrict: o cliente com pedidos não pode ser apagado. SetNull: o vendedor sai e o pedido fica sem vendedor', <>
    {([['Cascade', 'pedido', 'itens', BAD, Trash2, 'vão junto'], ['Restrict', 'cliente', 'pedidos', AMBER, Ban, 'recusa'], ['SetNull', 'vendedor', 'pedidos', ACC, Link2Off, 'fica sem ele']] as const).map(([n, pai, filho, c, I, fim], i) => <g key={n}>
      {t(106 + i * 204, 38, n, { b: true, s: 26, c })}{r(24 + i * 204, 58, 164, 56, { r: 12, c: i === 1 ? OK : BAD, w: 3, d: i === 1 ? undefined : '8 7' })}{t(106 + i * 204, 94, pai, { b: true, c: i === 1 ? INK : INK2 })}
      {ico(I, 106 + i * 204, 148, 44, c)}
      {r(24 + i * 204, 182, 164, 56, { r: 12, c: i === 0 ? BAD : OK, w: 3, d: i === 0 ? '8 7' : undefined })}{t(106 + i * 204, 218, filho, { b: true, c: i === 0 ? INK2 : INK })}{t(106 + i * 204, 292, fim, { b: true, c, s: 24 })}
      {i > 0 && p(`M${4 + i * 204} 20V310`, { c: LINE, w: 2 })}</g>)}
  </>),
  'Filtrar aqui ou lá': duo('Com ToList antes, o banco manda todas as linhas e o programa escolhe uma. Com Where antes, o banco manda só a que serve',
    bad('ToList, depois Where', <>{ico(Database, 58, 74, 74, INK2)}{dots(116, 34, 8, 4, 16, 6, SEL, ACC)}{arrow(200, 130, 200, 172, BAD, 4)}{ico(Monitor, 66, 218, 84, INK2)}{dots(122, 184, 8, 3, 16, 6, SEL, ACC)}{r(166, 206, 16, 16, { r: 2, f: MARK, c: AMBER, w: 3 })}{t(150, 300, 'vieram todas', { b: true, c: BAD })}</>),
    good('Where, depois ToList', <>{ico(Database, 58, 74, 74, OK)}{dots(116, 34, 8, 4, 16, 6, BG, STRONG)}{r(160, 56, 16, 16, { r: 2, f: MARK, c: AMBER, w: 3 })}{arrow(168, 130, 168, 172, OK, 4)}{ico(Monitor, 66, 218, 84, INK2)}{r(152, 194, 34, 34, { r: 5, f: MARK, c: AMBER, w: 3 })}{t(150, 300, 'veio só a certa', { b: true, c: OK })}</>)),
  'Só as colunas da tela': duo('A entidade inteira traz sete colunas e todos os itens. A projeção traz número, cliente e total',
    side('Entidade inteira', <>{list(7, (i) => <g>{r(22 + i * 37, 38, 32, 118, { r: 5, f: i < 2 ? MARK : SEL, c: i < 2 ? AMBER : ACC })}</g>)}{t(150, 194, '+ todos os itens', { b: true })}{t(150, 236, 'a tela usa pouco')}{t(150, 290, 'peso à toa', { b: true, c: BAD })}</>),
    side('Projeção', <>{['número', 'cliente', 'total'].map((x, i) => <g key={x}>{r(16 + i * 92, 38, 84, 118, { r: 8, f: OKBG, c: OK, w: 3 })}{t(58 + i * 92, 104, x, { s: 21, b: true })}</g>)}{t(150, 194, 'a soma vem pronta', { b: true })}{t(150, 236, 'nada fica no contexto', { s: 21 })}{t(150, 290, 'só o que a tela mostra', { b: true, c: OK, s: 21 })}</>)),
  'O banco não fala C#': duo('O método EstaAtrasado não tem tradução para SQL e dá erro. A comparação criado_em menor que limite tem tradução',
    bad('Um método seu', <>{r(14, 28, 272, 62, { r: 12, f: MARK, c: AMBER, w: 3 })}{mono(150, 66, 'EstaAtrasado(p)', INK, 24)}{arrow(150, 98, 150, 140, BAD, 4)}{ico(Database, 150, 186, 74, INK2)}{t(218, 178, '?', { s: 46, b: true, c: BAD })}{t(150, 286, 'erro ao executar', { b: true, c: BAD })}</>),
    good('Uma comparação', <>{r(14, 28, 272, 62, { r: 12, f: OKBG, c: OK, w: 3 })}{mono(150, 66, 'p.CriadoEm < limite', INK, 22)}{arrow(150, 98, 150, 140, OK, 4)}{r(14, 150, 272, 62, { r: 12, f: PANEL, c: STRONG })}{mono(150, 188, 'criado_em < @limite', INK, 22)}{seal(150, 250, true, 0.8)}{t(150, 304, 'vira SQL', { b: true, c: OK })}</>)),
  'Cento e uma viagens': duo('No laço, uma viagem busca a lista e cada um dos 100 pedidos faz mais uma: 101. Com a projeção, uma viagem só',
    bad('Consulta no laço', <>{ico(Monitor, 52, 130, 74, INK2)}{ico(Database, 250, 130, 70, INK2)}{list(7, (i) => arrow(96, 34 + i * 28, 206, 34 + i * 28, i === 0 ? ACC : BAD, 3))}{t(150, 256, '1 + 100', { s: 32, b: true, c: BAD })}{t(150, 298, '101 viagens', { b: true })}</>),
    good('Uma projeção', <>{ico(Monitor, 52, 130, 74, INK2)}{ico(Database, 250, 130, 70, INK2)}{arrow(96, 130, 206, 130, OK, 7)}{t(150, 254, '1', { s: 32, b: true, c: OK })}{t(150, 298, 'uma viagem', { b: true })}</>)),
  'O contexto anota tudo': solo('O contexto tem quatro anotações: lido, mudado, novo e apagado. Ao salvar, o lido não faz nada, o mudado vira UPDATE, o novo vira INSERT e o apagado vira DELETE', <>
    {r(10, 10, 270, 310, { r: 16, f: PANEL, c: STRONG })}{t(145, 46, 'o contexto', { b: true })}
    {([['lido', Eye, INK2, BG], ['mudado', PencilLine, AMBER, MARK], ['novo', Plus, OK, OKBG], ['apagado', Trash2, BAD, BG]] as const).map(([n, I, c, f], i) => <g key={n}>{r(28, 62 + i * 63, 234, 52, { r: 10, f, c, w: 3 })}{ico(I, 58, 88 + i * 63, 30, c)}{t(88, 96 + i * 63, n, { a: 'start', b: true })}{i > 0 ? arrow(290, 88 + i * 63, 382, 152 + (i - 1) * 47, c, 4) : p('M290 88H380', { c: MUTE, d: '7 7', w: 3 })}</g>)}
    {t(334, 40, 'ao salvar', { b: true })}{t(499, 96, 'nada a fazer', { c: INK2 })}
    {r(390, 122, 218, 158, { r: 16, f: SEL, c: ACC, w: 3 })}{['UPDATE', 'INSERT', 'DELETE'].map((x, i) => <g key={x}>{mono(499, 160 + i * 47, x, [AMBER, OK, BAD][i], 27)}</g>)}{t(499, 312, 'tudo ou nada', { b: true, c: ACC })}
  </>),
  'Duas listas se multiplicam': duo('Juntas em uma consulta, 10 itens e 10 avisos dão uma grade de 100 linhas. Separadas, dão 1, 10 e 10, ou seja, 21 linhas em três consultas',
    side('Uma consulta', <>{dots(62, 26, 10, 10, 14, 4, MARK, AMBER)}{t(150, 246, '10 × 10', { s: 28, b: true, c: AMBER })}{t(150, 296, '100 linhas', { b: true, s: 25 })}</>),
    side('Três consultas', <>{([['pedido', 1], ['itens', 10], ['avisos', 10]] as const).map(([n, k], i) => <g key={n}>{t(24, 48 + i * 66, n, { a: 'start' })}{dots(104, 34 + i * 66, k, 1, 14, 4, OKBG, OK)}</g>)}{t(150, 246, '1 + 10 + 10', { s: 28, b: true, c: OK })}{t(150, 296, '21 linhas', { b: true, s: 25 })}</>)),
  'O filtro entra sozinho': duo('À mão, três consultas têm o filtro da loja e o relatório novo não tem. Com o filtro global, as quatro têm',
    bad('Escrito à mão', <>{['lista', 'busca', 'total', 'relatório'].map((x, i) => <g key={x}>{r(20, 18 + i * 58, 260, 48, { r: 10, f: i === 3 ? MARK : BG, c: i === 3 ? BAD : LINE, w: i === 3 ? 3 : 2 })}{t(38, 50 + i * 58, x, { a: 'start', b: i === 3 })}{i < 3 ? <>{ico(Store, 210, 42 + i * 58, 28, OK)}{tick(248, 42 + i * 58, 0.8)}</> : cross(248, 42 + i * 58, 1)}</g>)}{t(150, 294, 'mostra todas as lojas', { b: true, c: BAD })}</>),
    good('No mapeamento', <>{r(20, 18, 260, 48, { r: 10, f: OKBG, c: OK, w: 3 })}{ico(Store, 52, 42, 28, OK)}{t(78, 50, 'filtro da loja', { a: 'start', b: true, c: OK })}{['lista', 'busca', 'relatório'].map((x, i) => <g key={x}>{arrow(38, 72, 38, 0 + 98 + i * 58, OK, 3)}{r(56, 84 + i * 58, 224, 48, { r: 10, c: LINE })}{t(74, 116 + i * 58, x, { a: 'start' })}{tick(248, 108 + i * 58, 0.8)}</g>)}{t(150, 294, 'vale para as novas', { b: true, c: OK })}</>)),
  'Apagar vira marcar': solo('O programa pede para apagar o pedido 7. O interceptador troca por uma data. Na tela, o 7 some. Na tabela, ele continua, com a data', <>
    {r(10, 108, 128, 88, { r: 14, f: MARK, c: BAD, w: 3 })}{ico(Trash2, 74, 136, 34, BAD)}{t(74, 182, 'pedido 7', { b: true, s: 21 })}{arrow(146, 152, 180, 152)}
    {r(188, 96, 138, 112, { r: 14, f: SEL, c: ACC, w: 3 })}{ico(Calendar, 257, 130, 40, ACC)}{t(257, 180, 'põe a data', { b: true })}{t(257, 240, 'interceptador', { c: ACC, b: true, s: 21 })}
    {arrow(334, 134, 384, 92)}{arrow(334, 170, 384, 230)}
    {r(394, 14, 214, 132, { r: 14, c: MUTE, w: 3 })}{t(501, 46, 'na tela', { b: true })}{t(501, 84, 'pedido 6')}{t(501, 122, 'pedido 8')}
    {r(394, 168, 214, 152, { r: 14, f: OKBG, c: OK, w: 3 })}{t(501, 200, 'na tabela', { b: true, c: OK })}{t(501, 236, 'pedido 6')}{t(501, 270, '7, saiu em 30/12', { b: true })}{t(501, 304, 'pedido 8')}
  </>),
  'Quem olha primeiro': duo('Com a auditoria antes da troca, ela anota apagado, mas o cliente continua lá. Com a auditoria depois, ela anota marcado como excluído',
    bad('Auditoria antes', <>{card(30, 16, 240, 56, '1. auditoria', AMBER, MARK)}{arrow(150, 78, 150, 100)}{card(30, 106, 240, 56, '2. troca por data')}{ico(FileText, 58, 226, 48, BAD)}{t(92, 220, 'anotou:', { a: 'start' })}{t(92, 250, '"apagado"', { a: 'start', b: true, c: BAD })}{t(150, 302, 'não foi isso', { b: true, c: BAD })}</>),
    good('Auditoria depois', <>{card(30, 16, 240, 56, '1. troca por data')}{arrow(150, 78, 150, 100)}{card(30, 106, 240, 56, '2. auditoria', OK, OKBG)}{ico(FileText, 58, 226, 48, OK)}{t(92, 220, 'anotou:', { a: 'start' })}{t(92, 250, '"ganhou data"', { a: 'start', b: true, c: OK })}{t(150, 302, 'foi isso mesmo', { b: true, c: OK })}</>)),
  'Copiar antes de apagar': duo('Apagar a coluna fone e criar telefone deixa a coluna vazia. Criar telefone, copiar e depois apagar fone mantém os números',
    bad('Apagar e criar', <>{r(30, 20, 240, 54, { r: 10, c: BAD, d: '8 7', w: 3 })}{t(118, 55, 'fone', { c: INK2, b: true })}{ico(Trash2, 230, 47, 30, BAD)}{arrow(150, 82, 150, 118)}{r(30, 126, 240, 110, { r: 10, c: STRONG, w: 3 })}{t(150, 162, 'telefone', { b: true })}{t(150, 208, '0   0   0', { s: 27, c: BAD, b: true })}{t(150, 292, 'os números sumiram', { b: true, c: BAD })}</>),
    good('Criar, copiar, apagar', <>{['1. criar telefone', '2. copiar os dados', '3. apagar fone'].map((x, i) => <g key={x}>{r(20, 16 + i * 60, 260, 50, { r: 10, f: i === 1 ? OKBG : BG, c: i === 1 ? OK : STRONG, w: 3 })}{t(38, 49 + i * 60, x, { a: 'start', b: true })}</g>)}{t(150, 236, '9123   9456', { s: 27, c: OK, b: true })}{t(150, 292, 'nada se perdeu', { b: true, c: OK })}</>)),
  'Rui salvou depois': solo('Ana e Rui leem a versão 1. Ana salva, e o pedido passa à versão 2. Rui tenta salvar procurando a versão 1, que não existe mais', <>
    {person(56, 60, 'feliz', 0.8, OK)}{t(56, 152, 'Ana', { b: true })}{person(56, 222, 'triste', 0.8, AMBER)}{t(56, 314, 'Rui', { b: true })}
    {card(118, 48, 126, 60, 'leu a 1', ACC, SEL)}{card(118, 210, 126, 60, 'leu a 1', ACC, SEL)}
    {arrow(252, 78, 292, 78, OK, 4)}{card(300, 48, 126, 60, 'gravou', OK, OKBG)}{arrow(434, 78, 474, 78, OK, 4)}
    {r(482, 36, 126, 252, { r: 16, f: PANEL, c: STRONG, w: 3 })}{t(545, 74, 'no banco', { b: true, s: 21 })}{t(545, 142, 'versão', { b: true })}{t(545, 204, '2', { s: 58, b: true, c: OK })}
    {arrow(252, 240, 292, 240, AMBER, 4)}{r(300, 196, 126, 88, { r: 12, f: MARK, c: AMBER, w: 3 })}{t(363, 232, 'procura', { b: true })}{t(363, 264, 'a 1', { b: true })}{cross(454, 240, 1.4)}
  </>),
  'O verde que engana': duo('O InMemory aceita dois produtos com o código CAD-1 e o teste fica verde. O PostgreSQL recusa o segundo',
    side('InMemory', <>{list(2, (i) => <g>{r(40, 24 + i * 72, 220, 60, { r: 12, f: OKBG, c: OK, w: 3 })}{ico(Tag, 74, 54 + i * 72, 30, OK)}{mono(160, 62 + i * 72, 'CAD-1', INK, 26)}</g>)}{seal(150, 206, true, 1)}{t(150, 262, 'aceitou os dois', { b: true })}{t(150, 300, 'teste verde', { b: true, c: OK })}</>),
    side('PostgreSQL', <>{list(2, (i) => <g>{r(40, 24 + i * 72, 220, 60, { r: 12, f: i ? MARK : OKBG, c: i ? BAD : OK, w: 3 })}{ico(Tag, 74, 54 + i * 72, 30, i ? BAD : OK)}{mono(160, 62 + i * 72, 'CAD-1', INK, 26)}</g>)}{seal(150, 206, false, 1)}{t(150, 262, 'recusou o segundo', { b: true })}{t(150, 300, 'é o da produção', { b: true, c: BAD })}</>)),
} satisfies Drawings
