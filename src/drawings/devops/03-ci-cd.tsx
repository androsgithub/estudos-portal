import { Container, Eye, EyeOff, FileText, GitBranch, Hammer, KeyRound, Lock, Mail, Pause, Server, Tag, Terminal, type LucideIcon } from 'lucide-react'
import { ACC, AMBER, arrow, bad, BAD, BG, btn, cross, duo, good, ico, INK, INK2, LINE, list, MARK, MUTE, o, OK, OKBG, p, PANEL, person, r, seal, SEL, side, solo, STRONG, t, tick, win, type Drawings } from '../kit'

/** Texto de terminal, com letra de código. */
const mono = (x: number, y: number, text: string, c = INK, s = 22, a: 'start' | 'middle' | 'end' = 'start') => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} style={{ fontFamily: 'ui-monospace, Consolas, monospace', whiteSpace: 'pre' }}>{text}</text>
/** Rótulo em duas linhas: a primeira palavra em cima. */
const two = (x: number, y: number, text: string) => { const [a, ...rest] = text.split(' '); return <>{t(x, y, a, { b: true })}{t(x, y + 28, rest.join(' '), { b: true })}</> }
/** Três portas: aberta em laranja, fechada em cinza. */
const doors = (open: boolean[]) => <>{['ler o código', 'enviar pacotes', 'produção'].map((x, i) => <g key={x}>{r(20, 22 + i * 78, 260, 64, { r: 12, f: open[i] ? MARK : PANEL, c: open[i] ? AMBER : STRONG, w: 3 })}{ico(open[i] ? KeyRound : Lock, 54, 54 + i * 78, 36, open[i] ? AMBER : MUTE)}{t(88, 62 + i * 78, x, { a: 'start', c: open[i] ? INK : INK2 })}</g>)}</>

