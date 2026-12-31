import { Database, FlaskConical, Folder, Globe, Monitor, Package, Plug, Scale, Table2, Truck, UserRound, type LucideIcon } from 'lucide-react'
import { ACC, AMBER, arrow, bad, BAD, BG, cross, duo, good, ico, INK, INK2, LINE, list, MARK, MUTE, o, OK, OKBG, p, PANEL, r, seal, SEL, side, solo, STRONG, t, tick, win, type Drawings } from '../kit'

/** Texto de código. */
const mono = (x: number, y: number, text: string, c = INK, s = 22, a: 'start' | 'middle' | 'end' = 'start') => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} style={{ fontFamily: 'ui-monospace, Consolas, monospace', whiteSpace: 'pre' }}>{text}</text>
/** Caixa com ícone em cima e nome embaixo. x, y é o canto. */
const card = (I: LucideIcon, x: number, y: number, w: number, h: number, text: string, c = INK2, f = BG, d?: string) => <g>{r(x, y, w, h, { r: 14, f, c, w: 3, d })}{ico(I, x + w / 2, y + h / 2 - 14, 44, c)}{t(x + w / 2, y + h - 14, text, { b: true })}</g>
/** Etiqueta: caixa baixa com um texto no meio. */
const tag = (x: number, y: number, w: number, text: string, c = STRONG, f = BG, d?: string) => <g>{r(x, y, w, 48, { r: 10, f, c, w: 3, d })}{t(x + w / 2, y + 32, text)}</g>

