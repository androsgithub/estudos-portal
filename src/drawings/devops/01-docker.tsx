import { Cloud, Database, FileText, Folder, Globe, Hammer, Hourglass, IdCard, KeyRound, Lock, LockOpen, Monitor, Pause, Play, Square, Tag, Unplug, Wrench } from 'lucide-react'
import type { ReactNode } from 'react'
import { ACC, AMBER, arrow, bad, BAD, BG, cross, duo, good, ico, INK, INK2, LINE, list, MARK, MUTE, o, OK, OKBG, p, PANEL, r, seal, SEL, side, solo, STRONG, t, tick, win, type Drawings } from '../kit'

/** Texto de terminal, com letra de código. */
const mono = (x: number, y: number, text: string, c = INK, s = 22, a: 'start' | 'middle' = 'start') => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} style={{ fontFamily: 'ui-monospace, Consolas, monospace' }}>{text}</text>
/** Container: caixa azul com o nome em cima. Apagado, fica cinza e tracejado. */
const cont = (x: number, y: number, w: number, h: number, name: string, inside: ReactNode = null, off = false) => <g>
  {r(x, y, w, h, { r: 12, f: off ? PANEL : SEL, c: off ? MUTE : ACC, w: 3, d: off ? '7 6' : undefined })}
  {t(x + w / 2, y + 29, name, { b: true, c: off ? MUTE : ACC })}{inside}
</g>
/** Imagem: camadas empilhadas. */
const layers = (x: number, y: number, w: number, n = 3, c = AMBER) => list(n, (i) => r(x, y + i * 30, w, 25, { r: 6, f: MARK, c, w: 2.5 }))
const file = (x: number, y: number, name: string, c = INK2) => <g>{ico(FileText, x, y, 32, c)}{mono(x + 22, y + 8, name, c)}</g>
/** Volume: um disco. */
const disk = (x: number, y: number, w: number, h: number) => <g>{p(`M${x} ${y}v${h}a${w / 2} 15 0 0 0 ${w} 0v${-h}`, { f: OKBG, c: OK, w: 3 })}<ellipse cx={x + w / 2} cy={y} rx={w / 2} ry={15} fill={OKBG} stroke={OK} strokeWidth={3} /></g>
const row = (y: number, text: string, state: 'cache' | 'novo', note: string) => <g>
  {r(16, y, 588, 50, { f: state === 'cache' ? OKBG : MARK, c: state === 'cache' ? OK : AMBER, w: 2.5 })}
  {mono(32, y + 33, text)}{t(588, y + 33, note, { a: 'end', b: true, c: state === 'cache' ? OK : AMBER })}
</g>
/** Encaixe: a imagem em cima, o servidor embaixo. */
const plug = (image: string, round: boolean) => <>
  <g transform={`translate(0 ${round ? 0 : 76})`}>
    {round ? o(150, 128, 26, { f: MARK, c: AMBER, w: 3 }) : r(130, 104, 40, 56, { r: 3, f: MARK, c: AMBER, w: 3 })}
    {r(50, 18, 200, 92, { r: 12, f: MARK, c: AMBER, w: 3 })}{t(150, 54, 'imagem')}{mono(150, 88, image, INK, 23, 'middle')}
  </g>
  {p('M30 200h94v42h52v-42h94v116h-240z', { f: SEL, c: ACC, w: 3 })}{t(150, 272, 'servidor')}{mono(150, 303, 'amd64', INK, 23, 'middle')}
</>

