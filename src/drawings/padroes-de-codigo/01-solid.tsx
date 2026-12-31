import { Calculator, Clock, Cloud, Files, Globe, HardDrive, ImageOff, Mail, Monitor, Moon, Package, Plug, ScrollText, Trash2, Truck, Warehouse, type LucideIcon } from 'lucide-react'
import { ACC, AMBER, arrow, bad, BAD, BG, btn, cross, duo, good, ico, INK, INK2, LINE, MARK, MUTE, OK, OKBG, p, PANEL, person, r, SEL, solo, STRONG, t, tick, type Drawings } from '../kit'

/** Texto de código. */
const mono = (x: number, y: number, text: string, c = INK, s = 22, a: 'start' | 'middle' | 'end' = 'middle') => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} style={{ fontFamily: 'ui-monospace, Consolas, monospace', whiteSpace: 'pre' }}>{text}</text>
/** Caixa com um nome no meio. */
const tag = (x: number, y: number, w: number, text: string, f: string, c: string, h = 52) => <g>{r(x, y, w, h, { r: 12, f, c, w: 3 })}{t(x + w / 2, y + h / 2 + 8, text, { b: true, c: c === MUTE || c === STRONG ? INK : c })}</g>

/** Desenhos dos exemplos de SOLID e design, pelo título do exemplo. */
export default {
  'Três caminhos, três cópias': solo('Tela, noite e exclusão têm cada uma a sua regra. A da tela e a da exclusão liberam a reserva. A da noite não libera, e a caixa fica presa', <>
    {[[Monitor, 'tela', true], [Moon, 'noite', false], [Trash2, 'exclusão', true]].map(([I, n, ok], i) => <g key={n as string} transform={`translate(0 ${12 + i * 106})`}>
      {ico(I as LucideIcon, 46, 46, 50, INK2)}{t(84, 54, n as string, { a: 'start', b: true })}{arrow(188, 46, 218, 46)}
      {r(226, 8, 160, 76, { r: 12, f: ok ? SEL : MARK, c: ok ? ACC : AMBER, w: 3 })}{ico(ScrollText, 256, 46, 34, ok ? ACC : AMBER)}{t(326, 54, 'regra', { b: true })}{arrow(394, 46, 432, 46)}
      {ico(Package, 464, 46, 48, ok ? OK : BAD)}{t(496, 54, ok ? 'liberada' : 'presa', { a: 'start', b: true, c: ok ? OK : BAD })}</g>)}
  </>),
  'Parecido não é igual': duo('Com uma função só, ligada ao desconto e à multa, mudar a multa para 8% muda o desconto também. Com duas, só a multa muda',
    bad('Uma função para as duas', <>{tag(70, 24, 160, '10% → 8%', MARK, AMBER)}{arrow(120, 84, 84, 128)}{arrow(180, 84, 216, 128)}
      {tag(12, 138, 132, 'desconto', BG, STRONG)}{tag(156, 138, 132, 'multa', BG, STRONG)}{t(78, 232, '8%', { b: true, s: 32, c: BAD })}{t(222, 232, '8%', { b: true, s: 32, c: OK })}{t(150, 292, 'o desconto foi junto', { b: true, c: BAD })}</>),
    good('Cada regra com a sua', <>{tag(12, 24, 132, '10%', SEL, ACC)}{tag(156, 24, 132, '→ 8%', MARK, AMBER)}{arrow(78, 84, 78, 128)}{arrow(222, 84, 222, 128)}
      {tag(12, 138, 132, 'desconto', BG, STRONG)}{tag(156, 138, 132, 'multa', BG, STRONG)}{t(78, 232, '10%', { b: true, s: 32, c: OK })}{t(222, 232, '8%', { b: true, s: 32, c: OK })}{t(150, 292, 'só a multa mudou', { b: true, c: OK })}</>)),
  'Peça, não pergunte': duo('Perguntando, a tela lê o status, lê a reserva e grava os dois. Pedindo, há uma seta só: Cancelar',
    bad('Pergunta e decide de fora', <>{tag(8, 100, 100, 'tela', BG, STRONG, 120)}{tag(192, 100, 100, 'pedido', SEL, ACC, 120)}
      {arrow(116, 122, 184, 122)}{arrow(184, 148, 116, 148)}{arrow(116, 174, 184, 174)}{arrow(184, 200, 116, 200)}{t(150, 58, 'status? reserva?')}{t(150, 266, 'então mude os dois')}{t(150, 304, 'a regra está fora', { b: true, c: BAD })}</>),
    good('Pede a ação', <>{tag(8, 100, 100, 'tela', BG, STRONG, 120)}{r(192, 100, 100, 120, { r: 12, f: OKBG, c: OK, w: 3 })}{t(242, 138, 'pedido', { b: true })}{ico(ScrollText, 242, 180, 46, OK)}
      {arrow(116, 160, 184, 160, OK, 4)}{t(150, 58, 'cancele', { b: true, s: 27 })}{t(150, 304, 'a regra está dentro', { b: true, c: OK })}</>)),
  'Quem pede a mudança': duo('Vendas e financeiro apontam para a mesma classe, com total e recibo. Separadas, cada um aponta para a sua',
    bad('Dois donos, uma classe', <>{person(66, 44, 'triste', 0.8)}{person(234, 44, 'triste', 0.8, ACC)}{t(66, 130, 'vendas')}{t(234, 130, 'financeiro')}{arrow(84, 144, 116, 178)}{arrow(216, 144, 184, 178, ACC)}
      {r(60, 186, 180, 86, { r: 14, f: MARK, c: AMBER, w: 3 })}{t(150, 220, 'total', { b: true })}{t(150, 254, 'recibo', { b: true })}{t(150, 310, 'um quebra o outro', { b: true, c: BAD })}</>),
    good('Cada um com a sua', <>{person(76, 44, 'feliz', 0.8)}{person(224, 44, 'feliz', 0.8, ACC)}{t(76, 130, 'vendas')}{t(224, 130, 'financeiro')}{arrow(76, 144, 76, 186)}{arrow(224, 144, 224, 186, ACC)}
      {tag(14, 196, 124, 'total', BG, INK2, 66)}{tag(162, 196, 124, 'recibo', SEL, ACC, 66)}{t(150, 310, 'mudam sozinhos', { b: true, c: OK })}</>)),
  'Peça nova, sem abrir as antigas': duo('Com o switch repetido, quatro arquivos são editados e um é esquecido. Com peças, a expressa se encaixa ao lado das outras',
    bad('switch em 4 arquivos', <>{['preço', 'prazo', 'etiqueta', 'relatório'].map((x, i) => <g key={x}>{r(24, 20 + i * 58, 252, 48, { r: 10, f: i < 3 ? BG : MARK, c: i < 3 ? STRONG : BAD, w: i < 3 ? 2 : 3 })}{t(44, 52 + i * 58, x, { a: 'start', b: i === 3 })}{i < 3 ? tick(250, 44 + i * 58) : cross(250, 218)}</g>)}
      {t(150, 296, 'um foi esquecido', { b: true, c: BAD })}</>),
    good('Uma peça a mais', <>{['retirada', 'econômica'].map((x, i) => <g key={x}>{r(40, 20 + i * 70, 220, 58, { r: 10, f: PANEL, c: STRONG })}{t(150, 57 + i * 70, x)}</g>)}
      {arrow(20, 196, 38, 196, OK, 4)}{r(48, 164, 212, 62, { r: 10, f: OKBG, c: OK, w: 3 })}{t(154, 203, '+ expressa', { b: true, c: OK })}{t(150, 296, 'as antigas, intactas', { b: true, c: OK })}</>)),
  'Uma linha na tabela': solo('Tabela com entrega, taxa, valor por quilo e dias. As linhas retirada e econômica já existem. A linha expressa é a nova', <>
    {r(14, 16, 592, 244, { r: 14, f: BG, c: STRONG })}{r(15, 17, 590, 56, { r: 13, f: PANEL })}
    {['entrega', 'taxa', 'por quilo', 'dias'].map((x, i) => <g key={x}>{t([40, 290, 430, 556][i], 53, x, { b: true, a: i ? 'middle' : 'start', c: INK2 })}</g>)}
    {[['retirada', '0', '0', '0'], ['econômica', '12', '2', '8'], ['expressa', '25', '3,50', '2']].map((l, k) => <g key={l[0]}>
      {k === 2 ? r(20, 196, 580, 58, { r: 10, f: OKBG, c: OK, w: 3 }) : p(`M14 ${134 + k * 60}H606`, { c: LINE, w: 2 })}
      {l.map((x, i) => <g key={i}>{t([40, 290, 430, 556][i], 112 + k * 60, x, { a: i ? 'middle' : 'start', b: k === 2, s: 23 })}</g>)}</g>)}
    {t(310, 304, 'opção nova = linha nova', { b: true, c: OK, s: 24 })}
  </>),
  'A troca que ninguém percebe': duo('A pasta não acha a foto e devolve vazio: a página mostra uma imagem padrão. A nuvem lança um erro, e a página cai',
    good('Pasta: devolve vazio', <>{ico(HardDrive, 60, 44, 54, INK2)}{t(176, 52, 'foto? não há')}{arrow(150, 78, 150, 112, OK)}{r(40, 122, 220, 142, { r: 12, c: MUTE })}{r(64, 142, 76, 76, { r: 8, f: LINE })}{ico(ImageOff, 102, 180, 40, MUTE)}{t(200, 172, 'caneca')}{t(200, 206, '19,90')}{t(150, 250, 'página no ar', { s: 21, c: INK2 })}{t(150, 308, 'o combinado', { b: true, c: OK })}</>),
    bad('Nuvem: lança erro', <>{ico(Cloud, 60, 44, 56, INK2)}{t(176, 52, 'foto? não há')}{arrow(150, 78, 150, 112, BAD)}{r(40, 122, 220, 142, { r: 12, f: MARK, c: BAD, w: 3 })}{cross(150, 172, 2.2)}{t(150, 236, 'página caiu', { b: true, c: BAD })}{t(150, 308, 'mesma interface', { b: true })}</>)),
  'O sucesso de mentira': duo('A fila desligada responde tarefa 42, e a pessoa sorri à toa, porque nada roda. A outra responde desligada, e a pessoa sabe',
    bad('Inventa um número', <>{person(60, 60, 'feliz', 0.95)}{r(118, 24, 170, 62, { r: 14, f: OKBG, c: OK })}{t(203, 63, 'tarefa nº 42', { b: true })}{p('M150 122V196', { c: MUTE, d: '7 7', w: 3 })}{r(60, 206, 180, 58, { r: 12, c: MUTE, d: '8 7' })}{t(150, 243, 'fila vazia', { c: INK2 })}{t(150, 306, 'nada vai rodar', { b: true, c: BAD })}</>),
    good('Diz a verdade', <>{person(60, 60, 'neutra', 0.95)}{r(118, 24, 170, 62, { r: 14, f: MARK, c: AMBER })}{t(203, 63, 'desligada', { b: true })}{arrow(150, 122, 150, 190)}{btn(50, 206, 200, 'avisar a loja', { h: 58 })}{t(150, 306, 'dá para agir', { b: true, c: OK })}</>)),
  'Só o que você usa': duo('Com o serviço inteiro, a tela alcança consultar, transferir e zerar. Com a interface pequena, só consultar',
    bad('O serviço inteiro', <>{ico(Monitor, 52, 150, 66, INK2)}{['disponível?', 'transferir', 'zerar tudo'].map((x, i) => <g key={x}>{arrow(92, 150, 122, 66 + i * 84, i === 2 ? BAD : INK2)}{r(130, 38 + i * 84, 162, 56, { r: 10, f: i === 2 ? MARK : BG, c: i === 2 ? BAD : STRONG, w: i === 2 ? 3 : 2 })}{t(211, 74 + i * 84, x, { b: i === 2 })}</g>)}{t(150, 306, 'e mais 27 ações', { b: true, c: BAD })}</>),
    good('Só a pergunta', <>{ico(Monitor, 52, 150, 66, INK2)}{arrow(92, 150, 122, 150, OK, 4)}{r(130, 118, 162, 64, { r: 10, f: OKBG, c: OK, w: 3 })}{t(211, 158, 'disponível?', { b: true })}{ico(Warehouse, 211, 62, 50, MUTE)}{t(211, 226, 'o resto não', { c: INK2 })}{t(211, 254, 'aparece', { c: INK2 })}{t(150, 306, 'não há como zerar', { b: true, c: OK })}</>)),
  'A seta vira': duo('Antes, a regra aponta para a API de fora. Depois, a regra aponta para a porta, e o adaptador também aponta para a porta',
    bad('A regra depende da API', <>{tag(50, 24, 200, 'regra', SEL, ACC, 64)}{arrow(150, 96, 150, 196, BAD, 4)}{r(50, 206, 200, 64, { r: 12, f: MARK, c: AMBER, w: 3 })}{ico(Globe, 80, 238, 34, AMBER)}{t(172, 246, 'API de fora', { b: true })}{t(150, 312, 'mudou lá, mudou aqui', { b: true, c: BAD, s: 21 })}</>),
    good('A API se adapta', <>{tag(50, 10, 200, 'regra', SEL, ACC, 56)}{arrow(150, 72, 150, 98, OK, 4)}{r(70, 106, 160, 52, { r: 26, f: OKBG, c: OK, w: 3 })}{ico(Plug, 104, 132, 30, OK)}{t(164, 140, 'porta', { b: true, c: OK })}{arrow(150, 194, 150, 166, OK, 4)}
      {tag(50, 202, 200, 'adaptador', BG, STRONG, 50)}{arrow(150, 256, 150, 274)}{t(150, 304, 'API de fora', { b: true, c: AMBER })}</>)),
  'Onde tudo se junta': solo('No centro, a regra. No programa, ela recebe a transportadora e o e-mail de verdade. No teste, recebe um frete fixo e um caderno que só anota', <>
    {[['no programa', Truck, 'transportadora', Mail, 'e-mail real', ACC, SEL], ['no teste', Calculator, 'frete fixo', ScrollText, 'só anota', AMBER, MARK]].map(([n, A, a, B, b, c, f], i) => <g key={n as string} transform={`translate(${i ? 396 : 0} 0)`}>
      {r(8, 10, 208, 306, { r: 16, f: f as string, c: c as string, w: 3 })}{t(112, 48, n as string, { b: true, c: c as string })}
      {ico(A as LucideIcon, 112, 98, 50, INK)}{t(112, 152, a as string)}{ico(B as LucideIcon, 112, 214, 50, INK)}{t(112, 268, b as string)}</g>)}
    {r(244, 106, 132, 114, { r: 16, f: OKBG, c: OK, w: 3 })}{t(310, 156, 'a mesma', { b: true })}{t(310, 188, 'regra', { b: true })}{arrow(220, 163, 240, 163, OK, 4)}{arrow(400, 163, 380, 163, OK, 4)}
  </>),
  'Porta só na borda': duo('A soma e a lista ficam sem interface. A rede, o disco e o relógio ficam atrás de uma porta',
    { label: 'Use direto', art: <>{[[Calculator, 'somar itens'], [Files, 'List<T>']].map(([I, n], i) => <g key={n as string}>{r(24, 40 + i * 104, 252, 84, { r: 14, f: BG, c: STRONG })}{ico(I as LucideIcon, 70, 82 + i * 104, 44, INK2)}{i ? mono(184, 194, n as string) : t(184, 90, n as string)}</g>)}{t(150, 292, 'nada para trocar', { b: true, c: INK2 })}</> },
    { label: 'Ponha uma porta', art: <>{[[Globe, 'rede'], [HardDrive, 'disco'], [Clock, 'relógio']].map(([I, n], i) => <g key={n as string}>{r(24, 24 + i * 80, 252, 66, { r: 14, f: OKBG, c: OK })}{ico(Plug, 60, 57 + i * 80, 34, OK)}{ico(I as LucideIcon, 122, 57 + i * 80, 40, INK)}{t(158, 65 + i * 80, n as string, { a: 'start', b: true })}</g>)}{t(150, 292, 'o teste troca', { b: true, c: OK })}</> }),
} satisfies Drawings
