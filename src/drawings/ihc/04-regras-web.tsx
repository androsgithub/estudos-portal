import { Brush, Car, Check, Clock, Cloud, Coffee, CreditCard, File, FileText, House, Inbox, Lock, MapPin, Microwave, Monitor, Plus, Save, ScanBarcode, Smartphone, Sun, Table, Thermometer, Trash2, Truck, Undo2, Link as LinkIcon, type LucideIcon } from 'lucide-react'
import { ACC, AMBER, arrow, bad, BAD, BG, btn, duo, field, good, hand, ico, INK, INK2, key, LINE, lines, list, MUTE, o, OK, OKBG, p, PANEL, person, phone, r, say, SEL, side, solo, STRONG, t, tick, win, type Drawings } from '../kit'

const bank = (clear: boolean) => phone(<>{t(150, 62, 'Pagamentos', { b: true, s: 25 })}{[0, 1].map((i) => <g key={i}>{r(66, 84 + i * 104, 168, 90, { c: STRONG })}{t(80, 116 + i * 104, i ? 'Água' : 'Luz', { a: 'start', b: true, s: 24 })}{clear ? <>{ico(i ? Clock : Check, 92, 146 + i * 104, 28, i ? '#d97706' : OK, 2.4)}{t(112, 153 + i * 104, i ? 'dia 30' : 'Pago', { a: 'start', s: 23, b: true, c: i ? AMBER : OK })}</> : ico(Clock, 92, 146 + i * 104, 28, INK2)}</g>)}</>)
const rule = (x: number, name: string, text: string[], Icon: LucideIcon) => <g>{ico(Icon, x, 52, 62, ACC)}{t(x, 124, name, { b: true, s: 25 })}{text.map((l, i) => <g key={l}>{t(x, 156 + i * 28, l, { s: 22, c: INK2 })}</g>)}</g>
const shop = (on: number) => phone(<>{t(150, 60, 'Tênis', { b: true, s: 26 })}{['azul', 'n° 40', 'até 200', 'corrida'].map((x, i) => <g key={x}>{r(66 + (i % 2) * 86, 78 + Math.floor(i / 2) * 48, 80, 38, { r: 19, f: i < on ? ACC : BG, c: i < on ? ACC : STRONG })}{t(106 + (i % 2) * 86, 104 + Math.floor(i / 2) * 48, x, { s: 21, c: i < on ? 'var(--acc-ink)' : INK2 })}</g>)}{list(4, (i) => r(66 + (i % 2) * 86, 184 + Math.floor(i / 2) * 62, 80, 54, { f: LINE }))}</>)
const reach = (y: number, x: number, w: number, text: string, c: string) => phone(<>{lines(74, 96, 150, 5)}{p('M236 306V196a120 120 0 0 0-120 110z', { f: OKBG })}{r(x, y, w, 46, { f: c })}{t(x + w / 2, y + 31, text, { b: true, c: BG })}</>)
const wheel = <g>{o(150, 180, 92, { c: INK2, w: 15 })}{o(150, 180, 24, { f: INK2 })}{p('M126 180H62M174 180h64M150 204v62', { c: INK2, w: 13 })}</g>
const task = (x: number, y: number, w: number, text: string, top = false) => <g>{r(x, y, w, 46, { f: top ? SEL : PANEL, c: top ? ACC : STRONG })}{t(x + w / 2, y + 31, text, { b: top })}</g>
const tree = (top: string, kids: string[], opt = -1) => <>{task(190, 20, 240, top, true)}{kids.map((k, i) => { const w = 580 / kids.length - 12, x = 20 + i * (w + 12); return <g key={k}>{p(`M310 66v30H${x + w / 2}v30`, { c: MUTE, w: 2, d: i === opt ? '6 6' : undefined })}{task(x, 126, w, k)}</g> })}</>

