import { Cable, CircleHelp, ServerCrash, Snowflake, Umbrella, Waves } from 'lucide-react'
import type { ReactNode } from 'react'
import { ACC, AMBER, arrow, bad, BAD, BG, duo, good, ico, INK2, lines, LINE, list, MUTE, o, OK, OKBG, p, PANEL, person, r, say, SEL, solo, STRONG, t, tick, type Drawings } from '../kit'

const step = (y: number, n: string, name: string, text: string, color: string) => <>
  {r(16, y, 588, 62, { r: 12, c: color, f: PANEL })}{o(52, y + 31, 19, { f: color })}{t(52, y + 39, n, { b: true, s: 23, c: BG })}
  {t(86, y + 40, name, { a: 'start', b: true, s: 25 })}{t(230, y + 40, text, { a: 'start', s: 23, c: INK2 })}
</>
/** Palavras em caixas, uma embaixo da outra. */
const pile = (words: string[], main: number, color: string, fill: string) => <>{words.map((w, i) => (
  <g key={i}>{r(60, 66 + i * 70, 180, 54, { r: 10, c: i === main ? color : STRONG, f: i === main ? fill : undefined })}{t(150, 102 + i * 70, w, { b: i === main, s: 25 })}{i < words.length - 1 && arrow(150, 122 + i * 70, 150, 134 + i * 70, MUTE, 2)}</g>
))}</>
const block = (x: number, y: number, w: number, text: ReactNode, c: string, f?: string) => <g>{r(x, y, w, 50, { r: 10, c, f })}{t(x + w / 2, y + 34, text, { s: 23 })}</g>

