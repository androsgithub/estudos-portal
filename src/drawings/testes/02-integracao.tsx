import { Copy, Database, Lock, LockOpen, Server } from 'lucide-react'
import { ACC, AMBER, arrow, bad, BAD, bar, BG, btn, cross, duo, good, ico, INK, INK2, LINE, list, MARK, MUTE, OK, OKBG, p, PANEL, r, SEL, side, solo, STRONG, t, tick, type Drawings } from '../kit'

/** Texto com letra de código. */
const mono = (x: number, y: number, text: string, c = INK, s = 22, a: 'start' | 'middle' | 'end' = 'middle') => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} style={{ fontFamily: 'ui-monospace, Consolas, monospace', whiteSpace: 'pre' }}>{text}</text>
/** Caixa com um texto no meio. */
const card = (x: number, y: number, w: number, h: number, text: string, c = STRONG, f = BG, b = true) => <g>{r(x, y, w, h, { r: 12, f, c, w: 3 })}{t(x + w / 2, y + h / 2 + 8, text, { b })}</g>

/** Desenhos dos exemplos de Integração e ponta a ponta, pelo título do exemplo. */
export default {
  'O pedido que some': duo('Sem confirmar a transação: no banco na memória o pedido aparece e o teste fica verde. No PostgreSQL a tabela fica vazia e o teste acusa',
    bad('Banco na memória', <>{t(150, 34, 'salvou, não confirmou')}{arrow(150, 48, 150, 82)}{r(46, 90, 208, 118, { r: 14, f: PANEL, c: STRONG, w: 3 })}{ico(Database, 92, 149, 48, INK2)}{t(182, 142, '1 pedido', { b: true, s: 24 })}{t(182, 174, 'ficou lá')}{t(150, 256, 'o teste passa', { b: true, s: 25, c: BAD })}{t(150, 296, 'e não devia')}</>),
    good('PostgreSQL', <>{t(150, 34, 'salvou, não confirmou')}{arrow(150, 48, 150, 82)}{r(46, 90, 208, 118, { r: 14, f: PANEL, c: STRONG, w: 3, d: '9 7' })}{ico(Database, 92, 149, 48, INK2)}{t(182, 142, 'vazio', { b: true, s: 24 })}{t(182, 174, 'desfez')}{t(150, 256, 'o teste falha', { b: true, s: 25, c: OK })}{t(150, 296, 'achou o defeito')}</>)),
  'Um molde para cada teste': solo('Um banco molde, com as tabelas prontas, é copiado três vezes. Cada teste usa a sua cópia e ela é apagada no fim', <>
    {r(14, 92, 170, 150, { r: 16, f: SEL, c: ACC, w: 3 })}{ico(Copy, 99, 138, 50, ACC)}{t(99, 194, 'molde', { b: true, s: 26 })}{t(99, 224, 'tabelas prontas')}
    {list(3, (i) => <>{arrow(192, 166, 252, 62 + i * 104, ACC)}{card(262, 28 + i * 104, 136, 66, `cópia ${i + 1}`, OK, OKBG)}{arrow(456, 62 + i * 104, 408, 62 + i * 104, INK2)}{t(466, 69 + i * 104, `teste ${i + 1}`, { a: 'start', b: true, s: 24 })}</>)}
    {t(99, 294, 'copiar é rápido', { c: INK2 })}
  </>),
  'A mesma busca, outro resultado': duo('A tabela tem bia em minúsculas. A busca por BIA em maiúsculas acha uma linha no SQLite e nenhuma no PostgreSQL',
    side('SQLite, no teste', <>{r(30, 20, 240, 60, { r: 12, f: PANEL, c: STRONG })}{mono(150, 58, "LIKE 'BIA'", INK, 25)}{arrow(150, 88, 150, 122)}{card(80, 130, 140, 60, 'bia', OK, OKBG)}{t(150, 244, 'achou 1', { b: true, s: 27, c: OK })}{t(150, 290, 'o teste passa')}</>),
    side('PostgreSQL, no ar', <>{r(30, 20, 240, 60, { r: 12, f: PANEL, c: STRONG })}{mono(150, 58, "LIKE 'BIA'", INK, 25)}{arrow(150, 88, 150, 122)}{r(80, 130, 140, 60, { r: 12, c: MUTE, d: '8 7', w: 3 })}{t(150, 168, 'bia', { c: MUTE })}{t(150, 244, 'achou 0', { b: true, s: 27, c: BAD })}{t(150, 290, 'e sem erro nenhum')}</>)),
  'A rota que ninguém lembrou': solo('O teste chama quatro rotas sem login. Três respondem 401. A de relatórios responde 200, porque está aberta', <>
    {r(8, 72, 140, 118, { r: 14, f: SEL, c: ACC, w: 3 })}{t(78, 110, 'o teste', { b: true, s: 24 })}{t(78, 142, 'chama todas')}{t(78, 172, 'sem login')}
    {([['/pedidos', '401', true], ['/clientes', '401', true], ['/relatorios', '200', false], ['/estoque', '401', true]] as [string, string, boolean][]).map(([n, s, ok], i) => <g key={n}>
      {arrow(156, 131, 212, 48 + i * 78, ok ? INK2 : BAD)}{r(220, 16 + i * 78, 388, 64, { r: 12, f: ok ? BG : MARK, c: ok ? STRONG : BAD, w: 3 })}{mono(238, 56 + i * 78, n, INK, 23, 'start')}{ico(ok ? Lock : LockOpen, 424, 48 + i * 78, 34, ok ? OK : BAD)}{t(462, 56 + i * 78, s, { a: 'start', b: true, s: 24, c: ok ? OK : BAD })}{!ok && t(516, 56 + i * 78, 'aberta', { a: 'start', b: true, c: BAD })}</g>)}
    {t(78, 252, 'uma está', { b: true, c: BAD })}{t(78, 282, 'aberta', { b: true, c: BAD })}
  </>),
  'O que o login falso pula': duo('O login falso pula a assinatura, o prazo e a leitura do token. O token de verdade passa pelas três etapas',
    bad('Login falso', <>{['assinatura', 'prazo', 'leitura'].map((x, i) => <g key={x}>{r(20, 24 + i * 74, 160, 56, { r: 12, c: MUTE, d: '8 7' })}{t(100, 60 + i * 74, x, { c: MUTE })}</g>)}{p('M240 24V250', { c: AMBER, w: 4 })}{arrow(240, 220, 240, 262, AMBER, 4)}{t(240, 296, 'entrou', { b: true, c: AMBER })}{t(94, 296, 'não viu nada', { b: true, c: BAD })}</>),
    good('Token de verdade', <>{['assinatura', 'prazo', 'leitura'].map((x, i) => <g key={x}>{card(20, 24 + i * 74, 160, 56, x, OK, OKBG)}{tick(222, 52 + i * 74, 1.2)}{arrow(100, 82 + i * 74, 100, 96 + i * 74, OK)}</g>)}{t(100, 286, 'entrou', { b: true, c: OK })}</>)),
  'Quem pode o quê': solo('Tabela com três rotas e a permissão de cada uma. A quarta rota, nova, não tem permissão escrita, e o teste falha', <>
    {t(26, 40, 'rota', { a: 'start', b: true, c: INK2 })}{t(330, 40, 'precisa de', { a: 'start', b: true, c: INK2 })}{p('M14 54H606', { c: STRONG })}
    {([['ver pedido', 'só o login'], ['aprovar pedido', 'pedidos.aprovar'], ['ver relatório', 'relatorios.ver']] as const).map(([a, b], i) => <g key={a}>{t(26, 94 + i * 54, a, { a: 'start', s: 24 })}{i ? mono(330, 94 + i * 54, b, INK, 23, 'start') : t(330, 94, b, { a: 'start', s: 24 })}{tick(582, 86 + i * 54, 1)}{p(`M14 ${114 + i * 54}H606`, { c: LINE, w: 2 })}</g>)}
    {r(14, 238, 592, 72, { r: 12, f: MARK, c: BAD, w: 3 })}{t(30, 283, 'rota nova', { a: 'start', b: true, s: 25 })}{t(330, 283, 'ninguém decidiu', { a: 'start', b: true, s: 24, c: BAD })}{cross(582, 274, 1)}
  </>),
  'O nome que não bate': solo('O teste manda prazoDias e a tela mostra 3 dias. A transportadora manda prazo_dias e a tela mostra 0 dias', <>
    {([['o teste manda', 'prazoDias: 3', '3 dias', OK, OKBG], ['a transportadora manda', 'prazo_dias: 3', '0 dias', BAD, MARK]] as const).map(([a, b, d, c, f], i) => <g key={a}>
      {t(14, 38 + i * 164, a, { a: 'start', b: true })}{r(14, 54 + i * 164, 214, 74, { r: 12, f: PANEL, c: STRONG, w: 3 })}{mono(121, 99 + i * 164, b, INK, 23)}{arrow(238, 91 + i * 164, 288, 91 + i * 164)}
      {r(298, 54 + i * 164, 128, 74, { r: 12, c: ACC, w: 3 })}{t(362, 84 + i * 164, 'lê')}{mono(362, 114 + i * 164, 'PrazoDias', ACC, 21)}{arrow(436, 91 + i * 164, 480, 91 + i * 164)}
      {card(490, 54 + i * 164, 118, 74, d, c, f)}</g>)}
    {p('M14 154H606', { c: LINE, w: 2 })}{t(549, 322, 'sem erro', { b: true, c: BAD })}
  </>),
  'Falso por dentro ou por fora': duo('Por dentro: o dublê responde dentro do programa e a rede não é usada. Por fora: o programa passa pela rede e chega a um servidor falso',
    side('Por dentro', <>{r(16, 20, 268, 200, { r: 16, f: PANEL, c: STRONG, w: 3 })}{t(150, 52, 'seu programa', { c: INK2 })}{card(38, 70, 100, 60, 'código', ACC, SEL)}{arrow(144, 100, 174, 100)}{card(182, 70, 84, 60, 'falso', AMBER, MARK)}{r(76, 156, 148, 46, { r: 10, c: MUTE, d: '7 6' })}{t(150, 186, 'rede', { c: MUTE })}{t(150, 262, 'na hora', { b: true, s: 25 })}{t(150, 300, 'não testa a rede', { b: true, c: AMBER })}</>),
    side('Por fora', <>{r(16, 20, 130, 200, { r: 16, f: PANEL, c: STRONG, w: 3 })}{t(81, 52, 'programa', { c: INK2 })}{card(30, 70, 102, 60, 'código', ACC, SEL)}{arrow(81, 134, 81, 150)}{card(30, 156, 102, 46, 'rede', OK, OKBG)}{arrow(152, 179, 190, 179, OK)}{r(198, 126, 90, 104, { r: 14, f: MARK, c: AMBER, w: 3 })}{ico(Server, 243, 160, 40, AMBER)}{t(243, 212, 'falso', { b: true })}{t(150, 262, 'poucos milissegundos', { b: true, s: 25 })}{t(150, 300, 'testa a rede também', { b: true, c: OK })}</>)),
  'Aprovado ou pulado': duo('Sair do teste com return conta como aprovado, sem conferir nada. Com Skip, o relatório mostra pulado e o motivo',
    bad('Sai no começo', <>{r(20, 24, 260, 66, { r: 10, f: PANEL, c: STRONG })}{mono(150, 65, 'return;', INK, 26)}{arrow(150, 98, 150, 130)}{r(20, 138, 260, 72, { r: 12, f: OKBG, c: OK, w: 3 })}{tick(58, 174, 1.2)}{t(168, 182, 'aprovado', { b: true, s: 26 })}{t(150, 262, 'ninguém percebe', { b: true, s: 24, c: BAD })}</>),
    good('Pula e diz por quê', <>{r(20, 24, 260, 66, { r: 10, f: PANEL, c: STRONG })}{mono(150, 65, 'Skip = "..."', INK, 26)}{arrow(150, 98, 150, 130)}{r(20, 138, 260, 108, { r: 12, f: MARK, c: AMBER, w: 3 })}{t(150, 178, 'pulado', { b: true, s: 26 })}{t(150, 220, 'falta o endereço')}{t(150, 290, 'dá para cobrar', { b: true, s: 24, c: OK })}</>)),
  'Achar pelo que está escrito': duo('Quem procura a classe btn-primary não acha mais o botão. Quem procura o botão Aprovar acha, porque o texto não mudou',
    bad('Pela classe', <>{r(20, 18, 260, 56, { r: 12, f: PANEL, c: STRONG })}{mono(150, 54, '.btn-primary', INK, 24)}{arrow(150, 82, 150, 118, BAD)}{cross(196, 100, 1)}{btn(60, 128, 180, 'Aprovar', { h: 58, s: 25 })}{mono(150, 218, '.btn-main', INK2, 23)}{t(150, 262, 'a classe mudou', { b: true })}{t(150, 298, 'não achou', { b: true, s: 25, c: BAD })}</>),
    good('Pelo papel e pelo texto', <>{r(20, 18, 260, 56, { r: 12, f: PANEL, c: STRONG })}{t(150, 54, 'botão "Aprovar"', { s: 24 })}{arrow(150, 82, 150, 118, OK)}{tick(196, 100, 1)}{btn(60, 128, 180, 'Aprovar', { h: 58, s: 25 })}{mono(150, 218, '.btn-main', INK2, 23)}{t(150, 262, 'o texto é o mesmo', { b: true })}{t(150, 298, 'achou', { b: true, s: 25, c: OK })}</>)),
  'Poucas jornadas no alto': solo('Pirâmide com muitos testes de regra na base, alguns de componente e de API no meio, e poucos de tela no alto. No alto é lento, na base é rápido', <>
    {p('M196 24L256 108H136Z', { f: MARK, c: AMBER, w: 3 })}{p('M130 116H262L322 206H70Z', { f: SEL, c: ACC, w: 3 })}{p('M64 214H328L382 306H10Z', { f: OKBG, c: OK, w: 3 })}
    {t(196, 98, 'tela', { b: true })}{t(196, 158, 'componente', { b: true, s: 23 })}{t(196, 190, 'e API', { b: true, s: 23 })}{t(196, 270, 'regras', { b: true, s: 27 })}
    {t(404, 80, 'poucos', { a: 'start', b: true, s: 25, c: AMBER })}{t(404, 170, 'alguns', { a: 'start', b: true, s: 25, c: ACC })}{t(404, 270, 'muitos', { a: 'start', b: true, s: 25, c: OK })}
    {arrow(552, 280, 552, 50, INK2)}{t(552, 34, 'mais lento', { b: true })}{t(552, 312, 'mais rápido', { b: true })}
  </>),
  'A referência com defeito': solo('A referência diz Aprovar. A tela nova diz Aprovra, com erro. Atualizar sem olhar grava Aprovra como a referência certa', <>
    {([['referência', 'Aprovar', OK], ['tela de hoje', 'Aprovra', BAD], ['nova referência', 'Aprovra', BAD]] as const).map(([a, b, c], i) => <g key={a}>{t(94 + i * 216, 60, a, { b: true })}{r(8 + i * 216, 78, 172, 124, { r: 12, f: PANEL, c, w: 3 })}{btn(24 + i * 216, 116, 140, b, { h: 50, s: 24 })}</g>)}
    {t(202, 152, '≠', { s: 40, b: true, c: BAD })}{arrow(400, 140, 432, 140, BAD)}{t(310, 244, 'atualizou sem olhar', { b: true, s: 24 })}{t(526, 244, 'o erro virou', { b: true, c: BAD })}{t(526, 274, 'o certo', { b: true, c: BAD })}{t(94, 244, 'estava boa', { c: OK, b: true })}
  </>),
  'O projeto fora da conta': solo('Pedidos tem 90 por cento e Clientes tem 82. O relatório mostra 86. O projeto Relatórios não tem teste e ficou fora da conta', <>
    {r(12, 14, 382, 190, { r: 16, f: PANEL, c: STRONG, w: 3 })}{([['Pedidos', 0.9, '90%'], ['Clientes', 0.82, '82%']] as const).map(([n, v, s], i) => <g key={n}>{t(34, 62 + i * 76, n, { a: 'start', b: true, s: 24 })}{bar(150, 44 + i * 76, 150, v, OK, 22)}{t(316, 63 + i * 76, s, { a: 'start', b: true, s: 24 })}</g>)}{t(203, 186, 'o relatório', { c: INK2 })}
    {arrow(402, 110, 446, 110)}{t(530, 104, '86%', { b: true, s: 50, c: OK })}{t(530, 142, 'tudo bem?', { b: true })}
    {r(12, 228, 382, 84, { r: 16, c: BAD, d: '9 7', w: 3 })}{t(34, 279, 'Relatórios', { a: 'start', b: true, s: 24 })}{t(376, 279, 'nenhum teste', { a: 'end', b: true, s: 24, c: BAD })}{t(512, 264, 'ficou fora', { b: true, s: 24, c: BAD })}{t(512, 294, 'da conta', { b: true, s: 24, c: BAD })}
  </>),
  'Quebrar de propósito': solo('O código muda de maior ou igual a 200 para maior que 200. Os testes de 100 e de 300 passam. O de 200 falha e mostra a troca', <>
    {r(14, 34, 226, 82, { r: 12, f: OKBG, c: OK, w: 3 })}{mono(127, 84, 'total >= 200', INK, 25)}{arrow(127, 124, 127, 188, BAD, 4)}{t(142, 164, 'troca o sinal', { a: 'start', b: true, c: BAD })}{r(14, 198, 226, 82, { r: 12, f: MARK, c: BAD, w: 3 })}{mono(127, 248, 'total > 200', INK, 25)}
    {([['100 reais', 'nem viu', false], ['300 reais', 'nem viu', false], ['200 reais', 'acusou', true]] as const).map(([a, b, ok], i) => <g key={a}>{r(322, 34 + i * 88, 286, 72, { r: 12, f: ok ? OKBG : BG, c: ok ? OK : STRONG, w: 3 })}{t(340, 78 + i * 88, a, { a: 'start', b: true, s: 24 })}{t(592, 78 + i * 88, b, { a: 'end', b: true, s: 24, c: ok ? OK : INK2 })}</g>)}
    {arrow(250, 239, 312, 239)}{t(465, 316, 'o limite é o caso que faltava', { b: true })}
  </>),
  'Quarentena tem prazo': duo('Desligado sem data, o teste continua desligado oito meses depois. Desligado até 15 de janeiro, ele volta a rodar no dia 16',
    bad('Sem data', <>{card(50, 20, 200, 60, 'desligado', STRONG, PANEL)}{arrow(150, 88, 150, 128)}{t(166, 116, '8 meses', { a: 'start', b: true })}{r(50, 136, 200, 60, { r: 12, c: MUTE, d: '8 7', w: 3 })}{t(150, 174, 'desligado', { c: MUTE })}{t(150, 252, 'ninguém lembra', { b: true, s: 25, c: BAD })}</>),
    good('Até 15 de janeiro', <>{card(50, 20, 200, 60, 'desligado', AMBER, MARK)}{arrow(150, 88, 150, 128)}{t(166, 116, 'dia 16', { a: 'start', b: true })}{card(50, 136, 200, 60, 'roda de novo', OK, OKBG)}{t(150, 252, 'alguém conserta', { b: true, s: 25, c: OK })}</>)),
} satisfies Drawings