export default {
  'Dirigir': solo('Volante e a ideia que já está na cabeça de quem dirige: girar, frear, acelerar', <>
    <g transform="translate(-10 -16)">{wheel}</g>{person(430, 200, 'feliz', 1.5)}{o(372, 124, 8, { c: MUTE })}{o(356, 100, 12, { c: MUTE })}{r(300, 8, 300, 82, { r: 40, c: MUTE })}{t(450, 42, 'giro: vira', { s: 24 })}{t(450, 72, 'piso: freia', { s: 24 })}
  </>),
  'Termostato no máximo': duo('O que a pessoa pensa: no máximo esquenta mais rápido. O que acontece: a velocidade é a mesma',
    bad('O que ela pensa', <>{ico(Thermometer, 70, 110, 130, BAD)}{t(190, 90, '30 °C', { b: true, s: 40, c: BAD })}{t(190, 134, 'esquenta', { s: 25 })}{t(190, 164, 'mais rápido', { s: 25 })}{person(150, 246, 'feliz', 0.95)}</>),
    side('O que acontece', <>{p('M40 40v210h240', { c: MUTE })}{p('M40 250L180 110h100', { c: OK, w: 6 })}{p('M180 110l60-60', { c: BAD, w: 6 })}{t(284, 146, '22 °C', { a: 'end', b: true, c: OK, s: 24 })}{t(236, 40, '30 °C', { a: 'end', b: true, c: BAD, s: 24 })}{t(160, 290, 'mesma velocidade,', { s: 24 })}{t(160, 318, 'só passa do ponto', { s: 24 })}</>)),
  'Arquivo na nuvem': duo('A pessoa acha que há uma cópia em cada aparelho; na verdade o arquivo é um só, na nuvem',
    bad('O que ela pensa', <>{ico(Smartphone, 72, 130, 110, INK2)}{ico(Monitor, 214, 130, 130, INK2)}{ico(File, 72, 130, 38, ACC, 2)}{ico(File, 214, 118, 44, ACC, 2)}{t(150, 250, 'duas cópias', { b: true, s: 27 })}</>),
    side('Como é', <>{ico(Cloud, 150, 74, 150, ACC)}{ico(File, 150, 84, 44, ACC, 2)}{ico(Smartphone, 72, 226, 90, INK2)}{ico(Monitor, 214, 226, 100, INK2)}{p('M96 172l28-34M198 172l-22-34', { c: MUTE, d: '6 6' })}{t(150, 314, 'um arquivo só', { b: true, s: 27 })}</>)),
  'Iniciante e experiente': duo('Iniciante procurando no menu e pessoa experiente usando o atalho Ctrl mais C',
    side('Começando', win(<>{r(24, 56, 84, 38, { f: SEL, c: ACC })}{t(66, 82, 'Editar')}{r(24, 100, 170, 156, { c: STRONG })}{['Desfazer', 'Recortar', 'Copiar'].map((x, i) => <g key={x}>{t(42, 136 + i * 46, x, { a: 'start', b: i === 2 })}</g>)}{hand(134, 222, 1.2)}</>)),
    side('Já sabe', <>{key(24, 110, 116, 'Ctrl', 78)}{t(158, 160, '+', { s: 32, b: true })}{key(178, 110, 96, 'C', 78)}{t(150, 266, 'nem abre o menu', { s: 25, c: INK2 })}</>)),

  'Relógio igual para agendado e feito': duo('Mesmo relógio nos dois pagamentos, e selos diferentes para pago e agendado', bad('Já saiu ou não?', bank(false)), good('Um pago, outro não', bank(true))),
  'Explicação no FAQ': duo('Pergunta frequente número 37 em outra página, e a explicação na própria tela',
    bad('Em outra página', win(<>{t(28, 82, 'Dúvidas (52)', { a: 'start', b: true, s: 24 })}{list(8, (i) => <>{r(28, 102 + i * 25, 236, 17, { r: 5, f: i === 5 ? BAD : PANEL })}</>)}</>)),
    good('Na hora', win(<>{field(28, 92, 244, 'Valor', 'R$ 200')}{r(28, 152, 244, 76, { f: SEL })}{t(44, 184, 'Cai na conta', { a: 'start', s: 23 })}{t(44, 212, 'na segunda-feira.', { a: 'start', s: 23 })}{btn(28, 244, 244, 'Enviar', { h: 52 })}</>))),
  '"Enviado às 14:02"': solo('Conversa com a mensagem enviada e a linha Enviado às 14:02 embaixo', <>
    {r(60, 24, 500, 282, { r: 14, c: MUTE, w: 2.5 })}{r(240, 60, 290, 96, { r: 18, f: ACC })}{t(385, 100, 'Segue o trabalho', { s: 26, c: 'var(--acc-ink)' })}{t(385, 134, 'de IHC.', { s: 26, c: 'var(--acc-ink)' })}{tick(308, 190)}{t(332, 198, 'Enviado às 14:02', { a: 'start', b: true, s: 25, c: OK })}{t(90, 270, 'uma linha, nenhuma dúvida', { a: 'start', s: 25, c: INK2 })}
  </>),
  'Botão apagado sem motivo': duo('Botão cinza sem explicação, e o mesmo botão com o aviso Falta a senha',
    bad('Por quê?', win(<>{field(28, 92, 244, 'E-mail', 'ana@site')}{field(28, 172, 244, 'Senha')}{btn(28, 240, 244, 'Entrar', { h: 52, f: LINE, c: MUTE })}{hand(220, 262, 1.2)}</>)),
    good('Falta a senha', win(<>{field(28, 92, 244, 'E-mail', 'ana@site')}{field(28, 172, 244, 'Senha', '', { bad: true })}{t(28, 242, 'Falta a senha', { a: 'start', b: true, c: BAD, s: 23 })}{btn(28, 256, 244, 'Entrar', { h: 50, f: LINE, c: MUTE })}</>))),

  'Lixeira': duo('Lixeira de casa e lixeira do computador: nas duas dá para pegar de volta',
    side('Em casa', <>{ico(Trash2, 150, 190, 190, INK2, 1.3)}{ico(FileText, 88, 62, 62, '#d97706')}{p('M112 80q30 14 32 40', { c: '#d97706', d: '7 7' })}</>),
    side('No computador', win(<>{ico(Trash2, 92, 136, 110, ACC)}{ico(FileText, 224, 136, 72, '#d97706')}{arrow(148, 136, 184, 136, OK, 4)}{t(150, 240, 'Restaurar', { b: true, s: 27, c: OK })}{t(150, 276, 'pega de volta', { s: 24, c: INK2 })}</>))),
  'Estante de livros': duo('Estante de verdade e estante no aplicativo, com um livro sendo escolhido', 
    side('Em casa', <>{r(20, 20, 260, 290, { r: 6, f: '#a16207' })}{[0, 1].map((k) => <g key={k}>{r(34, 34 + k * 138, 232, 124, { r: 2, f: '#fef3c7' })}{list(7, (i) => r(42 + i * 31, 56 + k * 138 + ((i * 7) % 3) * 8, 25, 102 - ((i * 7) % 3) * 8, { r: 2, f: ['#dc2626', '#2563eb', '#16a34a', '#7c3aed'][(i + k) % 4] }))}</g>)}</>),
    side('No aplicativo', phone(<>{t(150, 58, 'Livros', { b: true, s: 25 })}{list(6, (i) => r(68 + (i % 3) * 57, 78 + Math.floor(i / 3) * 112, 49, 82, { r: 4, f: ['#dc2626', '#2563eb', '#16a34a', '#7c3aed'][i % 4] }))}{p('M66 166h168M66 278h168', { c: '#a16207', w: 6 })}{hand(156, 126, 1.4)}</>))),
  'Disquete para salvar': solo('Ícone de disquete: quem usou lembra do objeto; quem não usou só conhece o desenho', <>
    {ico(Save, 310, 124, 180, ACC)}{person(90, 170, 'feliz', 1.2)}{person(530, 170, 'neutra', 1.2, '#0d9488')}{say(6, 18, 178, ['Tinha dez!'], 90)}{say(438, 18, 176, ['É o “salvar”.'], 530)}{t(310, 270, 'mesmo desenho,', { s: 25 })}{t(310, 302, 'histórias diferentes', { s: 25 })}
  </>),
  'Levar a metáfora ao pé da letra': duo('No livro de papel dá para dobrar o canto; no aplicativo a pessoa tenta dobrar e nada acontece',
    side('No papel, dobra', <>{r(60, 30, 180, 250, { r: 4, f: '#fdfbf0', c: '#a1a1aa' })}{p('M200 30l40 40h-40z', { f: '#d4d4d8', c: '#71717a', w: 2 })}<g>{lines(80, 96, 140, 8, 21, '#d4d4d8')}</g>{hand(226, 62, 1.4)}</>),
    bad('Na tela, nada', phone(<>{lines(74, 60, 150, 9, 21)}{hand(226, 40, 1.4)}{t(150, 288, 'e agora?', { b: true, c: BAD, s: 25 })}</>))),

  '"Seja consistente"': solo('Uma mesma regra vale para site, carro e micro-ondas', <>{rule(110, 'Site', ['X sempre', 'fecha'], Monitor)}{rule(310, 'Carro', ['freio sempre', 'no meio'], Car)}{rule(510, 'Micro-ondas', ['verde sempre', 'liga'], Microwave)}{r(60, 216, 500, 84, { r: 12, f: SEL, c: ACC })}{t(310, 250, 'Princípio', { b: true, s: 27, c: ACC })}{t(310, 282, 'geral: vale em qualquer lugar', { s: 23 })}</>),
  '"Alvos de toque com 48 dp"': solo('Botão com medida de 48 por 48, recomendada para Android', <>{phone(<>{lines(76, 60, 146, 4)}{r(110, 170, 80, 80, { f: ACC })}{ico(Plus, 150, 210, 50, 'var(--acc-ink)', 2.4)}</>)}{p('M262 170v80M254 170h16M254 250h16', { c: BAD })}{t(284, 219, '48 dp', { a: 'start', b: true, c: BAD, s: 32 })}{r(400, 130, 206, 150, { r: 12, f: SEL, c: ACC })}{t(503, 170, 'Diretriz', { b: true, s: 27, c: ACC })}{t(503, 206, 'recomendação', { s: 23 })}{t(503, 236, 'para Android', { s: 23 })}</>),
  'Norma ISO': solo('Documento oficial numerado e carimbado: padrão', <>{r(60, 14, 230, 300, { r: 8, c: MUTE, w: 2.5 })}{t(175, 62, 'ISO 9241', { b: true, s: 30 })}{lines(86, 92, 178, 6, 22)}{o(232, 260, 40, { c: BAD, w: 5 })}{t(232, 268, 'ISO', { b: true, s: 26, c: BAD })}{r(360, 90, 236, 150, { r: 12, f: SEL, c: ACC })}{t(478, 132, 'Padrão', { b: true, s: 27, c: ACC })}{t(478, 168, 'regra exata, de', { s: 23 })}{t(478, 198, 'um órgão oficial', { s: 23 })}</>),
  '"Contraste mínimo de 4,5 para 1"': duo('Texto que passa na régua de contraste e texto que não passa',
    bad('3,2 para 1: não passa', <>{r(10, 20, 280, 150, { r: 12, f: '#fff', c: STRONG })}{t(150, 124, 'Aa', { s: 90, b: true, c: '#90909a' })}{p('M20 230h260', { c: STRONG, w: 10 })}{p('M20 230h84', { c: BAD, w: 10 })}{p('M150 208v44', { c: INK, w: 4 })}{t(150, 286, '4,5', { b: true, s: 26 })}</>),
    good('7,5 para 1: passa', <>{r(10, 20, 280, 150, { r: 12, f: '#fff', c: STRONG })}{t(150, 124, 'Aa', { s: 90, b: true, c: '#54545e' })}{p('M20 230h260', { c: STRONG, w: 10 })}{p('M20 230h196', { c: OK, w: 10 })}{p('M150 208v44', { c: INK, w: 4 })}{t(150, 286, '4,5', { b: true, s: 26 })}</>)),

  'Contador no Gmail': solo('Caixa de entrada com 3 e-mails por ler, promoções 12 e social 5', win(<>
    {([['Entrada', 3, ACC], ['Promoções', 12, '#16a34a'], ['Social', 5, '#d97706']] as const).map(([x, n, c], i) => <g key={x}>{r(30, 62 + i * 82, 280, 64, { f: i ? BG : SEL, c: i ? STRONG : ACC })}{t(54, 103 + i * 82, x, { a: 'start', b: true, s: 27 })}{r(242, 78 + i * 82, 52, 34, { r: 17, f: c })}{t(268, 104 + i * 82, n, { b: true, s: 25, c: '#fff' })}</g>)}{t(460, 160, 'sabe quanto falta', { s: 26 })}{t(460, 194, 'sem abrir nada', { s: 26, c: INK2 })}
  </>, 10, 10, 600, 310)),
  '"Digite uma quantidade maior que 10"': duo('Erro que só diz que está errado, e erro que diz o que digitar',
    bad('Só reclama', win(<>{field(28, 110, 244, 'Quantidade', '4', { bad: true })}{t(28, 186, 'Valor incorreto', { a: 'start', b: true, c: BAD, s: 25 })}{t(150, 266, 'qual é o certo?', { s: 25, c: INK2 })}</>)),
    good('Diz o que fazer', win(<>{field(28, 110, 244, 'Quantidade', '4', { bad: true })}{t(28, 184, 'Digite uma quantidade', { a: 'start', c: BAD, s: 23 })}{t(28, 212, 'maior que 10', { a: 'start', b: true, c: BAD, s: 23 })}{tick(150, 264, 1.6)}</>))),
  'Ctrl+Z': solo('Ctrl mais Z desfaz no editor, na planilha e no desenho', <>
    {key(200, 20, 110, 'Ctrl', 74)}{t(330, 68, '+', { s: 32, b: true })}{key(350, 20, 80, 'Z', 74)}{([[110, FileText, 'Texto'], [310, Table, 'Planilha'], [510, Brush, 'Desenho']] as const).map(([x, I, n]) => <g key={n}>{arrow(310 + (x - 310) * 0.4, 122, 310 + (x - 310) * 0.8, 160, MUTE)}{ico(I, x, 214, 80, ACC)}{ico(Undo2, x + 56, 180, 32, OK, 2.4)}{t(x, 292, n, { s: 26 })}</g>)}
  </>),
  '"Erro 422"': duo('Janela com Erro 422 e janela que diz que o e-mail já tem conta',
    bad('Língua de máquina', <>{r(10, 50, 280, 220, { r: 12, c: BAD, w: 3 })}{t(150, 130, 'Erro 422', { b: true, s: 40, c: BAD })}{t(150, 172, 'Unprocessable', { s: 25, c: INK2 })}{t(150, 202, 'Entity', { s: 25, c: INK2 })}</>),
    good('Língua de gente', <>{r(10, 50, 280, 220, { r: 12, c: MUTE })}{t(150, 100, 'Este e-mail já', { s: 26 })}{t(150, 132, 'tem uma conta.', { s: 26 })}{btn(60, 176, 180, 'Entrar', { h: 56, s: 25 })}</>)),

  'Uber': solo('Mapa que já mostra onde você está e um campo só: Para onde?', <>
    {phone(<>{r(62, 34, 176, 256, { r: 10, f: '#dcfce7' })}{p('M62 130l176 40M130 34l20 256M62 220l176-60', { c: '#fff', w: 12 })}{ico(MapPin, 146, 168, 56, ACC, 2.4)}{r(72, 48, 156, 52, { c: INK2 })}{t(150, 82, 'Para onde?', { b: true, s: 24 })}</>)}
    {arrow(330, 176, 246, 174, INK2)}{t(342, 170, 'onde você está:', { a: 'start', s: 25 })}{t(342, 200, 'ele já sabe', { a: 'start', s: 25, b: true, c: OK })}{arrow(330, 74, 240, 74, INK2)}{t(342, 82, 'uma pergunta só', { a: 'start', s: 25 })}
  </>),
  'Botão principal embaixo': duo('Botão no alto, fora do alcance do polegar, e botão embaixo, dentro do alcance',
    bad('Fora do alcance', <>{reach(38, 150, 82, 'Criar', BAD)}{hand(204, 250, 1.3)}</>), good('Dentro do alcance', <>{reach(240, 74, 154, 'Criar', ACC)}{hand(212, 262, 1.3)}</>)),
  'Apagar no canto de cima': solo('Apagar no canto de cima, longe do polegar, e Responder embaixo, perto', <>
    {phone(<>{ico(Trash2, 88, 58, 40, BAD, 2)}{lines(74, 100, 150, 6)}{btn(70, 240, 160, 'Responder', { h: 54 })}{hand(214, 270, 1.2)}</>, 40)}{p('M236 236Q200 150 144 76', { c: BAD, d: '8 8' })}{t(330, 66, 'Apagar: longe', { a: 'start', b: true, s: 27, c: BAD })}{t(330, 98, 'só chega quem quer', { a: 'start', s: 24, c: INK2 })}{t(330, 258, 'Responder: perto', { a: 'start', b: true, s: 27, c: ACC })}{t(330, 290, 'é o que mais se usa', { a: 'start', s: 24, c: INK2 })}
  </>),
  'Cinza-claro na rua': duo('Tela com texto cinza legível em casa e quase invisível no sol',
    side('Em casa', <>{ico(House, 38, 40, 52, INK2)}{r(54, 60, 192, 256, { r: 24, f: '#fff', c: '#71717a' })}{['Ônibus 12', 'em 4 min'].map((x, i) => <g key={x}>{t(150, 170 + i * 44, x, { s: 32, b: true, c: '#8f8f98' })}</g>)}</>),
    bad('No sol', <>{ico(Sun, 38, 40, 60, '#f59e0b', 2.4)}{r(54, 60, 192, 256, { r: 24, f: '#fffbea', c: '#71717a' })}{['Ônibus 12', 'em 4 min'].map((x, i) => <g key={x}>{t(150, 170 + i * 44, x, { s: 32, b: true, c: '#efe9d3' })}</g>)}{p('M60 130L170 62M66 220L236 92', { c: '#fde68a', w: 10 })}</>)),

  'Filtros perdidos': duo('Quatro filtros marcados e, depois de voltar do produto, nenhum filtro', side('Antes de abrir', shop(4)), bad('Depois de voltar', shop(0))),
  'Filtros no endereço': solo('Endereço com cor e número; o link enviado a uma amiga abre a mesma busca', <>
    {r(20, 30, 580, 58, { r: 29, c: MUTE, w: 2.5 })}{t(48, 68, 'loja.com/tenis', { a: 'start', s: 26, c: INK2 })}{t(222, 68, '?cor=azul&num=40', { a: 'start', s: 26, b: true, c: ACC })}{person(110, 180, 'feliz', 1.1)}{person(510, 180, 'feliz', 1.1, '#0d9488')}{arrow(190, 190, 430, 190, ACC, 4)}{ico(LinkIcon, 310, 156, 42, ACC)}{t(310, 306, 'a mesma busca nos dois lugares', { s: 25, c: INK2 })}
  </>),
  '"Sair sem salvar?"': duo('Fechar e perder o formulário, ou receber a pergunta Sair sem salvar',
    bad('Perdeu tudo', win(<>{list(4, (i) => r(28, 62 + i * 42, 244, 30, { r: 6, f: PANEL }))}{t(150, 268, '40 minutos', { b: true, s: 30, c: BAD })}{t(150, 300, 'jogados fora', { s: 24, c: INK2 })}</>)),
    good('Avisa antes', win(<>{list(5, (i) => r(28, 58 + i * 52, 244, 38, { r: 6, f: PANEL }))}{r(18, 100, 264, 158, { r: 12, c: INK2 })}{t(150, 142, 'Sair sem salvar?', { b: true, s: 25 })}{btn(32, 164, 236, 'Continuar aqui', { h: 40, s: 21 })}{t(150, 240, 'Sair', { c: BAD })}</>))),
  'Google Maps': solo('Mapa em quadrados: os da frente já carregados e os de fora carregando, sem trocar de página', win(<>
    {list(15, (i) => { const c = i % 5, l = Math.floor(i / 5), on = c > 0 && c < 4 && l < 2; return <>{r(30 + c * 112, 54 + l * 82, 106, 76, { r: 3, f: on ? '#bbf7d0' : PANEL, c: on ? undefined : STRONG, d: '5 5' })}{on && p(`M${30 + c * 112} ${84 + l * 82}l106 ${c % 2 ? 24 : -18}`, { c: '#fff', w: 10 })}</> })}{ico(MapPin, 310, 116, 60, BAD, 2.4)}{hand(400, 170, 1.4)}{arrow(440, 246, 340, 246, INK2, 4)}
  </>, 10, 10, 600, 310)),

  'Compra em etapas': solo('Três telas: endereço, entrega e pagamento, uma decisão em cada', <>
    {(['Endereço', 'Entrega', 'Pagamento'] as const).map((x, i) => <g key={x}>{r(16 + i * 204, 40, 180, 236, { r: 12, c: i ? STRONG : ACC, w: i ? 2 : 3 })}{ico([MapPin, Truck, CreditCard][i], 106 + i * 204, 108, 70, i ? MUTE : ACC)}{t(106 + i * 204, 182, x, { b: true, s: 25 })}{btn(36 + i * 204, 212, 140, i === 2 ? 'Pagar' : 'Próximo', { h: 44, f: i ? STRONG : ACC, c: i ? INK2 : undefined })}{t(106 + i * 204, 310, `${i + 1} de 3`, { c: INK2, s: 23 })}{i < 2 && arrow(199 + i * 204, 156, 217 + i * 204, 156, INK2)}</g>)}
  </>),
  '"Para onde enviamos?"': duo('Título Formulário 3B e título que já diz a tarefa',
    bad('Título vazio', win(<>{t(28, 86, 'Formulário 3-B', { a: 'start', b: true, s: 25 })}{field(28, 138, 244, 'Logradouro')}{field(28, 222, 244, 'CEP')}</>)),
    good('O título é a tarefa', win(<>{t(28, 82, 'Para onde', { a: 'start', b: true, s: 27 })}{t(28, 112, 'enviamos?', { a: 'start', b: true, s: 27 })}{field(28, 160, 244, 'CEP')}{btn(28, 230, 244, 'Continuar', { h: 54 })}</>))),
  'Passo a passo de instalação': solo('Assistente de instalação no passo 2 de 4, com Voltar e Avançar', win(<>
    {[1, 2, 3, 4].map((n) => <g key={n}>{n < 4 && p(`M${110 + (n - 1) * 133} 94h90`, { c: n < 2 ? OK : STRONG, w: 4 })}{o(88 + (n - 1) * 133, 94, 26, { f: n < 2 ? OK : n === 2 ? ACC : BG, c: n > 2 ? STRONG : undefined })}{n < 2 ? tick(88, 94, 1, BG) : t(88 + (n - 1) * 133, 103, n, { b: true, s: 26, c: n === 2 ? 'var(--acc-ink)' : MUTE })}</g>)}
    {t(310, 176, 'Onde instalar?', { b: true, s: 30 })}{r(150, 194, 320, 42, { c: STRONG })}{t(166, 223, 'C:\\Programas', { a: 'start', s: 23 })}{btn(150, 256, 150, 'Voltar', { line: true, h: 48 })}{btn(320, 256, 150, 'Avançar', { h: 48 })}
  </>, 10, 10, 600, 310)),
  'Caixa de entrada do e-mail': solo('Caixa de entrada no centro; você vai e volta de ler, responder e apagar', <>
    {o(310, 165, 74, { f: SEL, c: ACC, w: 3 })}{ico(Inbox, 310, 146, 60, ACC)}{t(310, 200, 'Entrada', { b: true, s: 25 })}{([[90, 60, 'Ler'], [530, 60, 'Responder'], [90, 270, 'Apagar'], [530, 270, 'Escrever']] as const).map(([x, y, n]) => { const s = x < 310 ? 1 : -1, v = y < 165 ? 1 : -1; return <g key={n}>{task(x - 80, y - 23, 160, n)}{p(`M${x + 90 * s} ${y + 14 * v}L${310 - 78 * s} ${165 - 34 * v}`, { c: MUTE })}{o(x + 90 * s, y + 14 * v, 5, { f: MUTE })}{o(310 - 78 * s, 165 - 34 * v, 5, { f: MUTE })}</g> })}
  </>),

  'Trocar o pneu': solo('Trocar o pneu dividido em pegar, levantar, trocar e guardar; trocar se divide de novo', <>{tree('Trocar o pneu', ['Pegar', 'Levantar', 'Trocar', 'Guardar'])}{['soltar', 'tirar', 'pôr', 'apertar'].map((x, i) => <g key={x}>{p(`M383 172v24H${200 + i * 118}v20`, { c: MUTE, w: 2 })}{task(150 + i * 118, 216, 106, x)}</g>)}{t(310, 308, 'cada passo se divide de novo', { s: 25, c: INK2 })}</>),
  'Fazer café': solo('Fazer café dividido em ferver, coar, servir e adoçar, que é opcional', <>{tree('Fazer café', ['Ferver', 'Coar', 'Servir', 'Adoçar'], 3)}{r(447, 121, 149, 56, { r: 10, f: 'none', c: '#d97706', d: '7 6', w: 3 })}{t(521, 210, 'se quiser', { b: true, s: 25, c: AMBER })}{ico(Coffee, 240, 250, 100, '#a16207')}{t(320, 268, 'plano: 1, 2, 3', { a: 'start', s: 26 })}</>),
  'Tela igual ao banco de dados': duo('Formulário com campos em ordem técnica e formulário com só o que a tarefa pede',
    bad('Igual ao banco', win(<>{['ID_CLI', 'COD_UF', 'DT_NASC', 'FK_PLANO', 'FLG_ATV', 'NR_DOC'].map((x, i) => <g key={x}>{t(24, 78 + i * 42, x, { a: 'start', s: 21, c: INK2 })}{r(148, 58 + i * 42, 126, 28, { r: 5, c: STRONG })}</g>)}</>)),
    good('Igual à tarefa', win(<>{field(28, 98, 244, 'Nome')}{field(28, 180, 244, 'Quando nasceu')}{btn(28, 244, 244, 'Cadastrar', { h: 54 })}</>))),
  'Pagar uma conta': solo('Três telas curtas: ler o código, conferir e confirmar', <>
    {['Ler', 'Conferir', 'Confirmar'].map((x, i) => <g key={x}>{r(36 + i * 200, 14, 148, 254, { r: 20, c: MUTE, w: 2.5 })}{t(110 + i * 200, 304, `${i + 1}. ${x}`, { b: true, s: 26 })}{i < 2 && arrow(190 + i * 200, 140, 228 + i * 200, 140, INK2, 4)}</g>)}
    {ico(ScanBarcode, 110, 134, 110, ACC)}{t(310, 104, 'Luz', { s: 26 })}{t(310, 144, 'R$ 92', { b: true, s: 36 })}{t(310, 178, 'dia 10', { s: 24, c: INK2 })}{ico(Lock, 510, 110, 84, ACC)}{t(510, 200, 'Pagar', { b: true, s: 28 })}
  </>),
} satisfies Drawings
