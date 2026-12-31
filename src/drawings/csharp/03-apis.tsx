import { Building2, Clock, Database, FileText, HeartPulse, KeyRound, Lock, LogIn, Server, ShieldCheck, Store, Truck, UserCheck, UserX } from 'lucide-react'
import { ACC, AMBER, arrow, bad, BAD, BG, clock, cross, duo, good, ico, INK, INK2, LINE, list, MARK, MUTE, o, OK, OKBG, p, PANEL, person, r, seal, SEL, side, solo, STRONG, t, tick, win, type Drawings } from '../kit'

/** Texto com letra de código. */
const mono = (x: number, y: number, text: string, c = INK, s = 22, a: 'start' | 'middle' | 'end' = 'middle') => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} style={{ fontFamily: 'ui-monospace, Consolas, monospace', whiteSpace: 'pre' }}>{text}</text>
/** Caixa com um texto no meio. */
const card = (x: number, y: number, w: number, h: number, text: string, c = STRONG, f = BG, b = true) => <g>{r(x, y, w, h, { r: 12, f, c, w: 3 })}{t(x + w / 2, y + h / 2 + 8, text, { b })}</g>

/** Desenhos dos exemplos de APIs com ASP.NET Core, pelo título do exemplo. */
export default {
  'Falhar no início': duo('Sem conferir, o programa sobe e o erro aparece às 3h, no primeiro pedido. Conferindo, o programa não sobe, e a pessoa vê na hora',
    bad('Ninguém confere', <>{card(20, 24, 120, 56, 'subiu', OK, OKBG)}{t(222, 60, '18h', { s: 26 })}{arrow(80, 88, 80, 134)}{card(20, 142, 120, 56, 'falhou', BAD, MARK)}{t(222, 178, '3h', { s: 26, b: true, c: BAD })}{person(222, 226, 'triste', 0.6)}{t(100, 296, 'todos dormindo', { b: true })}</>),
    good('Confere ao subir', <>{card(20, 24, 160, 56, 'não subiu', AMBER, MARK)}{t(238, 60, '18h', { s: 26, b: true, c: OK })}{r(20, 104, 260, 66, { r: 10, f: PANEL, c: STRONG })}{mono(150, 144, 'falta Frete:Url', BAD, 23)}{person(222, 212, 'feliz', 0.75)}{t(94, 240, 'você está', { b: true })}{t(94, 270, 'olhando', { b: true })}</>)),
  'Três vidas': solo('Duas requisições. Transient tem quatro objetos, um a cada uso. Scoped tem dois, um por requisição. Singleton tem um só, nas duas', <>
    {t(330, 36, '1ª requisição', { b: true })}{t(512, 36, '2ª requisição', { b: true })}{p('M421 18V320', { c: LINE, d: '6 7' })}
    {[['Transient', ACC, SEL], ['Scoped', AMBER, MARK], ['Singleton', OK, OKBG]].map(([n, c], i) => <g key={n}>{t(18, 100 + i * 94, n, { a: 'start', b: true, s: 25, c })}{i > 0 && p(`M12 ${46 + i * 94}H608`, { c: LINE, w: 2 })}</g>)}
    {[290, 370, 472, 552].map((x, i) => <g key={x}>{o(x, 92, 27, { f: SEL, c: ACC, w: 3 })}{t(x, 101, i + 1, { b: true, s: 25 })}</g>)}
    {[262, 444].map((x, i) => <g key={x}>{r(x, 158, 136, 56, { r: 28, f: MARK, c: AMBER, w: 3 })}{t(x + 68, 195, i + 1, { b: true, s: 25 })}</g>)}
    {r(262, 252, 318, 56, { r: 28, f: OKBG, c: OK, w: 3 })}{t(421, 289, '1', { b: true, s: 25 })}
  </>),
  'Preso no singleton': duo('O singleton guardou a loja A. A loja B pede e recebe o dado da loja A. Com o serviço scoped, cada loja recebe o seu',
    bad('Guardado no singleton', <>{ico(Store, 54, 66, 58, ACC)}{t(54, 122, 'loja A', { b: true })}{ico(Store, 54, 206, 58, AMBER)}{t(54, 262, 'loja B', { b: true })}{r(158, 92, 126, 118, { r: 14, f: SEL, c: ACC, w: 3 })}{ico(Lock, 221, 126, 36, ACC)}{t(221, 184, 'loja A', { b: true, c: ACC })}{arrow(92, 72, 150, 112, ACC)}{arrow(92, 208, 150, 184, AMBER)}{t(150, 306, 'B recebe o dado de A', { b: true, c: BAD })}</>),
    good('Um por requisição', <>{[['loja A', ACC, SEL], ['loja B', AMBER, MARK]].map(([n, c, f], i) => <g key={n}>{ico(Store, 54, 66 + i * 140, 58, c)}{t(54, 122 + i * 140, n, { b: true })}{arrow(92, 68 + i * 140, 150, 68 + i * 140, c)}{card(158, 34 + i * 140, 126, 68, n, c, f)}</g>)}{t(150, 306, 'cada uma com o seu', { b: true, c: OK })}</>)),
  'O campo que sumiu': solo('No banco há nome e telefone. A leitura leva só o nome para a tela. A tela salva nome e telefone vazio. No banco, o telefone fica vazio', <>
    {[['no banco', 14], ['na tela', 226], ['depois de salvar', 438]].map(([n, x], i) => <g key={n}>{r(x as number, 62, 168, 190, { r: 14, f: i === 2 ? MARK : BG, c: i === 2 ? BAD : STRONG, w: 3 })}{t((x as number) + 84, 42, n, { b: true })}{t((x as number) + 84, 112, 'Ana', { s: 26 })}{p(`M${(x as number) + 18} 142h132`, { c: LINE })}</g>)}
    {t(98, 200, '99999-1234', { s: 24, b: true, c: OK })}{t(310, 192, 'telefone', { c: INK2 })}{t(310, 222, 'não veio', { b: true, c: AMBER })}{t(522, 206, 'vazio', { s: 26, b: true, c: BAD })}
    {arrow(186, 156, 220, 156)}{arrow(398, 156, 432, 156)}{t(204, 300, 'ler', { b: true })}{t(416, 300, 'salvar', { b: true })}{p('M204 278V176M416 278V176', { c: MUTE, d: '5 6', w: 2 })}
  </>),
  'O status conta o que houve': solo('Três grupos. Números de 200: deu certo. De 400: quem chamou precisa mudar algo. De 500: o defeito é da API', <>
    {([['2xx', 'deu certo', ['200 aqui está', '201 criado', '204 sem corpo'], OK, OKBG], ['4xx', 'mude e repita', ['400 dado ruim', '404 não existe', '409 conflito'], AMBER, MARK], ['5xx', 'defeito meu', ['500 quebrei', '503 fora do ar'], BAD, BG]] as [string, string, string[], string, string][]).map(([n, d, l, c, f], i) => <g key={n}>
      {r(10 + i * 204, 12, 192, 306, { r: 16, f, c, w: 3 })}{t(106 + i * 204, 66, n, { s: 40, b: true, c })}{t(106 + i * 204, 106, d, { b: true })}{l.map((x, k) => <g key={x}>{t(106 + i * 204, 166 + k * 50, x)}</g>)}</g>)}
  </>),
  'Cada assunto traz as suas rotas': solo('O Program chama três métodos: MapPedidos, MapClientes e MapEstoque. Cada pasta tem as próprias rotas', <>
    {r(12, 74, 226, 188, { r: 14, f: PANEL, c: STRONG, w: 3 })}{t(125, 110, 'Program.cs', { b: true })}
    {['MapPedidos()', 'MapClientes()', 'MapEstoque()'].map((x, i) => <g key={x}>{mono(125, 154 + i * 42, x, ACC, 22)}{arrow(222, 147 + i * 42, 304, 62 + i * 106, INK2)}</g>)}
    {[['pasta Pedidos', '/pedidos'], ['pasta Clientes', '/clientes'], ['pasta Estoque', '/estoque']].map(([a, b], i) => <g key={a}>{r(312, 18 + i * 104, 296, 84, { r: 14, f: SEL, c: ACC, w: 3 })}{ico(FileText, 348, 60 + i * 104, 40, ACC)}{t(384, 52 + i * 104, a, { a: 'start', b: true })}{mono(384, 84 + i * 104, b, INK2, 22, 'start')}</g>)}
  </>),
  'Entrar e voltar': solo('A requisição passa por erros, login, loja e chega à rota. A resposta volta pelas mesmas etapas, na ordem contrária', <>
    {([['erros', ShieldCheck], ['login', LogIn], ['loja', Store], ['rota', Server]] as const).map(([n, I], i) => <g key={n}>{r(74 + i * 136, 62, 108, 196, { r: 14, f: i === 3 ? OKBG : SEL, c: i === 3 ? OK : ACC, w: 3 })}{ico(I, 128 + i * 136, 160, 46, i === 3 ? OK : ACC)}{t(128 + i * 136, 44, n, { b: true, s: 24 })}</g>)}
    {list(4, (i) => arrow(i === 0 ? 12 : 50 + i * 136, 100, 68 + i * 136, 100, ACC, 4))}{list(4, (i) => arrow(i === 0 ? 68 : 68 + i * 136, 224, i === 0 ? 12 : 50 + i * 136 - 0, 224, AMBER, 4))}
    {t(200, 304, 'a requisição entra', { b: true, c: ACC })}{t(462, 304, 'a resposta volta', { b: true, c: AMBER })}
  </>),
  'Trocar duas linhas': duo('Com a loja antes do login, o usuário está vazio e a resposta é 403. Com o login antes, a loja é achada e a rota responde',
    bad('Loja antes do login', <>{card(40, 20, 220, 56, '1. loja', AMBER, MARK)}{t(150, 112, 'usuário: vazio', { c: BAD, b: true })}{arrow(150, 126, 150, 160)}{r(40, 168, 220, 56, { r: 12, c: MUTE, d: '8 7' })}{t(150, 204, '2. login', { c: INK2 })}{t(150, 290, '403 para todos', { s: 26, b: true, c: BAD })}</>),
    good('Login antes da loja', <>{card(40, 20, 220, 56, '1. login', OK, OKBG)}{t(150, 112, 'usuário: Ana', { c: OK, b: true })}{arrow(150, 126, 150, 160)}{card(40, 168, 220, 56, '2. loja', OK, OKBG)}{t(150, 252, 'loja da Ana', { c: OK, b: true })}{t(150, 296, 'a rota responde', { s: 24, b: true })}</>)),
  'O erro de fora e o de dentro': duo('O cliente vê: não foi possível concluir, número 7f3a. O log mostra o número 7f3a, a exceção e a linha do código',
    side('O cliente vê', <>{win(<>{t(150, 104, 'Não foi possível')}{t(150, 134, 'concluir.')}{r(66, 176, 168, 56, { r: 10, f: SEL, c: ACC })}{mono(150, 212, 'nº 7f3a', ACC, 25)}{t(150, 282, 'sem detalhe', { c: INK2 })}</>)}</>),
    side('O log guarda', <>{win(<>{r(66, 60, 168, 46, { r: 10, f: SEL, c: ACC })}{mono(150, 91, 'nº 7f3a', ACC, 25)}{mono(24, 148, 'Single()', BAD, 22, 'start')}{mono(24, 182, 'achou 2 linhas', INK, 22, 'start')}{mono(24, 224, 'Pedidos.cs:41', INK2, 22, 'start')}{t(150, 282, 'tudo para o conserto', { c: INK2 })}</>)}</>)),
  '401 ou 403': duo('No 401, a porta pergunta quem é você. No 403, a porta reconhece a Ana, mas a sala dela não é esta',
    side('401', <>{ico(UserX, 150, 88, 104, AMBER)}{t(150, 186, 'quem é você?', { s: 27, b: true })}{t(150, 236, 'sem login, ou vencido')}{t(150, 288, 'entre de novo', { b: true, c: AMBER })}</>),
    side('403', <>{ico(UserCheck, 108, 88, 96, OK)}{ico(Lock, 222, 92, 66, BAD)}{t(150, 186, 'oi, Ana. Não pode.', { s: 27, b: true })}{t(150, 236, 'falta a permissão')}{t(150, 288, 'entrar não resolve', { b: true, c: BAD })}</>)),
  'A loja vem do token': duo('Com a loja no corpo, quem é da loja A escreve loja B, e a API grava na B. Com a loja no token assinado, a API grava na A',
    bad('No corpo', <>{person(56, 62, 'neutra', 0.8)}{t(56, 156, 'da loja A', { b: true })}{r(118, 30, 164, 104, { r: 12, f: MARK, c: AMBER, w: 3 })}{mono(200, 72, 'loja: B', BAD, 25)}{t(200, 112, 'ele escreveu')}{arrow(200, 142, 200, 190, BAD)}{ico(Building2, 200, 224, 54, BAD)}{t(150, 296, 'gravou na loja B', { b: true, c: BAD })}</>),
    good('No token', <>{person(56, 62, 'neutra', 0.8)}{t(56, 156, 'da loja A', { b: true })}{r(118, 30, 164, 104, { r: 12, f: OKBG, c: OK, w: 3 })}{ico(KeyRound, 146, 62, 30, OK)}{mono(216, 70, 'loja: A', OK, 25)}{t(200, 112, 'assinado')}{arrow(200, 142, 200, 190, OK)}{ico(Building2, 200, 224, 54, OK)}{t(150, 296, 'gravou na loja A', { b: true, c: OK })}</>)),
  'O crachá cancelado': solo('O token diz versão 3, e vence às 18h. No banco, a versão do usuário é 4. A API compara e responde 401', <>
    {r(14, 66, 190, 178, { r: 16, f: SEL, c: ACC, w: 3 })}{ico(KeyRound, 109, 104, 44, ACC)}{t(109, 162, 'versão 3', { s: 27, b: true })}{t(109, 206, 'vale até 18h')}{t(109, 290, 'o token', { b: true, c: ACC })}
    {t(310, 172, '≠', { s: 76, b: true, c: BAD })}{t(310, 108, 'compara', { b: true })}
    {r(416, 66, 190, 178, { r: 16, f: OKBG, c: OK, w: 3 })}{ico(Database, 511, 104, 44, OK)}{t(511, 162, 'versão 4', { s: 27, b: true })}{t(511, 206, 'mudou às 10h')}{t(511, 290, 'o banco', { b: true, c: OK })}
    {t(310, 262, '401', { s: 38, b: true, c: BAD })}{t(310, 298, 'entre de novo')}
  </>),
  'Pela porta ou pela janela': duo('O teste que chama o método pula o login e a loja. O teste que chama o endereço passa pelo login, pela loja e chega ao método',
    bad('Chama o método', <>{['login', 'loja'].map((x, i) => <g key={x}>{r(22, 34 + i * 76, 150, 56, { r: 12, c: MUTE, d: '8 7' })}{t(97, 70 + i * 76, x, { c: INK2 })}</g>)}{card(22, 186, 150, 56, 'método', OK, OKBG)}{t(236, 66, 'teste', { b: true, c: AMBER })}{p('M236 80V214', { c: AMBER, w: 4 })}{arrow(236, 214, 182, 214, AMBER, 4)}{t(150, 294, 'não viu a fila', { b: true, c: BAD })}</>),
    good('Chama o endereço', <>{t(97, 26, 'teste', { b: true, c: OK })}{['login', 'loja', 'método'].map((x, i) => <g key={x}>{arrow(97, 36 + i * 80, 97, 58 + i * 80, OK, 4)}{card(22, 62 + i * 80, 150, 50, x, OK, OKBG)}{tick(208, 88 + i * 80, 1.2)}</g>)}{t(150, 306, 'passou por tudo', { b: true, c: OK })}</>)),
  'Um dublê no lugar da transportadora': duo('A transportadora de verdade demora 8 segundos e às vezes cai. O dublê responde 20 reais na hora',
    side('De verdade', <>{ico(Truck, 150, 72, 100, INK2)}{clock(84, 180, 34, 40, AMBER)}{t(200, 188, '8 segundos', { b: true, c: AMBER })}{cross(84, 256, 1.4)}{t(200, 264, 'às vezes cai', { b: true, c: BAD })}</>),
    side('Dublê', <>{r(84, 22, 132, 104, { r: 16, c: OK, d: '9 7', w: 3 })}{ico(Truck, 150, 74, 80, OK)}{t(150, 176, 'frete: R$ 20', { s: 27, b: true })}{t(150, 222, 'na hora, sempre')}{t(150, 272, 'você escolhe', { b: true, c: OK })}{t(150, 300, 'a resposta', { b: true, c: OK })}</>)),
  'Vivo não é pronto': solo('O banco parou. Vivo responde sim, então ninguém reinicia. Pronto responde não, então os pedidos vão para depois', <>
    {r(212, 88, 196, 130, { r: 18, f: PANEL, c: STRONG, w: 3 })}{ico(Server, 310, 132, 56, INK2)}{t(310, 194, 'a API', { b: true })}{p('M310 222V252', { c: MUTE, d: '6 6', w: 3 })}{cross(310, 238, 1)}{ico(Database, 270, 288, 50, BAD)}{t(302, 296, 'banco parado', { a: 'start', b: true, c: BAD })}
    {r(10, 40, 180, 168, { r: 16, f: OKBG, c: OK, w: 3 })}{ico(HeartPulse, 60, 82, 44, OK)}{t(122, 90, 'vivo?', { b: true, s: 25 })}{seal(100, 134, true, 0.8)}{t(100, 188, 'não reinicie', { b: true })}
    {r(430, 40, 180, 168, { r: 16, f: MARK, c: AMBER, w: 3 })}{ico(Clock, 468, 82, 44, AMBER)}{t(548, 90, 'pronto?', { b: true, s: 25 })}{seal(520, 134, false, 0.8)}{t(520, 188, 'espere', { b: true })}
  </>),
} satisfies Drawings
