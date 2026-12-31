import { Calculator, Coffee, Database, Mail, NotebookPen, Store, Truck, UserRound } from 'lucide-react'
import { ACC, AMBER, arrow, bad, BAD, BG, clock, cross, duo, good, ico, INK, INK2, LINE, MARK, MUTE, o, OK, OKBG, p, PANEL, r, seal, SEL, side, solo, STRONG, t, tick, type Drawings } from '../kit'

/** Texto com letra de código. */
const mono = (x: number, y: number, text: string, c = INK, s = 22, a: 'start' | 'middle' | 'end' = 'middle') => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} style={{ fontFamily: 'ui-monospace, Consolas, monospace', whiteSpace: 'pre' }}>{text}</text>
/** Caixa com um texto no meio. */
const card = (x: number, y: number, w: number, h: number, text: string, c = STRONG, f = BG, b = true) => <g>{r(x, y, w, h, { r: 12, f, c, w: 3 })}{t(x + w / 2, y + h / 2 + 8, text, { b })}</g>

/** Folha de calendário. */
const folha = (day: string, month: string, c: string) => <g>{r(72, 22, 156, 164, { r: 14, f: BG, c, w: 3.5 })}{r(74, 24, 152, 44, { r: 12, f: c })}{t(150, 54, month, { b: true, s: 23, c: BG })}{t(150, 150, day, { b: true, s: 66 })}</g>

