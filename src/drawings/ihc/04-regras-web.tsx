import { AlarmClock, Bath, Brush, Car, CarFront, Cat, Check, Clock, Cloud, Coffee, CreditCard, File, FileText, Fish, FolderOpen, HeartPulse, House, Image as ImageIcon, Inbox, Link as LinkIcon, Loader, Lock, MapPin, Microwave, Monitor, Mouse, Music, Plus, Power, Radar, Save, ScanBarcode, Scissors, Search, Shirt, Smartphone, Sun, Table, Thermometer, Trash2, Truck, Undo2, User, Users, Volume2, VolumeX, type LucideIcon } from 'lucide-react'
import { ACC, AMBER, arrow, bad, BAD, bar, BG, btn, cross, duo, field, good, hand, ico, INK, INK2, key, LINE, lines, list, MUTE, o, OK, OKBG, ON, p, PANEL, person, phone, r, say, SEL, side, solo, STRONG, t, tick, win, type Drawings } from '../kit'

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
  // Assuntos novos das semanas
  'Digitar o comando': solo('Terminal com o comando que move uma foto para a pasta álbum, e a foto dentro da pasta', <>
    {r(14, 40, 350, 230, { r: 12, f: '#18181b' })}{t(36, 100, '$ ls', { a: 'start', s: 25, c: '#e4e4e7' })}{t(36, 136, 'foto.jpg  album', { a: 'start', s: 25, c: '#a1a1aa' })}{t(36, 184, '$ mv foto.jpg album', { a: 'start', s: 27, c: '#86efac', b: true })}{r(36, 206, 14, 28, { r: 1, f: '#86efac' })}
    {arrow(384, 156, 430, 156, ACC, 4)}{ico(FolderOpen, 526, 146, 150, '#d97706')}{ico(ImageIcon, 530, 160, 58)}{t(526, 262, 'album', { b: true, s: 26 })}
  </>),
  'Mesa com pastas': solo('Mesa de escritório com papéis, pasta e lixeira ao lado de uma tela de computador com os mesmos objetos', <>
    {r(20, 190, 250, 20, { r: 4, f: '#d6a76c', c: '#8a5a24' })}{p('M44 210v80M246 210v80', { c: '#8a5a24', w: 10 })}{ico(FileText, 80, 152, 74)}{ico(FolderOpen, 176, 148, 84, '#d97706')}{ico(Trash2, 145, 262, 62, INK2)}
    {arrow(292, 160, 332, 160, ACC, 4)}
    {r(350, 40, 256, 206, { r: 10, c: INK2, w: 5 })}{p('M450 248h56v30h-56zM420 282h116', { c: INK2, w: 5 })}{ico(FileText, 408, 104, 56)}{ico(FolderOpen, 480, 104, 62, '#d97706')}{ico(Trash2, 556, 196, 52, INK2)}{t(408, 156, 'texto', { s: 21 })}{t(480, 156, 'fotos', { s: 21 })}
  </>),
  'Gatinho que come da sua mão': solo('Mão arrasta um peixe pela tela até a boca de um gato', <>
    {r(60, 20, 500, 290, { r: 24, c: MUTE, w: 2.5 })}{ico(Cat, 430, 160, 170, '#b45309')}{ico(Fish, 180, 176, 84, ACC, 2)}{p('M236 176C280 150 300 150 336 164', { c: ACC, d: '9 9', w: 4 })}{arrow(326, 160, 344, 168, ACC, 4)}{hand(196, 196, 1.5)}
  </>),
  'Banheiro que cuida': solo('Banheiro com sensores no teto e no chão acompanhando uma pessoa idosa', <>
    {r(60, 20, 500, 280, { r: 6, c: STRONG, w: 3 })}{ico(Bath, 170, 214, 130, INK2)}{ico(Radar, 310, 54, 52, ACC, 2)}{p('M296 84L236 288M324 84l100 204', { c: ACC, d: '8 8' })}{person(340, 190, 'feliz', 1.3)}
    {r(446, 236, 84, 20, { r: 10, f: OK })}{ico(HeartPulse, 488, 180, 74, OK, 2)}{t(488, 286, 'tudo bem', { c: OK, b: true, s: 23 })}
  </>),

  'Tesoura': solo('Tesoura com dois furos e uma mão chegando perto deles', <>
    {ico(Scissors, 240, 160, 230, INK2, 1.4)}{o(182, 102, 43, { c: ACC, w: 5 })}{o(182, 218, 43, { c: ACC, w: 5 })}{t(470, 130, 'dois furos,', { s: 30, b: true })}{t(470, 172, 'dois dedos', { s: 30, b: true })}{t(470, 222, 'ninguém ensina', { s: 25, c: INK2 })}
  </>),
  'Volante do carro': duo('Volante girado para a direita e o carro indo para a direita, com setas iguais',
    side('O comando', <>{o(150, 150, 96, { c: INK2, w: 14 })}{o(150, 150, 22, { f: INK2 })}<g transform="rotate(35 150 150)">{p('M60 150h70M170 150h70M150 172v66', { c: INK2, w: 12 })}</g>{p('M88 34a130 130 0 0 1 146 14', { c: ACC, w: 5 })}{arrow(222, 38, 240, 54, ACC, 5)}{t(150, 304, 'gira para a direita', { s: 24, b: true })}</>),
    side('O efeito', <>{p('M100 226V170Q100 90 190 90', { c: STRONG, w: 74 })}{p('M100 180V170Q100 90 180 90', { c: ACC, d: '10 10', w: 4 })}{ico(CarFront, 100, 212, 56, INK, 2)}{arrow(196, 90, 244, 90, ACC, 5)}{t(150, 304, 'vai para a direita', { s: 24, b: true })}</>)),
  'Bocas do fogão': duo('Fogão com quatro bocas em quadrado e botões em fila, e outro com os botões na mesma posição das bocas',
    bad('Qual acende qual?', <>{r(50, 16, 200, 210, { r: 12, c: INK2, w: 3 })}{[[104, 72], [196, 72], [104, 168], [196, 168]].map(([x, y], i) => <g key={i}>{o(x, y, 32, { c: INK2, w: 5 })}{o(x, y, 14, { c: INK2, w: 4 })}</g>)}{list(4, (i) => o(78 + i * 48, 262, 16, { f: STRONG, c: INK2 }))}{t(150, 316, '?', { b: true, s: 40, c: BAD })}</>),
    good('Mesma posição', <>{r(50, 16, 200, 210, { r: 12, c: INK2, w: 3 })}{[[104, 72], [196, 72], [104, 168], [196, 168]].map(([x, y], i) => <g key={i}>{o(x, y, 32, { c: i === 1 ? '#dc2626' : INK2, w: 5 })}{o(x, y, 14, { c: i === 1 ? '#dc2626' : INK2, w: 4 })}</g>)}{[[126, 256], [174, 256], [126, 300], [174, 300]].map(([x, y], i) => <g key={i}>{o(x, y, 15, { f: i === 1 ? '#dc2626' : STRONG, c: INK2 })}</g>)}</>)),
  'Colar apagado': duo('Menu com Colar apagado porque nada foi copiado, e o mesmo menu com Colar aceso depois de copiar',
    side('Nada copiado', <>{r(50, 40, 200, 210, { r: 10, c: MUTE })}{['Recortar', 'Copiar', 'Colar'].map((x, i) => <g key={x}>{t(76, 96 + i * 62, x, { a: 'start', s: 28, c: i === 2 ? STRONG : INK, b: i < 2 })}</g>)}</>),
    side('Depois de copiar', <>{r(50, 40, 200, 210, { r: 10, c: MUTE })}{r(58, 182, 184, 54, { f: SEL, c: ACC })}{['Recortar', 'Copiar', 'Colar'].map((x, i) => <g key={x}>{t(76, 96 + i * 62, x, { a: 'start', s: 28, b: true, c: i === 2 ? ACC : INK })}</g>)}{hand(200, 226, 1.3)}</>)),

  'Aba acesa': duo('Barra do aplicativo com os três ícones iguais, e a mesma barra com o ícone Fotos aceso',
    bad('Onde estou?', phone(<>{list(6, (i) => r(74 + (i % 2) * 80, 40 + Math.floor(i / 2) * 66, 72, 58, { r: 6, f: LINE }))}{p('M54 246h192', { c: LINE })}{ico(House, 92, 276, 40, INK2, 2)}{ico(ImageIcon, 150, 276, 40, INK2, 2)}{ico(User, 208, 276, 40, INK2, 2)}</>)),
    good('Em Fotos', phone(<>{list(6, (i) => r(74 + (i % 2) * 80, 40 + Math.floor(i / 2) * 66, 72, 58, { r: 6, f: LINE }))}{p('M54 246h192', { c: LINE })}{r(122, 252, 56, 48, { r: 12, f: SEL })}{ico(House, 92, 276, 40, INK2, 2)}{ico(ImageIcon, 150, 276, 40, ACC, 2.6)}{ico(User, 208, 276, 40, INK2, 2)}</>))),
  'Menu que muda de lugar': duo('Menu embaixo na primeira tela e em cima na segunda, com o dedo no lugar antigo',
    side('Tela 1', phone(<>{lines(76, 50, 146, 7)}{r(54, 250, 192, 50, { r: 0, f: SEL })}{list(3, (i) => o(92 + i * 58, 275, 13, { f: ACC }))}{hand(150, 276, 1.2)}</>)),
    bad('Tela 2', phone(<>{r(54, 30, 192, 50, { r: 0, f: SEL })}{list(3, (i) => o(92 + i * 58, 55, 13, { f: ACC }))}{lines(76, 104, 146, 7)}{hand(150, 276, 1.2)}{cross(110, 270, 1.3)}</>)),
  ),
  'Ícone que só o autor entende': duo('Barra com um losango, um círculo e uma onda sem sentido, e barra com casa, lupa e pessoa',
    bad('O que é isto?', <>{r(30, 100, 240, 90, { r: 14, c: MUTE })}{p('M74 122l22 22-22 22-22-22z', { c: INK, w: 4 })}{o(150, 144, 20, { c: INK, w: 4 })}{p('M204 152q11-26 22-8t22-8', { c: INK, w: 4 })}{t(150, 252, '? ? ?', { s: 40, b: true, c: BAD })}</>),
    good('Todo mundo conhece', <>{r(30, 100, 240, 90, { r: 14, c: MUTE })}{ico(House, 74, 144, 50, INK, 2)}{ico(Search, 150, 144, 50, INK, 2)}{ico(User, 226, 144, 50, INK, 2)}{t(74, 226, 'início', { s: 23 })}{t(150, 226, 'busca', { s: 23 })}{t(226, 226, 'conta', { s: 23 })}</>)),
  'Lista feita no computador': solo('Lista de músicas montada no computador aparece igual no celular', <>
    {r(20, 40, 330, 210, { r: 10, c: INK2, w: 5 })}{p('M156 252h58v30h-58zM120 288h130', { c: INK2, w: 5 })}{t(44, 86, 'Para caminhar', { a: 'start', b: true, s: 26 })}{['Samba 1', 'Rock 2', 'Forró 3'].map((x, i) => <g key={x}>{ico(Music, 60, 122 + i * 42, 28, ACC, 2.2)}{t(86, 130 + i * 42, x, { a: 'start', s: 24 })}</g>)}
    {arrow(370, 150, 416, 150, ACC, 4)}
    {r(436, 10, 160, 306, { r: 22, c: INK2, w: 5 })}{t(516, 60, 'Para', { b: true, s: 25 })}{t(516, 88, 'caminhar', { b: true, s: 25 })}{['Samba 1', 'Rock 2', 'Forró 3'].map((x, i) => <g key={x}>{t(460, 134 + i * 40, x, { a: 'start', s: 24 })}</g>)}{o(516, 270, 26, { f: ACC })}{p('M509 257l20 13-20 13z', { f: ON })}
  </>),

  'CEP que preenche a rua': solo('A pessoa digita o CEP e os campos rua, bairro e cidade aparecem preenchidos', <>
    {r(20, 100, 220, 120, { r: 14, c: ACC, w: 3 })}{field(40, 152, 180, 'CEP', '01001-000', { on: true })}
    {arrow(256, 160, 306, 160, ACC, 4)}
    {[['Rua', 'Praça da Sé'], ['Bairro', 'Sé'], ['Cidade', 'São Paulo']].map(([a, b], i) => <g key={a}>{field(330, 50 + i * 88, 220, a, b)}{tick(582, 72 + i * 88, 1.2)}</g>)}
  </>),
  'Teclado certo para o campo': duo('Campo de telefone abre teclado de letras e, no outro, abre teclado de números grandes',
    bad('Teclado de letras', phone(<>{field(76, 70, 148, 'Telefone')}{list(24, (i) => r(62 + (i % 8) * 22, 168 + Math.floor(i / 8) * 42, 19, 34, { r: 4, c: STRONG }))}</>)),
    good('Teclado de números', phone(<>{field(76, 70, 148, 'Telefone', '', { on: true })}{list(9, (i) => <>{r(68 + (i % 3) * 56, 142 + Math.floor(i / 3) * 52, 50, 46, { r: 6, c: STRONG })}{t(93 + (i % 3) * 56, 174 + Math.floor(i / 3) * 52, String(i + 1), { b: true, s: 25 })}</>)}</>))),
  'Alarme em dois toques': solo('Primeiro toque escolhe sete horas, segundo toque salva, e o alarme está pronto', <>
    {phone(<>{t(150, 76, 'Alarme', { s: 25, c: INK2 })}{t(150, 156, '7:00', { b: true, s: 58, c: ACC })}{hand(196, 160, 1.3)}{t(150, 300, 'toque 1', { s: 24, b: true })}</>, -50)}
    {phone(<>{t(150, 76, 'Alarme', { s: 25, c: INK2 })}{t(150, 136, '7:00', { b: true, s: 46 })}{btn(76, 186, 148, 'Salvar')}{hand(196, 224, 1.3)}{t(150, 300, 'toque 2', { s: 24, b: true })}</>, 160)}
    {ico(AlarmClock, 520, 140, 110, OK)}{t(520, 236, 'pronto', { b: true, s: 28, c: OK })}
  </>),
  'Cadastro de doze campos': duo('Celular com doze campos apertados e celular com quatro campos e um botão',
    bad('Doze campos', phone(<>{list(12, (i) => r(72 + (i % 2) * 82, 34 + Math.floor(i / 2) * 44, 74, 30, { r: 5, c: BAD }))}</>)),
    good('Quatro agora', phone(<>{list(4, (i) => r(76, 44 + i * 48, 148, 36, { r: 6, c: STRONG }))}{btn(76, 246, 148, 'Entrar')}</>))),

  'Botão mudo': duo('Botão tocado três vezes sem nenhum aviso, e botão que mostra Enviando',
    bad('Três toques, duas compras', phone(<>{t(150, 96, 'Total: R$ 80', { s: 25 })}{btn(76, 140, 148, 'Comprar')}{hand(118, 176, 1.1)}{hand(158, 184, 1.1)}{hand(198, 176, 1.1)}{t(150, 274, '2 compras', { b: true, s: 27, c: BAD })}</>)),
    good('Um toque só', phone(<>{t(150, 96, 'Total: R$ 80', { s: 25 })}{r(76, 140, 148, 48, { f: SEL, c: ACC })}{ico(Loader, 98, 164, 28, ACC, 2.6)}{t(166, 172, 'Enviando', { s: 21, c: ACC, b: true })}{t(150, 274, '1 compra', { b: true, s: 27, c: OK })}</>))),
  'Mapa aos pedaços': solo('Três momentos do mapa: primeiro o quadro do centro, depois metade, depois o mapa inteiro', <>
    {[1, 5, 9].map((n, k) => <g key={n} transform={`translate(${20 + k * 200} 60)`}>{[4, 1, 3, 5, 7, 0, 2, 6, 8].map((cell, i) => <g key={cell}>{r((cell % 3) * 58, Math.floor(cell / 3) * 58, 54, 54, { r: 4, f: i < n ? '#86c99a' : LINE })}</g>)}{t(86, 216, ['centro', 'quase', 'inteiro'][k], { s: 26, b: true })}</g>)}
  </>),
  'Tudo de uma vez': solo('Linha do tempo: uma espera longa no começo e depois três filtros instantâneos', <>
    {bar(30, 90, 250, 1, MUTE, 44)}{t(155, 120, 'carregando tudo', { b: true, s: 24, c: BG })}{t(155, 176, 'espera uma vez', { s: 25, c: INK2 })}
    {['Azul', 'Até R$ 50', 'Com frete'].map((x, i) => <g key={x}>{r(310, 40 + i * 76, 190, 56, { r: 28, c: OK, w: 3 })}{t(405, 77 + i * 76, x, { s: 25, b: true })}{tick(538, 68 + i * 76, 1.5)}</g>)}{t(430, 300, 'depois, na hora', { s: 25, c: OK, b: true })}
  </>),
  'Aviso que ninguém ouviu': duo('Aviso de três resultados aparece na tela e o leitor fica mudo; no outro, o leitor fala o aviso',
    bad('Só na tela', <>{r(40, 20, 220, 130, { r: 10, c: MUTE })}{r(56, 36, 188, 40, { c: STRONG })}{t(150, 122, '3 resultados', { b: true, s: 27 })}{ico(VolumeX, 150, 222, 80, BAD, 2)}{t(150, 304, 'o leitor não conta', { s: 24, c: BAD, b: true })}</>),
    good('Avisa também', <>{r(40, 20, 220, 130, { r: 10, c: MUTE })}{r(56, 36, 188, 40, { c: STRONG })}{t(150, 122, '3 resultados', { b: true, s: 27 })}{say(40, 178, 220, ['"3 resultados"'], 90, { c: OK, s: 26 })}{ico(Volume2, 76, 272, 50, INK2, 2)}</>)),

  'Filtro de preço': solo('Controle deslizante de preço vai de cem para cinquenta reais e a lista passa de seis para três produtos', <>
    {[[100, 6], [50, 3]].map(([v, n], k) => <g key={v} transform={`translate(${20 + k * 316} 0)`}>{t(132, 50, `até R$ ${v}`, { b: true, s: 28 })}{bar(10, 72, 244, v === 100 ? 0.95 : 0.5, ACC, 12)}{o(v === 100 ? 242 : 132, 78, 17, { f: BG, c: ACC, w: 5 })}{k === 1 && hand(136, 86, 1.2)}{list(6, (i) => i < n ? r(10 + (i % 3) * 84, 130 + Math.floor(i / 3) * 84, 76, 74, { f: '#93c5fd' }) : r(10 + (i % 3) * 84, 130 + Math.floor(i / 3) * 84, 76, 74, { f: 'none', c: LINE, d: '6 6' }))}</g>)}
    {arrow(286, 170, 326, 170, ACC, 4)}
  </>),
  'Peça que se arrasta': duo('Caixa lisa sem nenhuma pista, e caixa com pontinhos de pegar e um espaço escrito solte aqui',
    bad('Nenhuma pista', win(<>{r(26, 70, 116, 60, { f: SEL, c: ACC })}{t(84, 108, 'Etapa', { b: true, s: 24 })}{r(150, 150, 122, 130, { f: LINE })}</>)),
    good('Convida', win(<>{r(26, 70, 122, 60, { f: SEL, c: ACC })}{list(6, (i) => o(42 + (i % 2) * 11, 86 + Math.floor(i / 2) * 14, 3.5, { f: ACC }))}{t(102, 108, 'Etapa', { b: true, s: 24 })}{r(150, 160, 122, 120, { f: 'none', c: ACC, d: '9 8', w: 3 })}{t(211, 212, 'solte', { s: 24, c: ACC, b: true })}{t(211, 242, 'aqui', { s: 24, c: ACC, b: true })}{hand(98, 128, 1.3)}{arrow(134, 176, 146, 192, ACC, 4)}</>))),
  'Mapa que rouba a rolagem': duo('A roda do mouse aproxima o mapa e a página fica parada; no outro, a página desce normalmente',
    bad('O mapa aproxima', win(<>{lines(28, 60, 220, 2)}{r(28, 100, 244, 130, { r: 4, f: '#86c99a' })}{p('M28 170h244M160 100v130', { c: '#fff', w: 26 })}{lines(28, 250, 220, 3)}{ico(Mouse, 88, 196, 64, INK, 2)}{t(216, 148, 'zoom', { b: true, s: 27, c: '#18181b' })}</>)),
    good('A página desce', win(<>{r(28, 54, 244, 96, { r: 4, f: '#86c99a' })}{p('M28 108h244M160 54v96', { c: '#fff', w: 10 })}{lines(28, 172, 220, 7)}{ico(Mouse, 88, 200, 64, INK, 2)}{arrow(236, 280, 236, 190, OK, 5)}</>))),
  'Duas barras de rolagem': duo('Página com duas barras de rolagem lado a lado e lista cortada, e a mesma página com a lista inteira e uma barra só',
    bad('A de dentro se perde', win(<>{r(28, 64, 214, 130, { r: 4, c: STRONG })}{t(44, 100, 'Voo 7h', { a: 'start', s: 24 })}{t(44, 138, 'Voo 9h', { a: 'start', s: 24 })}{t(44, 176, 'Voo 11h', { a: 'start', s: 24 })}{r(230, 68, 8, 44, { r: 4, f: BAD })}{r(272, 60, 14, 130, { r: 7, f: MUTE })}{t(136, 236, 'e os outros 20?', { s: 24, b: true, c: BAD })}</>)),
    good('Uma só', win(<>{list(6, (i) => <>{t(44, 90 + i * 40, `Voo ${7 + i * 2}h`, { a: 'start', s: 24 })}{p(`M30 ${102 + i * 40}h220`, { c: LINE, w: 2 })}</>)}{r(272, 60, 14, 90, { r: 7, f: MUTE })}</>))),

  'Linha de cópia do e-mail': solo('A linha Cc aparece na mensagem em que foi pedida e some na mensagem seguinte', <>
    {[1, 0].map((on, k) => <g key={k} transform={`translate(${14 + k * 316} 0)`}>{r(0, 40, 276, 230, { r: 12, c: MUTE })}{t(20, 82, 'Para: Ana', { a: 'start', s: 25 })}{p('M0 100h276', { c: LINE, w: 2 })}{on ? <>{r(8, 106, 260, 42, { f: SEL })}{t(20, 136, 'Cc: Beto', { a: 'start', s: 25, b: true, c: ACC })}{lines(20, 172, 220, 4)}</> : lines(20, 126, 220, 6)}{t(138, 306, on ? 'esta mensagem' : 'a próxima', { b: true, s: 25 })}</g>)}{arrow(296, 156, 324, 156, ACC, 4)}
  </>),
  'Filtro da loja': solo('O filtro azul vale na sessão de hoje e a loja abre sem filtro amanhã', <>
    {[1, 0].map((on, k) => <g key={k} transform={`translate(${14 + k * 316} 0)`}>{r(0, 40, 276, 230, { r: 12, c: MUTE })}{on ? <>{r(20, 58, 112, 40, { r: 20, f: SEL, c: ACC })}{t(76, 86, 'Azul', { b: true, s: 24, c: ACC })}</> : t(20, 86, 'Todas as cores', { a: 'start', s: 24, c: INK2 })}{list(3, (i) => ico(Shirt, 52 + i * 86, 180, 78, on ? '#3b82f6' : ['#3b82f6', '#dc2626', '#16a34a'][i], 2))}{t(138, 306, on ? 'hoje' : 'amanhã', { b: true, s: 25 })}</g>)}{arrow(296, 156, 324, 156, ACC, 4)}
  </>),
  'Ordem da caixa de entrada': solo('A lista em ordem alfabética continua igual depois de desligar o computador', <>
    {[0, 1].map((k) => <g key={k} transform={`translate(${14 + k * 370} 0)`}>{r(0, 40, 222, 230, { r: 12, c: MUTE })}{t(20, 78, 'De: A a Z', { a: 'start', b: true, s: 24, c: ACC })}{['Ana', 'Beto', 'Caio', 'Duda'].map((x, i) => <g key={x}>{p(`M0 ${94 + i * 44}h222`, { c: LINE, w: 2 })}{t(20, 126 + i * 44, x, { a: 'start', s: 25 })}</g>)}{t(111, 306, k ? 'terça' : 'segunda', { b: true, s: 25 })}</g>)}{ico(Power, 310, 140, 70, INK2, 2)}{t(310, 206, 'desligou', { s: 23, c: INK2 })}
  </>),
  'Sempre pela mesma porta': solo('Ontem a pessoa parou nos contatos; hoje o e-mail abre na caixa de entrada', <>
    {r(14, 60, 250, 180, { r: 12, c: MUTE })}{ico(Users, 139, 134, 78, INK2)}{t(139, 212, 'Contatos', { b: true, s: 26 })}{t(139, 290, 'parou aqui ontem', { s: 24, c: INK2 })}
    {ico(Power, 310, 150, 52, INK2, 2)}
    {r(356, 60, 250, 180, { r: 12, c: ACC, w: 4 })}{ico(Inbox, 481, 134, 84, ACC)}{t(481, 212, 'Entrada', { b: true, s: 26 })}{t(481, 290, 'abre aqui hoje', { s: 24, b: true })}
  </>),
} satisfies Drawings