export default {
  'Um molde, vários containers': solo('Uma imagem com três camadas, só de leitura, dá origem a três containers. Só o primeiro tem o arquivo a.txt e só o terceiro tem o b.txt', <>
    {t(110, 80, 'imagem', { b: true, c: AMBER })}{layers(20, 98, 180)}{ico(Lock, 52, 218, 28, INK2)}{t(74, 226, 'só leitura', { a: 'start', c: INK2 })}
    {arrow(214, 120, 330, 58)}{arrow(214, 144, 330, 164)}{arrow(214, 168, 330, 270)}
    {['a.txt', '', 'b.txt'].map((name, i) => <g key={i}>{cont(344, 12 + i * 106, 262, 94, `container ${i + 1}`, name ? file(420, 74 + i * 106, name) : t(475, 81 + i * 106, 'vazio', { c: MUTE }))}</g>)}
  </>),
  'Criar outro ou voltar ao mesmo': duo('Com docker run, nasce um segundo container, vazio, ao lado do antigo, que tem o arquivo nota.txt. Com docker start, o container antigo volta com o nota.txt',
    side('docker run', <>{cont(16, 22, 268, 120, 'c1, parado', file(100, 104, 'nota.txt', MUTE), true)}{cont(16, 184, 268, 120, 'c2, novo', t(150, 272, 'vazio', { c: MUTE }))}</>),
    side('docker start', <>{cont(16, 22, 268, 282, 'c1, ligado de novo', file(100, 156, 'nota.txt'))}{ico(Play, 150, 236, 46, ACC)}</>)),
  'Kernel próprio ou emprestado': duo('Na máquina virtual há programa, sistema e um kernel próprio, em cima do kernel da máquina. No container há só o programa, direto em cima do kernel da máquina',
    side('Máquina virtual', <>{r(24, 12, 252, 214, { r: 14, f: PANEL, c: MUTE, w: 3 })}{r(42, 28, 216, 52, { f: SEL, c: ACC })}{t(150, 62, 'programa')}{r(42, 92, 216, 52, { c: STRONG })}{t(150, 126, 'sistema')}{r(42, 156, 216, 52, { f: MARK, c: AMBER, w: 3 })}{t(150, 190, 'kernel próprio', { b: true })}{r(24, 254, 252, 62, { f: OKBG, c: OK, w: 3 })}{t(150, 293, 'kernel da máquina')}</>),
    side('Container', <>{r(24, 116, 252, 110, { r: 14, f: PANEL, c: MUTE, w: 3 })}{r(42, 144, 216, 56, { f: SEL, c: ACC })}{t(150, 180, 'programa')}{p('M150 228v24', { c: OK, w: 5 })}{r(24, 254, 252, 62, { f: OKBG, c: OK, w: 3 })}{t(150, 293, 'kernel da máquina', { b: true })}</>)),
  'Pausar ou parar': duo('No pause, os processos continuam na memória, congelados. No stop, a memória fica vazia',
    side('docker pause', <>{ico(Pause, 150, 58, 62, AMBER)}{r(30, 118, 240, 180, { r: 14, f: PANEL, c: STRONG, w: 3 })}{t(150, 150, 'memória', { c: INK2 })}{[0, 1].map((i) => <g key={i}>{r(50, 168 + i * 60, 200, 48, { f: MARK, c: AMBER })}{t(150, 200 + i * 60, 'congelado')}</g>)}</>),
    side('docker stop', <>{ico(Square, 150, 58, 56, BAD)}{r(30, 118, 240, 180, { r: 14, f: PANEL, c: STRONG, w: 3 })}{t(150, 150, 'memória', { c: INK2 })}{t(150, 232, 'vazia', { c: MUTE })}</>)),

  'Da receita ao programa': solo('O Dockerfile vira imagem com docker build, e a imagem vira container com docker run', <>
    {r(14, 76, 158, 178, { r: 10, c: STRONG, w: 3 })}{mono(93, 112, 'Dockerfile', INK, 22, 'middle')}{mono(28, 152, 'FROM', INK2)}{mono(28, 186, 'COPY', INK2)}{mono(28, 220, 'CMD', INK2)}
    {t(216, 130, 'build', { b: true })}{arrow(182, 160, 250, 160)}
    {t(330, 104, 'imagem', { b: true, c: AMBER })}{layers(262, 120, 136)}
    {t(442, 130, 'run', { b: true })}{arrow(408, 160, 476, 160)}
    {cont(488, 92, 120, 146, 'ligado', ico(Play, 548, 180, 52, ACC))}
  </>),
  'Na construção ou na partida': duo('O RUN roda no docker build e deixa o resultado na imagem. O CMD roda quando o container liga',
    side('RUN', <>{mono(150, 46, 'docker build', INK2, 22, 'middle')}{ico(Hammer, 150, 108, 64, AMBER)}{arrow(150, 152, 150, 194)}{layers(60, 208, 180)}{t(150, 322, 'fica na imagem')}</>),
    side('CMD', <>{mono(150, 46, 'docker run', INK2, 22, 'middle')}{ico(Play, 150, 108, 64, ACC)}{arrow(150, 152, 150, 194)}{cont(50, 208, 200, 82, 'container', t(150, 274, 'programa'))}{t(150, 322, 'a cada partida')}</>)),
  'Onde o cache para': solo('Cinco passos de um Dockerfile. Os dois primeiros vêm do cache. O terceiro, COPY ponto ponto, mudou, e ele e os dois seguintes são refeitos', <>
    {row(12, '1 FROM python:3.13', 'cache', 'do cache')}{row(74, '2 WORKDIR /app', 'cache', 'do cache')}
    {row(136, '3 COPY . .', 'novo', 'mudou')}{row(198, '4 RUN pip install …', 'novo', 'refeito')}{row(260, '5 CMD python app.py', 'novo', 'refeito')}
  </>),
  'O que não entra na caixa': solo('Da pasta do projeto, app.py e lista.txt entram no build. O .env, o .git e o .venv ficam de fora por causa do .dockerignore', <>
    {r(12, 12, 250, 306, { r: 14, f: PANEL, c: STRONG, w: 3 })}{ico(Folder, 40, 42, 32, INK2)}{t(64, 50, 'seu projeto', { a: 'start', b: true })}
    {['app.py', 'lista.txt', '.env', '.git', '.venv'].map((name, i) => <g key={name}>{file(48, 94 + i * 48, name, i < 2 ? INK : MUTE)}</g>)}
    {arrow(214, 94, 386, 94, OK)}{arrow(214, 142, 386, 142, OK)}
    {[190, 238, 286].map((y) => <g key={y}>{p(`M160 ${y}h130`, { c: MUTE, d: '6 7' })}{cross(310, y, 0.9)}</g>)}
    {mono(478, 232, '.dockerignore', BAD, 22, 'middle')}{t(478, 262, 'segura estes três', { c: INK2 })}
    {r(400, 50, 206, 132, { r: 12, f: MARK, c: AMBER, w: 3 })}{t(503, 42, 'build', { b: true, c: AMBER })}{file(430, 94, 'app.py')}{file(430, 142, 'lista.txt')}
  </>),

  'O arquivo ficou no outro': duo('O container 1, parado, tem o arquivo.txt na camada dele. O container 2, novo, está vazio',
    side('O primeiro', <>{cont(16, 30, 268, 270, 'container 1', null, true)}{r(34, 90, 232, 86, { f: BG, c: AMBER, w: 3 })}{file(60, 133, 'arquivo.txt')}{t(150, 206, 'camada só dele', { c: INK2 })}{layers(34, 224, 232, 2)}</>),
    side('O segundo', <>{cont(16, 30, 268, 270, 'container 2')}{r(34, 90, 232, 86, { f: BG, c: AMBER, w: 3, d: '7 6' })}{t(150, 141, 'vazia', { c: MUTE })}{t(150, 206, 'camada só dele', { c: INK2 })}{layers(34, 224, 232, 2)}</>)),
  'Os dois lados da mesma pasta': solo('A pasta do PC e a pasta do container são a mesma. Os arquivos do-pc e do-container aparecem nos dois lados', <>
    {r(12, 20, 260, 290, { r: 14, f: PANEL, c: STRONG, w: 3 })}{ico(Monitor, 44, 54, 34, INK2)}{t(150, 62, 'seu PC', { b: true })}
    {cont(348, 20, 260, 290, 'container')}
    {[28, 364].map((x) => <g key={x}>{r(x, 96, 228, 180, { r: 10, f: OKBG, c: OK, w: 3 })}{file(x + 24, 152, 'do-pc')}{file(x + 24, 220, 'do-container')}</g>)}
    {arrow(262, 172, 358, 172, OK, 4)}{arrow(358, 204, 262, 204, OK, 4)}
  </>),
  'Quem escolhe o lugar': duo('Com ponto barra site, a pasta é do seu PC. Com o nome site, é um volume guardado pelo Docker',
    side('Você escolhe', <>{mono(150, 40, '-v ./site:/app', INK, 23, 'middle')}{cont(60, 62, 180, 70, 'container', t(150, 119, '/app'))}{p('M150 136v44', { c: ACC, w: 4 })}{r(30, 184, 240, 122, { r: 14, f: PANEL, c: STRONG, w: 3 })}{ico(Folder, 78, 234, 54, AMBER)}{t(112, 242, './site', { a: 'start', b: true })}{t(150, 290, 'pasta do seu PC', { c: INK2 })}</>),
    side('O Docker escolhe', <>{mono(150, 40, '-v site:/app', INK, 23, 'middle')}{cont(60, 62, 180, 70, 'container', t(150, 119, '/app'))}{p('M150 136v44', { c: ACC, w: 4 })}{disk(80, 198, 140, 62)}{t(150, 248, 'site', { b: true })}{t(150, 312, 'volume do Docker', { c: INK2 })}</>)),
  'A pasta que não existe': duo('Com -v, uma pasta nova e vazia aparece. Com --mount, o Docker mostra um erro e para',
    side('-v', <>{win(<>{mono(26, 88, '-v ~/nota:/dados', INK, 23)}{ico(Folder, 150, 178, 84, AMBER)}{t(150, 250, 'pasta nova, vazia')}{t(150, 286, 'e nenhum aviso', { c: INK2 })}</>)}</>),
    side('--mount', <>{win(<>{mono(26, 88, '--mount …~/nota', INK, 23)}{seal(150, 172, false, 1.7)}{t(150, 250, 'essa pasta não existe')}{t(150, 286, 'e nada foi ligado', { c: INK2 })}</>)}</>)),

  'Uma porta de cada lado': solo('O navegador abre localhost 9000. A porta 9000 do PC leva à porta 80 do container, onde está o Nginx', <>
    {r(10, 14, 600, 302, { r: 16, f: PANEL, c: STRONG, w: 3 })}{ico(Monitor, 40, 46, 34, INK2)}{t(64, 54, 'seu PC', { a: 'start', b: true })}
    {r(28, 104, 206, 130, { r: 12, c: MUTE, w: 2.5 })}{ico(Globe, 131, 144, 44, ACC)}{mono(131, 210, 'localhost:9000', INK, 22, 'middle')}
    {arrow(240, 170, 276, 170)}{r(284, 132, 84, 76, { r: 10, f: MARK, c: AMBER, w: 3 })}{t(326, 180, '9000', { b: true, s: 28 })}
    {arrow(374, 170, 408, 170)}{cont(452, 82, 142, 176, 'container', t(540, 180, 'Nginx'))}{r(416, 132, 64, 76, { r: 10, f: MARK, c: AMBER, w: 3 })}{t(448, 180, '80', { b: true, s: 28 })}
    {mono(310, 294, '-p 9000:80', INK, 27, 'middle')}
  </>),
  'Anotada ou aberta': duo('Só com EXPOSE, o navegador bate e não entra. Com -p, ele chega ao container',
    bad('Só EXPOSE', <>{ico(Globe, 150, 48, 60, INK2)}{p('M150 86v42', { c: MUTE, w: 4, d: '7 7' })}{cross(150, 152, 1.3)}{cont(40, 184, 220, 124, 'container', <>{ico(Tag, 98, 258, 34, INK2)}{mono(122, 266, '8080')}</>)}</>),
    good('Com -p', <>{ico(Globe, 150, 48, 60, ACC)}{arrow(150, 86, 150, 172, OK, 4)}{mono(166, 136, '-p', INK, 25)}{cont(40, 184, 220, 124, 'container', <>{ico(LockOpen, 98, 258, 34, OK)}{mono(122, 266, '8080')}</>)}</>)),
  'Pelo nome, só na rede criada': duo('Na rede padrão, ping b não acha o container b. Na rede loja, criada pela pessoa, acha',
    bad('Rede padrão', <>{r(12, 40, 276, 270, { r: 18, f: PANEL, c: MUTE, w: 3, d: '9 7' })}{t(150, 28, 'bridge', { c: INK2 })}{cont(30, 66, 104, 86, 'a')}{cont(166, 66, 104, 86, 'b')}{mono(150, 206, 'ping b', INK, 25, 'middle')}{cross(150, 240, 1.2)}{t(150, 290, 'nome desconhecido', { c: INK2 })}</>),
    good('Rede criada', <>{r(12, 40, 276, 270, { r: 18, f: OKBG, c: OK, w: 3 })}{t(150, 28, 'loja', { c: OK, b: true })}{cont(30, 66, 104, 86, 'a')}{cont(166, 66, 104, 86, 'b')}{mono(150, 206, 'ping b', INK, 25, 'middle')}{tick(150, 240, 1.2)}{t(150, 290, 'b respondeu', { c: INK2 })}</>)),
  'O endereço que mudou': duo('A API anotou o IP 172.17.0.3. Depois que o banco foi recriado, ele está em 172.17.0.4, e a API não o encontra',
    good('Antes', <>{cont(20, 12, 260, 92, 'API', mono(150, 82, '→ 172.17.0.3', INK, 23, 'middle'))}{arrow(150, 112, 150, 196, OK, 4)}{cont(20, 206, 260, 106, 'banco', mono(150, 286, '172.17.0.3', INK, 23, 'middle'))}</>),
    bad('Banco recriado', <>{cont(20, 12, 260, 92, 'API', mono(150, 82, '→ 172.17.0.3', INK, 23, 'middle'))}{p('M150 110v26', { c: BAD, w: 4, d: '7 7' })}{cross(150, 164, 1.3)}{cont(20, 206, 260, 106, 'banco', mono(150, 286, '172.17.0.4', AMBER, 23, 'middle'))}</>)),

  'De uma lista para um arquivo': duo('À mão, quatro comandos em ordem: criar a rede, criar o volume, ligar o banco e ligar a API. Com o Compose, um arquivo e um comando',
    side('À mão', win(<>{['network create …', 'volume create …', 'run … banco', 'run … api'].map((text, i) => <g key={text}>{o(38, 86 + i * 60, 17, { f: SEL, c: ACC })}{t(38, 94 + i * 60, i + 1, { b: true, c: ACC })}{mono(66, 94 + i * 60, text)}</g>)}</>)),
    side('Com o Compose', <>{r(40, 12, 220, 186, { r: 12, c: STRONG, w: 3 })}{mono(150, 46, 'compose.yaml', ACC, 22, 'middle')}{p('M40 60h220', { c: LINE })}{mono(62, 96, 'services:')}{mono(84, 130, 'banco:')}{mono(84, 164, 'api:')}{arrow(150, 206, 150, 244)}{r(8, 254, 284, 56, { r: 10, f: SEL, c: ACC, w: 3 })}{mono(150, 290, 'docker compose up', INK, 22, 'middle')}</>)),
  'O nome do serviço é o endereço': solo('No arquivo, o serviço se chama banco, e a variável DB_HOST da API vale banco. Na rede, a API chega ao container do banco por esse nome', <>
    {r(10, 12, 268, 306, { r: 12, c: STRONG, w: 3 })}{mono(28, 50, 'services:')}{mono(48, 92, 'api:')}{mono(68, 130, 'environment:', INK2)}{mono(68, 166, 'DB_HOST:', INK2)}
    {r(176, 143, 88, 32, { f: OKBG, c: OK })}{mono(185, 167, 'banco', OK)}{r(42, 206, 98, 34, { f: OKBG, c: OK })}{mono(48, 230, 'banco:', OK)}{mono(68, 268, 'image: …', INK2)}
    {r(310, 12, 298, 306, { r: 18, f: PANEL, c: MUTE, w: 3, d: '9 7' })}{cont(362, 34, 194, 76, 'api')}
    {arrow(459, 118, 459, 210, OK, 4)}{t(474, 172, '“banco”', { a: 'start', b: true, c: OK })}{cont(362, 220, 194, 80, 'banco', ico(Database, 459, 276, 34, ACC))}
  </>),
  'Ligado não é pronto': duo('Só com a ordem, a API chama o banco que ainda se prepara, e falha. Com o teste de saúde, a API liga depois do sinal de pronto',
    bad('Só a ordem', <>{cont(24, 12, 252, 116, 'banco', <>{ico(Hourglass, 78, 84, 42, AMBER)}{t(108, 92, 'preparando', { a: 'start' })}</>)}{p('M150 200v-24', { c: BAD, w: 4, d: '6 6' })}{cross(150, 156, 1.1)}{cont(24, 208, 252, 104, 'API', t(150, 286, 'não conectou'))}</>),
    good('Com o teste', <>{cont(24, 12, 252, 116, 'banco', <>{tick(72, 84, 1.3)}{t(98, 92, 'está pronto', { a: 'start' })}</>)}{arrow(150, 202, 150, 136, OK, 4)}{cont(24, 208, 252, 104, 'API', t(150, 286, 'conectou'))}</>)),
  'A senha fica em casa': solo('No PC estão o compose.yaml e o .env com a senha. Só o compose.yaml vai para o GitHub', <>
    {r(12, 40, 270, 256, { r: 14, f: PANEL, c: STRONG, w: 3 })}{ico(Monitor, 44, 74, 34, INK2)}{t(70, 82, 'seu PC', { a: 'start', b: true })}
    {file(48, 142, 'compose.yaml')}{r(28, 188, 238, 86, { r: 10, f: MARK, c: AMBER, w: 3 })}{file(54, 220, '.env')}{t(54, 260, 'a senha', { a: 'start', c: INK2 })}{ico(Lock, 236, 232, 36, AMBER)}
    {arrow(272, 142, 382, 142, OK, 4)}{p('M274 232h40', { c: MUTE, w: 3, d: '6 6' })}{cross(338, 232, 1.1)}
    {r(394, 40, 214, 256, { r: 14, f: SEL, c: ACC, w: 3 })}{ico(Cloud, 426, 74, 36, ACC)}{t(452, 82, 'GitHub', { a: 'start', b: true })}{file(422, 142, 'compose.yaml')}
  </>),

  'A oficina fica para trás': solo('A primeira etapa tem Maven, código e ferramentas e produz o app.jar. Só o app.jar passa para a imagem final, que tem o Java', <>
    {r(12, 34, 290, 284, { r: 16, f: PANEL, c: MUTE, w: 3, d: '9 7' })}{t(157, 24, 'etapa 1: construir', { b: true, c: INK2 })}
    {ico(Hammer, 76, 86, 50, INK2)}{ico(Wrench, 156, 86, 50, INK2)}{ico(Folder, 236, 86, 50, INK2)}{t(157, 148, 'Maven, código, peças')}{arrow(157, 162, 157, 204)}
    {r(72, 216, 170, 62, { r: 10, f: OKBG, c: OK, w: 3 })}{mono(157, 255, 'app.jar', INK, 25, 'middle')}
    {arrow(250, 247, 384, 247, OK, 4)}{t(478, 82, 'imagem final', { b: true, c: AMBER })}
    {r(396, 98, 206, 200, { r: 16, f: MARK, c: AMBER, w: 3 })}{r(414, 118, 170, 74, { r: 10, f: BG, c: STRONG })}{t(499, 163, 'Java')}{r(414, 216, 170, 62, { r: 10, f: OKBG, c: OK, w: 3 })}{mono(499, 255, 'app.jar', INK, 25, 'middle')}
  </>),
  'Chave mestra ou crachá': duo('Como root, o programa abre /app, /etc e /root. Como app, abre só /app, e as outras pastas ficam trancadas',
    bad('root', <>{ico(KeyRound, 150, 44, 58, BAD)}{['/app', '/etc', '/root'].map((name, i) => <g key={name}>{r(36, 92 + i * 76, 228, 62, { f: PANEL, c: STRONG })}{mono(58, 131 + i * 76, name, INK, 25)}{ico(LockOpen, 230, 123 + i * 76, 36, BAD)}</g>)}</>),
    good('USER app', <>{ico(IdCard, 150, 44, 58, OK)}{['/app', '/etc', '/root'].map((name, i) => <g key={name}>{r(36, 92 + i * 76, 228, 62, { f: i ? PANEL : OKBG, c: i ? STRONG : OK })}{mono(58, 131 + i * 76, name, i ? MUTE : INK, 25)}{ico(i ? Lock : LockOpen, 230, 123 + i * 76, 36, i ? INK2 : OK)}</g>)}</>)),
  'A etiqueta que muda de lugar': duo('Hoje a etiqueta latest aponta para a versão 3.13. Depois, aponta para a 3.14. A etiqueta 3.13 fica no mesmo lugar', ...(['Hoje', 'Mês que vem'].map((when, i) => side(when, <>
    {[0, 1].map((k) => <g key={k}>{r(148, 40 + k * 140, 136, 106, { r: 12, f: i || !k ? MARK : BG, c: i || !k ? AMBER : LINE, w: 3, d: i || !k ? undefined : '7 6' })}{(i > 0 || !k) && <>{t(216, 84 + k * 140, 'Python')}{t(216, 120 + k * 140, k ? '3.14' : '3.13', { b: true, s: 27 })}</>}</g>)}
    {r(8, 96, 86, 44, { f: OKBG, c: OK })}{mono(51, 126, '3.13', INK, 22, 'middle')}{arrow(98, 118, 140, 118, OK)}
    {r(8, i ? 212 : 38, 96, 44, { f: SEL, c: ACC })}{mono(56, i ? 242 : 68, 'latest', INK, 22, 'middle')}{arrow(108, i ? 234 : 60, 140, i ? 234 : 60, ACC)}
  </>)) as [ReturnType<typeof side>, ReturnType<typeof side>])),
  'Peça de outro encaixe': duo('A imagem para arm64 tem um pino redondo e não entra no servidor amd64, de encaixe quadrado. A imagem para amd64 entra',
    bad('Não encaixa', <>{plug('arm64', true)}{ico(Unplug, 236, 168, 44, BAD)}</>),
    good('Encaixa', <>{seal(150, 44, true, 1.2)}{plug('amd64', false)}</>)),
} satisfies Drawings
