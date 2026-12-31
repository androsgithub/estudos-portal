import { ArrowLeftRight, Bell, Box, Database, FileText, Globe, KeyRound, Lock, Mail, Package, Printer, ScrollText, Star, Store, User, type LucideIcon } from 'lucide-react'
import { ACC, AMBER, arrow, bad, BAD, BG, cross, duo, good, ico, INK, INK2, LINE, list, MARK, MUTE, OK, OKBG, p, PANEL, person, r, seal, SEL, side, solo, STRONG, t, tick, win, type Drawings } from '../kit'

/** Texto de código. */
const mono = (x: number, y: number, text: string, c = INK, s = 22, a: 'start' | 'middle' | 'end' = 'middle') => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} style={{ fontFamily: 'ui-monospace, Consolas, monospace', whiteSpace: 'pre' }}>{text}</text>
/** Caixa com um nome no meio. */
const tag = (x: number, y: number, w: number, text: string, f: string, c: string, h = 52) => <g>{r(x, y, w, h, { r: 12, f, c, w: 3 })}{t(x + w / 2, y + h / 2 + 8, text, { b: true, c: c === MUTE || c === STRONG ? INK : c })}</g>

/** Desenhos dos exemplos de padrões de projeto, pelo título do exemplo. */
export default {
  'Troque só a conta': solo('O mesmo pedido, de 4 quilos, entra em três peças diferentes. A fixa dá 15, a por peso dá 12 e a grátis dá zero', <>
    {ico(Package, 76, 142, 96, INK2)}{t(76, 222, 'pedido', { b: true })}{t(76, 252, '4 kg')}
    {[['fixo', '15', ACC, SEL], ['por peso', '4 × 3 = 12', AMBER, MARK], ['grátis', '0', OK, OKBG]].map(([n, v, c, f], i) => <g key={n}>{arrow(146, 160, 214, 62 + i * 102, c)}
      {p(`M226 ${26 + i * 102}h150v22a14 14 0 0 1 0 28v22h-150z`, { f, c, w: 3 })}{t(296, 70 + i * 102, n, { b: true, c })}{arrow(400, 62 + i * 102, 434, 62 + i * 102)}{t(448, 72 + i * 102, v, { a: 'start', b: true, s: 27 })}</g>)}
  </>),
  'Nome errado na configuração': duo('A configuração diz pesso. Uma fábrica usa frete zero, e todas as vendas saem de graça. A outra recusa e mostra a palavra pesso',
    bad('Usa um valor padrão', <>{mono(150, 50, 'frete: "pesso"')}{arrow(150, 66, 150, 98)}{tag(60, 108, 180, 'fábrica', BG, STRONG)}{arrow(150, 168, 150, 200)}{t(150, 246, 'frete 0', { b: true, s: 32, c: BAD })}{t(150, 300, 'ninguém percebe', { b: true, c: BAD })}</>),
    good('Recusa', <>{mono(150, 50, 'frete: "pesso"')}{arrow(150, 66, 150, 98)}{tag(60, 108, 180, 'fábrica', BG, STRONG)}{arrow(150, 168, 150, 200)}{r(20, 208, 260, 60, { r: 12, f: MARK, c: AMBER, w: 3 })}{t(150, 246, 'não conheço "pesso"', { b: true })}{t(150, 304, 'conserta na hora', { b: true, c: OK })}</>)),
  'Montar em passos': solo('Passo 1: para Recife. Passo 2: aviso frágil. No fim, montar confere se há destino e entrega a etiqueta pronta', <>
    {[['1. destino', 'Recife'], ['2. aviso', 'frágil']].map(([a, b], i) => <g key={a}>{r(12 + i * 146, 92, 134, 116, { r: 14, f: SEL, c: ACC, w: 3 })}{t(79 + i * 146, 134, a, { b: true, c: ACC })}{t(79 + i * 146, 178, b, { s: 24 })}</g>)}
    {arrow(296, 150, 314, 150)}{r(320, 78, 126, 144, { r: 14, f: MARK, c: AMBER, w: 3 })}{t(383, 114, 'montar', { b: true, c: AMBER })}{t(383, 154, 'há')}{t(383, 182, 'destino?')}{tick(383, 204, 0.8)}
    {arrow(452, 150, 476, 150, OK)}{r(484, 70, 124, 160, { r: 12, f: OKBG, c: OK, w: 3 })}{ico(FileText, 546, 110, 44, OK)}{t(546, 164, 'Recife', { b: true })}{t(546, 200, 'frágil')}
    {t(383, 268, 'sem destino, recusa', { b: true, c: BAD })}{t(152, 268, 'uma parte por vez', { c: INK2 })}
  </>),
  'O tradutor': solo('A API de fora diz 200, erro no corpo e 1200 gramas. O adaptador fica no meio. O programa recebe 1,2 quilo e sem entrega', <>
    {r(10, 40, 200, 230, { r: 16, f: PANEL, c: STRONG })}{ico(Globe, 110, 78, 48, INK2)}{t(110, 128, 'API de fora', { b: true })}{mono(110, 168, '200 OK', OK)}{mono(110, 204, 'erro: "CEP"', BAD)}{mono(110, 240, '1200 g')}
    {arrow(216, 156, 242, 156)}{r(250, 86, 126, 140, { r: 16, f: OKBG, c: OK, w: 3 })}{ico(ArrowLeftRight, 313, 124, 40, OK)}{t(313, 172, 'tradutor', { b: true, c: OK })}{t(313, 202, 'adapter', { s: 21, c: INK2 })}{arrow(382, 156, 408, 156, OK)}
    {r(416, 40, 194, 230, { r: 16, f: SEL, c: ACC, w: 3 })}{ico(Store, 513, 78, 48, ACC)}{t(513, 128, 'programa', { b: true })}{t(513, 180, 'sem entrega', { b: true, c: BAD })}{t(513, 236, '1,2 kg')}
    {t(310, 310, 'só o tradutor conhece as duas línguas', { s: 22, c: INK2 })}
  </>),
  'A ordem das camadas': duo('Duas chamadas iguais. Com a memória por fora, o contador marca 1. Com o contador por fora, ele marca 2',
    side('Memória por fora', <>{[0, 1].map((i) => <g key={i}>{arrow(112 + i * 76, 8, 112 + i * 76, 36, ACC)}</g>)}{r(20, 44, 260, 186, { r: 16, f: SEL, c: ACC, w: 3 })}{t(150, 78, 'memória', { b: true, c: ACC })}{cross(188, 98, 0.8, ACC)}{arrow(112, 88, 112, 116)}
      {r(50, 124, 200, 88, { r: 12, f: BG, c: AMBER, w: 3 })}{t(118, 176, 'contador', { b: true, c: AMBER })}{t(214, 182, '1', { b: true, s: 40 })}{t(150, 268, 'conta o que', { c: INK2 })}{t(150, 298, 'saiu para a rede', { b: true })}</>),
    side('Contador por fora', <>{[0, 1].map((i) => <g key={i}>{arrow(112 + i * 76, 8, 112 + i * 76, 36, ACC)}</g>)}{r(20, 44, 260, 186, { r: 16, f: MARK, c: AMBER, w: 3 })}{t(118, 90, 'contador', { b: true, c: AMBER })}{t(214, 96, '2', { b: true, s: 40 })}
      {r(50, 124, 200, 88, { r: 12, f: BG, c: ACC, w: 3 })}{t(150, 176, 'memória', { b: true, c: ACC })}{t(150, 268, 'conta o que', { c: INK2 })}{t(150, 298, 'foi pedido', { b: true })}</>)),
  'Um porteiro para cada um': duo('Com um porteiro por pedido, duas folhas chegam juntas e a impressora trava. Com um porteiro só, uma imprime e a outra espera',
    bad('Um por pedido', <>{[0, 1].map((i) => <g key={i}>{person(80 + i * 140, 44, 'neutra', 0.75, AMBER)}{t(80 + i * 140, 128, 'pode ir', { s: 21 })}{arrow(80 + i * 140, 140, 118 + i * 64, 184, BAD)}</g>)}{ico(Printer, 150, 226, 84, BAD)}{t(150, 304, 'os dois juntos', { b: true, c: BAD })}</>),
    good('Um só para todos', <>{person(150, 44, 'neutra', 0.75, OK)}{t(150, 128, 'um de cada vez', { s: 21 })}{arrow(150, 140, 150, 178, OK)}{ico(Printer, 150, 226, 84, OK)}{ico(FileText, 48, 208, 42, INK2)}{t(48, 256, 'espera', { s: 21, c: INK2 })}{t(150, 304, 'a fila anda', { b: true, c: OK })}</>)),
  'O status sem saída': duo('No primeiro mapa, recusado não tem seta de saída. No segundo, há uma seta de volta para o rascunho',
    bad('Preso', <>{tag(60, 10, 180, 'rascunho', BG, STRONG)}{arrow(150, 68, 150, 98)}{tag(60, 106, 180, 'aguardando', BG, STRONG)}{arrow(150, 164, 150, 194)}{tag(60, 202, 180, 'recusado', MARK, BAD)}{ico(Lock, 268, 228, 34, BAD)}{t(150, 304, 'daqui não sai', { b: true, c: BAD })}</>),
    good('Com volta', <>{tag(80, 10, 180, 'rascunho', BG, STRONG)}{arrow(170, 68, 170, 98)}{tag(80, 106, 180, 'aguardando', BG, STRONG)}{arrow(170, 164, 170, 194)}{tag(80, 202, 180, 'recusado', OKBG, OK)}{p('M72 228H36V36H68', { c: OK, w: 4 })}{arrow(50, 36, 72, 36, OK, 4)}{t(150, 304, 'corrige e tenta de novo', { b: true, c: OK })}</>)),
  'Roteiro fixo, passos que mudam': solo('Quatro passos em fila. Permissão e montar são fixos, com cadeado. Frase e link mudam conforme o tipo', <>
    {[['pode ver?', true], ['frase', false], ['link', false], ['entregar', true]].map(([n, fix], i) => <g key={n as string}>
      {r(10 + i * 155, 30, 134, 92, { r: 14, f: fix ? PANEL : MARK, c: fix ? STRONG : AMBER, w: 3, d: fix ? undefined : '9 7' })}{fix ? ico(Lock, 77 + i * 155, 56, 28, INK2) : t(77 + i * 155, 66, '?', { b: true, s: 30, c: AMBER })}{t(77 + i * 155, 106, n as string, { b: true })}{i < 3 && arrow(146 + i * 155, 76, 163 + i * 155, 76)}</g>)}
    {[['pedido', 'criou o pedido 12', '/pedidos/12'], ['produto', 'mudou o preço', '/produtos/7']].map(([a, b, c], i) => <g key={a}>{r(10, 154 + i * 82, 600, 68, { r: 12, f: BG, c: AMBER })}{t(32, 196 + i * 82, a, { a: 'start', b: true, c: AMBER })}{t(150, 196 + i * 82, b, { a: 'start' })}{mono(590, 196 + i * 82, c, ACC, 22, 'end')}</g>)}
  </>),
  'Dez classes ou uma tabela': duo('Dez arquivos quase iguais de um lado. Do outro, um arquivo e uma tabela com nome e rota',
    bad('Dez quase iguais', <>{list(10, (i) => <g>{ico(FileText, 42 + (i % 5) * 54, 78 + Math.floor(i / 5) * 84, 50, INK2)}</g>)}{t(150, 236, 'só muda o nome')}{t(150, 300, 'dez para manter', { b: true, c: BAD })}</>),
    good('Uma e uma tabela', <>{ico(FileText, 150, 44, 60, OK)}{r(24, 92, 252, 160, { r: 12, f: BG, c: OK, w: 3 })}{[['pedido', '/pedidos'], ['produto', '/produtos'], ['cliente', '/clientes']].map(([a, b], i) => <g key={a}>{t(38, 126 + i * 50, a, { a: 'start' })}{mono(264, 126 + i * 50, b, ACC, 21, 'end')}{i < 2 && p(`M24 ${145 + i * 50}h252`, { c: LINE, w: 2 })}</g>)}{t(150, 300, 'tipo novo = linha nova', { b: true, c: OK })}</>)),
  'O que precisa e o que só quer saber': duo('Com o e-mail dentro da confirmação, a queda dele derruba a venda. Como ouvinte, o e-mail falha sozinho',
    bad('Tudo junto', <>{r(30, 14, 240, 218, { r: 16, f: MARK, c: BAD, w: 3 })}{t(150, 48, 'confirmar', { b: true })}{[[Database, 'estoque', true], [Mail, 'e-mail', false], [Star, 'pontos', true]].map(([I, n, ok], i) => <g key={n as string}>{ico(I as LucideIcon, 72, 88 + i * 52, 34, ok ? INK2 : BAD)}{t(104, 96 + i * 52, n as string, { a: 'start', b: !ok })}{!ok && cross(236, 140)}</g>)}{t(150, 274, 'o e-mail caiu:')}{t(150, 306, 'ninguém vende', { b: true, c: BAD })}</>),
    good('Ação e ouvintes', <>{r(50, 14, 200, 92, { r: 16, f: OKBG, c: OK, w: 3 })}{t(150, 48, 'confirmar', { b: true })}{ico(Database, 96, 78, 32, OK)}{t(120, 86, 'estoque', { a: 'start' })}{ico(Bell, 150, 134, 38, ACC)}{arrow(126, 150, 88, 178, ACC)}{arrow(174, 150, 212, 178, ACC)}
      {r(16, 186, 126, 56, { r: 12, f: BG, c: BAD, d: '8 7' })}{t(72, 222, 'e-mail', {})}{cross(122, 214, 0.7)}{r(158, 186, 126, 56, { r: 12, f: BG, c: STRONG })}{t(221, 222, 'pontos')}{t(150, 306, 'a venda segue', { b: true, c: OK })}</>)),
  'Fila de porteiros': solo('Uma chamada passa pelo registro e pela identidade, e é barrada na permissão. Não chega à ação', <>
    {ico(User, 40, 126, 56, ACC)}{arrow(72, 126, 96, 126, ACC)}
    {[[ScrollText, 'registro', 'anota', true], [KeyRound, 'identidade', 'é a Ana', true], [Lock, 'permissão', 'não pode', false]].map(([I, n, s, ok], i) => <g key={n as string} transform={`translate(${104 + i * 144} 0)`}>
      {r(0, 58, 122, 136, { r: 14, f: ok ? OKBG : MARK, c: ok ? OK : BAD, w: 3 })}{ico(I as LucideIcon, 61, 100, 44, ok ? OK : BAD)}{t(61, 160, n as string, { b: true, s: 21 })}{t(61, 230, s as string, { c: ok ? INK2 : BAD, b: !ok })}
      {i < 2 && arrow(125, 126, 141, 126, OK)}</g>)}
    {cross(530, 126, 0.9)}{r(546, 82, 66, 88, { r: 12, f: BG, c: MUTE, d: '8 7' })}{ico(Box, 579, 126, 38, MUTE)}{t(579, 204, 'ação', { c: INK2 })}
    {t(310, 294, 'cada um barra ou passa adiante', { b: true })}
  </>),
  'Um objeto que dá para desfazer': solo('O preço é 20. O comando muda para 25 e guarda o 20. Desfazer usa o 20 guardado', <>
    {r(12, 96, 130, 96, { r: 14, f: BG, c: STRONG, w: 3 })}{t(77, 130, 'preço', { c: INK2 })}{t(77, 172, '20', { b: true, s: 34 })}{arrow(150, 144, 190, 144, ACC)}
    {r(200, 56, 220, 172, { r: 16, f: SEL, c: ACC, w: 3 })}{t(310, 92, 'comando', { b: true, c: ACC })}{t(310, 130, 'mudar para 25')}{r(222, 150, 176, 58, { r: 10, f: MARK, c: AMBER })}{t(310, 187, 'antes era 20', { b: true })}{arrow(428, 144, 468, 144, ACC)}
    {r(478, 96, 130, 96, { r: 14, f: BG, c: ACC, w: 3 })}{t(543, 130, 'preço', { c: INK2 })}{t(543, 172, '25', { b: true, s: 34 })}
    {p('M543 200V278H86', { c: OK, w: 4 })}{arrow(77, 278, 77, 202, OK, 4)}{p('M77 278H90', { c: OK, w: 4 })}{r(236, 254, 148, 48, { r: 24, f: OKBG, c: OK, w: 3 })}{t(310, 286, 'desfazer', { b: true, c: OK })}
  </>),
  'Um só para todos': duo('Uma caixa só: a loja 2 escreve 2, e a loja 1 lê 2. Com uma caixa por requisição, cada loja lê o seu número',
    bad('Uma caixa para todos', <>{[1, 2].map((n, i) => <g key={n}>{ico(Store, 66 + i * 168, 44, 58, i ? AMBER : ACC)}{t(66 + i * 168, 98, `loja ${n}`, { b: true })}</g>)}{arrow(224, 112, 178, 154, AMBER)}{arrow(122, 154, 76, 112, ACC)}{r(100, 160, 100, 82, { r: 12, f: MARK, c: BAD, w: 3 })}{t(150, 216, '2', { b: true, s: 42 })}{t(150, 298, 'a loja 1 lê "2"', { b: true, c: BAD })}</>),
    good('Uma por requisição', <>{[1, 2].map((n, i) => <g key={n}>{ico(Store, 76 + i * 148, 44, 58, i ? AMBER : ACC)}{t(76 + i * 148, 98, `loja ${n}`, { b: true })}{arrow(76 + i * 148, 112, 76 + i * 148, 150, i ? AMBER : ACC)}{r(26 + i * 148, 160, 100, 82, { r: 12, f: OKBG, c: OK, w: 3 })}{t(76 + i * 148, 216, String(n), { b: true, s: 42 })}</g>)}{t(150, 298, 'cada uma com a sua', { b: true, c: OK })}</>)),
  'Regras que viram árvore': solo('A raiz diz todas. Dela saem três galhos: cliente novo, sim. Total acima de 500, sim. Não retirada, sim. A raiz responde sim', <>
    {r(220, 12, 180, 66, { r: 16, f: OKBG, c: OK, w: 3 })}{t(290, 53, 'todas', { b: true, s: 26 })}{seal(364, 45, true, 0.75)}
    {[104, 310, 516].map((x) => <g key={x}>{arrow(x, 134, x === 310 ? 310 : x < 310 ? 250 : 370, 84, OK)}</g>)}
    {[['cliente novo', 104], ['acima de 500', 310]].map(([n, x]) => <g key={n}>{r((x as number) - 92, 142, 184, 74, { r: 14, f: SEL, c: ACC, w: 3 })}{t(x as number, 174, n as string, { b: true })}{tick(x as number, 200, 0.8)}</g>)}
    {r(446, 142, 140, 60, { r: 14, f: MARK, c: AMBER, w: 3 })}{t(500, 180, 'não', { b: true, c: AMBER })}{tick(552, 172, 0.8)}{arrow(516, 246, 516, 210)}{r(424, 254, 184, 62, { r: 14, f: SEL, c: ACC, w: 3 })}{t(498, 293, 'retirada', { b: true })}{cross(576, 285, 0.8)}
    {t(196, 284, 'pedido de 800, entrega em casa', { s: 22, c: INK2 })}
  </>),
  'Recusar na hora de salvar': duo('A regra diz totl maior que 500. A primeira tela diz salva, e a regra nunca dispara. A segunda recusa e destaca totl',
    bad('Aceita calada', <>{win(<>{mono(150, 100, 'totl > 500')}{r(60, 128, 180, 48, { r: 10, f: OKBG, c: OK })}{t(150, 160, 'regra salva')}{t(150, 226, 'pedido de 9.000:')}{t(150, 260, 'passou direto', { b: true, c: BAD })}</>)}</>),
    good('Recusa e explica', <>{win(<>{r(82, 74, 62, 38, { r: 8, f: MARK, c: BAD, w: 3 })}{mono(150, 100, 'totl > 500')}{r(26, 134, 248, 86, { r: 10, f: MARK, c: AMBER })}{t(150, 168, 'não existe "totl"', { b: true })}{t(150, 200, 'quis dizer "total"?')}{t(150, 266, 'conserta agora', { b: true, c: OK })}</>)}</>)),
} satisfies Drawings
