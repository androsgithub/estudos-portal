import { Box, BrainCircuit, ClipboardList, Database, FileText, Folder, Hammer, Hourglass, KeyRound, LockOpen, Monitor, Package, RotateCw, Search, Settings, User, Zap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { ACC, AMBER, arrow, bad, BAD, BG, cross, duo, good, ico, INK, INK2, list, MARK, MUTE, o, OK, OKBG, p, PANEL, r, seal, SEL, side, solo, STRONG, t, tick, win, type Drawings } from '../kit'

const pod = (x: number, y: number, c = OK) => <g>{r(x, y, 52, 52, { r: 12, f: c === OK ? OKBG : MARK, c, w: 3 })}{ico(Box, x + 26, y + 26, 30, c)}</g>
/** Nó: uma máquina com o nome e os Pods dentro. */
const node = (x: number, y: number, w: number, h: number, name: string, inside: ReactNode, off = false) => <g>
  {r(x, y, w, h, { r: 14, f: off ? PANEL : SEL, c: off ? MUTE : ACC, w: 3, d: off ? '8 7' : undefined })}{t(x + 18, y + h / 2 + 8, name, { a: 'start', b: true, c: off ? MUTE : ACC })}{inside}
</g>
const piece = (x: number, y: number, w: number, Icon: LucideIcon, name: string, c = INK2) => <g>{r(x, y, w, 72, { r: 12, c, w: 3 })}{ico(Icon, x + 34, y + 36, 38, c)}{t(x + 62, y + 44, name, { a: 'start' })}</g>

/** Texto de terminal, com letra de código. */
const mono = (x: number, y: number, text: string, c = INK, s = 22, a: 'start' | 'middle' | 'end' = 'start') => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} style={{ fontFamily: 'ui-monospace, Consolas, monospace' }}>{text}</text>
/** Volume: um disco. */
const disk = (x: number, y: number, w: number, h: number) => <g>{p(`M${x} ${y}v${h}a${w / 2} 15 0 0 0 ${w} 0v${-h}`, { f: BG, c: OK, w: 3 })}<ellipse cx={x + w / 2} cy={y} rx={w / 2} ry={15} fill={BG} stroke={OK} strokeWidth={3} /></g>
/** Pod com a versão escrita: v1 em laranja, v2 em verde. */
const ver = (x: number, y: number, v: string) => <g>{r(x, y, 72, 50, { r: 12, f: v === 'v2' ? OKBG : MARK, c: v === 'v2' ? OK : AMBER, w: 3 })}{t(x + 36, y + 33, v, { b: true, c: v === 'v2' ? OK : AMBER })}</g>
const service = (x: number, y: number, w: number, name: string) => <g>{r(x, y, w, 92, { r: 16, f: SEL, c: ACC, w: 3 })}{t(x + w / 2, y + 38, 'Service', { c: ACC, b: true })}{mono(x + w / 2, y + 72, name, INK, 24, 'middle')}</g>
const conf = (value: string) => <g>{r(30, 12, 240, 72, { r: 12, f: BG, c: STRONG })}{t(150, 42, 'ConfigMap', { c: INK2 })}{mono(150, 72, value, OK, 23, 'middle')}</g>
const papers = (Icon: LucideIcon, rows: string[], c: string, f: string) => <>{ico(Icon, 150, 52, 64, c)}{rows.map((x, i) => <g key={x}>{r(24, 106 + i * 70, 252, 56, { r: 12, f, c, w: 2.5 })}{t(150, 142 + i * 70, x)}</g>)}</>

