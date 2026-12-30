import { BookOpen, CalendarCheck, CalendarClock, ClipboardList, FileText, Headphones, Hexagon, Laptop, Mail, Map as MapIcon, Monitor, Package, Pencil, Plane, ScanBarcode, Search, Shirt, Smartphone, Star, Syringe, Trash2, Video, Volume2, Wrench } from 'lucide-react'
import { ACC, AMBER, arrow, bad, BAD, bar, BG, box, btn, clock, cross, duo, field, good, hand, ico, INK, INK2, LINE, lines, list, MARK, MUTE, o, OK, OKBG, ON, p, PANEL, person, phone, r, say, SEL, side, solo, STRONG, t, tick, win, type Drawings } from '../kit'

const sketch = (x: number, k = 1) => <g transform={`translate(${x} 20) scale(${k})`}>{r(0, 0, 150, 200, { r: 4, f: '#fdfbf0', c: '#a1a1aa' })}{p('M16 34q58-8 116 0M18 60h112v52H20zM18 134h108M18 154h80M30 172h90v18H32z', { c: '#3f3f46' })}</g>
const steps = (at: number, note: string[]) => <>{list(4, (i) => <>{o(80 + i * 153, 44, 26, { f: i === at ? ACC : PANEL, c: i === at ? undefined : STRONG })}{t(80 + i * 153, 53, i + 1, { b: true, s: 26, c: i === at ? 'var(--acc-ink)' : MUTE })}{i < 3 && p(`M${112 + i * 153} 44h89`, { c: STRONG })}</>)}{note.map((l, i) => <g key={l}>{t(310, 296 + i * 28, l, { s: 24, c: INK2 })}</g>)}</>
const find = (seen: number[]) => list(12, (i) => { const x = 48 + (i % 4) * 68, y = 128 + Math.floor(i / 4) * 58; return seen.includes(i) ? <>{o(x, y, 21, { f: BAD })}{t(x, y + 9, '!', { b: true, s: 27, c: BG })}</> : o(x, y, 21, { c: STRONG, d: '5 5' }) })
const levels = (at: number, word: string) => <g>{[0, 1, 2, 3, 4].map((n) => <g key={n}>{r(8 + n * 58, 262, 52, 46, { f: n === at ? [MUTE, '#65a30d', '#ca8a04', '#ea580c', BAD][n] : PANEL })}{t(34 + n * 58, 295, n, { b: true, s: 27, c: n === at ? '#fff' : MUTE })}</g>)}{t(150, 246, word, { b: true, s: 25 })}</g>
const buy = (show: boolean, hidden = false) => phone(<>{ico(Shirt, 150, 96, 100, '#2563eb')}{t(150, 176, 'R$ 49', { b: true, s: 27 })}{show ? btn(70, 226, 160, 'Comprar', { h: 60, s: 25 }) : hidden && <>{r(62, 210, 176, 90, { r: 0, f: PANEL })}{t(150, 264, '?', { b: true, s: 54, c: BAD })}</>}</>)
const target = (dots: [number, number][], c: string) => <g>{[130, 92, 54].map((x, i) => <g key={x}>{o(150, 150, x, { f: i % 2 ? PANEL : BG, c: STRONG, w: 2.5 })}</g>)}{o(150, 150, 18, { f: BAD })}{dots.map(([x, y], i) => <g key={i}>{o(x, y, 12, { f: c, c: BG, w: 3 })}</g>)}</g>
const week = (days: boolean) => <>{list(20, (i) => { const past = i < 9; return <>{r(14 + (i % 5) * 56, 78 + Math.floor(i / 5) * 58, 48, 48, { f: i === 9 ? ACC : days && past ? PANEL : BG, c: i === 9 ? ACC : STRONG })}{t(38 + (i % 5) * 56, 110 + Math.floor(i / 5) * 58, i + 1, { s: 24, c: i === 9 ? 'var(--acc-ink)' : days && past ? STRONG : INK })}</> })}{t(150, 48, 'Dezembro', { b: true, s: 26 })}</>

