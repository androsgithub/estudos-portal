import { BookOpen, CircleHelp } from 'lucide-react'
import type { ReactNode } from 'react'
import { ACC, arrow, BG, duo, ico, INK, INK2, MUTE, OK, PANEL, r, SEL, side, solo, t, win, type Drawings } from '../kit'

/** Texto de terminal, com letra de código. */
const mono = (x: number, y: number, text: string, c = INK) => <text x={x} y={y} fontSize={23} fill={c} style={{ fontFamily: 'ui-monospace, Consolas, monospace' }}>{text}</text>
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
} satisfies Drawings