export default {
  'Quem decide e quem executa': solo('O plano de controle, à esquerda, decide. Dois nós de trabalho, à direita, executam, cada um com dois Pods', <>
    {r(12, 52, 226, 226, { r: 18, f: MARK, c: AMBER, w: 3 })}{ico(BrainCircuit, 125, 122, 84, AMBER)}{t(125, 206, 'plano de controle', { b: true })}{t(125, 244, 'decide', { c: INK2 })}
    {arrow(248, 136, 326, 92)}{arrow(248, 196, 326, 238)}
    {node(338, 28, 270, 116, 'nó 1', <>{pod(448, 60)}{pod(524, 60)}</>)}{node(338, 180, 270, 116, 'nó 2', <>{pod(448, 212)}{pod(524, 212)}</>)}
    {t(473, 170, 'executam', { c: INK2 })}
  </>),
  'Tudo passa por uma porta': solo('Você, o scheduler e o kubelet se ligam ao API server, no centro. Só o API server se liga ao etcd', <>
    {r(218, 122, 184, 86, { r: 16, f: SEL, c: ACC, w: 4 })}{t(310, 174, 'API server', { b: true, s: 26, c: ACC })}
    {piece(12, 24, 176, User, 'você')}{piece(12, 234, 176, Search, 'scheduler')}{piece(432, 24, 176, Zap, 'kubelet')}
    {r(432, 234, 176, 72, { r: 12, f: MARK, c: AMBER, w: 3 })}{ico(Database, 466, 270, 38, AMBER)}{t(494, 278, 'etcd', { a: 'start' })}
    {arrow(172, 102, 226, 128)}{arrow(172, 228, 226, 202)}{arrow(448, 102, 394, 128)}{arrow(394, 202, 448, 228, AMBER, 4)}
  </>),
  'Um cluster dentro do Docker': solo('Dentro do seu PC está o Docker. Dentro dele, dois containers fazem o papel de nós, e os Pods ficam dentro deles', <>
    {r(8, 8, 604, 314, { r: 18, f: PANEL, c: STRONG, w: 3 })}{ico(Monitor, 40, 40, 34, INK2)}{t(66, 48, 'seu PC', { a: 'start', b: true })}
    {r(34, 70, 552, 234, { r: 16, f: BG, c: AMBER, w: 3 })}{t(56, 106, 'Docker', { a: 'start', b: true, c: AMBER })}
    {[56, 322].map((x, i) => <g key={x}>{r(x, 124, 242, 160, { r: 14, f: SEL, c: ACC, w: 3 })}{t(x + 121, 156, i ? 'container = nó 2' : 'container = nó 1', { b: true, c: ACC })}{pod(x + 56, 184)}{pod(x + 134, 184)}{t(x + 121, 270, 'Pods', { c: INK2 })}</g>)}
  </>),
  'Uma máquina cai': duo('Antes, três nós com um Pod cada. Depois, o nó 2 parou, e o nó 3 tem dois Pods', ...([false, true].map((down) => side(down ? 'Depois' : 'Antes', <>
    {node(16, 16, 268, 88, 'nó 1', pod(214, 34))}
    {node(16, 120, 268, 88, 'nó 2', down ? <>{p('M214 144h52v40h-52z', { c: MUTE, d: '6 6' })}{cross(240, 164, 1.1, BAD)}</> : pod(214, 138), down)}
    {node(16, 224, 268, 88, 'nó 3', <>{pod(214, 242)}{down && pod(148, 242, AMBER)}</>)}
    {down && t(114, 277, 'novo', { c: INK, a: 'middle' })}
  </>)) as [ReturnType<typeof side>, ReturnType<typeof side>])),
  'Dois containers, um endereço': solo('Um Pod com dois containers, o programa e o de logs. Os dois têm o mesmo IP, falam por localhost e ligam o mesmo volume', <>
    {r(10, 10, 600, 310, { r: 18, f: OKBG, c: OK, w: 3 })}{t(34, 48, 'Pod', { a: 'start', b: true, c: OK })}{mono(586, 48, 'IP 10.1.0.7', INK, 22, 'end')}
    {[['programa', 36, Box], ['logs', 390, FileText]].map(([n, x, I]) => <g key={n as string}>{r(x as number, 70, 194, 104, { r: 14, f: SEL, c: ACC, w: 3 })}{ico(I as LucideIcon, (x as number) + 97, 106, 44, ACC)}{t((x as number) + 97, 160, n as string, { b: true })}</g>)}
    {arrow(310, 122, 382, 122)}{arrow(310, 122, 238, 122)}{mono(310, 100, 'localhost', INK, 22, 'middle')}
    {disk(225, 242, 170, 50)}{t(310, 288, 'volume', { b: true })}{arrow(133, 180, 214, 246)}{arrow(487, 180, 406, 246)}
  </>),
  'Três andares': solo('O Deployment fica em cima e troca a versão. Ele cria o ReplicaSet, que conta as cópias. O ReplicaSet cria três Pods, que rodam o programa', <>
    {r(20, 14, 300, 70, { r: 14, f: SEL, c: ACC, w: 3 })}{t(170, 57, 'Deployment', { b: true, c: ACC })}{t(352, 57, 'troca a versão', { a: 'start' })}
    {arrow(170, 90, 170, 122)}
    {r(20, 128, 300, 70, { r: 14, f: MARK, c: AMBER, w: 3 })}{t(170, 171, 'ReplicaSet', { b: true, c: AMBER })}{t(352, 171, 'conta as cópias', { a: 'start' })}
    {[72, 170, 268].map((x) => arrow(x, 204, x, 238))}{[46, 144, 242].map((x) => <g key={x}>{pod(x, 246)}</g>)}
    {t(352, 280, 'rodam o programa', { a: 'start' })}
  </>),
  'Solto ou cuidado': duo('Um Pod solto é apagado e some. Um Pod de Deployment é apagado e outro, com nome novo, entra no lugar',
    bad('Pod solto', <>{p('M106 60h88v88h-88z', { c: MUTE, d: '8 7' })}{cross(150, 104, 2)}{mono(150, 184, 'loja', INK, 22, 'middle')}{t(150, 262, 'ninguém repõe', { c: BAD, b: true })}</>),
    good('No Deployment', <>{p('M30 60h88v88h-88z', { c: MUTE, d: '8 7' })}{cross(74, 104, 2, MUTE)}{mono(74, 184, 'loja-x2k', MUTE, 22, 'middle')}{arrow(128, 104, 172, 104)}
      <g transform="translate(182 60) scale(1.7)">{pod(0, 0)}</g>{mono(226, 184, 'loja-9pq', INK, 22, 'middle')}{t(150, 262, 'entra outro no lugar', { c: OK, b: true })}</>)),
  'Um entra, outro sai': solo('Quatro momentos da troca. Três Pods na versão 1. Depois três na 1 e um na 2. Depois dois na 1 e um na 2. No fim, três na versão 2', <>
    {[[3, 0], [3, 1], [2, 1], [0, 3]].map(([a, b], i) => <g key={i}>{t(74 + i * 158, 30, ['antes', 'um a mais', 'um sai', 'no fim'][i], { b: true })}
      {list(a, (k) => ver(38 + i * 158, 48 + k * 58, 'v1'))}{list(b, (k) => ver(38 + i * 158, 48 + (a + k) * 58, 'v2'))}
      {i < 3 && arrow(120 + i * 158, 134, 182 + i * 158, 134)}</g>)}
    {t(310, 314, 'sempre há 3 prontos', { c: OK, b: true })}
  </>),
  'Um nome que não muda': solo('A API chama o Service pelo nome loja. O Service manda para três Pods. O do meio é novo e tem outro IP', <>
    {r(10, 116, 116, 92, { r: 14, c: INK2, w: 3 })}{t(68, 170, 'API', { b: true, s: 24 })}{arrow(132, 162, 194, 162)}
    {service(202, 116, 150, 'loja')}
    {[['10.1.0.4', 20], ['10.1.0.9', 136], ['10.1.0.6', 252]].map(([ip, y], i) => <g key={ip}>{arrow(358, 162, 412, (y as number) + 26)}{pod(422, y as number, i === 1 ? AMBER : OK)}{mono(486, (y as number) + 34, ip as string)}</g>)}
    {t(486, 206, 'novo', { a: 'start', b: true, c: AMBER })}
  </>),
  'A etiqueta certa': solo('O Service procura a etiqueta app igual a loja. Dois Pods têm essa etiqueta e recebem pedidos. O terceiro tem app igual a lojinha e não recebe', <>
    {r(10, 104, 200, 122, { r: 16, f: SEL, c: ACC, w: 3 })}{t(110, 140, 'Service', { b: true, c: ACC })}{t(110, 172, 'procura')}{mono(110, 204, 'app=loja', INK, 23, 'middle')}
    {['app=loja', 'app=loja', 'app=lojinha'].map((l, i) => <g key={i}>{i < 2 ? arrow(218, 156, 292, 52 + i * 112) : <>{p('M218 176L286 268', { c: MUTE, d: '7 7' })}{cross(252, 222, 1)}</>}{pod(304, 26 + i * 112, i < 2 ? OK : AMBER)}{mono(372, 60 + i * 112, l)}{i < 2 && tick(566, 52 + i * 112, 1.1)}</g>)}
  </>),
  'Do mais fechado ao mais aberto': solo('Três caixas, uma dentro da outra. Dentro, o ClusterIP, só dentro do cluster. Em volta, o NodePort, uma porta em cada nó. Por fora, o LoadBalancer, um endereço para a internet', <>
    {r(8, 8, 604, 314, { r: 20, f: MARK, c: AMBER, w: 3 })}{t(32, 48, 'LoadBalancer', { a: 'start', b: true, c: AMBER })}{t(588, 48, 'endereço de fora', { a: 'end' })}
    {r(36, 72, 548, 226, { r: 18, f: SEL, c: ACC, w: 3 })}{t(60, 112, 'NodePort', { a: 'start', b: true, c: ACC })}{t(560, 112, 'uma porta em cada nó', { a: 'end' })}
    {r(64, 136, 492, 138, { r: 16, f: OKBG, c: OK, w: 3 })}{t(88, 176, 'ClusterIP', { a: 'start', b: true, c: OK })}{t(532, 176, 'só dentro do cluster', { a: 'end' })}
    {[204, 284, 364].map((x) => <g key={x}>{pod(x, 200)}</g>)}
  </>),
  'Um endereço, dois programas': solo('O pedido chega em loja ponto com. Se o caminho é barra blog, vai para o Service blog. Se é barra api, vai para o Service api', <>
    {ico(User, 44, 164, 62, INK2)}{arrow(84, 164, 126, 164)}
    {r(134, 66, 196, 196, { r: 18, f: MARK, c: AMBER, w: 3 })}{t(232, 104, 'loja.com', { b: true, c: AMBER })}{mono(232, 164, '/blog', INK, 24, 'middle')}{p('M156 190h152', { c: AMBER, w: 2 })}{mono(232, 230, '/api', INK, 24, 'middle')}
    {arrow(338, 156, 402, 98)}{arrow(338, 222, 402, 246)}{service(410, 40, 130, 'blog')}{service(410, 200, 130, 'api')}
    {pod(554, 60)}{pod(554, 220)}
  </>),
  'Uma imagem, dois ambientes': solo('A mesma imagem, loja 1.4, vai para teste e para produção. Em cada um, o ConfigMap dá um banco diferente', <>
    {r(12, 112, 160, 106, { r: 14, f: MARK, c: AMBER, w: 3 })}{ico(Package, 92, 148, 44, AMBER)}{mono(92, 202, 'loja:1.4', INK, 22, 'middle')}
    {arrow(180, 146, 236, 92)}{arrow(180, 184, 236, 238)}
    {[['teste', 'banco-teste', 14], ['produção', 'banco-prod', 172]].map(([n, b, y]) => <g key={n as string}>{r(246, y as number, 362, 144, { r: 16, f: SEL, c: ACC, w: 3 })}{t(268, (y as number) + 36, n as string, { a: 'start', b: true, c: ACC })}
      {pod(268, (y as number) + 66)}{r(344, (y as number) + 54, 244, 74, { r: 10, c: STRONG })}{t(360, (y as number) + 84, 'ConfigMap', { a: 'start', c: INK2, s: 21 })}{mono(360, (y as number) + 114, b as string)}</g>)}
  </>),
  'Variável ou arquivo': duo('O ConfigMap mudou para verde. O Pod com variável continua azul. O Pod com arquivo já está verde',
    side('Variável', <>{conf('verde')}{arrow(150, 88, 150, 134, MUTE)}{r(50, 142, 200, 112, { r: 16, f: MARK, c: AMBER, w: 3 })}{t(150, 182, 'Pod')}{mono(150, 222, 'COR=azul', INK, 23, 'middle')}{t(150, 300, 'só num Pod novo', { b: true, c: AMBER })}</>),
    side('Arquivo', <>{conf('verde')}{arrow(150, 88, 150, 134, OK)}{r(50, 142, 200, 112, { r: 16, f: OKBG, c: OK, w: 3 })}{t(150, 182, 'Pod')}{mono(150, 222, 'cor: verde', INK, 23, 'middle')}{t(150, 300, 'muda sozinho', { b: true, c: OK })}</>)),
  'Base64 não esconde': solo('A palavra segredo vira um texto estranho com um comando. Outro comando devolve a palavra segredo', <>
    {[['segredo', 20, OK, OKBG], ['c2VncmVkbw==', 130, AMBER, MARK], ['segredo', 240, OK, OKBG]].map(([w, y, c, f], i) => <g key={i}>{r(30, y as number, 270, 66, { r: 14, f: f as string, c: c as string, w: 3 })}{mono(165, (y as number) + 42, w as string, INK, 25, 'middle')}</g>)}
    {arrow(165, 92, 165, 122)}{arrow(165, 202, 165, 232)}{mono(330, 116, 'base64')}{mono(330, 226, 'base64 -d')}
    {ico(LockOpen, 532, 156, 84, BAD)}{t(532, 232, 'sem chave', { b: true, c: BAD })}
  </>),
  'O que vai em cada um': duo('No ConfigMap ficam o nível do log, o endereço do site e o idioma. No Secret ficam a senha do banco, a chave da API e o certificado',
    side('ConfigMap', papers(Settings, ['nível do log', 'endereço do site', 'idioma'], ACC, SEL)), side('Secret', papers(KeyRound, ['senha do banco', 'chave da API', 'certificado'], AMBER, MARK))),
  'Vivo ou pronto': duo('Quando a liveness falha, o container reinicia. Quando a readiness falha, o Pod fica ligado e o Service para de mandar pedidos',
    side('Liveness falhou', <>{ico(RotateCw, 150, 128, 170, BAD, 1.2)}<g transform="translate(106 84) scale(1.7)">{pod(0, 0, AMBER)}</g>{t(150, 274, 'o container reinicia', { b: true, c: BAD })}</>),
    side('Readiness falhou', <>{service(80, 20, 140, 'loja')}{arrow(104, 120, 72, 162)}{p('M196 120L228 162', { c: MUTE, d: '7 7' })}{cross(212, 142, 1)}{pod(44, 172)}{pod(206, 172, AMBER)}{t(150, 274, 'sai da fila e espera', { b: true, c: AMBER })}</>)),
  'Esperar o programa ligar': solo('Linha do tempo. De 0 a 60 segundos só a startup testa. Quando ela passa, começam a liveness e a readiness', <>
    {[['startup', 0], ['liveness', 1], ['readiness', 2]].map(([n, i]) => <g key={n as string}>{t(16, 66 + (i as number) * 74, n as string, { a: 'start', b: true })}
      {i === 0 ? r(140, 34, 220, 48, { r: 10, f: MARK, c: AMBER, w: 3 }) : <>{p(`M146 ${58 + (i as number) * 74}H352`, { c: MUTE, d: '6 8' })}{r(364, 34 + (i as number) * 74, 240, 48, { r: 10, f: OKBG, c: OK, w: 3 })}</>}</g>)}
    {t(250, 66, 'testa a partida')}{t(484, 140, 'começa agora')}{t(484, 214, 'começa agora')}
    {p('M362 20V252', { c: OK, w: 3 })}{p('M140 262H604', { c: INK2 })}{t(140, 296, '0 s')}{t(362, 296, '60 s: ligou', { b: true, c: OK })}
  </>),
  'O mínimo e o teto': solo('Uma barra é a memória do nó. O começo é o requests, reservado para o Pod. Dali até o limits, ele pode crescer. O resto fica para os outros', <>
    {t(20, 40, 'memória do nó', { a: 'start', b: true })}{r(20, 110, 580, 92, { r: 14, f: PANEL, c: STRONG, w: 3 })}
    {r(20, 110, 190, 92, { r: 14, f: OKBG, c: OK, w: 3 })}{p('M210 110h176v92h-176z', { c: AMBER, f: MARK, d: '9 7', w: 3 })}
    {t(115, 164, 'reservado')}{t(298, 164, 'pode crescer')}{t(492, 164, 'dos outros', { c: INK2 })}
    {p('M210 96V218', { c: OK, w: 4 })}{t(210, 250, 'requests', { b: true, c: OK })}{p('M386 96V218', { c: AMBER, w: 4 })}{t(386, 250, 'limits', { b: true, c: AMBER })}
    {t(210, 280, 'o mínimo', { c: INK2 })}{t(386, 280, 'o máximo', { c: INK2 })}
  </>),
  'CPU espera, memória não': duo('A CPU bate no limite e o programa fica lento. A memória passa do limite e o processo é morto, com o aviso OOMKilled',
    side('CPU', <>{r(40, 60, 220, 50, { r: 10, f: PANEL, c: STRONG })}{r(40, 60, 160, 50, { r: 10, f: AMBER })}{p('M200 42V128', { c: INK, w: 4 })}{t(200, 32, 'limite')}{ico(Hourglass, 150, 196, 84, AMBER)}{t(150, 288, 'fica lento', { b: true, c: AMBER })}</>),
    side('Memória', <>{r(40, 60, 220, 50, { r: 10, f: PANEL, c: STRONG })}{r(40, 60, 204, 50, { r: 10, f: BAD })}{p('M200 42V128', { c: INK, w: 4 })}{t(200, 32, 'limite')}<g transform="translate(106 150) scale(1.7)">{pod(0, 0, AMBER)}</g>{cross(150, 194, 2.6)}{mono(150, 288, 'OOMKilled', BAD, 23, 'middle')}</>)),
  'O Pod vai, os dados ficam': duo('Sem volume, o banco novo está vazio. Com volume, o banco novo se liga ao mesmo disco e acha os dados',
    bad('Sem volume', <>{p('M30 46h88v88h-88z', { c: MUTE, d: '8 7' })}{cross(74, 90, 2, MUTE)}{arrow(128, 90, 172, 90)}<g transform="translate(182 46) scale(1.7)">{pod(0, 0, AMBER)}</g>{t(74, 168, 'banco')}{t(226, 168, 'banco novo')}{t(150, 262, 'começa vazio', { b: true, c: BAD })}</>),
    good('Com volume', <>{p('M30 46h88v88h-88z', { c: MUTE, d: '8 7' })}{cross(74, 90, 2, MUTE)}<g transform="translate(182 46) scale(1.7)">{pod(0, 0)}</g>{p('M74 142L112 196', { c: MUTE, d: '7 7' })}{arrow(226, 142, 190, 192, OK)}{disk(85, 216, 130, 56)}{t(150, 264, 'dados', { b: true })}</>)),
  'Um pedido de disco': solo('O Pod cita o pedido, chamado PVC, de 1 giga. O pedido se junta a um disco, chamado PV, que tem 1 giga', <>
    <g transform="translate(22 114) scale(1.9)">{pod(0, 0)}</g>{t(71, 250, 'Pod', { b: true })}{arrow(130, 164, 186, 164)}{t(158, 144, 'usa')}
    {r(196, 92, 172, 144, { r: 14, f: MARK, c: AMBER, w: 3 })}{ico(ClipboardList, 282, 132, 46, AMBER)}{t(282, 184, 'pedido (PVC)', { b: true })}{mono(282, 216, '1 GB', INK, 22, 'middle')}
    {arrow(378, 164, 440, 164)}{t(409, 144, 'acha')}{disk(452, 116, 140, 98)}{t(522, 172, 'disco (PV)', { b: true })}{mono(522, 204, '1 GB', INK, 22, 'middle')}
  </>),
  'Quem cria o disco': solo('Chega um pedido de 1 giga. A StorageClass recebe e cria um disco novo de 1 giga', <>
    {r(14, 104, 156, 122, { r: 14, f: MARK, c: AMBER, w: 3 })}{ico(ClipboardList, 92, 144, 46, AMBER)}{mono(92, 206, '1 GB', INK, 23, 'middle')}{t(92, 262, 'o pedido', { b: true })}
    {arrow(180, 164, 224, 164)}{r(234, 84, 164, 162, { r: 18, f: SEL, c: ACC, w: 3 })}{ico(Hammer, 316, 144, 64, ACC)}{t(316, 218, 'StorageClass', { b: true, c: ACC })}
    {arrow(408, 164, 452, 164)}{disk(464, 122, 136, 88)}{mono(532, 188, '1 GB', INK, 23, 'middle')}{t(532, 262, 'disco novo', { b: true, c: OK })}
  </>),
  'Cada um com o seu': solo('Três Pods, banco-0, banco-1 e banco-2, cada um com o seu disco. O banco-1 caiu e voltou com o mesmo nome e o mesmo disco', <>
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 206} 0)`}>
      {r(12, 48, 184, 92, { r: 16, f: i === 1 ? MARK : OKBG, c: i === 1 ? AMBER : OK, w: 3 })}{mono(104, 102, `banco-${i}`, INK, 25, 'middle')}
      {arrow(104, 148, 104, 192)}{disk(44, 214, 120, 60)}{mono(104, 262, `dados-${i}`, INK, 22, 'middle')}</g>)}
    {t(310, 30, 'caiu e voltou', { b: true, c: AMBER })}
  </>),
  'Onde parou': solo('Quatro passos: achar um nó, baixar a imagem, ligar o programa, continuar ligado. Embaixo do primeiro está Pending, do segundo ImagePullBackOff e do terceiro CrashLoopBackOff', <>
    {[['achar um nó', 'Pending', AMBER], ['baixar a imagem', 'ImagePullBackOff', AMBER], ['ligar o programa', 'CrashLoopBackOff', BAD], ['continuar ligado', 'Running', OK]].map(([a, b, c], i) => <g key={a}>
      {o(36, 48 + i * 78, 22, { f: SEL, c: ACC, w: 3 })}{t(36, 56 + i * 78, String(i + 1), { b: true, c: ACC })}{i < 3 && p(`M36 ${74 + i * 78}v26`, { c: ACC })}
      {t(76, 56 + i * 78, a, { a: 'start', b: true })}{t(276, 56 + i * 78, i < 3 ? 'parou?' : 'chegou:', { a: 'start', c: INK2 })}{mono(366, 56 + i * 78, b, c, 24)}</g>)}
  </>),
  'Três comandos, nesta ordem': solo('Primeiro kubectl get pods mostra o estado. Depois kubectl describe pod mostra os eventos. Por último kubectl logs mostra o que o programa disse', <>
    {[['kubectl get pods', 'o estado'], ['kubectl describe pod', 'os eventos'], ['kubectl logs', 'o programa']].map(([a, b], i) => <g key={a}>
      {r(16, 20 + i * 102, 588, 74, { r: 14, f: SEL, c: ACC, w: 3 })}{o(56, 57 + i * 102, 21, { f: BG, c: ACC, w: 3 })}{t(56, 65 + i * 102, String(i + 1), { b: true, c: ACC })}
      {mono(94, 65 + i * 102, a, INK, 24)}{t(584, 65 + i * 102, b, { a: 'end', b: true })}{i < 2 && arrow(56, 98 + i * 102, 56, 118 + i * 102, ACC)}</g>)}
  </>),
  'Cada vez mais devagar': solo('Linha do tempo com quatro quedas. A espera entre elas cresce: 10, 20 e 40 segundos', <>
    {p('M20 190H600', { c: INK2, w: 3 })}
    {[40, 110, 250, 530].map((x, i) => <g key={x}>{o(x, 190, 20, { f: BAD })}{cross(x, 190, 0.8, BG)}{i > 0 && <>{p(`M${[40, 110, 250][i - 1] + 6} 160Q${(x + [40, 110, 250][i - 1]) / 2} ${130 - i * 18} ${x - 6} 160`, { c: AMBER, w: 3 })}{t((x + [40, 110, 250][i - 1]) / 2, 122 - i * 14, ['', '10 s', '20 s', '40 s'][i], { b: true, c: AMBER, s: 24 })}</>}</g>)}
    {t(310, 262, 'caiu, esperou, ligou, caiu de novo')}
  </>),
  'O log certo': duo('O log do container de agora mostra só Ligando. O log do anterior mostra o erro: sem a senha do banco',
    side('logs', <>{win(<>{t(150, 90, 'container de agora', { c: INK2 })}{mono(28, 146, 'Ligando...')}</>)}</>),
    side('logs --previous', <>{win(<>{t(150, 90, 'o anterior', { c: INK2 })}{mono(28, 146, 'Ligando...')}{r(20, 172, 260, 84, { r: 10, f: MARK, c: AMBER })}{mono(34, 206, 'ERRO: falta', BAD)}{mono(34, 238, 'SENHA_BANCO', BAD)}</>)}</>)),
  'Uma base, duas pastas': solo('No alto, a pasta base, com o que é igual. Dela saem duas pastas: teste, com 1 cópia, e produção, com 5 cópias', <>
    {r(170, 14, 280, 104, { r: 16, f: SEL, c: ACC, w: 3 })}{ico(Folder, 210, 66, 46, ACC)}{t(246, 58, 'base', { a: 'start', b: true, c: ACC })}{t(246, 92, 'o que é igual', { a: 'start' })}
    {arrow(260, 126, 180, 174)}{arrow(360, 126, 440, 174)}
    {[['teste', 'cópias: 1', 20, 1], ['producao', 'cópias: 5', 324, 5]].map(([n, v, x, k]) => <g key={n as string}>{r(x as number, 184, 276, 132, { r: 16, f: MARK, c: AMBER, w: 3 })}{ico(Folder, (x as number) + 34, 216, 38, AMBER)}{mono((x as number) + 62, 224, n as string, INK, 24)}{t((x as number) + 256, 224, String(v).replace('cópias: ', '× '), { a: 'end', b: true, s: 26 })}
      {list(k as number, (i) => <g transform={`translate(${(x as number) + 14 + i * 51} 256) scale(.88)`}>{pod(0, 0)}</g>)}</g>)}
  </>),
  'O buraco e o valor': solo('O modelo tem um buraco no número de cópias. O arquivo de valores diz 3. O resultado sai com 3', <>
    {r(14, 26, 330, 112, { r: 14, f: SEL, c: ACC, w: 3 })}{t(34, 62, 'modelo', { a: 'start', b: true, c: ACC })}{mono(34, 108, 'replicas:', INK, 24)}{r(176, 80, 150, 40, { r: 8, f: BG, c: ACC, d: '7 6' })}{mono(251, 108, '.copias', ACC, 24, 'middle')}
    {r(14, 190, 330, 112, { r: 14, f: MARK, c: AMBER, w: 3 })}{t(34, 226, 'valores', { a: 'start', b: true, c: AMBER })}{mono(34, 272, 'copias: 3', INK, 24)}
    {arrow(352, 90, 398, 146)}{arrow(352, 240, 398, 184)}{r(406, 108, 202, 112, { r: 14, f: OKBG, c: OK, w: 3 })}{t(507, 144, 'resultado', { b: true, c: OK })}{mono(507, 192, 'replicas: 3', INK, 24, 'middle')}
  </>),
  'Voltar uma revisão': solo('A revisão 1 funcionava. A revisão 2 deu problema. O comando helm rollback volta para a revisão 1', <>
    {[[1, 70, true], [2, 380, false]].map(([n, x, ok]) => <g key={n as number}>{r(x as number, 124, 170, 128, { r: 16, f: ok ? OKBG : MARK, c: ok ? OK : AMBER, w: 3 })}{t((x as number) + 85, 164, `revisão ${n as number}`, { b: true })}{seal((x as number) + 85, 210, ok as boolean, 1)}</g>)}
    {arrow(250, 206, 370, 206)}{t(310, 240, 'upgrade')}{p('M465 114Q310 6 162 108', { c: OK, w: 4 })}{p('M180 82L160 110L193 113', { c: OK, w: 4 })}{mono(310, 38, 'helm rollback', OK, 24, 'middle')}
    {t(310, 300, 'volta tudo: Deployment, Service e configuração')}
  </>),
  'Remendo ou pacote': duo('O Kustomize põe um remendo no seu arquivo. O Helm abre um pacote e tira dele um programa pronto',
    side('Kustomize', <>{ico(FileText, 150, 112, 150, INK2, 1.2)}{r(128, 118, 96, 48, { r: 8, f: MARK, c: AMBER, w: 3 })}{t(176, 150, 'x 5', { b: true, c: AMBER })}{t(150, 248, 'os seus arquivos,')}{t(150, 278, 'com remendos')}</>),
    side('Helm', <>{ico(Package, 150, 112, 150, ACC, 1.2)}{t(150, 248, 'um programa pronto,')}{t(150, 278, 'num pacote')}</>)),
} satisfies Drawings