/** Desenhos dos exemplos de arquitetura, pelo título do exemplo. */
export default {
  'A seta aponta para a regra': solo('No meio, a regra da loja. O banco, a tela e a transportadora ficam em volta, e as setas dos três apontam para a regra', <>
    {r(210, 96, 200, 138, { r: 20, f: OKBG, c: OK, w: 3 })}{ico(Scale, 310, 142, 56, OK)}{t(310, 208, 'regra da loja', { b: true })}
    {card(Database, 14, 110, 130, 110, 'banco')}{card(Monitor, 476, 110, 130, 110, 'tela')}
    {arrow(152, 165, 200, 165, ACC, 4)}{arrow(468, 165, 420, 165, ACC, 4)}
    {ico(Truck, 310, 30, 44, INK2)}{t(344, 38, 'transportadora', { a: 'start', b: true })}{arrow(310, 56, 310, 88, ACC, 4)}
    {t(310, 290, 'a regra não conhece ninguém de fora', { b: true, c: OK })}
  </>),
  'Trocar a transportadora': duo('Sem adaptador, a troca mexe em três arquivos da regra. Com adaptador, só ele muda, e a regra fica igual',
    bad('HTTP dentro da regra', <>{['confirmar', 'cancelar', 'expedir'].map((x, i) => <g key={x}>{r(24, 26 + i * 72, 252, 56, { r: 10, f: MARK, c: AMBER, w: 3 })}{t(44, 62 + i * 72, x, { a: 'start' })}{t(258, 62 + i * 72, 'mudou', { a: 'end', b: true, c: BAD })}</g>)}{t(150, 288, '3 arquivos da regra', { b: true, c: BAD })}</>),
    good('Com adaptador', <>{r(24, 26, 252, 88, { r: 12, f: OKBG, c: OK, w: 3 })}{t(44, 78, 'regra', { a: 'start', b: true })}{t(258, 78, 'igual', { a: 'end', b: true, c: OK })}{arrow(150, 164, 150, 124, INK2)}{r(24, 172, 252, 72, { r: 12, f: MARK, c: AMBER, w: 3 })}{t(44, 216, 'adaptador', { a: 'start' })}{t(258, 216, 'mudou', { a: 'end', b: true, c: AMBER })}{t(150, 288, '1 arquivo da borda', { b: true, c: OK })}</>)),
  'Testar sem internet': duo('A aplicação tem uma tomada. Na loja, liga-se a transportadora de verdade, pela internet. No teste, liga-se uma de mentira, que responde na hora',
    side('Na loja', <>{r(50, 22, 200, 62, { r: 12, f: SEL, c: ACC, w: 3 })}{t(150, 61, 'aplicação', { b: true })}{ico(Plug, 150, 116, 46, ACC)}{r(50, 150, 200, 92, { r: 12, c: INK2, w: 3 })}{ico(Truck, 106, 196, 50, INK2)}{ico(Globe, 192, 196, 50, INK2)}{t(150, 286, 'a de verdade', { b: true })}</>),
    side('No teste', <>{r(50, 22, 200, 62, { r: 12, f: SEL, c: ACC, w: 3 })}{t(150, 61, 'aplicação', { b: true })}{ico(Plug, 150, 116, 46, ACC)}{r(50, 150, 200, 92, { r: 12, f: OKBG, c: OK, w: 3, d: '9 7' })}{ico(FlaskConical, 150, 196, 54, OK)}{t(150, 286, 'a de mentira', { b: true, c: OK })}</>)),
  'Por camada ou por assunto': duo('Cortado por camada, a mudança do peso passa por quatro pastas. Cortado por assunto, ela fica toda na pasta Pedidos',
    bad('Por camada', <>{['telas', 'regras', 'dados', 'modelos'].map((x, i) => <g key={x}>{ico(Folder, 48, 48 + i * 62, 44, INK2)}{t(82, 56 + i * 62, x, { a: 'start' })}{o(248, 48 + i * 62, 14, { f: AMBER })}</g>)}{t(150, 302, '1 mudança, 4 pastas', { b: true, c: BAD })}</>),
    good('Por assunto', <>{[['pedidos', 4], ['estoque', 0], ['clientes', 0]].map(([x, n], i) => <g key={x as string}>{r(16, 18 + i * 82, 268, 70, { r: 12, f: i ? BG : OKBG, c: i ? STRONG : OK, w: 3 })}{ico(Folder, 46, 53 + i * 82, 40, i ? INK2 : OK)}{t(74, 61 + i * 82, x, { a: 'start' })}{list(n as number, (k) => o(180 + k * 28, 53 + i * 82, 11, { f: AMBER }))}</g>)}{t(150, 302, '1 mudança, 1 pasta', { b: true, c: OK })}</>)),
  'Pergunte no balcão': duo('Errado: Pedidos lê direto a tabela do estoque. Certo: Pedidos pergunta se tem 3, e o estoque, com a tabela guardada dentro dele, responde que sim',
    bad('Abrir a gaveta', <>{tag(60, 22, 180, 'pedidos', ACC, SEL)}{r(30, 132, 240, 138, { r: 14, c: INK2, w: 3, d: '9 7' })}{arrow(150, 78, 150, 164, BAD, 4)}{ico(Table2, 150, 200, 52, BAD)}{t(150, 256, 'estoque')}{t(150, 306, 'mudou a tabela, quebrou', { b: true, c: BAD, s: 21 })}</>),
    good('Perguntar', <>{tag(60, 22, 180, 'pedidos', ACC, SEL)}{arrow(116, 78, 116, 150, INK2)}{arrow(184, 150, 184, 78, OK)}{t(104, 122, 'tem 3?', { a: 'end' })}{t(198, 122, 'tem', { a: 'start', b: true, c: OK })}{r(30, 158, 240, 112, { r: 14, f: OKBG, c: OK, w: 3 })}{ico(Table2, 82, 214, 48, OK)}{t(182, 222, 'estoque', { b: true })}{t(150, 306, 'a tabela fica lá dentro', { b: true, c: OK, s: 21 })}</>)),
  'Verde sem olhar nada': duo('Os dois testes passam. O primeiro olhou zero classes, então não prova nada. O segundo conferiu primeiro que havia 12 classes',
    bad('Olhou 0 classes', <>{win(<>{mono(28, 92, '0 classes', BAD)}{r(28, 116, 244, 92, { r: 10, c: MUTE, d: '8 7' })}{t(150, 170, 'vazio', { c: INK2 })}{seal(66, 262, true, 0.9)}{t(100, 270, 'passou', { a: 'start', b: true })}</>)}</>),
    good('Olhou 12 classes', <>{win(<>{mono(28, 92, '12 classes', OK)}{list(12, (i) => r(32 + (i % 6) * 41, 120 + Math.floor(i / 6) * 46, 32, 36, { r: 6, f: OKBG, c: OK }))}{seal(66, 262, true, 0.9)}{t(100, 270, 'passou', { a: 'start', b: true })}</>)}</>)),
  'Três caminhos, uma regra': duo('Errado: tela, job e exclusão cancelam cada um do seu jeito, e só a tela libera o estoque. Certo: os três passam por Cancelar, dentro do pedido, que sempre libera',
    bad('Cada um do seu jeito', <>{['tela', 'job', 'exclusão'].map((x, i) => <g key={x}>{tag(16, 30 + i * 76, 124, x)}{arrow(150, 54 + i * 76, 198, 54 + i * 76)}{ico(Package, 230, 54 + i * 76, 42, i ? BAD : OK)}{i ? cross(274, 54 + i * 76, 0.8) : tick(274, 54, 0.8)}</g>)}{t(150, 296, '2 seguram o estoque', { b: true, c: BAD })}</>),
    good('Dentro do pedido', <>{['tela', 'job', 'exclusão'].map((x, i) => <g key={x}>{tag(8, 30 + i * 76, 108, x)}{arrow(120, 54 + i * 76, 142, 100 + i * 30)}</g>)}{r(148, 66, 148, 130, { r: 14, f: OKBG, c: OK, w: 3 })}{mono(222, 104, 'Cancelar()', INK, 21, 'middle')}{ico(Package, 206, 152, 44, OK)}{tick(254, 152, 0.9)}{t(150, 296, 'os 3 liberam', { b: true, c: OK })}</>)),
  'Dentro e fora do pedido': solo('Uma linha cerca o pedido com os itens e as reservas. Do lado de fora, o cliente e o produto, ligados ao pedido só pelo número de identificação', <>
    {r(196, 14, 410, 254, { r: 22, f: OKBG, c: OK, w: 4 })}{r(296, 34, 210, 60, { r: 12, f: BG, c: OK, w: 3 })}{t(401, 72, 'Pedido', { b: true, s: 26 })}
    {p('M350 96V136M452 96V136', { c: OK, w: 3 })}{tag(222, 140, 170, 'itens', OK)}{tag(410, 140, 170, 'reservas', OK)}{t(401, 236, 'salvos juntos', { b: true, c: OK })}
    {[[UserRound, 'cliente'], [Package, 'produto']].map(([I, x], i) => <g key={x as string}>{r(14, 20 + i * 128, 116, 108, { r: 14, c: INK2, w: 3 })}{ico(I as LucideIcon, 72, 62 + i * 128, 44, INK2)}{t(72, 114 + i * 128, x as string)}{p(`M136 ${74 + i * 128}H192`, { c: MUTE, w: 3, d: '6 7' })}{t(163, 62 + i * 128, 'id', { b: true, c: ACC })}</g>)}
    {t(72, 312, 'vida própria', { b: true, c: INK2 })}{t(401, 312, 'a linha do agregado', { b: true })}
  </>),
  'Estado sem saída': duo('Errado: do rascunho o pedido vai para a aprovação e, com endereço errado, não tem como sair. Certo: existe a seta de volta, para corrigir',
    bad('Preso', <>{tag(50, 24, 200, 'rascunho')}{arrow(150, 78, 150, 138)}{r(50, 146, 200, 62, { r: 10, f: MARK, c: AMBER, w: 3 })}{t(150, 184, 'aprovação')}{t(150, 246, 'endereço errado', { c: INK2 })}{t(150, 296, 'e agora?', { b: true, c: BAD, s: 25 })}</>),
    good('Com volta', <>{tag(50, 24, 200, 'rascunho')}{arrow(100, 78, 100, 138)}{arrow(200, 138, 200, 80, OK, 4)}{t(212, 116, 'corrigir', { a: 'start', b: true, c: OK, s: 21 })}{r(50, 146, 200, 62, { r: 10, f: MARK, c: AMBER, w: 3 })}{t(150, 184, 'aprovação')}{arrow(150, 214, 150, 252)}{tag(50, 260, 200, 'confirmado', OK, OKBG)}</>)),
  'Mudar e perguntar': solo('Em cima, o comando sai da tela, passa pela regra e chega ao banco. Embaixo, a consulta volta do banco direto para a tela, com o resumo', <>
    {card(Monitor, 14, 96, 130, 124, 'tela')}{card(Database, 476, 96, 130, 124, 'banco')}
    {p('M80 88V50H232', { c: AMBER, w: 4 })}{arrow(200, 50, 236, 50, AMBER, 4)}{r(244, 16, 132, 68, { r: 12, f: MARK, c: AMBER, w: 3 })}{t(310, 58, 'regra', { b: true })}{p('M380 50H541V74', { c: AMBER, w: 4 })}{arrow(541, 60, 541, 90, AMBER, 4)}{t(310, 122, 'comando: muda', { b: true, c: AMBER })}
    {p('M541 226V276H79V250', { c: ACC, w: 4 })}{arrow(79, 262, 79, 228, ACC, 4)}{t(310, 212, 'consulta: só lê', { b: true, c: ACC })}{t(310, 312, 'volta com o resumo', { c: INK2 })}
  </>),
  '51 idas ou uma': duo('Errado: uma ida ao banco para a lista e mais uma para cada um dos 50 pedidos, 51 no total. Certo: uma ida só, que volta com o resumo pronto',
    bad('Pedido por pedido', <>{ico(Monitor, 48, 60, 54, INK2)}{ico(Database, 252, 60, 54, INK2)}{list(7, (i) => arrow(84, 32 + i * 26, 214, 32 + i * 26, BAD, 2.5))}{t(150, 238, '1 + 50', { b: true, s: 27 })}{t(150, 288, '51 idas', { b: true, c: BAD, s: 27 })}</>),
    good('Só o resumo', <>{ico(Monitor, 48, 60, 54, INK2)}{ico(Database, 252, 60, 54, INK2)}{arrow(84, 60, 214, 60, OK, 4)}{r(48, 122, 204, 112, { r: 12, f: OKBG, c: OK, w: 3 })}{t(68, 160, 'Ana', { a: 'start' })}{t(232, 160, '105', { a: 'end', b: true })}{t(68, 206, 'Bia', { a: 'start' })}{t(232, 206, '50', { a: 'end', b: true })}{t(150, 288, '1 ida', { b: true, c: OK, s: 27 })}</>)),
  'A tela que apagou': solo('Três passos. No banco, a observação é frágil. Na tela, ela aparece vazia, porque a consulta esqueceu o campo. Depois de salvar, a observação no banco está vazia', <>
    {[['1. no banco', INK2, BG], ['2. na tela', AMBER, MARK], ['3. salvou', BAD, BG]].map(([a, c, f], i) => <g key={a}>{r(12 + i * 210, 20, 176, 216, { r: 16, f, c, w: 3 })}{t(100 + i * 210, 58, a, { b: true, c })}{t(30 + i * 210, 106, i ? 'Ana Lima' : 'Ana', { a: 'start' })}{p(`M${30 + i * 210} 122H${170 + i * 210}`, { c: LINE })}{t(30 + i * 210, 156, 'obs.:', { a: 'start', c: INK2 })}</g>)}
    {t(30, 194, 'frágil', { a: 'start', b: true, c: OK, s: 25 })}{r(240, 168, 140, 40, { r: 8, f: BG, c: AMBER, d: '7 6' })}{r(450, 168, 140, 40, { r: 8, f: PANEL, c: BAD, d: '7 6' })}{cross(520, 188, 0.9)}
    {arrow(192, 128, 218, 128)}{arrow(402, 128, 428, 128)}{t(310, 290, 'a leitura esqueceu, a gravação apagou', { b: true, c: BAD })}
  </>),
  'Os dois ou nenhum': duo('Errado: o pedido está no banco e o aviso estava só na memória, perdido na queda. Certo: pedido e aviso escritos juntos no banco, e o aviso espera a vez',
    bad('Aviso na memória', <>{r(24, 24, 252, 94, { r: 14, c: INK2, w: 3 })}{ico(Database, 62, 71, 44, INK2)}{t(100, 79, 'pedido', { a: 'start', b: true })}{tick(248, 71, 0.9)}{r(24, 146, 252, 94, { r: 14, c: MUTE, w: 3, d: '9 7' })}{t(100, 201, 'aviso', { a: 'start', c: INK2 })}{cross(248, 193, 0.9)}{t(150, 296, 'caiu, sumiu', { b: true, c: BAD, s: 25 })}</>),
    good('Aviso no banco', <>{r(24, 24, 252, 216, { r: 14, f: OKBG, c: OK, w: 3 })}{ico(Database, 62, 71, 44, OK)}{t(100, 79, 'pedido', { a: 'start', b: true })}{tick(248, 71, 0.9)}{p('M44 132H256', { c: OK, w: 2 })}{ico(Truck, 62, 186, 44, OK)}{t(100, 194, 'avisar', { a: 'start', b: true })}{tick(248, 186, 0.9)}{t(150, 296, 'caiu, está escrito', { b: true, c: OK, s: 25 })}</>)),
  'Chegou duas vezes': solo('A mensagem 7 chega duas vezes. O receptor tem um caderno em que a 7 já está anotada. No fim, há uma coleta só', <>
    {[60, 172].map((y, i) => <g key={y}>{r(14, y, 150, 72, { r: 12, f: SEL, c: ACC, w: 3 })}{t(89, y + 44, 'msg. 7', { b: true })}{arrow(172, y + 36, 236, i ? 176 : 128, ACC)}</g>)}
    {r(246, 40, 160, 220, { r: 14, c: INK2, w: 3 })}{t(326, 78, 'já recebi', { b: true })}{p('M262 94H390', { c: LINE })}{['5', '6', '7'].map((x, i) => <g key={x}>{t(294, 134 + i * 44, x, { b: i === 2, s: 25 })}{tick(350, 126 + i * 44, 0.9)}</g>)}
    {arrow(414, 150, 466, 150, OK, 4)}{ico(Truck, 540, 138, 84, OK)}{t(540, 212, '1 coleta', { b: true, c: OK, s: 26 })}{t(89, 292, 'de novo', { c: INK2 })}{t(326, 304, 'a segunda não faz nada', { b: true })}
  </>),
  'Esperar cada vez mais': solo('Barras com a espera depois de cada falha, em segundos: 2, 4, 8, 16, 32, 60 e 60. A partir da sexta, a espera para de crescer', <>
    {p('M30 256H596', { c: STRONG })}{p('M30 56H596', { c: AMBER, w: 2.5, d: '8 7' })}{t(34, 40, 'teto: 60 s', { a: 'start', b: true, c: AMBER })}
    {[2, 4, 8, 16, 32, 60, 60].map((s, i) => <g key={i}>{r(44 + i * 80, 256 - s * 3.33, 52, s * 3.33, { r: 4, f: i > 4 ? AMBER : ACC })}{i < 5 && t(70 + i * 80, 246 - s * 3.33, `${s} s`, { b: true })}{t(70 + i * 80, 286, `${i + 1}ª`, { c: INK2 })}</g>)}
    {t(310, 320, 'falhas seguidas', { b: true })}
  </>)
} satisfies Drawings
