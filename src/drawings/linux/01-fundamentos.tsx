import { BookOpen, CircleHelp, DoorClosed, DoorOpen, File, Folder, House, Key, Package, Server, Trash2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { ACC, AMBER, arrow, BAD, BG, cross, duo, ico, INK, INK2, LINE, list, MUTE, OK, PANEL, r, seal, SEL, side, solo, STRONG, t, tick, win, type Drawings } from '../kit'

/** Texto de terminal, com letra de código. */
const mono = (x: number, y: number, text: string, c = INK, s = 23) => <text x={x} y={y} fontSize={s} fill={c} style={{ fontFamily: 'ui-monospace, Consolas, monospace' }}>{text}</text>
/** A janela do terminal, igual nas duas vezes, com o shell que está rodando dentro. */
const terminal = (inside: ReactNode) => <>{win(inside)}{t(276, 33, 'terminal', { a: 'end', s: 21, c: MUTE })}</>
const shell = (name: string, prompt: string, color: string) => terminal(<>
  {mono(26, 86, `${prompt} ls /`)}
  {r(26, 128, 248, 160, { r: 12, f: PANEL, c: color, w: 3 })}
  {t(150, 178, 'shell', { c: INK2 })}{t(150, 226, name, { b: true, s: 30, c: color })}
</>)
const files = (command: string, names: string[]) => terminal(<>
  {mono(26, 86, `$ ${command}`)}
  {names.map((name, i) => <g key={name}>{name.startsWith('.') && r(20, 107 + i * 48, 220, 40, { f: SEL, c: ACC, d: '6 5' })}{mono(34, 135 + i * 48, name, name.startsWith('.') ? ACC : undefined)}</g>)}
</>)

/** Ícone com o nome embaixo: pasta, arquivo ou programa. */
const item = (Icon: typeof File, x: number, y: number, name: string, c = INK2) => <>{ico(Icon, x, y, 54, c)}{t(x, y + 54, name, { s: 23, c })}</>
/** Caixa com uma linha de texto no meio. */
const label = (x: number, y: number, w: number, text: string, c: string, h = 56, s = 24) => <>{r(x, y, w, h, { r: 12, c, w: 3 })}{t(x + w / 2, y + h / 2 + s * 0.35, text, { b: true, s, c })}</>
/** Página com linhas de texto dentro. */
const page = (x: number, y: number, w: number, h: number, rows: [string, string?][]) => <>{r(x, y, w, h, { r: 10, c: MUTE, w: 2.5 })}{rows.map(([text, c], i) => <g key={i}>{t(x + 18, y + 38 + i * 36, text, { a: 'start', s: 23, c })}</g>)}</>
/** Árvore de pastas: raiz em cima e duas pastas embaixo. */
const branch = (x1: number, y1: number, x2: number, y2: number) => <path d={`M${x1} ${y1}V${(y1 + y2) / 2}H${x2}V${y2}`} fill="none" stroke={STRONG} strokeWidth={2.5} />

export default {
  'Uma janela, dois shells': duo('A mesma janela de terminal duas vezes: na primeira, quem lê o comando é o PowerShell; na segunda, o bash',
    side('Antes', shell('PowerShell', 'PS>', ACC)),
    side('Depois', shell('bash', '$', OK))),
  'Um shell dentro do outro': solo('Uma janela de terminal com o PowerShell dentro e, dentro dele, o bash. O exit leva do bash de volta ao PowerShell', <>
    {win(null, 6, 6, 608, 318)}{t(596, 30, 'terminal', { a: 'end', s: 21, c: MUTE })}
    {r(28, 56, 564, 250, { r: 14, f: PANEL, c: ACC, w: 3 })}{t(52, 94, 'PowerShell', { a: 'start', b: true, s: 27, c: ACC })}
    {r(350, 106, 218, 176, { r: 14, f: BG, c: OK, w: 3 })}{t(459, 204, 'bash', { b: true, s: 32, c: OK })}
    {t(200, 144, 'inicia', { s: 24 })}{arrow(70, 160, 338, 160, INK2)}
    {t(200, 222, 'exit', { b: true, s: 24 })}{arrow(338, 238, 70, 238, INK2)}
  </>),
  'O que o ls não mostra': duo('O ls mostra docs e foto.png; o ls -a mostra também .bashrc e .profile, que começam com ponto',
    side('ls', files('ls', ['docs', 'foto.png'])),
    side('ls -a', files('ls -a', ['.bashrc', '.profile', 'docs', 'foto.png']))),
  'Qual ajuda abrir': solo('O type separa dois caminhos: comando embutido no bash leva ao help; programa separado leva ao man', <>
    {r(14, 118, 150, 94, { r: 14, f: SEL, c: ACC, w: 3 })}{t(89, 176, 'type', { b: true, s: 32, c: ACC })}
    {arrow(172, 146, 232, 88, INK2)}{arrow(172, 184, 232, 242, INK2)}
    {t(330, 74, 'embutido', { s: 25 })}{t(330, 104, 'no bash', { s: 25 })}{t(330, 242, 'programa', { s: 25 })}{t(330, 272, 'separado', { s: 25 })}
    {arrow(402, 84, 436, 84, INK2)}{arrow(402, 252, 436, 252, INK2)}
    {r(448, 36, 160, 96, { r: 14, c: OK, w: 3 })}{ico(CircleHelp, 484, 84, 36, OK)}{t(554, 93, 'help', { b: true, s: 28 })}
    {r(448, 204, 160, 96, { r: 14, c: OK, w: 3 })}{ico(BookOpen, 484, 252, 36, OK)}{t(554, 261, 'man', { b: true, s: 28 })}
  </>),

  // Semana 2
  'Relativo ou absoluto': duo('O caminho relativo docs parte da pasta atual; o absoluto parte da raiz, a barra',
    side('Relativo', <>{mono(80, 40, 'cd docs')}{label(40, 78, 220, 'onde estou', ACC)}{arrow(150, 142, 150, 206, INK2)}{item(Folder, 150, 246, 'docs')}</>),
    side('Absoluto', <>{mono(24, 40, 'cd /home/ana/docs')}{label(110, 62, 80, '/', OK, 46)}{arrow(150, 112, 150, 134, INK2)}{t(150, 160, 'home')}{arrow(150, 170, 150, 192, INK2)}{t(150, 218, 'ana')}{arrow(150, 226, 150, 246, INK2)}{ico(Folder, 116, 278, 46, INK2)}{t(172, 286, 'docs', { s: 23 })}</>)),
  'A mesma palavra em outra pasta': duo('Em til, cd docs acha a pasta docs; dentro de site, só há css, e o comando falha',
    side('Em ~', <>{mono(90, 40, 'cd docs')}{r(16, 66, 268, 170, { r: 14, f: PANEL, c: OK, w: 3 })}{item(Folder, 84, 130, 'docs', OK)}{item(Folder, 214, 130, 'site')}{seal(150, 280, true)}</>),
    side('Em ~/site', <>{mono(90, 40, 'cd docs')}{r(16, 66, 268, 170, { r: 14, f: PANEL, c: BAD, w: 3 })}{item(Folder, 150, 130, 'css')}{seal(150, 280, false)}</>)),
  'Subir e descer': solo('Árvore com ana em cima, site e docs embaixo e css dentro de site. O caminho sobe duas pastas e desce em docs', <>
    {branch(310, 74, 170, 128)}{branch(310, 74, 450, 128)}{branch(170, 184, 170, 238)}
    {label(240, 16, 140, 'ana', INK2)}{label(100, 128, 140, 'site', INK2)}{label(100, 240, 140, 'css', ACC)}{label(380, 128, 140, 'docs', OK)}
    {t(170, 324, 'você está aqui', { s: 22, c: ACC })}
    {arrow(78, 262, 78, 164, ACC)}{t(52, 222, '..', { b: true, s: 34, c: ACC })}{arrow(92, 118, 222, 48, ACC)}{t(128, 70, '..', { b: true, s: 34, c: ACC })}{arrow(396, 48, 494, 116, OK)}{t(520, 72, 'docs', { b: true, s: 25, c: OK })}
    {mono(330, 270, 'cd ../../docs', undefined, 28)}
  </>),
  'O til é a sua casa': solo('A barra é a raiz, com home, etc e bin. Dentro de home está ana, a pasta pessoal, chamada de til', <>
    {branch(200, 72, 90, 118)}{branch(200, 72, 200, 118)}{branch(200, 72, 310, 118)}{branch(90, 170, 90, 212)}
    {label(150, 16, 100, '/', INK, 56, 32)}{label(40, 118, 100, 'home', INK2, 52)}{label(150, 118, 100, 'etc', MUTE, 52)}{label(260, 118, 100, 'bin', MUTE, 52)}
    {r(24, 214, 200, 98, { r: 14, f: SEL, c: ACC, w: 3 })}{ico(House, 70, 263, 54, ACC)}{t(150, 272, 'ana', { b: true, s: 28, c: ACC })}
    {arrow(340, 263, 240, 263, ACC)}{t(376, 280, '~', { b: true, s: 60, c: ACC })}{t(500, 256, 'a sua', { s: 25 })}{t(500, 286, 'pasta pessoal', { s: 25 })}
    {arrow(450, 44, 266, 44, INK2)}{t(520, 52, 'a raiz', { s: 25 })}
  </>),
  // Semana 3
  'Copiar e mover': duo('Depois do cp, o arquivo está na origem e no destino. Depois do mv, só no destino',
    side('cp', <>{r(8, 60, 130, 180, { r: 14, f: PANEL, c: MUTE })}{r(162, 60, 130, 180, { r: 14, f: PANEL, c: OK, w: 3 })}{item(File, 73, 136, 'a.txt')}{item(File, 227, 136, 'a.txt', OK)}{t(73, 42, 'origem')}{t(227, 42, 'destino')}{t(150, 288, 'nos dois', { b: true, s: 25 })}</>),
    side('mv', <>{r(8, 60, 130, 180, { r: 14, f: PANEL, c: MUTE, d: '7 6' })}{r(162, 60, 130, 180, { r: 14, f: PANEL, c: OK, w: 3 })}{t(73, 158, 'vazia', { c: MUTE })}{item(File, 227, 136, 'a.txt', OK)}{t(73, 42, 'origem')}{t(227, 42, 'destino')}{t(150, 288, 'só no destino', { b: true, s: 25 })}</>)),
  'Mover para outro nome': duo('Se fotos é uma pasta, o arquivo entra nela; se não existe, fotos vira o nome do arquivo',
    side('fotos é uma pasta', <>{mono(38, 40, 'mv a.jpg fotos')}{item(File, 150, 104, 'a.jpg')}{arrow(150, 172, 150, 208, INK2)}{r(60, 214, 180, 106, { r: 14, f: PANEL, c: OK, w: 3 })}{t(150, 250, 'fotos', { b: true, c: OK })}{t(150, 290, 'a.jpg')}</>),
    side('fotos não existe', <>{mono(38, 40, 'mv a.jpg fotos')}{item(File, 150, 104, 'a.jpg')}{arrow(150, 172, 150, 208, INK2)}{item(File, 150, 250, 'fotos', AMBER)}</>)),
  'Copiar por cima': duo('Antes, b.txt tem a palavra dois. Depois de cp a.txt b.txt, os dois arquivos têm a palavra um',
    side('Antes', <>{page(16, 90, 122, 130, [['um', ACC]])}{page(162, 90, 122, 130, [['dois', AMBER]])}{t(77, 70, 'a.txt')}{t(223, 70, 'b.txt')}</>),
    side('cp a.txt b.txt', <>{page(16, 90, 122, 130, [['um', ACC]])}{page(162, 90, 122, 130, [['um', ACC]])}{t(77, 70, 'a.txt')}{t(223, 70, 'b.txt')}{arrow(77, 244, 206, 244, ACC)}{t(150, 290, 'dois se perdeu', { b: true, c: BAD })}</>)),
  'Sem lixeira': duo('No Windows, o arquivo vai para a lixeira e pode voltar. Com rm, ele some de vez',
    side('Windows', <>{item(File, 80, 100, 'a.txt')}{arrow(120, 126, 180, 176, INK2)}{ico(Trash2, 220, 196, 80, OK)}{arrow(180, 236, 92, 176, OK)}{t(150, 296, 'dá para voltar', { b: true, c: OK })}</>),
    side('rm', <>{r(100, 74, 100, 116, { r: 10, c: BAD, d: '8 7', w: 3 })}{cross(150, 132, 2.6)}{t(150, 230, 'a.txt')}{t(150, 296, 'some de vez', { b: true, c: BAD })}</>)),
  // Semana 4
  'Três blocos de letras': solo('A linha traço rwx r-x traço traço traço separada em três blocos: dono, grupo e outros', <>
    {t(40, 118, '-', { b: true, s: 50, c: MUTE })}
    {([['rwx', 'dono', 'ler, mudar', 'e executar', ACC], ['r-x', 'grupo', 'ler e', 'executar', OK], ['---', 'outros', 'nada', '', MUTE]] as const).map(([bits, who, a, b, c], i) => (
      <g key={who} transform={`translate(${74 + i * 182} 0)`}>
        {r(0, 58, 166, 92, { r: 14, c, w: 3 })}<text x={83} y={118} fontSize={48} fontWeight={700} fill={c} textAnchor="middle" style={{ fontFamily: 'ui-monospace, Consolas, monospace' }}>{bits}</text>
        {t(83, 194, who, { b: true, s: 28 })}{t(83, 238, a, { s: 24, c: INK2 })}{t(83, 268, b, { s: 24, c: INK2 })}
      </g>))}
  </>),
  'Ler a pasta e entrar nela': duo('Com r, a lista de nomes aparece na porta fechada. Com x, a porta abre, mas não há lista',
    side('só r', <>{ico(DoorClosed, 92, 150, 170, INK2)}{page(178, 74, 112, 128, [['Ana'], ['Rui'], ['Eva']])}{t(150, 286, 'vê os nomes', { b: true, s: 25 })}</>),
    side('só x', <>{ico(DoorOpen, 92, 150, 170, OK)}{r(178, 74, 112, 128, { r: 10, c: MUTE, d: '7 6' })}{t(234, 148, '?', { b: true, s: 44, c: MUTE })}{t(150, 286, 'passa pela porta', { b: true, s: 25 })}</>)),
  'Somar os números': solo('Dono: 4 mais 2 mais 1 dá 7. Grupo: 4 mais 1 dá 5. Outros: 4', <>
    {(['r = 4', 'w = 2', 'x = 1'] as const).map((x, i) => <g key={x}>{t(200 + i * 110, 42, x, { s: 25, c: INK2 })}</g>)}
    {([['dono', [4, 2, 1], 7], ['grupo', [4, 0, 1], 5], ['outros', [4, 0, 0], 4]] as const).map(([who, bits, sum], i) => (
      <g key={who} transform={`translate(0 ${66 + i * 84})`}>
        {t(24, 44, who, { a: 'start', b: true, s: 26 })}
        {bits.map((n, k) => <g key={k}>{r(160 + k * 110, 4, 80, 62, { r: 12, c: n ? ACC : LINE, f: n ? SEL : BG, w: 2.5 })}{n > 0 && t(200 + k * 110, 46, n, { b: true, s: 30, c: ACC })}</g>)}
        {t(490, 46, '=', { s: 32 })}{t(560, 50, sum, { b: true, s: 46, c: OK })}
      </g>))}
  </>),
  'Quem apaga é a pasta': duo('Com w na pasta, o arquivo só de leitura pode ser apagado. Sem w na pasta, nem o arquivo liberado sai',
    side('pasta com w', <>{r(40, 24, 220, 200, { r: 14, f: PANEL, c: OK, w: 3 })}{mono(60, 62, 'pasta rwx', OK)}{ico(File, 150, 122, 58, INK2)}{mono(110, 194, 'r--r--')}{seal(76, 278, true)}{t(190, 286, 'apaga', { b: true, s: 26 })}</>),
    side('pasta sem w', <>{r(40, 24, 220, 200, { r: 14, f: PANEL, c: BAD, w: 3 })}{mono(60, 62, 'pasta r-x', BAD)}{ico(File, 150, 122, 58, INK2)}{mono(110, 194, 'rw-rw-')}{seal(76, 278, false)}{t(190, 286, 'não apaga', { b: true, s: 26 })}</>)),
  // Semana 5
  'Trocar ou juntar': duo('Com um sinal de maior, só fica a linha nova. Com dois, a linha nova entra depois das antigas',
    side('>', <>{mono(38, 40, 'echo c > n.txt')}{page(60, 72, 180, 160, [['c', ACC]])}{t(150, 282, 'a e b sumiram', { b: true, c: BAD, s: 24 })}</>),
    side('>>', <>{mono(32, 40, 'echo c >> n.txt')}{page(60, 72, 180, 160, [['a'], ['b'], ['c', ACC]])}{t(150, 282, 'c entrou no fim', { b: true, c: OK, s: 24 })}</>)),
  'O cano entre dois comandos': solo('O ls entrega três nomes pelo cano, e o wc responde 3', <>
    {label(14, 110, 120, 'ls', ACC, 110, 34)}{r(140, 128, 250, 74, { r: 37, f: PANEL, c: MUTE, w: 3 })}
    {(['docs', 'a.txt', 'site'] as const).map((x, i) => <g key={x}>{t(188 + i * 76, 173, x, { s: 23 })}</g>)}
    {label(396, 110, 120, 'wc -l', ACC, 110, 30)}{arrow(522, 165, 556, 165, INK2)}{t(588, 182, '3', { b: true, s: 50, c: OK })}
    {t(265, 246, 'o texto passa', { s: 25, c: INK2 })}{mono(220, 60, 'ls | wc -l', undefined, 30)}
  </>),
  'Duas saídas': solo('O comando tem duas saídas: a 1, com o resultado, entra no pipe; a 2, com o erro, vai direto para a tela', <>
    {label(16, 110, 150, 'comando', INK2, 110, 27)}
    {arrow(172, 140, 256, 84, OK)}{arrow(172, 190, 256, 246, BAD)}
    {label(264, 50, 176, '1 resultado', OK, 66)}{label(264, 214, 176, '2 erro', BAD, 66)}
    {arrow(446, 83, 500, 83, OK)}{arrow(446, 247, 500, 247, BAD)}{t(556, 92, 'pipe |', { b: true, s: 27, c: OK })}{t(556, 256, 'tela', { b: true, s: 27, c: BAD })}
  </>),
  'Jogar fora os erros': duo('Sem redirecionar, erros e resultado se misturam na tela. Com 2 maior dev null, só o resultado aparece',
    side('find', terminal(<>{mono(24, 88, 'sem permissão', BAD)}{mono(24, 132, 'sem permissão', BAD)}{mono(24, 176, '/ana/notas.txt', OK)}{mono(24, 220, 'sem permissão', BAD)}</>)),
    side('find 2> /dev/null', terminal(mono(24, 88, '/ana/notas.txt', OK)))),
  // Semana 6
  'Um programa, dois processos': solo('O programa top no disco dá origem a dois processos, com PID 4321 e PID 4380', <>
    {r(24, 92, 170, 146, { r: 16, f: PANEL, c: MUTE })}{ico(File, 109, 146, 60, INK2)}{t(109, 212, 'top', { b: true, s: 28 })}{t(109, 276, 'programa', { s: 25, c: INK2 })}
    {arrow(204, 142, 330, 88, INK2)}{arrow(204, 188, 330, 242, INK2)}
    {label(342, 44, 250, 'PID 4321', ACC, 84, 30)}{label(342, 202, 250, 'PID 4380', OK, 84, 30)}{t(467, 172, 'dois processos', { s: 25, c: INK2 })}
  </>),
  'Pedir antes de forçar': duo('Com kill, o programa salva e sai. Com kill -9, ele para na hora, sem salvar',
    side('kill', <>{r(30, 40, 240, 74, { r: 14, c: OK, w: 3 })}{t(150, 86, 'pode sair?', { s: 25 })}{arrow(150, 122, 150, 156, INK2)}{t(150, 192, 'salva', { b: true, s: 26 })}{arrow(150, 204, 150, 236, INK2)}{t(150, 276, 'sai', { b: true, s: 26 })}</>),
    side('kill -9', <>{r(30, 40, 240, 74, { r: 14, c: BAD, w: 3 })}{t(150, 86, 'fora, agora!', { s: 25 })}{arrow(150, 122, 150, 156, INK2)}{cross(150, 200, 2.4)}{t(150, 276, 'não salva', { b: true, s: 26 })}</>)),
  'Fechar a janela': duo('Ao fechar o terminal, o programa com e comercial encerra; o programa com nohup continua',
    side('programa &', <>{r(40, 24, 220, 120, { r: 12, c: MUTE, d: '8 7', w: 3 })}{cross(150, 84, 2.6, MUTE)}{t(150, 182, 'janela fechada', { c: INK2, s: 23 })}{seal(76, 252, false)}{t(190, 260, 'encerra', { b: true, s: 26 })}</>),
    side('nohup programa &', <>{r(40, 24, 220, 120, { r: 12, c: MUTE, d: '8 7', w: 3 })}{cross(150, 84, 2.6, MUTE)}{t(150, 182, 'janela fechada', { c: INK2, s: 23 })}{seal(76, 252, true)}{t(190, 260, 'continua', { b: true, s: 26 })}</>)),
  'Pausar e soltar': solo('Rodando no terminal, Ctrl Z leva a pausado. De pausado, bg leva ao segundo plano, e fg leva de volta ao terminal', <>
    {label(14, 30, 220, 'no terminal', ACC, 76, 27)}{label(200, 226, 220, 'pausado', AMBER, 76, 27)}{label(386, 30, 220, 'em segundo plano', OK, 76, 24)}
    {arrow(96, 114, 214, 218, INK2)}{t(94, 186, 'Ctrl+Z', { b: true, s: 25 })}{arrow(270, 218, 182, 116, INK2)}{t(262, 160, 'fg', { b: true, s: 27 })}
    {arrow(384, 218, 482, 114, INK2)}{t(472, 184, 'bg', { b: true, s: 27 })}
  </>),
  // Semana 7
  'A lista e os programas': duo('Depois do update, a lista mostra a versão 3, mas o programa instalado é o 2. Depois do upgrade, os dois são 3',
    side('update', <>{page(20, 60, 120, 110, [['lista'], ['v3', OK]])}{r(160, 60, 120, 110, { r: 10, c: MUTE, w: 2.5 })}{ico(Package, 220, 96, 46, INK2)}{t(220, 154, 'v2', { b: true, c: AMBER, s: 26 })}{t(150, 232, 'só a lista', { b: true, s: 26 })}{t(150, 264, 'mudou', { b: true, s: 26 })}</>),
    side('upgrade', <>{page(20, 60, 120, 110, [['lista'], ['v3', OK]])}{r(160, 60, 120, 110, { r: 10, c: OK, w: 3 })}{ico(Package, 220, 96, 46, OK)}{t(220, 154, 'v3', { b: true, c: OK, s: 26 })}{t(150, 232, 'o programa', { b: true, s: 26 })}{t(150, 264, 'mudou', { b: true, s: 26 })}</>)),
  'As peças que vêm junto': solo('Você pede o jogo; o apt traz também som, imagem e fontes', <>
    {mono(30, 52, 'apt install jogo', undefined, 28)}{r(30, 110, 170, 150, { r: 16, c: ACC, w: 3 })}{ico(Package, 115, 168, 66, ACC)}{t(115, 236, 'jogo', { b: true, s: 27, c: ACC })}
    {arrow(210, 185, 290, 185, INK2)}
    {list(3, (i) => <>{r(302 + i * 104, 124, 94, 122, { r: 14, f: PANEL, c: MUTE })}{ico(Package, 349 + i * 104, 170, 44, INK2)}{t(349 + i * 104, 228, ['som', 'imagem', 'fontes'][i], { s: 22 })}</>)}
    {t(453, 296, 'dependências', { s: 25, c: INK2 })}
  </>),
  'Um arquivo ou um servidor': duo('O dpkg pega um arquivo deb do próprio computador; o apt baixa do repositório',
    side('dpkg -i', <>{item(File, 150, 70, 'jogo.deb')}{arrow(150, 138, 150, 184, INK2)}{label(60, 194, 180, 'seu PC', ACC, 70)}{t(150, 304, 'você já baixou', { s: 23, c: INK2 })}</>),
    side('apt install', <>{item(Server, 150, 70, 'repositório', OK)}{arrow(150, 138, 150, 184, OK)}{label(60, 194, 180, 'seu PC', ACC, 70)}{t(150, 304, 'o apt baixa', { s: 23, c: INK2 })}</>)),
  'A assinatura confere': solo('O repositório envia a lista assinada; a chave no computador confere: se bate, instala; se não bate, recusa', <>
    {item(Server, 74, 126, 'repositório')}{arrow(134, 130, 196, 130, INK2)}{page(206, 74, 130, 116, [['lista'], ['assinada', ACC]])}{arrow(344, 130, 390, 130, INK2)}
    {ico(Key, 432, 128, 62, ACC)}{t(432, 190, 'chave', { b: true, c: ACC, s: 24 })}{t(270, 236, 'o apt confere', { s: 25, c: INK2 })}
    {arrow(474, 112, 516, 76, OK)}{arrow(474, 150, 516, 200, BAD)}{tick(560, 60, 1.6)}{t(560, 108, 'instala', { b: true, c: OK, s: 24 })}{cross(560, 212, 1.8)}{t(560, 262, 'recusa', { b: true, c: BAD, s: 24 })}
  </>),
} satisfies Drawings