/** Desenhos dos exemplos de testes de unidade, pelo título do exemplo. */
export default {
  'O verde que aceita tudo': duo('Com NotNull, os fretes 0, 20 e 9000 passam. Com o valor exato, só o 0 passa',
    bad('não é nulo', <>{[['0', 60], ['20', 140], ['9000', 220]].map(([n, y]) => <g key={n}>{card(26, (y as number) - 32, 130, 60, `R$ ${n}`)}{seal(228, (y as number) - 2, true)}</g>)}{t(150, 300, 'tudo passa', { s: 25, b: true, c: BAD })}</>),
    good('é igual a 0', <>{[['0', 60], ['20', 140], ['9000', 220]].map(([n, y], i) => <g key={n}>{card(26, (y as number) - 32, 130, 60, `R$ ${n}`)}{seal(228, (y as number) - 2, i === 0)}</g>)}{t(150, 300, 'só o certo passa', { s: 25, b: true, c: OK })}</>)),
  'Dois tipos de vermelho': duo('Um vermelho diz objeto nulo e vem do preparo. O outro diz esperava 0, veio 20, e vem da regra',
    bad('Quebrou o preparo', <>{r(18, 26, 264, 92, { r: 12, f: PANEL, c: BAD, w: 3 })}{mono(150, 66, 'NullReference', BAD, 23)}{mono(150, 98, 'Exception', BAD, 23)}{[['preparar', BAD], ['executar', MUTE], ['conferir', MUTE]].map(([n, c], i) => <g key={n}>{t(80, 172 + i * 42, n, { a: 'start', b: i === 0, c: i === 0 ? INK : INK2 })}{i === 0 ? cross(48, 164, 1.1) : p(`M40 ${164 + i * 42}h16`, { c, w: 3.5 })}</g>)}{t(150, 308, 'nem chegou à regra', { b: true, c: BAD })}</>),
    good('Falhou a regra', <>{r(18, 26, 264, 92, { r: 12, f: PANEL, c: OK, w: 3 })}{mono(150, 66, 'esperava  0', INK, 23)}{mono(150, 98, 'veio     20', INK, 23)}{['preparar', 'executar', 'conferir'].map((n, i) => <g key={n}>{t(80, 172 + i * 42, n, { a: 'start', b: i === 2 })}{i === 2 ? cross(48, 248, 1.1) : tick(48, 164 + i * 42, 1)}</g>)}{t(150, 308, 'mostra o defeito', { b: true, c: OK })}</>)),
  'Cada nível vê uma coisa': solo('Pirâmide de três andares. Embaixo, unidade: muitos, veem a conta errada. No meio, integração: alguns, veem a consulta e a rota. Em cima, ponta a ponta: poucos, veem a compra inteira', <>
    {p('M166 14L222 104H110z', { f: MARK, c: AMBER, w: 3 })}{p('M106 112H226L278 204H54z', { f: SEL, c: ACC, w: 3 })}{p('M50 212H282L330 304H2z', { f: OKBG, c: OK, w: 3 })}
    {t(166, 88, 'ponta', { b: true })}{t(166, 166, 'integração', { b: true, s: 24 })}{t(166, 266, 'unidade', { b: true, s: 26 })}
    {([['a compra inteira', 'poucos', AMBER, 66], ['a consulta e a rota', 'alguns', ACC, 160], ['a conta e o limite', 'muitos', OK, 260]] as [string, string, string, number][]).map(([a, b, c, y]) => <g key={a}>{t(366, y - 4, a, { a: 'start', b: true, s: 24 })}{t(366, y + 26, b, { a: 'start', c })}</g>)}
  </>),
  'O defeito mora na fronteira': solo('Uma linha de preços. Em 300 e em 800 o código acerta. Em 500, na fronteira, o cliente devia ganhar 10% e não ganha', <>
    {r(14, 128, 296, 66, { r: 10, f: PANEL, c: STRONG, w: 3 })}{r(310, 128, 296, 66, { r: 10, f: OKBG, c: OK, w: 3 })}{t(172, 169, 'sem desconto', { b: true })}{t(478, 169, '10%', { b: true, s: 26 })}
    {p('M310 96V226', { c: BAD, w: 5 })}
    {t(120, 46, 'R$ 300', { b: true, s: 24 })}{seal(120, 84, true, 0.9)}
    {t(310, 32, 'R$ 500', { b: true, s: 28 })}{seal(310, 68, false, 1.1)}
    {t(500, 46, 'R$ 800', { b: true, s: 24 })}{seal(500, 84, true, 0.9)}
    {t(310, 262, 'devia ganhar 10%', { b: true, s: 25, c: BAD })}{mono(310, 304, 'total > 500', INK, 26)}
  </>),
  'A tabela das combinações': solo('Tabela com quatro colunas: 200 ou mais, expressa, assinante e frete. Cinco linhas, com fretes 20, 0, 0, 0 e 40', <>
    {r(14, 10, 592, 310, { r: 14, f: BG, c: STRONG, w: 3 })}{p('M14 62H606M446 10V320', { c: STRONG, w: 2.5 })}
    {[['200 ou mais?', 92], ['expressa?', 246], ['assinante?', 376], ['frete', 526]].map(([n, x]) => <g key={n}>{t(x as number, 44, n, { b: true })}</g>)}
    {([['não', 'não', 'não', '20'], ['sim', 'não', 'não', '0'], ['não', 'não', 'sim', '0'], ['sim', 'não', 'sim', '0'], ['—', 'sim', '—', '40']]).map((l, i) => <g key={i}>{i > 0 && p(`M26 ${62 + i * 51.600}H594`, { c: LINE, w: 2 })}{l.map((x, k) => <g key={k}>{t([92, 246, 376, 526][k], 96 + i * 51.600, k === 3 ? `R$ ${x}` : x, { s: 24, b: k === 3 || x === 'sim', c: k === 3 ? (x === '0' ? OK : INK) : x === 'sim' ? ACC : INK2 })}</g>)}</g>)}
  </>),
  'O teste que não esperou': duo('Sem await, o teste acaba verde e a falha chega depois. Com await, o teste espera e fica vermelho',
    bad('Sem await', <>{p('M60 40V262', { c: LINE, w: 5 })}{o(60, 40, 10, { f: ACC })}{t(88, 48, 'começa', { a: 'start' })}{o(60, 118, 10, { f: OK })}{t(88, 126, 'acaba: verde', { a: 'start', b: true, c: OK })}{o(60, 234, 10, { f: BAD })}{t(88, 230, 'a falha chega', { a: 'start', b: true, c: BAD })}{t(88, 260, 'e ninguém vê', { a: 'start' })}{t(150, 312, 'verde para sempre', { b: true, c: BAD })}</>),
    good('Com await', <>{p('M60 40V262', { c: LINE, w: 5 })}{o(60, 40, 10, { f: ACC })}{t(88, 48, 'começa', { a: 'start' })}{p('M60 74V196', { c: AMBER, w: 5, d: '3 13' })}{t(88, 142, 'espera', { a: 'start', b: true, c: AMBER })}{o(60, 234, 10, { f: BAD })}{t(88, 230, 'a falha chega:', { a: 'start' })}{t(88, 260, 'vermelho', { a: 'start', b: true, c: BAD })}{t(150, 312, 'mostra o defeito', { b: true, c: OK })}</>)),
  'Entra ou sai?': duo('A cotação entra no seu código, e o stub responde R$ 20. O aviso sai do seu código, e o espião anota o e-mail',
    side('Entra: stub', <>{r(76, 18, 148, 92, { r: 14, f: BG, c: ACC, d: '9 7', w: 3 })}{ico(Truck, 150, 64, 62, ACC)}{arrow(150, 118, 150, 196, ACC, 4)}{t(168, 164, 'R$ 20', { a: 'start', b: true, s: 25, c: ACC })}{card(50, 206, 200, 58, 'seu código', STRONG, PANEL)}{t(150, 306, 'o dublê responde', { b: true })}</>),
    side('Sai: espião', <>{card(50, 18, 200, 58, 'seu código', STRONG, PANEL)}{arrow(150, 84, 150, 160, AMBER, 4)}{ico(Mail, 192, 120, 42, AMBER)}{r(54, 170, 192, 96, { r: 14, f: BG, c: AMBER, d: '9 7', w: 3 })}{ico(NotebookPen, 92, 218, 44, AMBER)}{t(180, 212, 'para:', { c: INK2 })}{t(180, 242, 'Ana', { b: true, s: 25 })}{t(150, 306, 'o dublê anota', { b: true })}</>)),
  'Qualquer um serve': duo('Com It.IsAny, o aviso que foi para a loja passa. Com o e-mail da Ana escrito, o teste acusa',
    bad('Aceita qualquer um', <>{ico(Mail, 62, 62, 60, ACC)}{arrow(102, 62, 176, 62, ACC, 4)}{ico(Store, 222, 60, 66, AMBER)}{t(222, 122, 'a loja', { b: true, c: AMBER })}{mono(150, 186, 'It.IsAny', INK, 26)}{seal(150, 232, true, 1.1)}{t(150, 300, 'e a Ana, nada', { b: true, c: BAD })}</>),
    good('Só a Ana', <>{ico(Mail, 62, 62, 60, ACC)}{arrow(102, 62, 176, 62, ACC, 4)}{ico(Store, 222, 60, 66, AMBER)}{t(222, 122, 'a loja', { b: true, c: AMBER })}{ico(UserRound, 78, 178, 34, INK)}{mono(172, 186, '"ana@..."', INK, 24)}{seal(150, 232, false, 1.1)}{t(150, 300, 'defeito achado', { b: true, c: OK })}</>)),
  'O formato que ninguém manda': solo('O código procura a palavra Entregue. O dublê manda Entregue e o teste passa. A transportadora manda DELIVERED e o código não reconhece', <>
    {r(14, 26, 214, 108, { r: 14, f: BG, c: ACC, d: '9 7', w: 3 })}{t(121, 62, 'o dublê', { b: true, c: ACC })}{mono(121, 106, 'Entregue', INK, 25)}
    {r(14, 196, 214, 108, { r: 14, f: BG, c: AMBER, w: 3 })}{ico(Truck, 46, 224, 34, AMBER)}{t(140, 232, 'de verdade', { b: true, c: AMBER })}{mono(121, 276, 'DELIVERED', INK, 25)}
    {r(326, 100, 168, 130, { r: 14, f: PANEL, c: STRONG, w: 3 })}{t(410, 138, 'o código', { b: true })}{t(410, 168, 'procura', {})}{mono(410, 206, 'Entregue', INK, 25)}
    {arrow(236, 84, 318, 134, ACC, 4)}{arrow(236, 250, 318, 196, AMBER, 4)}
    {arrow(502, 136, 548, 92, OK, 4)}{seal(574, 66, true, 1)}{arrow(502, 194, 548, 238, BAD, 4)}{seal(574, 264, false, 1)}
  </>),
  'O cupom que vence às 21h': duo('No mesmo instante, em São Paulo são 23h30 do dia 31 e o cupom vale. Em UTC são 2h30 do dia 1º e o cupom venceu',
    side('São Paulo', <>{folha('31', 'dezembro', ACC)}{t(150, 236, '23h30', { s: 32, b: true })}{t(150, 294, 'o cupom vale', { s: 25, b: true, c: OK })}</>),
    side('UTC', <>{folha('1º', 'janeiro', AMBER)}{t(150, 236, '2h30', { s: 32, b: true })}{t(150, 294, 'o cupom venceu', { s: 25, b: true, c: BAD })}</>)),
  'Sozinho passa, junto falha': duo('Com uma lista estática, o segundo teste encontra o café do primeiro. Com uma lista para cada, cada teste vê só o seu',
    bad('Uma lista só', <>{t(76, 42, 'teste 1', { b: true })}{t(224, 42, 'teste 2', { b: true })}{arrow(76, 56, 112, 104, INK2)}{arrow(224, 56, 188, 104, INK2)}{r(52, 112, 196, 92, { r: 14, f: MARK, c: AMBER, w: 3 })}{ico(Coffee, 108, 156, 50, INK)}{ico(Coffee, 188, 156, 50, BAD)}{t(150, 248, 'esperava 1, veio 2', { b: true, c: BAD })}{t(150, 296, 'sobrou do outro', {})}</>),
    good('Uma para cada', <>{t(76, 42, 'teste 1', { b: true })}{t(224, 42, 'teste 2', { b: true })}{[76, 224].map((x) => <g key={x}>{arrow(x, 56, x, 104, INK2)}{r(x - 60, 112, 120, 92, { r: 14, f: OKBG, c: OK, w: 3 })}{ico(Coffee, x, 156, 50, INK)}{t(x, 248, 'veio 1', { b: true, c: OK })}</g>)}{t(150, 296, 'cada um com o seu', {})}</>)),
  'Quem espera quem': solo('Na linha do tempo, a classe A roda A1 e depois A2. A classe B roda B1 e B2 ao mesmo tempo que a A. As classes C e D estão na coleção banco: D1 espera C1', <>
    {([['classe A', ['A1', 'A2'], ACC, SEL], ['classe B', ['B1', 'B2'], OK, OKBG], ['coleção', ['C1', 'D1'], AMBER, MARK]] as [string, string[], string, string][]).map(([n, l, c, f], i) => <g key={n}>
      {t(16, 66 + i * 88, n, { a: 'start', b: true, s: 24, c })}{i === 2 && mono(16, 270, '"banco"', INK2, 22, 'start')}
      {l.map((x, k) => <g key={x}>{r(166 + k * 220, 28 + i * 88, 206, 62, { r: 12, f, c, w: 3 })}{t(269 + k * 220, 68 + i * 88, x, { b: true, s: 25 })}</g>)}</g>)}
    {p('M379 14V280', { c: MUTE, d: '6 7' })}{arrow(166, 306, 592, 306, INK2)}{t(90, 313, 'o tempo', { c: INK2 })}
  </>),
  'A conta sai do meio': duo('Antes, banco, relógio, conta e e-mail estão na mesma caixa, e o teste pede três dublês. Depois, a conta está sozinha e o teste pede dois números',
    bad('Tudo junto', <>{r(20, 22, 260, 196, { r: 16, f: MARK, c: AMBER, w: 3 })}{ico(Database, 74, 70, 50, INK2)}{clock(226, 70, 24, 20, INK2)}{ico(Mail, 74, 170, 48, INK2)}{ico(Calculator, 168, 140, 58, ACC)}{t(150, 258, 'para testar a conta:', {})}{t(150, 296, '3 dublês', { s: 27, b: true, c: BAD })}</>),
    good('Conta sozinha', <>{r(20, 22, 96, 196, { r: 16, f: PANEL, c: STRONG, w: 3 })}{ico(Database, 68, 62, 42, INK2)}{clock(68, 120, 20, 20, INK2)}{ico(Mail, 68, 178, 42, INK2)}{arrow(122, 120, 152, 120, INK2)}{r(160, 56, 122, 128, { r: 16, f: SEL, c: ACC, w: 3 })}{ico(Calculator, 221, 106, 62, ACC)}{t(221, 168, 'a conta', { b: true, c: ACC })}{t(150, 258, 'para testar a conta:', {})}{t(150, 296, '2 números', { s: 27, b: true, c: OK })}</>)),
  'Vermelho, verde, arrumar': solo('Três passos em círculo. Vermelho: 3 kg devia dar 16 e veio 12. Verde: o menor código que dá 16. Arrumar: dar nome aos números. Depois recomeça', <>
    {([['vermelho', 'esperava 16', 'veio 12', BAD, BG], ['verde', '10 + 2 × kg', 'veio 16', OK, OKBG], ['arrumar', 'dê nomes', 'segue 16', ACC, SEL]] as [string, string, string, string, string][]).map(([n, a, b, c, f], i) => <g key={n}>{r(14 + i * 210, 34, 172, 178, { r: 18, f, c, w: 4 })}{t(100 + i * 210, 80, n, { s: 27, b: true, c })}{t(100 + i * 210, 134, a, { s: 23 })}{t(100 + i * 210, 176, b, { s: 25, b: true })}{i < 2 && arrow(190 + i * 210, 123, 220 + i * 210, 123, INK2, 4)}</g>)}
    {p('M520 222V268H100V230', { c: INK2, w: 4 })}{p('M90 243L100 226L110 243', { c: INK2, w: 4 })}{t(310, 306, 'o próximo teste', { b: true, s: 24 })}
  </>),
  'O conserto que se prova': solo('Três momentos do mesmo teste. Com o defeito, o total é −20 e o teste está vermelho. Com o conserto, o total é 0 e fica verde. Com o conserto desfeito, volta ao vermelho', <>
    {([['com o defeito', '−20', false], ['consertado', '0', true], ['desfeito', '−20', false]] as [string, string, boolean][]).map(([n, v, ok], i) => <g key={n}>{r(14 + i * 210, 30, 172, 190, { r: 18, f: ok ? OKBG : BG, c: ok ? OK : BAD, w: 4 })}{t(100 + i * 210, 72, n, { b: true })}{t(100 + i * 210, 136, v === '0' ? 'R$ 0' : '−R$ 20', { s: 34, b: true, c: ok ? OK : BAD })}{seal(100 + i * 210, 184, ok, 1)}{i < 2 && arrow(190 + i * 210, 125, 220 + i * 210, 125, INK2, 4)}</g>)}
    {t(310, 278, 'voltou o vermelho: o teste guarda mesmo', { b: true, s: 25 })}
  </>),
} satisfies Drawings
