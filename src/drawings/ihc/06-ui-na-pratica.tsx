import { ClipboardList, Eye, EyeOff, Footprints, Heart, House, Laptop, MousePointerClick, NotebookPen, Search, ShoppingBag, Truck, User, WifiOff, Wrench } from 'lucide-react'
import { ACC, AMBER, arrow, BAD, bad, BG, btn, cross, duo, field, good, hand, ico, INK, INK2, LINE, lines, list, MUTE, o, OK, OKBG, ON, p, PANEL, person, phone, r, say, seal, SEL, side, solo, STRONG, t, tick, win, type Drawings } from '../kit'

const photo = (x: number, y: number, w: number, h: number, size = 48) => <g>{r(x, y, w, h, { f: SEL })}{ico(ShoppingBag, x + w / 2, y + h / 2, size, ACC)}</g>
/** Medida entre duas alturas, com o número ao lado. */
const gap = (x: number, y1: number, y2: number, text: string, c = BAD) => <g>{p(`M${x - 8} ${y1}h16M${x} ${y1}V${y2}M${x - 8} ${y2}h16`, { c, w: 3 })}{t(x + 14, (y1 + y2) / 2 + 8, text, { a: 'start', b: true, s: 23, c })}</g>

export default {
  // Semana 1
  'Cardápio em três níveis': duo('Cardápio com tudo do mesmo tamanho e cardápio com o prato grande, o preço em destaque e a descrição pequena',
    bad('Tudo igual', <>{r(14, 14, 272, 300, { r: 12, c: MUTE })}{['Risoto de limão', 'arroz e queijo', 'R$ 42', 'Nhoque da casa', 'batata e molho', 'R$ 38'].map((x, i) => <g key={x}>{t(34, 58 + i * 44, x, { a: 'start', s: 24 })}</g>)}</>),
    good('Prato, preço, detalhe', <>{r(14, 14, 272, 300, { r: 12, c: MUTE })}{[['Risoto', '42', 'arroz e queijo'], ['Nhoque', '38', 'batata e molho']].map(([a, b, c], i) => <g key={a}>{t(34, 78 + i * 140, a, { a: 'start', s: 40, b: true })}{t(266, 78 + i * 140, b, { a: 'end', s: 32, b: true, c: ACC })}{t(34, 112 + i * 140, c, { a: 'start', s: 22, c: INK2 })}</g>)}</>)),
  'Loja com dez botões': duo('Loja cheia de banners e botões coloridos e loja com uma foto e um botão só',
    bad('Tudo grita', win(<>{list(3, (i) => <>{r(20 + i * 88, 54, 80, 60, { f: [BAD, AMBER, OK][i] })}{t(60 + i * 88, 93, '%', { b: true, s: 30, c: BG })}</>)}{list(9, (i) => btn(20 + (i % 3) * 88, 128 + Math.floor(i / 3) * 62, 80, 'Vá!', { h: 50, f: [ACC, BAD, OK, AMBER, ACC][i % 5], c: BG }))}</>)),
    good('Um convite', win(<>{photo(40, 60, 220, 120, 70)}{t(150, 218, 'Bolsa azul', { b: true, s: 28 })}{btn(60, 240, 180, 'Comprar')}</>))),
  'Título 20 e texto 16': duo('Título e texto com tamanhos quase iguais e título bem maior que o texto',
    bad('20 e 16: parece engano', <>{t(20, 90, 'Entrega hoje', { a: 'start', s: 30 })}{['Peça até o meio-dia', 'e receba em casa.'].map((x, i) => <g key={x}>{t(20, 140 + i * 36, x, { a: 'start', s: 25 })}</g>)}</>),
    good('36 e 14: dá para ver', <>{t(20, 100, 'Entrega hoje', { a: 'start', s: 46, b: true })}{['Peça até o meio-dia', 'e receba em casa.'].map((x, i) => <g key={x}>{t(20, 146 + i * 32, x, { a: 'start', s: 21, c: INK2 })}</g>)}</>)),
  'O teste do olho apertado': duo('Tela vista com os olhos apertados: em uma tudo vira o mesmo borrão cinza, na outra sobra o botão',
    bad('Nada sobra', <>{r(14, 14, 272, 230, { r: 12, c: MUTE })}{list(5, (i) => r(40, 40 + i * 40, 220, 24, { r: 12, f: STRONG }))}{ico(EyeOff, 150, 286, 56, BAD)}</>),
    good('O botão sobra', <>{r(14, 14, 272, 230, { r: 12, c: MUTE })}{r(40, 38, 190, 40, { r: 18, f: INK2 })}{r(40, 94, 220, 16, { r: 8, f: LINE })}{r(40, 122, 180, 16, { r: 8, f: LINE })}{r(40, 170, 160, 50, { r: 22, f: ACC })}{ico(Eye, 150, 286, 56, OK)}</>)),

  'Comprar maior que Voltar': duo('Botões Voltar e Comprar do mesmo tamanho, e botão Comprar largo com Voltar pequeno',
    bad('Qual é o principal?', phone(<>{photo(82, 46, 136, 110, 60)}{btn(74, 184, 152, 'Voltar', { h: 50 })}{btn(74, 244, 152, 'Comprar', { h: 50 })}</>)),
    good('O maior chama', phone(<>{photo(82, 46, 136, 110, 60)}{btn(70, 180, 160, 'Comprar', { h: 66, s: 27 })}{t(150, 284, 'Voltar', { c: INK2 })}</>))),
  'Negrito só no preço': duo('Etiqueta toda em negrito e etiqueta com negrito só no preço',
    bad('Tudo em negrito', <>{r(20, 50, 260, 220, { r: 14, c: MUTE })}{['Tênis azul', 'número 40', 'R$ 199', 'frete grátis'].map((x, i) => <g key={x}>{t(44, 102 + i * 46, x, { a: 'start', s: 28, b: true })}</g>)}</>),
    good('Só o preço', <>{r(20, 50, 260, 220, { r: 14, c: MUTE })}{['Tênis azul', 'número 40', 'R$ 199', 'frete grátis'].map((x, i) => <g key={x}>{t(44, 102 + i * 46, x, { a: 'start', s: 28, b: i === 2, c: i === 2 ? INK : INK2 })}</g>)}</>)),
  'Um botão laranja no site azul': duo('Site azul com botão azul e o mesmo site com botão laranja',
    bad('Some no azul', win(<>{r(20, 58, 260, 246, { f: '#1e40af' })}{t(150, 126, 'Curso de violão', { b: true, s: 27, c: '#fff' })}{btn(60, 190, 180, 'Assinar', { h: 60, f: '#1d4ed8', c: '#fff', s: 26 })}</>)),
    good('Salta do azul', win(<>{r(20, 58, 260, 246, { f: '#1e40af' })}{t(150, 126, 'Curso de violão', { b: true, s: 27, c: '#fff' })}{btn(60, 190, 180, 'Assinar', { h: 60, f: '#fb923c', c: '#18181b', s: 26 })}</>))),
  'Espaço em volta do botão': duo('Botão apertado entre textos e o mesmo botão com espaço vazio em volta',
    bad('Apertado', <>{r(14, 14, 272, 300, { r: 12, c: MUTE })}{lines(40, 50, 220, 4, 20)}{btn(60, 132, 180, 'Doar', { h: 54, s: 26 })}{lines(40, 196, 220, 5, 20)}</>),
    good('Com respiro', <>{r(14, 14, 272, 300, { r: 12, c: MUTE })}{lines(40, 46, 220, 2, 20)}{btn(60, 134, 180, 'Doar', { h: 54, s: 26 })}{lines(40, 258, 220, 2, 20)}</>)),

  '17 vira 16': solo('Régua com as medidas 4, 8, 12, 16, 20, 24 e 32; o 17 é puxado para o 16', <>
    {p('M40 200H590', { c: INK, w: 4 })}{[4, 8, 12, 16, 20, 24, 32].map((n) => <g key={n}>{p(`M${n * 17 + 20} 180v40`, { c: n === 16 ? OK : INK, w: 4 })}{t(n * 17 + 20, 256, n, { b: true, s: 28, c: n === 16 ? OK : INK })}</g>)}
    {o(309, 120, 34, { f: BAD })}{t(309, 131, '17', { b: true, s: 30, c: BG })}{arrow(300, 158, 293, 178, BAD, 4)}{t(310, 50, 'fora da lista: use o vizinho', { s: 27 })}{t(310, 306, 'a escala de 4', { s: 25, c: INK2 })}
  </>),
  'Login com 15, cadastro com 20': duo('Tela de login com 15 entre os campos e tela de cadastro com 20',
    bad('Login', <>{field(20, 60, 170, 'E-mail')}{field(20, 146, 170, 'Senha')}{gap(220, 104, 144, '15')}{btn(20, 232, 170, 'Entrar')}</>),
    bad('Cadastro', <>{field(20, 60, 170, 'E-mail')}{field(20, 166, 170, 'Senha')}{gap(220, 104, 164, '20')}{btn(20, 252, 170, 'Criar')}</>)),
  'Rótulo perto do campo certo': duo('Rótulo no meio do caminho entre dois campos e rótulo colado ao campo dele',
    bad('De quem é a Senha?', <>{t(24, 42, 'E-mail', { a: 'start', s: 25 })}{r(24, 74, 200, 46, { c: STRONG })}{t(24, 170, 'Senha', { a: 'start', s: 25 })}{r(24, 202, 200, 46, { c: STRONG })}{gap(244, 122, 150, '24')}{gap(244, 176, 200, '24')}</>),
    good('8 dentro, 24 fora', <>{t(24, 42, 'E-mail', { a: 'start', s: 25 })}{r(24, 54, 200, 46, { c: STRONG })}{t(24, 176, 'Senha', { a: 'start', s: 25 })}{r(24, 188, 200, 46, { c: STRONG })}{gap(244, 102, 154, '24', OK)}{gap(244, 176, 187, '8', OK)}</>)),
  'Cartões a 24, seções a 40': solo('Duas seções com três cartões cada; 24 entre os cartões e 40 entre as seções', <>
    {[0, 1].map((s) => <g key={s}>{list(3, (i) => <>{r(20 + i * 136, 24 + s * 158, 112, 112, { f: s ? OKBG : SEL, c: s ? OK : ACC })}{lines(36 + i * 136, 96 + s * 158, 78, 2, 16, s ? OK : ACC)}</>)}</g>)}
    {p('M134 70h20M270 70h20', { c: INK, w: 4 })}{gap(450, 138, 180, '40', INK)}{t(450, 78, '24', { a: 'start', b: true, s: 23 })}{t(486, 78, 'no grupo', { a: 'start', s: 23, c: INK2 })}{t(450, 208, 'entre grupos', { a: 'start', s: 23, c: INK2 })}
  </>),

  // Semana 2
  'Nove tamanhos numa tela': duo('Tela com letras de muitos tamanhos parecidos e tela com três tamanhos',
    bad('Sem combinado', <>{r(14, 14, 272, 300, { r: 12, c: MUTE })}{[27, 24, 31, 22, 28, 23, 26].map((s, i) => <g key={i}>{t(36, 56 + i * 40, 'Texto ' + s, { a: 'start', s })}</g>)}</>),
    good('Três e só', <>{r(14, 14, 272, 300, { r: 12, c: MUTE })}{t(36, 74, 'Título', { a: 'start', s: 44, b: true })}{['Texto da página', 'com a mesma letra', 'do começo ao fim'].map((x, i) => <g key={x}>{t(36, 126 + i * 36, x, { a: 'start', s: 26 })}</g>)}{t(36, 270, 'legenda pequena', { a: 'start', s: 21, c: INK2 })}</>)),
  'Cada estilo com um uso': solo('Quatro estilos com nome e uso: título 32, subtítulo 24, texto 16 e legenda 14', <>
    {([['Título', 46, true, '32', 'um por tela'], ['Subtítulo', 34, true, '24', 'um por parte'], ['Texto', 27, false, '16', 'o que se lê'], ['Legenda', 22, false, '14', 'data e nota']] as const).map(([a, s, b, n, u], i) => <g key={a}>{t(30, 62 + i * 74, a, { a: 'start', s, b, c: i === 3 ? INK2 : INK })}{t(330, 62 + i * 74, n, { s: 27, b: true, c: ACC })}{t(400, 62 + i * 74, u, { a: 'start', s: 25, c: INK2 })}{i < 3 && p(`M30 ${86 + i * 74}H590`, { c: LINE, w: 2 })}</g>)}
  </>),
  'Multiplicar por 1,5': solo('Letras que crescem multiplicando por 1,5: 40, 60 e 90', <>
    {([[90, 40], [250, 60], [470, 90]] as const).map(([x, s]) => <g key={s}>{t(x, 200, 'Aa', { s: s * 1.6, b: true })}{t(x, 256, s, { s: 30, b: true, c: ACC })}</g>)}
    {arrow(136, 60, 206, 60, INK2)}{t(171, 44, '× 1,5', { s: 25 })}{arrow(310, 60, 390, 60, INK2)}{t(350, 44, '× 1,5', { s: 25 })}{t(310, 312, 'num site, o último já é grande demais', { s: 25, c: INK2 })}
  </>),
  'Título que encolhe no celular': duo('Título grande cortando a tela do celular e título menor que cabe em duas linhas',
    bad('Não cabe', phone(<>{['Receitas', 'para o', 'domingo'].map((x, i) => <g key={x}>{t(70, 82 + i * 56, x, { a: 'start', s: 43, b: true })}</g>)}{lines(72, 226, 150, 2)}</>)),
    good('Encolheu', phone(<>{['Receitas para', 'o domingo'].map((x, i) => <g key={x}>{t(72, 70 + i * 32, x, { a: 'start', s: 25, b: true })}</g>)}{lines(72, 132, 150, 9)}</>))),

  'Linha de 140 letras': solo('Texto que ocupa a janela inteira; o olho se perde ao voltar para a linha de baixo', win(<>
    {list(8, (i) => r(26, 66 + i * 28, 560 - (i % 3) * 14, 9, { r: 4, f: STRONG }))}{p('M586 98L30 126', { c: BAD, d: '9 8', w: 4 })}{p('M586 98L30 154', { c: BAD, d: '9 8', w: 4 })}{o(310, 126, 28, { f: BAD })}{t(310, 137, '?', { b: true, s: 32, c: BG })}{t(310, 306, 'qual é a linha de baixo?', { s: 26, b: true, c: BAD })}
  </>, 10, 10, 600, 310)),
  'Contar uma linha': solo('Uma linha de texto com uma régua: 45 é o mínimo, 75 é o máximo, e a linha tem 58 letras', <>
    {t(310, 70, 'A receita do bolo de cenoura leva só três ovos', { s: 26 })}{p('M40 110H580', { c: INK, w: 4 })}{r(290, 98, 190, 24, { r: 6, f: OK })}{([[290, '45'], [480, '75']] as const).map(([x, n]) => <g key={n}>{p(`M${x} 90v40`, { c: OK, w: 4 })}{t(x, 162, n, { b: true, s: 30, c: OK })}</g>)}
    {t(385, 162, 'boa', { s: 25, c: OK })}{t(150, 162, 'curta', { s: 25, c: INK2 })}{t(545, 162, 'longa', { s: 25, c: BAD })}{arrow(296, 78, 296, 96, ACC, 4)}{t(310, 252, 'esta linha tem 46 letras', { b: true, s: 27, c: ACC })}{t(310, 292, 'conte com os espaços', { s: 24, c: INK2 })}
  </>),
  'Palavra sozinha no título': duo('Título com uma palavra sozinha na segunda linha e título dividido em duas linhas parecidas',
    bad('Sobrou uma', <>{t(16, 130, 'Como fazer pão em', { a: 'start', s: 32, b: true })}{t(16, 172, 'casa', { a: 'start', s: 32, b: true, c: BAD })}{r(94, 146, 190, 34, { r: 6, c: BAD, d: '6 6' })}</>),
    good('Dividido', <>{t(16, 130, 'Como fazer', { a: 'start', s: 32, b: true })}{t(16, 172, 'pão em casa', { a: 'start', s: 32, b: true })}</>)),
  'max-width: 65ch': duo('Artigo que ocupa a janela toda e o mesmo artigo numa coluna no meio',
    bad('Sem limite', win(<>{lines(18, 66, 264, 13)}</>)),
    good('Com 65ch', win(<>{r(74, 52, 152, 264, { r: 0, f: SEL })}{lines(84, 66, 132, 13)}</>))),

  'Letras que se batem': duo('Duas linhas coladas, em que o g toca o l de baixo, e as mesmas linhas com espaço',
    bad('Altura 1', <>{t(150, 140, 'agora pego', { s: 52, b: true })}{t(150, 180, 'dúvida lida', { s: 52, b: true })}{o(80, 150, 26, { c: BAD, w: 4 })}</>),
    good('Altura 1,4', <>{t(150, 130, 'agora pego', { s: 52, b: true })}{t(150, 206, 'dúvida lida', { s: 52, b: true })}</>)),
  'Linha larga, altura maior': solo('Coluna estreita com linhas próximas e coluna larga com linhas mais afastadas', <>
    {r(14, 30, 170, 210, { c: MUTE })}{lines(30, 52, 138, 10, 18)}{t(99, 282, 'estreita: 1,4', { s: 25 })}{r(214, 30, 392, 210, { c: MUTE })}{list(7, (i) => r(232, 52 + i * 26, 356 - (i % 3) * 20, 8, { r: 4, f: STRONG }))}{t(410, 282, 'larga: 1,6', { s: 25 })}
  </>),
  'O x mais alto': solo('Duas letras x do mesmo tamanho de fonte; na segunda, o x é mais alto', <>
    {p('M30 210H590', { c: MUTE, w: 2 })}{t(120, 210, 'h', { s: 170 })}{t(196, 210, 'x', { s: 120 })}{t(424, 210, 'h', { s: 170 })}{t(506, 210, 'x', { s: 185 })}
    {p('M160 148h100', { c: BAD, w: 4 })}{p('M462 114h100', { c: OK, w: 4 })}{t(150, 266, 'x baixo', { s: 27, c: BAD, b: true })}{t(450, 266, 'x alto', { s: 27, c: OK, b: true })}{t(310, 312, 'as duas com o mesmo font-size', { s: 25, c: INK2 })}
  </>),
  'Fonte de código': duo('Três linhas em fonte comum, com os números desalinhados, e em fonte de largura fixa, com os números alinhados',
    side('Cada letra, uma largura', <>{['iiii 10', 'mmmm 20', 'lili 30'].map((x, i) => <g key={x}>{t(24, 110 + i * 62, x, { a: 'start', s: 42 })}</g>)}</>),
    side('Largura fixa', <>{['iiii 10', 'mmmm 20', 'lili 30'].map((x, i) => <text key={x} x={24} y={110 + i * 62} fontSize={42} fill={INK} style={{ fontFamily: 'Consolas, Menlo, monospace' }}>{x}</text>)}{p('M136 62v200', { c: OK, d: '6 6' })}</>)),

  // Semana 3
  'Loja branca, preta e laranja': solo('Faixas de cor: 60 por cento branco, 30 por cento preto e 10 por cento laranja, ao lado de uma loja com essas cores', <>
    {r(20, 40, 210, 44, { r: 6, f: '#fff', c: MUTE })}{r(20, 98, 105, 44, { r: 6, f: '#27272a', c: MUTE })}{r(20, 156, 36, 44, { r: 6, f: '#ea580c' })}{t(244, 71, '60 base', { a: 'start', s: 25 })}{t(140, 129, '30 apoio', { a: 'start', s: 25 })}{t(70, 187, '10 destaque', { a: 'start', s: 25 })}
    {r(360, 20, 240, 290, { r: 12, f: '#fff', c: MUTE })}{r(360, 20, 240, 52, { r: 12, f: '#27272a' })}{t(480, 54, 'Loja', { b: true, s: 25, c: '#fff' })}{ico(ShoppingBag, 480, 136, 90, '#27272a')}{t(480, 222, 'R$ 80', { b: true, s: 28, c: '#27272a' })}{btn(390, 242, 180, 'Comprar', { f: '#ea580c', c: '#fff' })}{t(20, 270, 'a cor forte fica', { a: 'start', s: 25, c: INK2 })}{t(20, 300, 'só no botão', { a: 'start', s: 25, c: INK2 })}
  </>),
  'Cinco cores de destaque': duo('Painel com quatro cartões de cores fortes e painel com cartões neutros e um botão azul',
    bad('Todas disputam', win(<>{['#e11d48', '#ca8a04', '#16a34a', '#9333ea'].map((c, i) => <g key={c}>{r(24 + (i % 2) * 128, 58 + Math.floor(i / 2) * 92, 118, 80, { f: c })}{t(83 + (i % 2) * 128, 107 + Math.floor(i / 2) * 92, i + 3, { b: true, s: 32, c: '#fff' })}</g>)}{btn(24, 250, 246, 'Novo pedido', { f: '#0891b2', c: '#fff' })}</>)),
    good('Uma se destaca', win(<>{list(4, (i) => <>{r(24 + (i % 2) * 128, 58 + Math.floor(i / 2) * 92, 118, 80, { f: PANEL, c: LINE })}{t(83 + (i % 2) * 128, 107 + Math.floor(i / 2) * 92, i + 3, { b: true, s: 32 })}</>)}{btn(24, 250, 246, 'Novo pedido')}</>))),
  'Ícone sem cor': duo('Menu com cada ícone de uma cor e menu com ícones cinza e só a aba aberta em azul',
    bad('Cor sem motivo', <>{([[House, 'Início', '#e11d48'], [Search, 'Busca', '#16a34a'], [Heart, 'Salvos', '#9333ea'], [User, 'Conta', '#ca8a04']] as const).map(([I, x, c], i) => <g key={x}>{ico(I, 66, 62 + i * 68, 42, c, 2)}{t(110, 71 + i * 68, x, { a: 'start', s: 27 })}</g>)}</>),
    good('Cor diz onde estou', <>{r(30, 98, 240, 60, { r: 12, f: SEL })}{([[House, 'Início'], [Search, 'Busca'], [Heart, 'Salvos'], [User, 'Conta']] as const).map(([I, x], i) => <g key={x}>{ico(I, 66, 62 + i * 68, 42, i === 1 ? ACC : INK2, 2)}{t(110, 71 + i * 68, x, { a: 'start', s: 27, b: i === 1, c: i === 1 ? ACC : INK })}</g>)}</>)),
  'Coração vermelho': duo('Coração de curtir na cor verde da marca e coração de curtir em vermelho',
    bad('Verde da marca', <>{ico(Heart, 150, 130, 130, '#16a34a', 2)}{t(150, 262, 'curtir?', { s: 28, b: true, c: BAD })}</>),
    good('Vermelho, como todos', <>{ico(Heart, 150, 130, 130, '#e11d48', 2)}{t(150, 262, 'curtir', { s: 28, b: true, c: OK })}</>)),

  'Cinza com uma gota da marca': solo('Roxo da marca mais cinza neutro dá um cinza levemente roxo para o fundo', <>
    {o(100, 130, 66, { f: '#7c3aed' })}{t(100, 236, 'marca', { s: 26 })}{t(195, 146, '+', { b: true, s: 48 })}{o(290, 130, 66, { f: '#e4e4e7', c: MUTE })}{t(290, 236, 'cinza', { s: 26 })}{t(385, 146, '=', { b: true, s: 48 })}{r(430, 60, 170, 140, { r: 14, f: '#ece8f6', c: MUTE })}{t(515, 236, 'fundo', { s: 26 })}{t(310, 300, 'uma gota só: o fundo continua quieto', { s: 25, c: INK2 })}
  </>),
  'Detalhe em cinza-escuro': duo('Lista de arquivos toda em preto e a mesma lista com o tamanho do arquivo em cinza',
    bad('Tudo preto', <>{r(10, 40, 280, 236, { r: 12, f: '#fff', c: MUTE })}{[['Contrato', 'PDF, 2 MB'], ['Fotos', 'ZIP, 80 MB']].map(([a, b], i) => <g key={a}>{t(34, 96 + i * 104, a, { a: 'start', s: 29, b: true, c: '#000' })}{t(34, 132 + i * 104, b, { a: 'start', s: 27, b: true, c: '#000' })}</g>)}</>),
    good('Detalhe em cinza', <>{r(10, 40, 280, 236, { r: 12, f: '#fff', c: MUTE })}{[['Contrato', 'PDF, 2 MB'], ['Fotos', 'ZIP, 80 MB']].map(([a, b], i) => <g key={a}>{t(34, 96 + i * 104, a, { a: 'start', s: 29, b: true, c: '#27272a' })}{t(34, 132 + i * 104, b, { a: 'start', s: 25, c: '#5b5b66' })}</g>)}</>)),
  'Borda no lugar do fundo': duo('Caixas coloridas dentro de caixas coloridas e a mesma tela só com uma borda fina',
    bad('Fundo sobre fundo', <>{r(10, 30, 280, 260, { r: 14, f: '#ddd6fe' })}{r(34, 54, 232, 212, { r: 12, f: '#c4b5fd' })}{list(2, (i) => <>{r(56, 76 + i * 90, 188, 74, { f: '#a78bfa' })}{lines(74, 100 + i * 90, 140, 2, 20, '#4c1d95')}</>)}</>),
    good('Só uma borda', <>{list(2, (i) => <>{r(20, 60 + i * 106, 260, 88, { r: 12, c: STRONG })}{lines(44, 90 + i * 106, 190, 2, 22)}</>)}</>)),
  'Modo escuro não é o inverso': duo('Tela clara com as cores invertidas, com foto em negativo, e modo escuro desenhado com cinzas',
    bad('Inverter tudo', <>{r(14, 20, 272, 280, { r: 14, f: '#000', c: MUTE })}{r(40, 44, 220, 110, { f: '#6b3a12' })}{o(210, 78, 18, { f: '#0011aa' })}{p('M40 154l70-60 50 36 40-26 60 50z', { f: '#c44ad0' })}{t(40, 200, 'Praia', { a: 'start', s: 32, b: true, c: '#fff' })}{r(40, 226, 130, 46, { f: '#da9c14' })}</>),
    good('Escolher de novo', <>{r(14, 20, 272, 280, { r: 14, f: '#1c1c1f', c: MUTE })}{r(40, 44, 220, 110, { f: '#7dd3fc' })}{o(210, 78, 18, { f: '#fde047' })}{p('M40 154l70-60 50 36 40-26 60 50z', { f: '#3bb54a' })}{t(40, 200, 'Praia', { a: 'start', s: 32, b: true, c: '#e4e4e7' })}{r(40, 226, 130, 46, { f: '#60a5fa' })}</>)),

  'Confirmar e cancelar para o daltônico': duo('Dois botões que parecem da mesma cor, e os mesmos botões com um xis e um visto',
    bad('Só a cor', <>{r(30, 80, 240, 66, { f: '#8a7a3c' })}{r(30, 170, 240, 66, { f: '#8f7a34' })}{t(150, 286, 'qual é qual?', { b: true, s: 27, c: BAD })}</>),
    good('Cor, ícone e palavra', <>{r(30, 80, 240, 66, { f: '#8a7a3c' })}{tick(66, 113, 1.3, '#fff')}{t(98, 122, 'Confirmar', { a: 'start', b: true, s: 27, c: '#fff' })}{r(30, 170, 240, 66, { f: '#8f7a34' })}{cross(66, 203, 1.2, '#fff')}{t(98, 212, 'Cancelar', { a: 'start', b: true, s: 27, c: '#fff' })}</>)),
  'Gráfico sem rótulo': duo('Gráfico de barras com legenda por cor e gráfico com o nome embaixo de cada barra',
    bad('Só a legenda', <>{[120, 190, 80].map((h, i) => <g key={h}>{r(50 + i * 72, 240 - h, 54, h, { r: 4, f: '#8f7f45' })}</g>)}{p('M36 240H270', { c: MUTE })}{list(3, (i) => r(66 + i * 70, 268, 24, 24, { r: 4, f: '#8f7f45' }))}{t(150, 322, 'legenda por cor', { c: INK2 })}</>),
    good('Nome na barra', <>{[[120, 'Sul'], [190, 'Norte'], [80, 'Leste']].map(([h, x], i) => <g key={x}>{r(50 + i * 72, 240 - Number(h), 54, Number(h), { r: 4, f: '#8f7f45' })}{t(77 + i * 72, 270, x, { s: 24, b: true })}</g>)}{p('M36 240H270', { c: MUTE })}</>)),
  'Título passa, legenda não': solo('O mesmo cinza num título grande, aprovado com 3 para 1, e numa legenda pequena, reprovada', <>
    {r(14, 20, 592, 210, { r: 14, f: '#fff', c: MUTE })}{t(50, 116, 'Feira de livros', { a: 'start', s: 56, b: true, c: '#8a8a8a' })}{t(50, 186, 'sábado, das 9h às 17h', { a: 'start', s: 25, c: '#8a8a8a' })}{seal(556, 96, true)}{seal(556, 178, false)}{t(310, 276, 'mesmo cinza: 3,5 para 1', { b: true, s: 27 })}{t(310, 312, 'grande pede 3, normal pede 4,5', { s: 25, c: INK2 })}
  </>),
  'Vermelho para apagar': duo('Botão Excluir na cor roxa da marca e botão Excluir em vermelho',
    bad('Roxo da marca', <>{r(14, 40, 272, 230, { r: 14, c: MUTE })}{t(150, 90, 'Excluir a conta?', { b: true, s: 27 })}{btn(40, 124, 220, 'Excluir', { h: 54, f: '#7c3aed', c: '#fff' })}{btn(40, 196, 220, 'Cancelar', { h: 54, line: true })}</>),
    good('Vermelho avisa', <>{r(14, 40, 272, 230, { r: 14, c: MUTE })}{t(150, 90, 'Excluir a conta?', { b: true, s: 27 })}{btn(40, 124, 220, 'Excluir', { h: 54, f: '#dc2626', c: '#fff' })}{btn(40, 196, 220, 'Cancelar', { h: 54, line: true })}</>)),

  // Semana 4
  'Comprar, carrinho e favorito': duo('Três botões cheios iguais e os mesmos três com pesos diferentes: cheio, contorno e ícone',
    bad('Três principais', <>{t(150, 50, 'R$ 199', { b: true, s: 34 })}{btn(40, 84, 220, 'Comprar', { h: 56 })}{btn(40, 154, 220, 'Pôr no carrinho', { h: 56 })}{btn(40, 224, 220, 'Favoritar', { h: 56 })}</>),
    good('Um de cada peso', <>{t(150, 50, 'R$ 199', { b: true, s: 34 })}{btn(40, 84, 220, 'Comprar', { h: 56 })}{btn(40, 154, 220, 'Pôr no carrinho', { h: 56, line: true })}{ico(Heart, 150, 252, 44, INK2, 2)}</>)),
  'Cancelar só com contorno': duo('Cancelar e Enviar com a mesma força e Cancelar só com contorno',
    bad('Mesma força', <>{r(10, 60, 280, 200, { r: 14, c: MUTE })}{t(150, 122, 'Enviar o pedido?', { b: true, s: 27 })}{btn(26, 176, 118, 'Cancelar', { h: 54 })}{btn(156, 176, 118, 'Enviar', { h: 54 })}</>),
    good('Um recua', <>{r(10, 60, 280, 200, { r: 14, c: MUTE })}{t(150, 122, 'Enviar o pedido?', { b: true, s: 27 })}{btn(26, 176, 118, 'Cancelar', { h: 54, line: true })}{btn(156, 176, 118, 'Enviar', { h: 54 })}</>)),
  'Link com tamanho de botão': duo('Área de clique só na palavra Pular e área de clique do tamanho de um botão em volta da palavra',
    bad('Só a palavra', <>{btn(40, 80, 220, 'Continuar', { h: 60, s: 26 })}{r(110, 196, 80, 32, { r: 4, c: BAD, d: '6 5' })}{t(150, 220, 'Pular', { s: 27, c: ACC })}{t(150, 290, 'fácil de errar', { s: 25, c: BAD })}</>),
    good('A caixa toda', <>{btn(40, 80, 220, 'Continuar', { h: 60, s: 26 })}{r(40, 160, 220, 60, { c: OK, d: '6 5' })}{t(150, 200, 'Pular', { s: 27, c: ACC })}{t(150, 290, 'cara de link, área de botão', { s: 22, c: OK })}</>)),
  'Site vermelho, botão verde': duo('Site vermelho com botão de comprar vermelho e o mesmo site com botão de comprar verde',
    bad('Mais um vermelho', win(<>{r(8, 44, 284, 60, { r: 0, f: '#b91c1c' })}{t(150, 83, 'Esporte Já', { b: true, s: 27, c: '#fff' })}{ico(ShoppingBag, 150, 160, 80, INK2)}{btn(50, 226, 200, 'Comprar', { h: 58, s: 26, f: '#b91c1c', c: '#fff' })}</>)),
    good('O verde se destaca', win(<>{r(8, 44, 284, 60, { r: 0, f: '#b91c1c' })}{t(150, 83, 'Esporte Já', { b: true, s: 27, c: '#fff' })}{ico(ShoppingBag, 150, 160, 80, INK2)}{btn(50, 226, 200, 'Comprar', { h: 58, s: 26, f: '#15803d', c: '#fff' })}</>))),

  'Seis caras do mesmo botão': solo('O botão Salvar em seis estados: normal, mouse em cima, foco, apertado, carregando e desligado', <>
    {(['normal', 'mouse em cima', 'foco', 'apertado', 'carregando', 'desligado'] as const).map((x, i) => { const cx = 18 + (i % 3) * 200, cy = 36 + Math.floor(i / 3) * 152; return <g key={x}>{i === 2 && r(cx - 8, cy - 8, 196, 80, { r: 16, c: INK, w: 4 })}{r(cx, cy, 180, 64, { r: 10, f: i === 5 ? STRONG : ACC })}{(i === 1 || i === 3) && <rect x={cx} y={cy} width={180} height={64} rx={10} fill="#000" opacity={i === 1 ? 0.22 : 0.45} />}{i === 4 ? <>{o(cx + 34, cy + 32, 13, { c: ON, w: 4, d: '56 26' })}{t(cx + 60, cy + 40, 'Salvando', { a: 'start', b: true, s: 24, c: ON })}</> : t(cx + 90, cy + 41, 'Salvar', { b: true, s: 26, c: i === 5 ? MUTE : i === 3 ? '#fff' : ON })}{i === 1 && hand(cx + 146, cy + 40, 1)}{t(cx + 90, cy + 100, x, { s: 24, c: INK2 })}</g> })}
  </>),
  'Foco com contorno grosso': duo('Três botões em que o foco quase não aparece e os mesmos com um contorno grosso no botão do meio',
    bad('Qual está em foco?', <>{list(3, (i) => <>{r(50, 40 + i * 84, 200, 60, { f: ACC })}{i === 1 && <rect x={50} y={124} width={200} height={60} rx={8} fill="#fff" opacity={0.1} />}{t(150, 79 + i * 84, ['Voltar', 'Salvar', 'Sair'][i], { b: true, s: 26, c: ON })}</>)}</>),
    good('Dá para ver', <>{r(40, 114, 220, 80, { r: 14, c: INK, w: 5 })}{list(3, (i) => <>{r(50, 40 + i * 84, 200, 60, { f: ACC })}{t(150, 79 + i * 84, ['Voltar', 'Salvar', 'Sair'][i], { b: true, s: 26, c: ON })}</>)}</>)),
  'Enviando, com o giro no botão': duo('Botão Enviar parado depois do clique, com três cliques, e botão que mostra Enviando',
    bad('Nada muda', <>{btn(40, 90, 220, 'Enviar', { h: 66, s: 27 })}{hand(96, 128, 1)}{hand(150, 134, 1)}{hand(204, 128, 1)}{t(150, 250, '3 cliques, 3 pedidos', { b: true, s: 25, c: BAD })}</>),
    good('O botão avisa', <>{r(40, 90, 220, 66, { f: ACC })}{o(82, 123, 14, { c: ON, w: 4, d: '60 28' })}{t(110, 133, 'Enviando', { a: 'start', b: true, s: 27, c: ON })}{t(150, 250, '1 clique, 1 pedido', { b: true, s: 25, c: OK })}</>)),
  'Desligado em cinza': duo('Botão secundário cinza que parece desligado e botão secundário com contorno e texto escuro',
    bad('Este funciona?', <>{r(40, 80, 220, 62, { f: LINE })}{t(150, 120, 'Ver o extrato', { b: true, s: 25, c: MUTE })}{t(150, 210, 'está ligado, mas', { s: 25 })}{t(150, 244, 'ninguém clica', { s: 25, b: true, c: BAD })}</>),
    good('Este funciona', <>{r(40, 80, 220, 62, { c: INK, w: 2.5 })}{t(150, 120, 'Ver o extrato', { b: true, s: 25 })}{t(150, 210, 'o cinza fica só para', { s: 25 })}{t(150, 244, 'o desligado', { s: 25, b: true, c: OK })}</>)),

  'Rótulo que some': duo('Campos só com o valor digitado, sem dizer o que são, e campos com o rótulo em cima',
    bad('O que é 12?', <>{r(24, 50, 252, 56, { c: STRONG })}{t(42, 87, '12', { a: 'start', s: 27 })}{r(24, 140, 252, 56, { c: STRONG })}{t(42, 177, '204', { a: 'start', s: 27 })}{t(150, 266, '?', { b: true, s: 60, c: BAD })}</>),
    good('Rótulo sempre à vista', <>{t(24, 46, 'Andar', { a: 'start', s: 25 })}{r(24, 58, 252, 56, { c: STRONG })}{t(42, 95, '12', { a: 'start', s: 27 })}{t(24, 160, 'Apartamento', { a: 'start', s: 25 })}{r(24, 172, 252, 56, { c: STRONG })}{t(42, 209, '204', { a: 'start', s: 27 })}</>)),
  'Nome longe do sobrenome': duo('Formulário com nome, e-mail, telefone e só depois sobrenome, e formulário com nome e sobrenome juntos',
    bad('Vai e volta', <>{['Nome', 'E-mail', 'Telefone', 'Sobrenome'].map((x, i) => <g key={x}>{r(24, 24 + i * 72, 220, 54, { c: i % 3 ? STRONG : BAD, w: 2.5 })}{t(42, 60 + i * 72, x, { a: 'start', s: 26 })}</g>)}{p('M250 52q44 108 0 216', { c: BAD, w: 4 })}</>),
    good('O que combina, junto', <>{['Nome', 'Sobrenome', 'E-mail', 'Telefone'].map((x, i) => <g key={x}>{r(24, 14 + i * 68 + (i > 1 ? 30 : 0), 252, 54, { c: i < 2 ? OK : STRONG, w: 2.5 })}{t(42, 50 + i * 68 + (i > 1 ? 30 : 0), x, { a: 'start', s: 26 })}</g>)}</>)),
  'Telefone com máscara': duo('Campo de telefone que aceita letras e campo que já põe parênteses e traço',
    bad('Aceita tudo', <>{field(24, 100, 252, 'Telefone', '11 9a34 567', { bad: true })}{t(150, 206, 'só descobre o erro', { s: 25 })}{t(150, 240, 'depois de enviar', { s: 25 })}</>),
    good('Mostra o formato', <>{field(24, 100, 252, 'Telefone', '(11) 91234-5678', { on: true })}{t(150, 206, 'os sinais entram', { s: 25 })}{t(150, 240, 'sozinhos', { s: 25 })}</>)),
  'Sete campos para um contato': duo('Formulário de contato com sete campos e formulário com três',
    bad('Sete campos', win(<>{list(7, (i) => <>{r(28, 56 + i * 30, 244, 22, { r: 5, c: STRONG })}</>)}{btn(28, 270, 244, 'Enviar', { h: 40 })}</>)),
    good('Só o necessário', win(<>{['Nome', 'E-mail', 'Mensagem'].map((x, i) => <g key={x}>{r(28, 58 + i * 52, 244, i === 2 ? 84 : 42, { c: STRONG })}{t(42, 87 + i * 52, x, { a: 'start', c: INK2, s: 23 })}</g>)}{btn(28, 264, 244, 'Enviar', { h: 46 })}</>))),

  // Semana 5
  'Erro 102 no CPF': duo('Campo de CPF com a mensagem Erro 102 e o mesmo campo com a instrução de digitar só os números',
    bad('E agora?', <>{field(20, 90, 260, 'CPF', '123.456.789', { bad: true })}{t(20, 168, 'Erro 102:', { a: 'start', s: 25, c: BAD })}{t(20, 200, 'CPF inválido', { a: 'start', s: 25, c: BAD })}</>),
    good('Dá para resolver', <>{field(20, 90, 260, 'CPF', '123.456.789', { bad: true })}{t(20, 168, 'CPF incompleto.', { a: 'start', s: 25, b: true })}{t(20, 200, 'Digite os 11 números,', { a: 'start', s: 25 })}{t(20, 232, 'sem ponto nem traço.', { a: 'start', s: 25 })}</>)),
  'O código que ninguém entende': duo('Janela com o texto NullPointer linha 241 e janela dizendo que não foi possível abrir a conta',
    bad('Fala com o programador', <>{r(10, 40, 280, 230, { r: 14, c: MUTE })}{t(30, 88, 'Erro fatal', { a: 'start', b: true, s: 28 })}{t(30, 128, 'NullPointer', { a: 'start', s: 25 })}{t(30, 160, 'linha 241', { a: 'start', s: 25 })}{btn(170, 200, 100, 'OK', { h: 50 })}</>),
    good('Fala com a pessoa', <>{r(10, 40, 280, 230, { r: 14, c: MUTE })}{['Não deu para', 'abrir sua conta'].map((x, i) => <g key={x}>{t(30, 84 + i * 32, x, { a: 'start', b: true, s: 27 })}</g>)}{t(30, 160, 'Confira a internet.', { a: 'start', s: 24 })}{btn(74, 200, 196, 'Tentar de novo', { h: 50 })}</>)),
  'Dois caminhos de saída': solo('Do erro saem dois caminhos: tentar de novo e, se continuar, falar com o suporte', <>
    {r(20, 100, 190, 110, { r: 14, c: BAD, w: 3 })}{t(115, 146, 'Saldo não', { b: true, s: 25 })}{t(115, 178, 'atualizado', { b: true, s: 25 })}{arrow(216, 130, 300, 74, INK2, 4)}{arrow(216, 180, 300, 236, INK2, 4)}
    {btn(312, 40, 290, 'Tentar de novo', { h: 64, s: 26 })}{btn(312, 206, 290, 'Falar com o suporte', { h: 64, s: 26, line: true })}{t(457, 136, '1º caminho', { s: 25, c: INK2 })}{t(457, 302, 'se o erro continuar', { s: 25, c: INK2 })}
  </>),
  'Senha ou e-mail incorretos': duo('Login dizendo que a senha daquele e-mail está errada, o que ajuda um invasor, e login que não diz qual dos dois errou',
    bad('Ajuda o invasor', <>{field(20, 50, 260, 'E-mail', 'ana@site.com')}{field(20, 136, 260, 'Senha', '••••••', { bad: true })}{t(20, 212, 'A senha está errada.', { a: 'start', s: 25, c: BAD })}{t(150, 288, '“então a conta existe”', { s: 25, b: true })}</>),
    good('Não entrega nada', <>{field(20, 50, 260, 'E-mail', 'ana@site.com')}{field(20, 136, 260, 'Senha', '••••••')}{t(20, 212, 'E-mail ou senha', { a: 'start', s: 25 })}{t(20, 244, 'incorretos.', { a: 'start', s: 25 })}{t(20, 294, 'Esqueci a senha', { a: 'start', s: 25, c: ACC })}</>)),

  'Excluir no texto, deletar no botão': duo('Pergunta Excluir a foto com o botão Deletar e a mesma pergunta com o botão Excluir',
    bad('Duas palavras', <>{r(10, 60, 280, 200, { r: 14, c: MUTE })}{t(150, 122, 'Excluir a foto?', { b: true, s: 28 })}{btn(24, 180, 122, 'Cancelar', { h: 52, line: true })}{btn(156, 180, 120, 'Deletar', { h: 52, f: BAD, c: BG })}</>),
    good('A mesma palavra', <>{r(10, 60, 280, 200, { r: 14, c: MUTE })}{t(150, 122, 'Excluir a foto?', { b: true, s: 28 })}{btn(24, 180, 122, 'Cancelar', { h: 52, line: true })}{btn(156, 180, 120, 'Excluir', { h: 52, f: BAD, c: BG })}</>)),
  'Fechar e OK': duo('Janela de falha com os botões Fechar e OK e a mesma janela com Fechar e Tentar de novo',
    bad('Fazem a mesma coisa', <>{r(10, 50, 280, 220, { r: 14, c: MUTE })}{['O cartão não', 'foi excluído'].map((x, i) => <g key={x}>{t(150, 104 + i * 34, x, { b: true, s: 27 })}</g>)}{btn(26, 192, 118, 'Fechar', { h: 52, line: true })}{btn(156, 192, 118, 'OK', { h: 52 })}</>),
    good('Um resolve', <>{r(10, 50, 280, 220, { r: 14, c: MUTE })}{['O cartão não', 'foi excluído'].map((x, i) => <g key={x}>{t(150, 104 + i * 34, x, { b: true, s: 27 })}</g>)}{btn(20, 192, 90, 'Fechar', { h: 52, line: true })}{btn(118, 192, 164, 'Tentar de novo', { h: 52 })}</>)),
  'Você esqueceu': duo('Mensagem que culpa a pessoa e mensagem que diz o que fazer',
    bad('Dá bronca', <>{field(20, 80, 260, 'Data de nascimento', '', { bad: true })}{['Você esqueceu de', 'preencher isto!'].map((x, i) => <g key={x}>{t(20, 158 + i * 32, x, { a: 'start', s: 25, c: BAD })}</g>)}{person(150, 246, 'triste', 0.8)}</>),
    good('Diz o que fazer', <>{field(20, 80, 260, 'Data de nascimento', '', { bad: true })}{['Preencha a data', 'para continuar.'].map((x, i) => <g key={x}>{t(20, 158 + i * 32, x, { a: 'start', s: 25 })}</g>)}{person(150, 246, 'neutra', 0.8)}</>)),
  'Ups na hora errada': duo('Às 23h50 do último dia, aplicativo brinca com Ups e aplicativo diz o que fazer',
    bad('Brinca', phone(<>{t(150, 62, '23:50', { b: true, s: 30, c: BAD })}{t(150, 90, 'vence hoje', { s: 21, c: INK2 })}{t(150, 154, 'Ups! :)', { b: true, s: 34 })}{t(150, 194, 'Tente amanhã', { s: 24 })}{btn(76, 236, 148, 'Tá bom')}</>)),
    good('Resolve', phone(<>{t(150, 62, '23:50', { b: true, s: 30, c: BAD })}{t(150, 90, 'vence hoje', { s: 21, c: INK2 })}{t(150, 140, 'Não foi pago', { b: true, s: 27 })}{t(150, 176, 'Pague pelo Pix', { s: 23 })}{btn(76, 206, 148, 'Usar Pix')}{t(150, 288, 'Tentar de novo', { s: 21, c: ACC })}</>))),

  'Busca sem resultado': duo('Busca que mostra uma página em branco e busca que diz que não achou e oferece limpar os filtros',
    bad('Beco sem saída', win(<>{r(24, 56, 252, 42, { c: STRONG })}{t(38, 85, 'tênis 52 verde', { a: 'start', s: 23 })}{t(150, 206, '0', { b: true, s: 60, c: STRONG })}</>)),
    good('Aponta a saída', win(<>{r(24, 56, 252, 42, { c: STRONG })}{t(38, 85, 'tênis 52 verde', { a: 'start', s: 23 })}{ico(Search, 150, 142, 54, INK2)}{t(150, 206, 'Nada com 3 filtros', { b: true, s: 25 })}{btn(50, 236, 200, 'Limpar filtros')}</>))),
  'Primeiro acesso': duo('Lista de tarefas vazia dizendo Nenhum registro e lista vazia que convida a criar a primeira tarefa',
    bad('Parece quebrada', phone(<>{t(150, 60, 'Tarefas', { b: true, s: 28 })}{t(150, 170, 'Nenhum', { s: 25, c: MUTE })}{t(150, 202, 'registro', { s: 25, c: MUTE })}</>)),
    good('Convida', phone(<>{t(150, 60, 'Tarefas', { b: true, s: 28 })}{ico(ClipboardList, 150, 126, 66, ACC)}{t(150, 194, 'Crie a primeira', { s: 23 })}{btn(76, 222, 148, 'Criar tarefa', { s: 21 })}</>))),
  'Sem internet': duo('Aplicativo sem internet com a tela em branco e aplicativo que avisa e mostra o que já estava salvo',
    bad('Tela em branco', phone(<>{o(150, 160, 30, { c: STRONG, w: 6, d: '130 60' })}{t(150, 240, 'para sempre', { s: 24, c: BAD })}</>)),
    good('Avisa e mostra o salvo', phone(<>{r(62, 34, 176, 56, { r: 8, f: SEL })}{ico(WifiOff, 88, 62, 32, INK)}{t(110, 70, 'Sem internet', { a: 'start', s: 21, b: true })}{lines(74, 116, 152, 4, 24)}{t(150, 236, 'salvo às 9h', { s: 23, c: INK2 })}{btn(76, 252, 148, 'Atualizar', { h: 44 })}</>))),
  'Tudo feito': duo('Lista de tarefas que fica vazia sem dizer nada e lista que comemora e sugere o próximo passo',
    bad('Sumiu tudo?', phone(<>{t(150, 60, 'Hoje', { b: true, s: 28 })}{r(80, 90, 140, 200, { c: LINE, d: '8 8' })}</>)),
    good('Terminou', phone(<>{t(150, 60, 'Hoje', { b: true, s: 28 })}{seal(150, 134, true, 1.7)}{t(150, 212, 'Tudo feito!', { b: true, s: 28 })}{btn(76, 240, 148, 'Ver amanhã')}</>))),

  // Semana 6
  'Formulário de contato refeito': duo('Título de formulário partido em três tamanhos e o mesmo formulário com um título e um subtítulo',
    bad('Três títulos', win(<>{t(28, 84, 'Entre', { a: 'start', s: 38, b: true })}{t(140, 84, 'EM', { a: 'start', s: 22, c: BAD, b: true })}{t(28, 116, 'contato', { a: 'start', s: 27, c: ACC })}{r(28, 136, 244, 40, { c: STRONG })}{r(28, 190, 244, 40, { c: STRONG })}{btn(28, 250, 110, 'Enviar')}</>)),
    good('Título e subtítulo', win(<>{t(28, 86, 'Fale conosco', { a: 'start', s: 32, b: true })}{t(28, 116, 'Resposta em um dia', { a: 'start', s: 23, c: INK2 })}{r(28, 136, 244, 40, { c: STRONG })}{r(28, 190, 244, 40, { c: STRONG })}{btn(28, 250, 110, 'Enviar')}</>))),
  'Logos espalhados viram uma coluna': duo('Currículo com habilidades espalhadas pela tela e currículo com as habilidades em uma coluna',
    bad('Espalhados', <>{([['HTML', 70, 70], ['CSS', 210, 50], ['Git', 130, 140], ['React', 226, 190], ['Linux', 62, 230]] as const).map(([x, a, b]) => <g key={x}>{o(a, b, 40, { f: SEL, c: ACC })}{t(a, b + 8, x, { s: 23, b: true })}</g>)}</>),
    good('Em coluna', <>{['HTML', 'CSS', 'Git', 'React', 'Linux'].map((x, i) => <g key={x}>{o(56, 48 + i * 56, 19, { f: SEL, c: ACC })}{t(92, 57 + i * 56, x, { a: 'start', s: 27 })}</g>)}</>)),
  'Cartões fortes viram brancos': duo('Três cartões de cores muito fortes e três cartões brancos sobre um fundo azul',
    bad('Contraste demais', <>{['#facc15', '#db2777', '#111827'].map((c, i) => <g key={c}>{r(20, 24 + i * 96, 260, 82, { r: 12, f: c, c: MUTE })}{t(150, 74 + i * 96, ['Rápido', 'Barato', 'Seguro'][i], { b: true, s: 28, c: i ? '#fff' : '#111827' })}</g>)}</>),
    good('Um fundo, um cartão', <>{r(6, 8, 288, 312, { r: 14, f: '#2563eb' })}{['Rápido', 'Barato', 'Seguro'].map((x, i) => <g key={x}>{r(28 + i * 12, 28 + i * 94, 220, 78, { r: 12, f: '#fff' })}{t(138 + i * 12, 76 + i * 94, x, { b: true, s: 28, c: '#18181b' })}</g>)}</>)),
  'O título fala primeiro': duo('Página com título fino e pequeno e a mesma página com título grande e escuro',
    bad('Título tímido', win(<>{t(28, 92, 'Entrega em 1 hora', { a: 'start', s: 23, c: '#fb923c' })}{ico(Truck, 150, 170, 110, INK2)}{btn(28, 254, 130, 'Pedir')}</>)),
    good('Título que manda', win(<>{['Entrega', 'em 1 hora'].map((x, i) => <g key={x}>{t(28, 94 + i * 42, x, { a: 'start', s: 41, b: true })}</g>)}{ico(Truck, 200, 200, 90, INK2)}{btn(28, 254, 130, 'Pedir')}</>))),

  'Tarefa que entrega o caminho': duo('Tarefa que manda clicar na lupa e tarefa que dá uma situação',
    bad('É uma receita', <>{say(14, 30, 272, ['Clique na lupa,', 'digite tênis e', 'use o filtro.'], 60, { s: 26 })}{ico(MousePointerClick, 150, 230, 90, BAD)}</>),
    good('É uma situação', <>{say(14, 30, 272, ['Você quer correr.', 'Ache um tênis 40', 'até R$ 300.'], 60, { s: 26 })}{ico(Footprints, 150, 230, 90, OK)}</>)),
  'Piloto com um amigo': solo('Linha do tempo: roteiro, piloto com um amigo, conserto do roteiro e teste com três pessoas', <>
    {p('M60 120H560', { c: LINE, w: 6 })}{([[70, 'roteiro'], [230, 'piloto'], [390, 'conserto'], [545, 'teste']] as const).map(([x, n], i) => <g key={n}>{o(x, 120, 30, { f: i === 1 ? AMBER : ACC })}{t(x, 131, i + 1, { b: true, s: 30, c: BG })}{t(x, 190, n, { b: true, s: 27 })}</g>)}{t(230, 226, 'um amigo', { s: 24, c: INK2 })}{t(390, 226, 'no roteiro', { s: 24, c: INK2 })}{t(545, 226, '3 pessoas', { s: 24, c: INK2 })}{t(310, 294, 'o piloto acha o que falha no próprio teste', { s: 26 })}
  </>),
  'Plano B': solo('Quatro problemas possíveis e a saída combinada para cada um', <>
    {([['a internet cai', 'telas em imagem'], ['a pessoa não fala', 'perguntar o porquê'], ['alguém falta', 'chamar o reserva'], ['a gravação falha', 'anotar no papel']] as const).map(([a, b], i) => <g key={a}>{t(24, 58 + i * 74, a, { a: 'start', s: 27 })}{arrow(256, 49 + i * 74, 318, 49 + i * 74, ACC, 4)}{r(334, 20 + i * 74, 272, 58, { r: 12, f: OKBG, c: OK })}{t(470, 58 + i * 74, b, { b: true, s: 26 })}</g>)}
  </>),
  'Um celular basta': solo('Uma mesa com a pessoa usando a tela, um celular gravando e outra pessoa anotando', <>
    {person(140, 110, 'neutra', 1.1)}{person(470, 110, 'feliz', 1.1, ACC)}{ico(Laptop, 140, 236, 90, INK, 1.8)}{r(290, 130, 46, 82, { r: 8, f: PANEL, c: INK })}{o(313, 160, 10, { f: BAD })}{t(313, 112, 'grava', { s: 24 })}{ico(NotebookPen, 470, 244, 60, INK, 1.8)}{t(140, 312, 'usa a tela', { s: 25 })}{t(470, 312, 'anota', { s: 25 })}
  </>),

  'Três segundos de silêncio': duo('Moderador que ajuda na hora e moderador que espera três segundos e ouve o motivo',
    bad('Ajuda na hora', <>{say(20, 30, 260, ['É ali em cima,', 'no menu!'], 210, { s: 27 })}{person(210, 180, 'feliz', 1.1, ACC)}{person(76, 190, 'neutra', 1)}{t(150, 312, 'não aprendi nada', { b: true, s: 25, c: BAD })}</>),
    good('Conta até três', <>{say(20, 30, 260, ['Achei que era', 'no carrinho...'], 80, { s: 27 })}{person(76, 180, 'neutra', 1.1)}{t(214, 206, '3', { b: true, s: 84, c: ACC })}{t(150, 312, 'apareceu o motivo', { b: true, s: 25, c: OK })}</>)),
  'Este botão é fácil?': duo('Pergunta que sugere a resposta e pergunta aberta',
    bad('Pede um sim', <>{say(14, 30, 272, ['Esse botão é', 'fácil, né?'], 220, { s: 28 })}{say(60, 180, 180, ['“É... é.”'], 90, { s: 28 })}</>),
    good('Pede uma história', <>{say(14, 20, 272, ['Me conta como', 'foi essa parte.'], 220, { s: 28 })}{say(14, 150, 272, ['“Procurei no topo,', 'aí desisti e...”'], 60, { s: 26 })}</>)),
  'Papel por problema': solo('Anotações de três pessoas agrupadas por problema: carrinho com três papéis, frete com dois e letra com um', <>
    {([['carrinho', 3, BAD], ['frete', 2, AMBER], ['letra', 1, ACC]] as const).map(([n, q, c], i) => <g key={n}>{list(q, (k) => <>{r(40 + i * 200, 30 + k * 66, 140, 56, { r: 6, f: c })}{t(110 + i * 200, 67 + k * 66, 'pessoa ' + [1, 2, 3][k], { b: true, s: 24, c: BG })}</>)}{t(110 + i * 200, 262, n, { b: true, s: 28 })}</g>)}{t(310, 312, 'a pilha maior vem primeiro', { s: 26, c: INK2 })}
  </>),
  'Um teste de 15 ou cinco de 3': duo('Um teste só com 15 pessoas e cinco testes com 3 pessoas, com conserto entre eles',
    bad('Um só, com 15', <>{list(15, (i) => o(54 + (i % 5) * 48, 80 + Math.floor(i / 5) * 48, 16, { f: STRONG }))}{t(150, 262, 'conserta uma vez', { b: true, s: 26, c: BAD })}</>),
    good('Cinco, com 3', <>{list(5, (i) => <>{list(3, (k) => o(60 + k * 44, 36 + i * 46, 15, { f: ACC }))}{i < 4 && <>{arrow(196, 40 + i * 46, 196, 76 + i * 46, OK, 4)}</>}</>)}{ico(Wrench, 244, 128, 50, OK, 2)}{t(150, 288, 'conserta a cada volta', { b: true, s: 26, c: OK })}</>)),
} satisfies Drawings
