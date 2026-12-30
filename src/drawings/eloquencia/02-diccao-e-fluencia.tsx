import { Brain, Mic } from 'lucide-react'
import type { ReactNode } from 'react'
import { ACC, AMBER, arrow, bad, BAD, BG, duo, good, ico, INK, INK2, LINE, MUTE, o, OK, OKBG, p, PANEL, person, r, say, SEL, side, solo, STRONG, t, tick, type Drawings } from '../kit'

/** Pedaço de palavra numa caixa. */
const chunk = (x: number, y: number, w: number, text: ReactNode, c = STRONG, f?: string, d?: string) => <g>{r(x, y, w, 74, { r: 12, c, f, d })}{t(x + w / 2, y + 49, text, { b: true, s: 36 })}</g>
/** Onda de som. Cada número é uma altura; zero é silêncio. */
const wave = (x: number, y: number, heights: number[], c = ACC) => <>{heights.map((h, i) => <rect key={i} x={x + i * 12} y={y - h / 2} width={6} height={Math.max(h, 0)} rx={3} fill={c} />)}</>
/** Rosto grande com a boca aberta em `w` por `h`. */
const face = (w: number, h: number) => <>{o(150, 128, 82, { f: '#f2c79b', c: INK2, w: 3 })}<circle cx={120} cy={104} r={8} fill="#18181b" /><circle cx={180} cy={104} r={8} fill="#18181b" /><ellipse cx={150} cy={162} rx={w} ry={h} fill="#7f1d1d" stroke="#18181b" strokeWidth={3} /></>
/** Fala de uma gravação: um traço por tropeço, dentro dos minutos dela. */
const take = (y: number, day: string, minutes: number, trips: number, rate: string, best: boolean) => <>
  {t(16, y + 38, day, { a: 'start', s: 25, b: true })}
  {Array.from({ length: minutes }, (_, i) => <g key={i}>{r(130 + i * 142, y, 134, 58, { r: 10, f: PANEL, c: STRONG })}</g>)}
  {Array.from({ length: trips }, (_, i) => <rect key={i} x={130 + Math.floor((i * minutes) / trips) * 142 + ((i % (trips / minutes)) + 1) * (134 / (trips / minutes + 1)) - 4} y={y + 14} width={8} height={30} rx={4} fill={AMBER} />)}
  {t(200, y + 92, `${trips} tropeços em ${minutes} min`, { s: 24, c: INK2, a: 'middle' })}
  {r(440, y - 4, 164, 66, { r: 12, f: best ? OKBG : undefined, c: best ? OK : MUTE })}{t(522, y + 38, `${rate} por min`, { b: true, s: 25 })}
</>