/** Desenhos dos exemplos de CI/CD, pelo título do exemplo. */
export default {
  'Do commit ao aviso': solo('Quatro passos: você envia o código, o GitHub liga uma máquina, a máquina roda os testes e chega o aviso, com um certo ou um X', <>
    {[[GitBranch, 'você envia', ACC], [Server, 'liga uma máquina', INK2], [Terminal, 'roda os testes', INK2], [Mail, 'chega o aviso', AMBER]].map(([I, a, c], i) => <g key={a as string}>
      {o(82 + i * 152, 128, 54, { f: i === 3 ? MARK : SEL, c: c as string, w: 3 })}{ico(I as LucideIcon, 82 + i * 152, 128, 54, c as string)}{two(82 + i * 152, 216, a as string)}{i < 3 && arrow(140 + i * 152, 128, 176 + i * 152, 128)}</g>)}
    {seal(500, 298, true, 0.8)}{t(538, 306, 'ou')}{seal(576, 298, false, 0.8)}
  </>),
  'Uma caixa dentro da outra': solo('O workflow contém dois jobs. O job testes tem os passos checkout, instalar e testar. O job imagem tem os passos checkout, construir e enviar', <>
    {r(10, 10, 600, 310, { r: 18, f: PANEL, c: STRONG })}{t(30, 44, 'workflow: ci.yml', { a: 'start', b: true })}
    {[['testes', ['checkout', 'instalar', 'testar']], ['imagem', ['checkout', 'construir', 'enviar']]].map(([n, s], i) => <g key={n as string} transform={`translate(${28 + i * 288} 0)`}>
      {r(0, 62, 276, 242, { r: 16, f: SEL, c: ACC, w: 3 })}{ico(Server, 34, 94, 34, ACC)}{t(62, 102, `job: ${n as string}`, { a: 'start', b: true, c: ACC })}
      {(s as string[]).map((x, k) => <g key={x}>{r(16, 124 + k * 58, 244, 46, { r: 10 , c: STRONG })}{t(32, 155 + k * 58, `${k + 1}. ${x}`, { a: 'start' })}</g>)}</g>)}
  </>),
  'A máquina começa vazia': duo('Antes do checkout, a pasta da máquina está vazia. Depois do checkout, ela tem loja.py, test_loja.py e Dockerfile',
    side('Antes do checkout', <>{win(<>{mono(28, 88, '$ ls')}{r(70, 128, 160, 120, { r: 12, c: MUTE, d: '8 7' })}{t(150, 196, 'nada', { c: INK2 })}</>)}</>),
    side('Depois do checkout', <>{win(<>{mono(28, 88, '$ ls')}{['Dockerfile', 'loja.py', 'test_loja.py'].map((x, i) => <g key={x}>{ico(FileText, 44, 138 + i * 54, 34, OK)}{mono(72, 146 + i * 54, x)}</g>)}</>)}</>)),
  'Juntar no fim ou todo dia': duo('Juntando no fim do mês, muitas mudanças chegam de uma vez, e a causa do erro se esconde. Juntando todo dia, o erro está na última mudança',
    bad('No fim do mês', <>{list(15, (i) => <g>{r(30 + (i % 5) * 50, 34 + Math.floor(i / 5) * 50, 40, 40, { r: 8, f: MARK, c: AMBER })}</g>)}{t(150, 236, '15 mudanças juntas', { b: true })}{t(150, 278, 'qual quebrou?', { b: true, c: BAD })}</>),
    good('Todo dia', <>{list(4, (i) => <g>{r(22 + i * 66, 84, 44, 44, { r: 8, f: i < 3 ? OKBG : MARK, c: i < 3 ? OK : AMBER, w: 3 })}{i < 3 ? tick(44 + i * 66, 106) : cross(44 + i * 66, 106)}</g>)}{arrow(242, 188, 242, 140, AMBER)}{t(196, 220, 'a última', { b: true, c: AMBER })}{t(150, 278, 'a causa está aqui', { b: true })}</>)),
  'Preparar, executar, conferir': solo('Preparar: preço 200, desconto 10, esperado 180. Executar: preco_final de 200 e 10. Conferir: 180 é igual a 180', <>
    {[['1. preparar', ACC, SEL], ['2. executar', AMBER, MARK], ['3. conferir', OK, OKBG]].map(([a, c, f], i) => <g key={a}>{r(12 + i * 204, 40, 188, 220, { r: 16, f, c, w: 3 })}{t(106 + i * 204, 80, a, { b: true, c })}</g>)}
    {['preço: 200', 'desconto: 10', 'espero: 180'].map((x, i) => <g key={x}>{t(106, 134 + i * 44, x)}</g>)}
    {mono(310, 146, 'preco_final', INK, 22, 'middle')}{mono(310, 178, '(200, 10)', INK, 22, 'middle')}{t(310, 228, 'devolve 180', { b: true })}
    {t(514, 150, '180 = 180', { b: true, s: 27 })}{seal(514, 206, true, 1)}
  </>),
  'Muitos pequenos, poucos grandes': solo('Pirâmide com três andares. Na base, unidade, muitos e rápidos. No meio, integração. No topo, ponta a ponta, poucos e lentos', <>
    {p('M136 208H444L484 304H96z', { f: OKBG, c: OK, w: 3 })}{p('M176 112H404L440 200H140z', { f: SEL, c: ACC, w: 3 })}{p('M290 14L400 104H180z', { f: MARK, c: AMBER, w: 3 })}
    {t(290, 264, 'unidade', { b: true })}{t(290, 164, 'integração', { b: true })}{t(290, 88, 'ponta a ponta', { b: true, s: 21 })}
    {t(552, 60, 'poucos,', { c: AMBER, b: true })}{t(552, 90, 'lentos', { c: AMBER, b: true })}{t(552, 250, 'muitos,', { c: OK, b: true })}{t(552, 280, 'rápidos', { c: OK, b: true })}
  </>),
  'Aviso ou trava': duo('Sem a regra, o teste está vermelho e o botão Juntar funciona. Com a regra, o botão está travado com um cadeado',
    bad('Só aviso', <>{win(<>{seal(52, 90, false, 0.8)}{t(84, 98, 'testes', { a: 'start' })}{btn(40, 150, 220, 'Juntar', { h: 58 })}{t(150, 266, 'o erro entra', { b: true, c: BAD })}</>)}</>),
    good('Trava', <>{win(<>{seal(52, 90, false, 0.8)}{t(84, 98, 'testes', { a: 'start' })}{r(40, 150, 220, 58, { r: 8, f: LINE })}{ico(Lock, 84, 179, 32, INK2)}{t(166, 187, 'Juntar', { b: true, c: INK2 })}{t(150, 266, 'o erro fica fora', { b: true, c: OK })}</>)}</>)),
  'A linha rodou, o defeito ficou': duo('A conta errada soma o desconto. Com desconto zero ela dá 200, que é o certo. Com desconto 10 ela dá 220, e devia dar 180',
    side('Desconto 0', <>{mono(150, 58, '200 + 0', INK, 26, 'middle')}{t(150, 118, 'deu 200', { s: 28, b: true })}{t(150, 158, 'esperado: 200')}{seal(150, 212, true, 1.2)}{t(150, 288, 'passa, e o erro fica')}</>),
    side('Desconto 10', <>{mono(150, 58, '200 + 20', BAD, 26, 'middle')}{t(150, 118, 'deu 220', { s: 28, b: true })}{t(150, 158, 'esperado: 180')}{seal(150, 212, false, 1.2)}{t(150, 288, 'o defeito aparece')}</>)),
  'Primeiro os testes': solo('No alto, testes verdes: a imagem é construída e enviada. Embaixo, um teste vermelho: a imagem é pulada', <>
    {[[36, true], [196, false]].map(([y, ok]) => <g key={String(ok)}>{r(14, y as number, 176, 96, { r: 16, f: ok ? OKBG : MARK, c: ok ? OK : BAD, w: 3 })}{t(82, (y as number) + 57, 'testes', { b: true, s: 25 })}{seal(156, (y as number) + 48, ok as boolean, 0.8)}
      {ok ? arrow(200, (y as number) + 48, 252, (y as number) + 48, OK) : <>{p(`M200 ${(y as number) + 48}H252`, { c: MUTE, d: '7 7', w: 3 })}{cross(226, (y as number) + 48, 1.1)}</>}
      {r(262, y as number, 176, 96, { r: 16, f: BG, c: ok ? OK : MUTE, w: 3, d: ok ? undefined : '8 7' })}{t(350, (y as number) + 57, 'imagem', { b: true, s: 25, c: ok ? INK : INK2 })}</g>)}
    {arrow(448, 84, 494, 84, OK)}{ico(Container, 548, 76, 74, OK)}{t(548, 138, 'enviada', { b: true, c: OK })}{t(540, 252, 'pulada', { b: true, c: INK2 })}
  </>),
  'O nome diz de onde veio': duo('Três imagens já tiveram o nome latest, em dias diferentes. A etiqueta 4f2a9c1 aponta para um commit só',
    side('latest', <>{['segunda', 'terça', 'hoje'].map((x, i) => <g key={x}>{ico(Container, 66, 62 + i * 78, 50, i === 2 ? ACC : MUTE)}{t(104, 70 + i * 78, x, { a: 'start', c: i === 2 ? INK : INK2, b: i === 2 })}</g>)}{t(150, 296, 'qual delas é?', { b: true, c: AMBER })}</>),
    side('4f2a9c1', <>{ico(Container, 150, 72, 72, OK)}{arrow(150, 118, 150, 166, OK)}{r(46, 176, 208, 76, { r: 12, f: OKBG, c: OK, w: 3 })}{ico(GitBranch, 78, 214, 36, OK)}{mono(102, 222, '4f2a9c1', INK, 25)}{t(150, 296, 'um commit só', { b: true, c: OK })}</>)),
  'Uma imagem, vários lugares': duo('Construindo em cada lugar, teste e produção recebem imagens diferentes. Construindo uma vez, os dois recebem a mesma',
    bad('Construir duas vezes', <>{[['teste', ACC], ['produção', AMBER]].map(([n, c], i) => <g key={n}>{ico(Hammer, 80 + i * 140, 56, 46, INK2)}{arrow(80 + i * 140, 88, 80 + i * 140, 124)}{ico(Container, 80 + i * 140, 168, 72, c)}{t(80 + i * 140, 236, n)}</g>)}{t(150, 176, '≠', { b: true, s: 34, c: BAD })}{t(150, 290, 'a segunda, sem teste', { b: true, c: BAD })}</>),
    good('Construir uma vez', <>{ico(Hammer, 60, 56, 46, INK2)}{arrow(90, 56, 120, 56)}{ico(Container, 164, 56, 72, OK)}{arrow(140, 100, 94, 144, OK)}{arrow(188, 100, 214, 144, OK)}{ico(Container, 80, 184, 60, OK)}{ico(Container, 220, 184, 60, OK)}{t(80, 242, 'teste')}{t(220, 242, 'produção')}{t(150, 290, 'é a mesma', { b: true, c: OK })}</>)),
  'O cache ficou para trás': duo('No seu PC, três camadas estão guardadas e só uma é refeita, em 5 segundos. Na máquina do job, as quatro são refeitas, em 2 minutos',
    side('Seu PC', <>{list(4, (i) => <g>{r(30, 30 + i * 48, 240, 38, { r: 8, f: i < 3 ? OKBG : MARK, c: i < 3 ? OK : AMBER })}{t(150, 57 + i * 48, i < 3 ? 'guardada' : 'refeita')}</g>)}{t(150, 282, '5 segundos', { b: true, s: 28, c: OK })}</>),
    side('Máquina do job', <>{list(4, (i) => <g>{r(30, 30 + i * 48, 240, 38, { r: 8, f: MARK, c: AMBER })}{t(150, 57 + i * 48, 'refeita')}</g>)}{t(150, 282, '2 minutos', { b: true, s: 28, c: AMBER })}</>)),
  'A aprovação no caminho': solo('Testes passam, a versão 8 liga no ambiente de teste, uma pessoa olha e aprova, e a versão vai para a produção', <>
    {r(12, 96, 120, 92, { r: 14, f: OKBG, c: OK, w: 3 })}{t(72, 132, 'testes', { b: true })}{tick(72, 164)}{arrow(138, 142, 168, 142)}
    {r(174, 96, 136, 92, { r: 14, f: OKBG, c: OK, w: 3 })}{t(242, 132, 'ambiente', { b: true })}{t(242, 164, 'de teste', { b: true })}{arrow(316, 142, 348, 142)}
    {person(400, 126, 'neutra', 0.95)}{t(400, 232, 'uma pessoa', { b: true, c: AMBER })}{t(400, 262, 'decide', { b: true, c: AMBER })}
    {p('M452 142H476', { c: AMBER, d: '6 6', w: 3 })}{r(484, 96, 126, 92, { r: 14, f: BG, c: AMBER, w: 3, d: '8 7' })}{t(547, 150, 'produção', { b: true })}{ico(Pause, 547, 64, 40, AMBER)}
  </>),
  'Dois ambientes, uma chave': solo('Os usuários passam por uma chave. O ambiente azul tem a versão 7, e o verde, a versão 8. A chave aponta para o verde', <>
    {person(66, 128, 'feliz', 0.95)}{t(66, 234, 'usuários', { b: true })}{arrow(124, 160, 184, 160)}{o(214, 160, 24, { f: BG, c: INK, w: 3 })}{t(214, 214, 'chave', { b: true })}
    {p('M236 146L352 88', { c: MUTE, w: 3, d: '7 7' })}{arrow(236, 174, 350, 238, OK, 4)}
    {r(362, 26, 246, 114, { r: 16, f: SEL, c: ACC, w: 3 })}{t(485, 66, 'azul: versão 7', { b: true, c: ACC })}{t(485, 106, 'parada, por garantia')}
    {r(362, 186, 246, 114, { r: 16, f: OKBG, c: OK, w: 3 })}{t(485, 226, 'verde: versão 8', { b: true, c: OK })}{t(485, 266, 'atende todos')}
  </>),
  'Primeiro para poucos': solo('Dez usuários. Nove usam a versão 7. Um usa a versão 8, que é observada antes de ir para todos', <>
    {list(10, (i) => <g>{person(46 + i * 58.5, 62, 'neutra', 0.6, i === 9 ? AMBER : INK2)}</g>)}
    {p('M20 118H546', { c: ACC, w: 3 })}{arrow(270, 118, 270, 172, ACC)}{r(140, 182, 260, 84, { r: 14, f: SEL, c: ACC, w: 3 })}{t(270, 218, 'versão 7', { b: true, c: ACC })}{t(270, 250, '90% dos usuários')}
    {arrow(572, 118, 540, 172, AMBER)}{r(430, 182, 180, 84, { r: 14, f: MARK, c: AMBER, w: 3 })}{t(520, 218, 'versão 8', { b: true, c: AMBER })}{t(520, 250, '10%')}
    {ico(Eye, 412, 300, 36, AMBER)}{t(440, 308, 'de olho nos erros', { a: 'start', s: 21 })}
  </>),
  'Voltar é publicar de novo': solo('No registro estão guardadas as versões 6, 7 e 8. A 8 deu problema. O pipeline publica a 7 outra vez', <>
    {r(14, 34, 250, 256, { r: 16, f: PANEL, c: STRONG })}{t(139, 72, 'guardadas', { b: true })}
    {[8, 7, 6].map((n, i) => <g key={n}>{r(34, 92 + i * 62, 210, 50, { r: 12, f: n === 7 ? OKBG : BG, c: n === 7 ? OK : n === 8 ? BAD : MUTE, w: 3 })}{t(108, 125 + i * 62, `versão ${n}`, { b: n === 7 })}{n === 8 && cross(214, 117)}{n === 7 && tick(214, 179)}</g>)}
    {arrow(252, 179, 336, 179, OK, 4)}{t(300, 150, 'publicar', { b: true, c: OK })}
    {r(350, 100, 256, 156, { r: 18, f: OKBG, c: OK, w: 3 })}{ico(Server, 478, 146, 56, OK)}{t(478, 202, 'no ar: versão 7', { b: true })}{t(478, 236, 'sem mexer no código')}
  </>),
  'No cofre, não no código': duo('No código está escrita a senha gato123. Com o cofre, no código está só o nome dela, e o valor fica no cofre',
    bad('No código', <>{win(<>{mono(26, 92, 'env:')}{mono(26, 134, ' SENHA:')}{r(26, 154, 248, 50, { r: 8, f: MARK, c: AMBER })}{mono(40, 187, 'gato123', BAD, 25)}{t(150, 252, 'quem abre o arquivo', { s: 22 })}{t(150, 282, 'lê a senha', { b: true, c: BAD })}</>)}</>),
    good('No cofre', <>{win(<>{mono(26, 92, 'env:')}{mono(26, 134, ' SENHA:')}{mono(26, 176, ' ${{ secrets.', INK, 22)}{mono(26, 206, '     SENHA }}', INK, 22)}{ico(Lock, 60, 262, 48, OK)}{t(96, 258, 'o valor fica', { a: 'start' })}{t(96, 288, 'trancado', { a: 'start', b: true, c: OK })}</>)}</>)),
  'A etiqueta mudou de lugar': solo('A etiqueta v4 apontava para o commit a1b2, que é bom. O invasor a moveu para o commit e9f0, malicioso. O seu workflow usa v4 e recebe o malicioso', <>
    {r(14, 116, 190, 92, { r: 14, f: SEL, c: ACC, w: 3 })}{t(109, 152, 'seu workflow', { b: true, c: ACC })}{mono(109, 188, 'uses: ...@v4', INK, 21, 'middle')}{arrow(212, 162, 256, 162)}
    {ico(Tag, 300, 162, 60, AMBER)}{t(300, 216, 'v4', { b: true, c: AMBER, s: 26 })}
    {p('M336 144L412 90', { c: MUTE, w: 3, d: '7 7' })}{arrow(336, 182, 412, 238, BAD, 4)}
    {r(422, 26, 186, 104, { r: 14, f: OKBG, c: OK, w: 3 })}{mono(515, 66, 'a1b2', INK, 25, 'middle')}{t(515, 104, 'antes: o bom', { c: OK, b: true })}
    {r(422, 196, 186, 104, { r: 14, f: MARK, c: BAD, w: 3 })}{mono(515, 236, 'e9f0', INK, 25, 'middle')}{t(515, 274, 'agora: o ruim', { c: BAD, b: true })}
  </>),
  'Escondido só pela metade': solo('O log mostra três linhas. A senha igual aparece como asteriscos. Com espaços ela aparece inteira. Em base64 ela aparece escrita de outro jeito', <>
    {r(10, 10, 600, 310, { r: 16, f: PANEL, c: STRONG })}{t(34, 48, 'a senha é gato123. O que o log mostra?', { a: 'start', b: true })}
    {[['escrita igual', '***', true], ['com espaços', 'g a t o 1 2 3', false], ['em base64', 'Z2F0bzEyMw==', false]].map(([a, b, ok], i) => <g key={a as string}>
      {r(28, 72 + i * 80, 564, 64, { r: 12, f: ok ? OKBG : MARK, c: ok ? OK : AMBER })}{t(46, 112 + i * 80, a as string, { a: 'start' })}{mono(250, 112 + i * 80, b as string, ok ? OK : BAD, 26)}{ico(ok ? EyeOff : Eye, 558, 104 + i * 80, 38, ok ? OK : BAD)}</g>)}
  </>),
  'Só a chave da porta certa': duo('Com todas as chaves, o job invadido abre código, pacotes e produção. Com uma chave só, ele abre apenas a leitura do código',
    bad('Todas as chaves', <>{doors([true, true, true])}{t(150, 288, 'invadido, abre tudo', { b: true, c: BAD })}</>),
    good('Uma chave', <>{doors([true, false, false])}{t(150, 288, 'invadido, abre pouco', { b: true, c: OK })}</>)),
} satisfies Drawings