export default {
  'O relatório': duo('Perguntam se o relatório está pronto. Uma pessoa enrola num balão cheio; a outra responde está pronto, entrego até amanhã',
    bad('Conta o mês inteiro', <>{r(20, 34, 260, 118, { r: 14, c: MUTE })}{p('M110 151l4 20 18-20z', { c: MUTE, f: BG, w: 2 })}{t(150, 66, '“Bom, então, como', { s: 23 })}{lines(40, 84, 220, 3)}{person(150, 212, 'triste', 1.1)}{t(150, 318, 'e o relatório?', { s: 24 })}</>),
    good('Responde', <>{say(20, 62, 260, ['“Está pronto. Entrego', 'até amanhã.”'], 110)}{person(150, 212, 'feliz', 1.1)}{t(150, 318, 'pronto, entendido', { s: 24 })}</>)),
  'Quatro frases': solo('Quatro frases em ordem: ponto, motivo, exemplo e ponto de novo, com um caso sobre trabalhar em casa', <>
    {step(16, '1', 'Ponto', 'Prefiro trabalhar em casa.', ACC)}{step(94, '2', 'Motivo', 'Ganho duas horas por dia.', MUTE)}
    {step(172, '3', 'Exemplo', 'Ontem, usei para estudar.', MUTE)}{step(250, '4', 'Ponto', 'Por isso, prefiro em casa.', ACC)}
  </>),
  'Três bastam': duo('Oito motivos numa lista que ninguém guarda; três motivos embaixo de uma ideia, como numa pirâmide',
    bad('Oito motivos', <>{list(8, (i) => <>{o(56, 56 + i * 30, 6, { f: i % 3 ? MUTE : BAD })}{r(76, 50 + i * 30, 170 - ((i * 47) % 60), 12, { r: 6, f: STRONG })}</>)}{t(150, 314, 'qual era o melhor?', { s: 24 })}</>),
    good('Três motivos', <>{r(80, 56, 140, 58, { r: 12, f: ACC })}{t(150, 94, 'a ideia', { b: true, s: 25, c: BG })}{list(3, (i) => <>{arrow(150, 118, 56 + i * 94, 178, INK2)}{r(16 + i * 94, 186, 80, 62, { r: 12, c: OK, f: OKBG })}{t(56 + i * 94, 226, String(i + 1), { b: true, s: 28 })}</>)}{t(150, 314, 'dá para lembrar', { s: 24 })}</>)),
  'Corte no “e aí”': solo('A frase o celular caiu, e aí a tela quebrou, e aí o conserto é caro é cortada em duas, com ponto no lugar do segundo e aí', <>
    {block(16, 40, 130, 'caiu', STRONG)}{t(187, 73, 'e aí', { s: 23, c: MUTE })}{block(228, 40, 160, 'quebrou', STRONG)}{t(424, 73, 'e aí', { s: 24, c: BAD, b: true })}{block(460, 40, 146, 'é caro', STRONG)}
    {p('M424 96v52', { c: BAD, w: 4, d: '8 8' })}{t(310, 142, 'aqui cabe um ponto', { s: 24, c: INK2 })}
    {r(16, 184, 368, 74, { r: 12, c: OK, f: OKBG })}{t(200, 230, 'O celular caiu e a tela quebrou.', { s: 23 })}
    {r(400, 184, 206, 74, { r: 12, c: OK, f: OKBG })}{t(503, 230, 'O conserto é caro.', { s: 22 })}
    {t(310, 304, 'Uma ideia, ponto. Outra ideia, ponto.', { s: 25 })}
  </>),
  'João na frente': duo('Em o projeto foi feito pelo João, o João é a última palavra; em João fez o projeto, é a primeira',
    bad('João no fim', <>{pile(['O projeto', 'foi feito', 'pelo João'], 2, BAD, BG)}{t(150, 312, 'quem foi? espere…', { s: 24 })}</>),
    good('João na frente', <>{pile(['O João', 'fez', 'o projeto'], 0, OK, OKBG)}{t(150, 312, 'já se sabe quem foi', { s: 24 })}</>)),
  'O desvio da piscina': solo('Uma linha reta vai de o projeto até o ponto final. Um desvio sai dela e passa por piscina, clube e frio, e não volta', <>
    {r(16, 210, 142, 60, { r: 12, c: ACC, f: SEL })}{t(87, 248, 'o projeto', { b: true, s: 25 })}
    {arrow(168, 240, 440, 240, ACC, 5)}{r(452, 210, 152, 60, { r: 12, c: ACC, f: SEL })}{t(528, 248, 'fica pronto', { b: true, s: 24 })}
    {p('M190 232C200 150 180 90 240 80M296 78h70M424 78h64', { c: BAD, w: 4, d: '3 10' })}
    {ico(Waves, 268, 76, 46, BAD)}{t(268, 126, 'piscina', { s: 23 })}{ico(Umbrella, 395, 76, 46, BAD)}{t(395, 126, 'clube', { s: 23 })}{ico(Snowflake, 516, 76, 46, BAD)}{t(516, 126, 'frio', { s: 23 })}
    {t(568, 86, '?', { b: true, s: 34, c: BAD })}{t(310, 312, 'O caminho reto é o que a pessoa quer ouvir.', { s: 24, c: INK2 })}
  </>),
  'O nome da coisa': duo('Pega aquele negócio deixa três objetos possíveis; pegue o carregador aponta para um só',
    bad('“aquele negócio”', <>{list(3, (i) => <>{r(24 + i * 88, 96, 76, 90, { r: 12, c: MUTE, d: '7 6' })}{ico(CircleHelp, 62 + i * 88, 141, 42, BAD)}</>)}{t(150, 240, 'Qual dos três?', { s: 25 })}{t(150, 304, 'a pessoa adivinha', { s: 24, c: INK2 })}</>),
    good('“o carregador”', <>{r(24, 96, 76, 90, { r: 12, c: LINE })}{r(200, 96, 76, 90, { r: 12, c: LINE })}{r(108, 88, 84, 106, { r: 12, c: OK, f: OKBG, w: 3 })}{ico(Cable, 150, 141, 52, OK)}{t(150, 240, 'Só pode ser este.', { s: 25 })}{t(150, 304, 'a pessoa pega', { s: 24, c: INK2 })}</>)),
  'Traduza o termo': duo('O deploy quebrou deixa a pessoa confusa; a versão nova parou o site faz a pessoa entender',
    bad('Do seu jeito', <>{say(20, 40, 260, ['“O deploy quebrou', 'o ambiente.”'], 130)}{person(150, 196, 'triste', 1.15)}{t(226, 176, '?', { b: true, s: 44, c: BAD })}{t(150, 314, 'quebrou o quê?', { s: 24 })}</>),
    good('Do jeito dela', <>{say(20, 40, 260, ['“A versão nova', 'parou o site.”'], 130)}{person(150, 196, 'feliz', 1.15)}{ico(ServerCrash, 244, 176, 44, OK)}{t(150, 314, 'ah, o site caiu', { s: 24 })}</>)),
  'Quanto é “muito”?': solo('Para uma pessoa, muita gente são dez; para outra, cem. Umas trinta pessoas é igual para as duas', <>
    {t(150, 38, '“muita gente”', { b: true, s: 26, c: BAD })}{t(468, 38, '“umas trinta pessoas”', { b: true, s: 26, c: OK })}{p('M310 16v300', { c: LINE, w: 2 })}
    {person(70, 110, 'neutra', 0.9)}{person(230, 110, 'neutra', 0.9)}{person(390, 110, 'feliz', 0.9)}{person(546, 110, 'feliz', 0.9)}
    {t(70, 212, 'pensa em', { s: 22, c: INK2 })}{t(230, 212, 'pensa em', { s: 22, c: INK2 })}{t(390, 212, 'pensa em', { s: 22, c: INK2 })}{t(546, 212, 'pensa em', { s: 22, c: INK2 })}
    {t(70, 258, '10', { b: true, s: 42, c: AMBER })}{t(230, 258, '100', { b: true, s: 42, c: AMBER })}{t(390, 258, '30', { b: true, s: 42, c: OK })}{t(546, 258, '30', { b: true, s: 42, c: OK })}
    {t(150, 306, 'cada um imagina uma fila', { s: 22 })}{t(468, 306, 'os dois veem a mesma fila', { s: 22 })}
  </>),
  'O papel de quatro linhas': solo('Um papel com quatro linhas: para quem, a ideia, por que importa e o que eu peço, preenchidas para um pedido de troca de horário', <>
    {r(40, 10, 540, 312, { r: 10, c: MUTE, f: PANEL })}
    {list(4, (i) => p(`M60 ${84 + i * 74}h500`, { c: LINE, w: 2 }))}
    {t(64, 66, 'Para quem?', { a: 'start', b: true, s: 24, c: ACC })}{t(250, 66, 'minha chefia', { a: 'start', s: 24 })}
    {t(64, 140, 'A ideia', { a: 'start', b: true, s: 24, c: ACC })}{t(250, 140, 'entrar às sete', { a: 'start', s: 24 })}
    {t(64, 214, 'Por que?', { a: 'start', b: true, s: 24, c: ACC })}{t(250, 214, 'chego antes do trânsito', { a: 'start', s: 24 })}
    {t(64, 288, 'O que peço?', { a: 'start', b: true, s: 24, c: ACC })}{t(250, 288, 'um mês de teste', { a: 'start', s: 24 })}{tick(540, 280, 1.2)}
  </>),
} satisfies Drawings