export default {
  'Boca fechada no lugar do “é…”': duo('A mesma frase, primeiro com é no meio e depois com um silêncio no mesmo lugar',
    bad('Com “é…”', <>{say(20, 34, 260, ['O prazo é, é…', 'tipo, sexta.'], 130)}{person(150, 196, 'neutra', 1.15)}{t(150, 312, 'o ouvido vai na muleta', { s: 23 })}</>),
    good('Com silêncio', <>{say(20, 34, 260, ['O prazo é', '(pausa) sexta.'], 130)}{person(150, 196, 'feliz', 1.15)}{t(150, 312, 'o ouvido vai na ideia', { s: 23 })}</>)),
  'Primeiro grande, depois normal': duo('Um rosto com a boca bem aberta no treino e o mesmo rosto com a boca em abertura normal na conversa',
    side('1. No treino', <>{face(34, 30)}{t(150, 262, 'boca bem aberta,', { s: 25 })}{t(150, 294, 'bem devagar', { s: 25 })}</>),
    side('2. Na conversa', <>{face(24, 13)}{t(150, 262, 'ritmo normal,', { s: 25 })}{t(150, 294, 'ainda clara', { s: 25 })}</>)),
  'A frase pronta na cabeça': duo('Quem começa sem pensar troca de caminho duas vezes; quem pensa antes vai direto até o ponto final',
    bad('Fala e procura', <>{p('M40 60c80 0 90 60 20 70M60 130c-40 10 60 60 90 20M150 150c40-40 60 20 90 50', { c: BAD, w: 5, d: '2 11' })}{o(40, 60, 9, { f: BAD })}{t(150, 246, '“eu fui, a gente foi,', { s: 24 })}{t(150, 278, 'eu e meu irmão…”', { s: 24 })}</>),
    good('Pensa e fala', <>{o(40, 124, 9, { f: OK })}{arrow(58, 124, 226, 124, OK, 5)}{o(252, 124, 9, { f: INK })}{t(252, 166, 'ponto', { s: 23, c: INK2 })}{t(150, 246, '“Eu e meu irmão', { s: 24 })}{t(150, 278, 'fomos lá ontem.”', { s: 24 })}</>)),
  'Uma pausa entre as ideias': solo('Em cima, a pausa corta a ideia em as pessoas, voltaram para casa. Embaixo, ela fica entre as duas ideias', <>
    {wave(20, 60, [22, 40, 30, 46, 26, 38], BAD)}{wave(196, 60, [28, 44, 36, 50, 30, 42, 24, 40, 32, 46, 28, 36, 44, 24, 38, 30, 42, 26, 40, 34, 28, 44, 30, 38, 24], BAD)}
    {r(96, 34, 92, 52, { r: 8, c: BAD, d: '6 6', f: BG })}{t(142, 68, 'pausa', { s: 23, c: BAD })}
    {t(20, 122, '“As pessoas', { a: 'start', s: 24 })}{t(196, 122, 'voltaram para casa e não havia ninguém.”', { a: 'start', s: 22 })}
    {p('M20 160h580', { c: LINE, w: 2 })}
    {wave(20, 218, [22, 40, 30, 46, 26, 38, 28, 44, 36, 50, 30, 42, 24, 40, 32, 46, 28, 36], OK)}{wave(352, 218, [24, 38, 30, 42, 26, 40, 34, 28, 44, 30, 38, 24, 36, 42, 28, 34, 22, 30, 38, 26], OK)}
    {r(246, 192, 96, 52, { r: 8, c: OK, f: OKBG })}{t(294, 226, 'pausa', { s: 23, c: OK, b: true })}
    {t(20, 282, '“As pessoas voltaram', { a: 'start', s: 23 })}{t(20, 310, 'para casa', { a: 'start', s: 23 })}{t(352, 282, 'e não havia', { a: 'start', s: 23 })}{t(352, 310, 'ninguém.”', { a: 'start', s: 23 })}
  </>),
  'Três pedaços': solo('A palavra problema em três pedaços, pro, ble e ma, que depois se juntam. O r do primeiro pedaço está em destaque', <>
    {t(310, 38, 'devagar, um de cada vez', { s: 24, c: INK2 })}
    {chunk(70, 58, 140, <>p<tspan fill={ACC}>r</tspan>o</>, ACC, SEL)}{chunk(240, 58, 140, <>b<tspan fill={ACC}>l</tspan>e</>)}{chunk(410, 58, 140, 'ma')}
    {arrow(140, 144, 260, 206, INK2)}{arrow(310, 144, 310, 206, INK2)}{arrow(480, 144, 360, 206, INK2)}
    {chunk(200, 218, 220, 'problema', OK, OKBG)}{tick(452, 256, 1.2)}
    {t(310, 322, 'depois, tudo junto', { s: 24, c: INK2 })}
  </>),
  'A sílaba que sumiu': solo('A palavra capacete em quatro sílabas. Com pressa, a última some; no ritmo certo, as quatro aparecem', <>
    {t(16, 78, 'com pressa', { a: 'start', s: 24, c: INK2 })}
    {chunk(170, 32, 94, 'ca')}{chunk(276, 32, 94, 'pa')}{chunk(382, 32, 94, 'ce')}{chunk(488, 32, 94, 'te', BAD, undefined, '8 6')}{t(535, 134, 'sumiu', { s: 24, c: BAD })}
    {t(16, 214, 'até o fim', { a: 'start', s: 24, c: INK2 })}
    {chunk(170, 168, 94, 'ca', OK, OKBG)}{chunk(276, 168, 94, 'pa', OK, OKBG)}{chunk(382, 168, 94, 'ce', OK, OKBG)}{chunk(488, 168, 94, 'te', OK, OKBG)}
    {t(376, 292, 'quatro sílabas, quatro movimentos', { s: 25 })}
  </>),
  'O pensamento chega antes': solo('Dois caminhos da esquerda para a direita: o pensamento já chegou ao fim e a fala ainda está no começo', <>
    {ico(Brain, 48, 84, 58, ACC)}{r(100, 72, 490, 26, { r: 13, f: LINE })}{r(100, 72, 440, 26, { r: 13, f: ACC })}{t(590, 54, 'o pensamento', { s: 25, b: true, a: 'end' })}
    {ico(Mic, 48, 188, 58, INK2)}{r(100, 176, 490, 26, { r: 13, f: LINE })}{r(100, 176, 130, 26, { r: 13, f: INK2 })}{t(230, 158, 'a fala', { s: 25, b: true })}
    {t(310, 268, 'Respire antes de começar:', { s: 26 })}{t(310, 302, 'o pensamento espera a fala.', { s: 26 })}
  </>),
  'Conserte só o dado': duo('Num caso a pessoa volta ao começo da frase; no outro, troca só o dia e segue até o fim',
    bad('Voltar tudo', <>{r(20, 70, 260, 50, { r: 10, c: STRONG })}{t(150, 103, 'a reunião é na terça', { s: 24 })}{p('M262 132c0 44-220 44-220 6', { c: BAD, w: 4 })}{p('M34 150l8-14 14 8', { c: BAD, w: 4 })}{t(150, 214, '“não, a reunião,', { s: 24 })}{t(150, 244, 'então, é na quarta”', { s: 24 })}{t(150, 304, 'quem ouve se perde', { s: 23, c: INK2 })}</>),
    good('Trocar o dado', <>{r(20, 70, 260, 50, { r: 10, c: STRONG })}{t(150, 103, 'a reunião é na terça', { s: 24 })}{p('M212 108h64', { c: BAD, w: 4 })}{arrow(244, 126, 244, 164, OK, 4)}{r(188, 172, 92, 50, { r: 10, c: OK, f: OKBG })}{t(234, 205, 'quarta', { s: 24, b: true })}{t(96, 205, '“aliás,', { s: 24 })}{t(150, 256, 'às dez.”', { s: 24 })}{t(150, 304, 'a frase continua', { s: 23, c: INK2 })}</>)),
  'Compare por minuto': solo('Segunda: 6 tropeços em 2 minutos dão 3 por minuto. Quarta: 4 tropeços em 1 minuto dão 4 por minuto. A de segunda foi melhor', <>
    {take(40, 'segunda', 2, 6, '3', true)}{take(188, 'quarta', 1, 4, '4', false)}
    {tick(470, 18, 0.9)}{t(534, 26, 'melhor', { s: 24, c: OK, b: true })}
  </>),
} satisfies Drawings