export default {
  'Rabisco mostrado a três pessoas': solo('Um rabisco mostrado a três pessoas muda o projeto ainda no papel', <>
    {sketch(20, 1.2)}{arrow(214, 120, 254, 120, INK2, 4)}{[310, 395, 480].map((x, i) => <g key={x}>{person(x, 110, i === 1 ? 'triste' : 'neutra', 0.95)}</g>)}{say(322, 8, 250, ['Onde eu entro?'], 390, { s: 24 })}{t(420, 230, '1 hora', { b: true, s: 34, c: OK })}{t(420, 264, 'e o projeto muda', { s: 25 })}{t(420, 306, 'formativa: durante', { s: 24, c: INK2 })}
  </>),
  'Nota final antes de lançar': solo('Produto pronto com 86% de sucesso, acima da meta de 80%', <>
    {r(24, 40, 230, 250, { r: 12, c: MUTE, w: 2.5 })}{t(139, 92, 'Pronto', { b: true, s: 28 })}{tick(139, 170, 4)}{r(320, 130, 270, 44, { r: 22, f: LINE })}{r(320, 130, 232, 44, { r: 22, f: OK })}{p('M536 112v80', { c: INK, w: 4 })}{t(536, 100, 'meta 80%', { b: true, s: 23 })}{t(420, 162, '86%', { b: true, s: 30, c: BG })}{t(455, 246, 'passou na meta', { b: true, s: 27, c: OK })}{t(455, 284, 'somativa: no fim', { s: 24, c: INK2 })}
  </>),
  'Teste na véspera': duo('Problema achado um dia antes, sem tempo, e achado dois meses antes, com tempo de corrigir',
    bad('Falta 1 dia', <>{ico(CalendarClock, 150, 110, 150, BAD)}{t(150, 226, 'O menu está errado', { b: true, s: 25 })}{t(150, 270, 'e vai assim mesmo', { s: 25, c: BAD })}</>),
    good('Faltam 2 meses', <>{ico(CalendarCheck, 150, 110, 150, OK)}{t(150, 226, 'O menu está errado', { b: true, s: 25 })}{t(150, 270, 'e dá para mudar', { s: 25, c: OK })}</>)),
  'Aplicativo já lançado': solo('Versão 1 lançada, avaliada com quem usa, e a versão 2 melhor', <>
    {phone(<>{t(150, 150, 'versão 1', { b: true, s: 28 })}{[1, 2, 3].map((i) => <g key={i}>{ico(Star, 96 + i * 27, 194, 26, i < 3 ? '#d97706' : STRONG, 2.4)}</g>)}</>, -44)}{phone(<>{t(150, 150, 'versão 2', { b: true, s: 28, c: OK })}{[0, 1, 2, 3, 4].map((i) => <g key={i}>{ico(Star, 96 + i * 27, 194, 26, '#d97706', 2.4)}</g>)}</>, 364)}
    {person(310, 100, 'neutra', 1.05)}{arrow(212, 226, 408, 226, OK, 5)}{t(310, 262, 'quem usa', { s: 25 })}{t(310, 292, 'conta o que falta', { s: 23 })}
  </>),

  'Dois especialistas numa tarde': duo('Dois especialistas com lupa achando botões fora do padrão, sem usuário',
    side('Quem olha', <>{person(84, 120, 'neutra', 1.15)}{person(216, 120, 'neutra', 1.15, '#7c3aed')}{ico(Search, 150, 236, 62, ACC, 2)}{t(150, 304, 'só especialistas', { s: 25, c: INK2 })}</>),
    side('O que acham', win(<>{btn(28, 62, 110, 'Salvar', { h: 48 })}{r(164, 62, 110, 48, { r: 24, f: '#16a34a' })}{t(219, 93, 'Salvar', { b: true, c: '#fff' })}{o(219, 86, 66, { c: BAD, d: '7 6', w: 3 })}{t(150, 206, 'fora do padrão', { b: true, s: 26, c: BAD })}{lines(40, 236, 210, 3)}</>))),
  'Cinco clientes tentando comprar': solo('Cinco clientes tentam comprar; três travam no mesmo passo', <>
    {[0, 1, 2, 3, 4].map((i) => { const stuck = i % 2 === 0; return <g key={i}>{person(44, 32 + i * 62, stuck ? 'triste' : 'feliz', 0.5)}{p(`M84 ${40 + i * 62}H${stuck ? 330 : 520}`, { c: stuck ? BAD : OK, w: 6 })}{stuck ? cross(348, 40 + i * 62, 1) : tick(544, 40 + i * 62, 1)}</g> })}{p('M348 8v308', { c: BAD, d: '6 8' })}{t(484, 58, '3 travaram', { b: true, s: 25, c: BAD })}{t(484, 180, 'no frete', { b: true, s: 27, c: BAD })}
  </>),
  'Aprovado por todos os especialistas': duo('Lista de especialistas toda aprovada, e pessoa cega parada no primeiro campo',
    side('No papel, perfeito', <>{r(40, 20, 220, 290, { r: 10, c: MUTE, w: 2.5 })}{list(5, (i) => <>{tick(78, 66 + i * 52, 1.1)}{lines(108, 62 + i * 52, 126, 1)}</>)}</>),
    bad('No uso, travou', win(<>{r(28, 62, 244, 42, { c: BAD, w: 3 })}{ico(Headphones, 64, 160, 54, INK2)}{say(98, 118, 178, ['“campo, campo”'], 116, { s: 22 })}{person(150, 232, 'triste', 0.95)}</>))),
  'Controle de tráfego aéreo': duo('Site comum pede pouca avaliação; controle de voo pede muito mais',
    side('Site comum', <>{ico(Monitor, 150, 90, 130, INK2)}{r(125, 210, 50, 44, { f: ACC })}{t(150, 286, 'erro irrita', { b: true, s: 26 })}{t(150, 318, 'avalia um pouco', { s: 24, c: INK2 })}</>),
    side('Tráfego aéreo', <>{ico(Plane, 74, 90, 100, INK2)}{list(12, (i) => r(140 + (i % 3) * 50, 18 + Math.floor(i / 3) * 60, 44, 54, { f: ACC }))}{t(150, 286, 'erro custa vidas', { b: true, s: 26, c: BAD })}{t(150, 318, 'avalia muito mais', { s: 24, c: INK2 })}</>)),

  'Ela vai querer fazer isso?': solo('Pergunta 1: ela quer pagar o boleto e a tela pede para ler o código', <>{steps(0, ['a tela fala uma coisa, ela pensa outra'])}{person(120, 160, 'neutra', 1.1)}{say(176, 92, 210, ['Quero pagar.'], 190, { s: 25 })}{r(420, 86, 180, 160, { r: 12, c: MUTE, w: 2.5 })}{ico(ScanBarcode, 510, 136, 70, INK2)}{t(510, 216, 'Ler código', { b: true, s: 26 })}</>),
  'Ela vai ver o botão?': solo('Pergunta 2: o botão Pagar está escondido dentro de Mais opções', <>{steps(1, ['existe, e ninguém vê'])}{r(60, 88, 220, 170, { r: 12, c: MUTE, w: 2.5 })}{lines(80, 110, 180, 3)}{btn(80, 188, 180, 'Mais opções', { line: true, h: 48 })}{arrow(300, 212, 352, 212, MUTE)}{r(372, 88, 200, 170, { r: 12, c: STRONG, d: '7 7' })}{['Ajuda', 'Pagar', 'Sair'].map((x, i) => <g key={x}>{t(472, 130 + i * 48, x, { s: 26, b: i === 1, c: i === 1 ? ACC : MUTE })}</g>)}</>),
  'Ela vai ligar o botão ao que quer?': solo('Pergunta 3: ela quer comprar e o botão diz Processar', <>{steps(2, ['a palavra não é a dela'])}{person(120, 160, 'neutra', 1.1)}{say(168, 92, 190, ['Quero comprar.'], 184, { s: 25 })}{btn(410, 104, 190, 'Processar', { h: 58, s: 26 })}{cross(386, 134, 0.8)}{btn(410, 186, 190, 'Comprar', { h: 58, s: 26, f: OK, c: BG })}{tick(386, 216, 0.9)}</>),
  'Ela vai saber que deu certo?': solo('Pergunta 4: sem aviso, ela clica de novo e compra duas vezes', <>{steps(3, ['sem aviso, compra duas vezes'])}{btn(50, 140, 180, 'Comprar', { h: 62, s: 27 })}{hand(206, 176, 1.3)}{hand(166, 184, 1.3)}{arrow(262, 170, 320, 170, INK2, 4)}{[0, 1].map((i) => <g key={i}>{ico(Package, 400 + i * 120, 160, 100, i ? BAD : INK2)}</g>)}{t(460, 248, 'pedido em dobro', { b: true, s: 25, c: BAD })}</>),

  'Um avaliador só': duo('Uma pessoa acha 4 de 12 problemas; três pessoas juntas acham 10',
    bad('Um acha 4', <>{person(150, 38, 'neutra', 0.7)}{find([1, 4, 7, 10])}</>), good('Três acham 10', <>{[90, 150, 210].map((x, i) => <g key={x}>{person(x, 38, 'neutra', 0.7, [INK2, '#0d9488', '#7c3aed'][i])}</g>)}{find([0, 1, 2, 4, 5, 6, 7, 9, 10, 11])}</>)),
  'Todos na mesma sala': duo('Na mesma sala todos concordam com o primeiro; sozinhos, cada um acha uma coisa',
    bad('Juntos: todos repetem', <>{[60, 150, 240].map((x, i) => <g key={x}>{person(x, 210, 'neutra', 0.9)}{say(x - 52, 60 + (i % 2) * 48, 104, ['O menu.'], x, { s: 22 })}</g>)}</>),
    good('Sozinhos: cada um vê', <>{[60, 150, 240].map((x, i) => <g key={x}>{person(x, 210, 'neutra', 0.9, [INK2, '#0d9488', '#7c3aed'][i])}{say(x - 52, 60 + (i % 2) * 48, 104, [['O menu.', 'A cor.', 'O erro.'][i]], x, { s: 22 })}</g>)}{p('M105 40v270M195 40v270', { c: STRONG, d: '6 8' })}</>)),
  'Duas passadas': duo('Primeira passada segue o caminho geral; a segunda olha cada detalhe com lupa',
    side('1ª: o caminho', <>{[[60, 70], [220, 120], [80, 200], [220, 270]].map(([x, y], i, a) => <g key={i}>{i < 3 && arrow(x, y, x + (a[i + 1][0] - x) * 0.8, y + (a[i + 1][1] - y) * 0.8, ACC, 4)}{r(x - 36, y - 24, 72, 48, { f: BG, c: INK2 })}</g>)}</>),
    side('2ª: cada detalhe', win(<>{lines(28, 70, 230, 3)}{r(28, 150, 120, 48, { f: ACC })}{lines(28, 226, 230, 4)}{o(150, 180, 74, { f: BG, c: INK2, w: 7 })}{p('M204 234l54 54', { c: INK2, w: 14 })}{t(150, 192, 'Envair', { b: true, s: 34, c: ACC })}</>))),
  'Quinze de uma vez ou três rodadas de cinco': duo('Quinze pessoas de uma vez, ou três rodadas de cinco com correção entre elas',
    bad('15 de uma vez', <>{list(15, (i) => person(46 + (i % 5) * 52, 50 + Math.floor(i / 5) * 72, 'neutra', 0.52))}{t(150, 268, 'mesmos problemas,', { s: 25 })}{t(150, 298, '15 vezes', { b: true, s: 27, c: BAD })}</>),
    good('5, corrige, 5, corrige, 5', <>{[0, 1, 2].map((l) => <g key={l}>{list(5, (i) => person(34 + i * 40, 34 + l * 100, 'neutra', 0.44, [INK2, '#0d9488', '#7c3aed'][l]))}{l < 2 && <>{ico(Wrench, 254, 88 + l * 100, 40, OK, 2.2)}{p(`M100 ${84 + l * 100}h124`, { c: OK, d: '6 7' })}</>}</g>)}{t(150, 312, 'acha mais', { b: true, s: 27, c: OK })}</>)),

  '1. "Enviando, 40%"': duo('Tela parada sem aviso e tela com a barra em 40 por cento', bad('Travou?', win(<>{ico(FileText, 150, 140, 96, MUTE)}{t(150, 250, '…', { b: true, s: 50, c: MUTE })}</>)), good('Está andando', win(<>{ico(FileText, 150, 124, 96, ACC)}{bar(30, 204, 240, 0.4, ACC, 24)}{t(150, 270, 'Enviando, 40%', { b: true, s: 27 })}</>))),
  '2. "ERR_409: ForeignKey"': duo('Mensagem técnica ERR_409 e mensagem que diz para cancelar a assinatura antes',
    bad('Língua de máquina', <>{r(10, 50, 280, 220, { r: 12, f: '#18181b' })}{t(150, 140, 'ERR_409:', { b: true, s: 34, c: '#f87171' })}{t(150, 184, 'ForeignKey', { s: 32, c: '#f87171' })}</>),
    good('Língua de gente', <>{r(10, 50, 280, 220, { r: 12, c: MUTE })}{['Cancele a assinatura', 'antes de excluir', 'a conta.'].map((x, i) => <g key={x}>{t(150, 94 + i * 32, x, { s: 25 })}</g>)}{btn(46, 196, 208, 'Ver assinatura', { h: 52, s: 23 })}</>)),
  '3. Tirar o e-mail do lixo': solo('E-mail apagado por engano volta do lixo com o botão Desfazer', <>
    {ico(Mail, 110, 130, 120, INK2)}{arrow(190, 100, 290, 100, BAD, 4)}{ico(Trash2, 370, 130, 130, MUTE)}{arrow(290, 160, 190, 160, OK, 4)}{r(110, 234, 400, 68, { r: 12, f: '#18181b' })}{t(136, 277, 'E-mail apagado', { a: 'start', s: 26, c: '#fff' })}{t(486, 277, 'Desfazer', { a: 'end', b: true, s: 26, c: '#93c5fd' })}{hand(450, 278, 1.3)}{t(520, 140, 'ops!', { s: 34, b: true, c: BAD })}
  </>),
  '4. "Estou com sorte"': duo('Botão comum Pesquisar e o botão Estou com sorte, que foge do padrão das buscas',
    good('Todo mundo entende', <>{r(10, 90, 280, 58, { r: 29, c: MUTE, w: 2.5 })}{ico(Search, 44, 119, 30, MUTE, 2)}{t(70, 127, 'bolo de cenoura', { a: 'start', s: 25 })}{btn(66, 186, 168, 'Pesquisar', { line: true, h: 54, s: 24 })}</>),
    bad('O que ele faz?', <>{r(10, 90, 280, 58, { r: 29, c: MUTE, w: 2.5 })}{ico(Search, 44, 119, 30, MUTE, 2)}{t(70, 127, 'bolo de cenoura', { a: 'start', s: 25 })}{btn(36, 186, 228, 'Estou com sorte', { line: true, h: 54, s: 24 })}{t(150, 296, '?', { b: true, s: 50, c: BAD })}</>)),
  '5. Datas passadas desligadas': duo('Calendário que aceita um dia que já passou e calendário com os dias passados desligados',
    bad('Aceita ontem', <>{week(false)}{hand(154, 158, 1.3)}</>), good('Ontem não existe', <>{week(true)}</>)),

  '6. Sugestões na busca': solo('A pessoa escreve heu e a busca completa com heurística de Nielsen', <>
    {r(50, 24, 520, 60, { c: ACC, w: 3 })}{ico(Search, 86, 54, 32, MUTE, 2)}{t(116, 63, 'heu', { a: 'start', b: true, s: 29 })}{p('M168 40v30', { c: ACC, w: 2.5 })}{r(50, 92, 520, 200, { c: STRONG })}{['heurísticas de Nielsen', 'heurística: o que é', 'heurística e severidade'].map((x, i) => <g key={x}>{i === 0 && r(58, 100, 504, 58, { r: 6, f: SEL })}{t(116, 138 + i * 62, x, { a: 'start', s: 27, b: i === 0 })}</g>)}{hand(470, 136, 1.4)}{t(310, 322, '3 letras, e não 22', { s: 24, c: INK2 })}
  </>),
  '7. Entrar com o Google': solo('Um toque para quem tem pressa e o formulário para os outros', win(<>
    {t(160, 88, 'Com pressa', { b: true, s: 26 })}{btn(40, 112, 240, 'Entrar com o Google', { h: 60, s: 22, line: true })}{t(160, 214, '1 toque', { b: true, s: 27, c: OK })}{p('M310 60v240', { c: LINE, w: 2 })}{t(310, 188, 'ou', { s: 24, c: MUTE })}{t(460, 78, 'Do seu jeito', { b: true, s: 26 })}{field(350, 116, 220, 'E-mail')}{field(350, 192, 220, 'Senha')}{btn(350, 250, 220, 'Entrar', { h: 46 })}
  </>, 10, 10, 600, 310)),
  '8. Busca avançada sempre aberta': duo('Busca com oito campos sempre à vista e busca simples com um link Mais filtros',
    bad('Todo mundo vê tudo', win(<>{r(28, 58, 244, 40, { c: ACC, w: 3 })}{list(8, (i) => <>{lines(28 + (i % 2) * 126, 110 + Math.floor(i / 2) * 50, 80, 1)}{r(28 + (i % 2) * 126, 124 + Math.floor(i / 2) * 50, 118, 26, { r: 5, c: STRONG })}</>)}</>)),
    good('Só quem precisa', win(<>{r(28, 90, 244, 52, { c: ACC, w: 3 })}{ico(Search, 56, 116, 28, MUTE, 2)}{t(150, 192, 'Mais filtros', { b: true, c: ACC, s: 25 })}{p('M86 200h128', { c: ACC, w: 2 })}</>))),
  '9. Página não encontrada': duo('Página que só diz 404 e página que diz que o endereço mudou e oferece ir ao início',
    bad('Beco sem saída', win(<>{t(150, 200, '404', { b: true, s: 88, c: BAD })}</>)),
    good('Mostra a saída', win(<>{t(150, 114, 'Este endereço', { b: true, s: 28 })}{t(150, 148, 'mudou.', { b: true, s: 28 })}{btn(44, 190, 212, 'Ir para o início', { h: 58, s: 24 })}{hand(226, 220, 1.2)}</>))),
  '10. Ajuda ao lado do campo': duo('Manual de 80 páginas e ajuda ao lado do campo Código',
    bad('Procure no manual', <>{ico(BookOpen, 150, 130, 190, MUTE, 1.2)}{t(150, 268, '80 páginas', { b: true, s: 30, c: BAD })}</>),
    good('Onde a dúvida nasce', win(<>{field(28, 98, 196, 'Código')}{o(250, 119, 20, { f: ACC })}{t(250, 128, '?', { b: true, s: 25, c: 'var(--acc-ink)' })}{r(28, 164, 244, 120, { f: SEL })}{t(150, 198, 'Fica atrás do cartão:', { s: 23 })}{r(96, 212, 108, 60, { r: 6, f: '#60a5fa' })}{r(96, 222, 108, 12, { r: 0, f: '#1e3a8a' })}{o(180, 252, 17, { c: BAD, w: 4 })}</>))),

  'Logo 4 px fora do lugar': duo('Logo um pouco fora do lugar, grau 1', side('O problema', win(<>{ico(Hexagon, 78, 90, 56, ACC, 2)}{p('M20 84h270', { c: BAD, d: '5 6', w: 2 })}{t(120, 92, 'Loja', { a: 'start', b: true, s: 27 })}{lines(28, 146, 240, 6, 24)}</>)), side('A nota', <>{person(150, 90, 'feliz', 1.3)}{levels(1, 'ninguém percebe')}</>)),
  'Texto pouco claro num botão': duo('Botão escrito Prosseguir ação, grau 2', side('O problema', win(<>{field(28, 96, 244, 'E-mail', 'ana@site')}{btn(28, 166, 244, 'Prosseguir ação', { h: 54 })}{t(150, 278, 'e isso faz o quê?', { s: 24, c: INK2 })}</>)), side('A nota', <>{person(150, 90, 'neutra', 1.3)}{levels(2, 'erra uma vez')}</>)),
  'Endereço que se apaga sozinho': duo('Campo de endereço que fica vazio de novo, grau 3', side('O problema', win(<>{field(28, 96, 244, 'Endereço', 'Rua Azul, 12')}{arrow(150, 148, 150, 186, BAD, 4)}{field(28, 226, 244, 'Endereço', '', { bad: true })}{t(150, 300, 'sumiu de novo', { b: true, c: BAD, s: 24 })}</>)), side('A nota', <>{person(150, 90, 'triste', 1.3)}{levels(3, 'irrita toda vez')}</>)),
  'Botão Comprar escondido': duo('Celular em que o botão Comprar não aparece, grau 4', side('O problema', buy(false, true)), side('A nota', <>{person(150, 90, 'triste', 1.3)}{levels(4, 'não dá para comprar')}</>)),

  'Só estudantes de computação': duo('Tiros juntos e longe do centro: sempre o mesmo resultado, com o público errado',
    bad('Juntos, no lugar errado', target([[222, 66], [240, 82], [214, 90], [236, 58]], ACC)),
    side('Quem testou', <>{[70, 150, 230].map((x) => <g key={x}>{person(x, 80, 'feliz', 0.9)}{ico(Laptop, x, 158, 44, MUTE)}</g>)}{t(150, 226, 'todos de computação', { s: 25 })}{t(150, 270, 'e o app é para', { s: 24, c: INK2 })}{t(150, 300, 'todo mundo', { b: true, s: 25, c: BAD })}</>)),
  'Cada sessão com uma tarefa': duo('Tiros espalhados: cada sessão mediu uma coisa diferente',
    bad('Espalhado', target([[70, 80], [232, 110], [120, 240], [200, 220]], ACC)),
    side('O que cada um fez', <>{['Comprar', 'Buscar', 'Cadastrar', 'Trocar'].map((x, i) => <g key={x}>{person(52, 30 + i * 78, 'neutra', 0.6)}{r(100, 16 + i * 78, 176, 50, { f: PANEL })}{t(188, 49 + i * 78, x, { s: 25 })}</g>)}</>)),
  'Idosos testando o app do INSS': solo('Pessoa idosa, que é quem vai usar, testando o aplicativo do INSS', <>
    {phone(<>{t(150, 68, 'Meu INSS', { b: true, s: 27 })}{btn(70, 96, 160, 'Aposentar', { h: 58, s: 24 })}{btn(70, 170, 160, 'Extrato', { h: 58, s: 24, line: true })}{hand(210, 130, 1.4)}</>)}
    <g>{person(420, 110, 'feliz', 1.5, '#7c3aed')}{p('M380 100q-6-44 40-46t42 46q-10-28-42-28t-40 28z', { f: '#e4e4e7', c: '#a1a1aa', w: 2 })}</g>{t(420, 268, 'é quem vai usar', { b: true, s: 28, c: OK })}{t(420, 302, 'teste válido', { s: 25, c: INK2 })}
  </>),
  'Mesmo roteiro, mesmo aparelho': solo('Duas equipes com o mesmo roteiro e o mesmo aparelho chegam ao mesmo resultado', <>
    {[0, 1].map((i) => <g key={i} transform={`translate(${i * 320} 0)`}>{t(150, 34, `Equipe ${i ? 'B' : 'A'}`, { b: true, s: 27 })}{ico(ClipboardList, 80, 112, 84, INK2)}{ico(Smartphone, 150, 112, 84, INK2)}{person(222, 96, 'neutra', 0.85, i ? '#0d9488' : INK2)}{arrow(150, 178, 150, 216, OK, 4)}{r(70, 226, 160, 70, { r: 12, f: OKBG })}{t(150, 273, '7 de 8', { b: true, s: 34, c: OK })}</g>)}{t(310, 274, '=', { b: true, s: 50, c: OK })}
  </>),

  '"Clique na engrenagem"': duo('Quem conduz entrega o caminho, ou conta só a tarefa',
    bad('Entregou o caminho', <>{person(80, 210, 'neutra', 1, MUTE)}{person(220, 210, 'neutra', 1)}{say(10, 40, 280, ['Clique na', 'engrenagem.'], 76, { c: BAD, s: 25 })}</>),
    good('Deu só a tarefa', <>{person(80, 210, 'neutra', 1, MUTE)}{person(220, 210, 'neutra', 1)}{say(10, 40, 280, ['Troque a sua', 'foto do perfil.'], 76, { c: OK, s: 25 })}</>)),
  '"O que você esperava ver aqui?"': duo('Pergunta que já dá a resposta e pergunta aberta',
    bad('Já vem com resposta', <>{person(150, 220, 'neutra', 1.1, MUTE)}{say(10, 40, 280, ['Você queria o', 'preço aqui, né?'], 146, { c: BAD, s: 25 })}</>),
    good('Aberta', <>{person(150, 220, 'neutra', 1.1, MUTE)}{say(10, 40, 280, ['O que você', 'esperava ver aqui?'], 146, { c: OK, s: 25 })}</>)),
  'Teste-piloto': solo('Primeiro uma a três pessoas acertam o roteiro; depois vem o teste de verdade', <>
    {[60, 130].map((x) => <g key={x}>{person(x, 80, 'neutra', 0.8, '#d97706')}</g>)}{t(95, 186, 'piloto', { b: true, s: 28, c: AMBER })}{arrow(190, 104, 236, 104, INK2, 4)}{r(252, 30, 116, 150, { r: 8, c: MUTE, w: 2.5 })}{lines(268, 52, 84, 2, 26)}{p('M264 114h84', { c: BAD, w: 4 })}{lines(268, 138, 84, 1, 0, OK)}{ico(Pencil, 366, 172, 44, '#d97706')}{t(310, 226, 'arruma o roteiro', { s: 23 })}{arrow(392, 104, 432, 104, INK2, 4)}{list(6, (i) => person(470 + (i % 3) * 54, 60 + Math.floor(i / 3) * 72, 'neutra', 0.55))}{t(524, 226, 'teste real', { b: true, s: 28 })}{t(310, 298, 'o erro do roteiro aparece antes', { s: 25, c: INK2 })}
  </>),
  'Pedir para gravar': duo('Câmera ligada sem avisar e pedido feito antes, com explicação',
    bad('Sem avisar', <>{ico(Video, 150, 80, 120, BAD)}{o(218, 40, 10, { f: BAD })}{person(150, 210, 'triste', 1.1)}{t(150, 322, 'desconfia de você', { s: 23, c: INK2 })}</>),
    good('Pergunta antes', <>{person(150, 226, 'feliz', 1.05, MUTE)}{say(8, 14, 284, ['Posso gravar? É só', 'para a nossa equipe', 'e apago em 30 dias.'], 146, { s: 24, c: OK })}</>)),

  '"Achei que isso era propaganda"': solo('Aviso importante com cara de anúncio; a pessoa explica por que não clicou', <>
    {win(<>{r(28, 56, 244, 84, { f: '#facc15' })}{t(150, 94, 'ÚLTIMO DIA!', { b: true, s: 27, c: '#18181b' })}{t(150, 124, 'rematrícula', { s: 23, c: '#18181b' })}{lines(28, 164, 236, 7)}</>)}{person(460, 210, 'neutra', 1.3)}{say(316, 24, 294, ['Achei que isso', 'era propaganda.'], 456, { s: 26 })}{arrow(392, 176, 290, 112, MUTE)}
  </>),
  'Medir segundos': duo('Durante a tarefa, silêncio e relógio; depois, as duas assistem ao vídeo e comentam',
    side('1. Em silêncio', <>{clock(150, 96, 74, 15)}{person(150, 214, 'neutra', 0.95)}{t(150, 318, 'só o tempo conta', { s: 24, c: INK2 })}</>),
    side('2. Depois, o vídeo', <>{r(50, 8, 200, 110, { r: 10, f: '#27272a' })}{p('M136 40v44l38-22z', { f: '#fff' })}{person(94, 230, 'neutra', 0.9, MUTE)}{person(206, 230, 'feliz', 0.9)}{say(116, 128, 176, ['Aí eu travei.'], 214, { s: 23 })}</>)),
  'Silêncio longo': duo('Perguntar se está difícil influencia; pedir para continuar falando, não',
    bad('Influencia', <>{person(80, 214, 'neutra', 1, MUTE)}{person(220, 214, 'neutra', 1)}{t(220, 158, '…', { b: true, s: 40 })}{say(10, 56, 250, ['Está difícil?'], 76, { c: BAD, s: 26 })}</>),
    good('Só lembra', <>{person(80, 214, 'neutra', 1, MUTE)}{person(220, 214, 'neutra', 1)}{t(220, 158, '…', { b: true, s: 40 })}{say(6, 30, 288, ['Continue falando', 'o que pensa.'], 76, { c: OK, s: 26 })}</>)),
  'Dupla usando junto': duo('Uma pessoa sozinha sem jeito de falar, e duas conversando naturalmente',
    bad('Sozinha, sem jeito', <>{person(150, 200, 'triste', 1.3)}{say(50, 60, 200, ['Hum… é…'], 146, { s: 27 })}</>),
    good('Em dupla, sai fácil', <>{person(80, 220, 'feliz', 1.05)}{person(220, 220, 'feliz', 1.05, '#0d9488')}{say(6, 14, 196, ['É no menu?'], 76, { s: 26 })}{say(96, 100, 198, ['Não, em cima!'], 216, { s: 26 })}</>)),
  // Assuntos novos das semanas
  'Cirurgia e shopping': duo('Robô de cirurgia com o risco no máximo e mapa de shopping com o risco baixo',
    side('Alguém pode se ferir', <>{ico(Syringe, 150, 100, 130, INK2)}{t(150, 214, 'risco', { s: 24, c: INK2 })}{bar(40, 230, 220, 0.95, BAD, 26)}{t(150, 304, 'muito cuidado', { b: true, s: 26 })}</>),
    side('Alguém anda mais', <>{ico(MapIcon, 150, 100, 130, INK2)}{t(150, 214, 'risco', { s: 24, c: INK2 })}{bar(40, 230, 220, 0.2, OK, 26)}{t(150, 304, 'teste simples', { b: true, s: 26 })}</>)),
  'No laboratório ou no balcão': duo('Pessoa sozinha numa sala silenciosa com câmera, e a mesma pessoa num balcão com fila',
    side('Laboratório', <>{r(20, 20, 260, 240, { r: 6, c: STRONG })}{ico(Video, 240, 56, 44, ACC, 2)}{person(120, 120, 'neutra', 1.3)}{r(186, 150, 62, 88, { r: 8, c: INK2, w: 3 })}{t(150, 306, 'tudo igual para todos', { s: 24, b: true })}</>),
    side('Balcão', <>{person(84, 120, 'neutra', 1.2)}{r(134, 150, 54, 80, { r: 8, c: INK2, w: 3 })}{person(214, 110, 'triste', 0.8, MUTE)}{person(268, 116, 'triste', 0.8, MUTE)}{r(14, 236, 272, 20, { r: 4, f: STRONG })}{ico(Volume2, 240, 40, 48, BAD, 2)}{t(150, 306, 'fila, pressa, barulho', { s: 24, b: true })}</>)),
  'Rabisco ou sistema pronto': solo('No começo, um rabisco e uma conversa; no fim, o sistema com relógio e roteiro', <>
    {r(20, 40, 130, 170, { r: 4, c: INK2 })}{p('M38 70q30-10 60 0t36 0M40 100h90M42 130q40 10 80 0M50 170h60v24h-60z', { c: INK2, w: 3 })}{say(164, 60, 106, ['Que tal?'], 184)}{t(140, 262, 'conversa rápida', { s: 26, b: true })}{t(140, 296, 'no começo', { s: 24, c: INK2 })}
    {arrow(290, 130, 336, 130, ACC, 4)}
    {r(356, 40, 130, 170, { r: 12, c: ACC, w: 3 })}{btn(372, 150, 98, 'Pagar', { h: 42 })}{lines(374, 66, 94, 4)}{clock(552, 90, 40, 20)}{box(534, 152, true)}{box(534, 190, true)}{t(480, 262, 'roteiro e números', { s: 26, b: true })}{t(480, 296, 'no fim', { s: 24, c: INK2 })}
  </>),
  'Um dia e nenhum dinheiro': solo('Três colegas olham a mesma tela, cada um com a sua lista', <>
    {r(210, 20, 200, 130, { r: 10, c: INK2, w: 4 })}{lines(230, 44, 160, 3)}{btn(230, 100, 90, 'Ok', { h: 36 })}
    {list(3, (i) => <>{person(110 + i * 200, 210, 'neutra', 0.95)}{r(148 + i * 200, 218, 50, 64, { r: 4, c: ACC })}{lines(156 + i * 200, 230, 34, 3, 16)}</>)}{t(310, 318, 'três colegas, uma tarde', { s: 26, b: true })}
  </>),

  'De 82 para 51': solo('Cinco listas com 82 achados passam por uma reunião e viram uma lista com 51 problemas', <>
    {list(5, (i) => <>{r(20 + i * 42, 50 + i * 14, 92, 124, { r: 4, c: INK2 })}{lines(32 + i * 42, 68 + i * 14, 66, 5)}</>)}{t(146, 276, '82', { b: true, s: 52 })}{t(146, 310, 'achados', { s: 25, c: INK2 })}
    {arrow(318, 140, 384, 140, ACC, 5)}{t(350, 116, 'juntar', { s: 23, c: ACC, b: true })}
    {r(420, 40, 150, 180, { r: 6, c: OK, w: 4 })}{lines(440, 64, 110, 8)}{t(495, 276, '51', { b: true, s: 52, c: OK })}{t(495, 310, 'problemas', { s: 25, c: INK2 })}
  </>),
  'Mesmo problema, dois nomes': solo('Duas anotações diferentes apontam para o mesmo botão Salvar escondido', <>
    {r(14, 30, 230, 74, { r: 10, f: MARK })}{t(129, 74, 'botão escondido', { s: 25, b: true })}{r(14, 190, 230, 74, { r: 10, f: MARK })}{t(129, 234, 'não achei Salvar', { s: 25, b: true })}
    {arrow(256, 70, 330, 128, ACC, 4)}{arrow(256, 226, 330, 170, ACC, 4)}
    {r(350, 40, 250, 220, { r: 12, c: MUTE, w: 2.5 })}{lines(374, 66, 190, 3)}{r(374, 128, 100, 44, { r: 8, f: 'none', c: BAD, d: '7 6', w: 3 })}{t(424, 158, 'Salvar', { s: 22, c: MUTE })}{t(475, 230, 'é um só', { b: true, s: 27, c: BAD })}
  </>),
  'Quem avaliou em 40 minutos': solo('Avaliador com pouca experiência em 40 minutos achou 7 problemas; outro, com mais, achou 23', <>
    {clock(70, 82, 36, 40)}{t(70, 146, '40 min', { s: 24 })}{bar(140, 66, 440, 0.3, MUTE, 46)}{t(300, 100, '7 problemas', { a: 'start', b: true, s: 28 })}
    {clock(70, 222, 36, 59.9)}{t(76, 286, 'cerca de 1 h', { s: 24 })}{bar(140, 202, 440, 1, ACC, 46)}{t(360, 235, '23 problemas', { b: true, s: 28, c: ON })}
  </>),
  'A heurística mais quebrada': solo('Barras com as heurísticas mais quebradas: consistência em primeiro, mundo real em segundo e atalhos em terceiro', <>
    {[['Consistência', 1, BAD], ['Mundo real', 0.78, MUTE], ['Flexibilidade', 0.6, MUTE]].map(([name, part, color], i) => <g key={i}>{t(196, 82 + i * 84, name as string, { a: 'end', s: 26, b: i === 0 })}{bar(214, 54 + i * 84, 380, part as number, color as string, 40)}</g>)}{t(404, 82, 'comece por aqui', { b: true, s: 26, c: BG })}
  </>),

  'Tempo da tarefa': duo('Tela antiga leva seis minutos e a nova, dois',
    side('Tela antiga', <>{clock(150, 120, 92, 36, BAD)}{t(150, 276, '6 min', { b: true, s: 48, c: BAD })}</>),
    side('Tela nova', <>{clock(150, 120, 92, 12, OK)}{t(150, 276, '2 min', { b: true, s: 48, c: OK })}</>)),
  'Quantos terminaram': solo('Oito de dez pessoas chegam ao fim e duas param na mesma tela', <>
    {list(10, (i) => person(64 + (i % 5) * 84, 70 + Math.floor(i / 5) * 130, i < 8 ? 'feliz' : 'triste', 0.75, i < 8 ? OK : BAD))}{t(534, 130, '8', { b: true, s: 84, c: OK })}{t(534, 176, 'de 10', { s: 30 })}{t(232, 306, 'duas pararam na mesma tela', { s: 25, b: true, c: BAD })}
  </>),
  'Quantas vezes abriu a ajuda': solo('Três etapas: a ajuda foi aberta zero vez na primeira, cinco vezes na segunda e uma na terceira', <>
    {[['Endereço', 0], ['Entrega', 5], ['Pagar', 1]].map(([name, n], i) => <g key={i}>{r(14 + i * 204, 180, 184, 74, { r: 10, c: n === 5 ? BAD : STRONG, w: n === 5 ? 4 : 2 })}{t(106 + i * 204, 226, name as string, { b: true, s: 27 })}{list(n as number, (k) => <>{o(38 + i * 204 + k * 34, 140, 15, { f: BAD })}{t(38 + i * 204 + k * 34, 148, '?', { b: true, s: 23, c: BG })}</>)}</g>)}{arrow(199, 217, 215, 217, INK2)}{arrow(403, 217, 419, 217, INK2)}{t(310, 304, 'a dúvida mora aqui', { s: 26, b: true, c: BAD })}
  </>),
  'Caminho torto': solo('O caminho certo passa por três telas e a pessoa passou por sete', <>
    {t(24, 44, 'O caminho', { a: 'start', s: 25, c: INK2 })}{list(3, (i) => <>{r(24 + i * 84, 60, 56, 72, { r: 8, c: OK, w: 3 })}{i < 2 && arrow(82 + i * 84, 96, 104 + i * 84, 96, OK)}</>)}{t(330, 106, '3 telas', { a: 'start', b: true, s: 28, c: OK })}
    {t(24, 186, 'O que ela fez', { a: 'start', s: 25, c: INK2 })}{list(7, (i) => <>{r(24 + i * 66, 202 + (i % 2) * 26, 44, 58, { r: 7, c: BAD, w: 3 })}{i < 6 && arrow(70 + i * 66, 232 + (i % 2) * 24, 86 + i * 66, 238 + ((i + 1) % 2) * 12, BAD)}</>)}{t(494, 252, '7 telas', { a: 'start', b: true, s: 28, c: BAD })}
  </>),
} satisfies Drawings
