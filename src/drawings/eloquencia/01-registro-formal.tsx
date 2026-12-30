import { Building2, Church, Shirt, Sun, Umbrella, User } from 'lucide-react'
import { ACC, arrow, bad, BAD, cross, duo, good, ico, INK2, LINE, MUTE, OK, OKBG, p, person, r, say, SEL, side, solo, STRONG, t, tick, type Drawings } from '../kit'

/** Uma palavra numa caixa. */
const word = (x: number, y: number, w: number, text: string, c = STRONG, f?: string, s = 27) => <g>{r(x, y, w, 54, { r: 10, c, f })}{t(x + w / 2, y + 37, text, { b: true, s })}</g>
/** Frase em pilha, uma palavra por linha. Em `ends`, o fim de cada palavra ganha destaque. */
const stack = (words: [string, string][], c: string) => <>{words.map(([start, end], i) => (
  <text key={start} x={150} y={76 + i * 62} fontSize={34} textAnchor="middle" fill="var(--ink)" fontWeight={600}>{start}<tspan fill={c}>{end}</tspan></text>
))}</>

export default {
  'Cada roupa na sua ocasião': duo('Uma pessoa de camiseta na praia e outra de terno no casamento, cada roupa no seu lugar',
    side('Praia', <>{ico(Sun, 56, 60, 58, MUTE)}{ico(Umbrella, 244, 74, 70, ACC)}{person(150, 150, 'feliz', 1.3, ACC)}{ico(Shirt, 150, 226, 40, '#fff', 2)}{t(150, 304, 'roupa leve', { s: 25 })}</>),
    side('Casamento', <>{ico(Church, 56, 66, 72, MUTE)}{person(150, 150, 'feliz', 1.3)}{p('M150 198l-12 12 12 34 12-34z', { f: '#fff', c: '#fff', w: 1 })}{t(150, 304, 'terno', { s: 25 })}</>)),
  'Troque só o começo': solo('Em nóis vai, a palavra nóis é trocada por a gente, e o verbo vai continua igual', <>
    {word(120, 40, 160, 'nóis', BAD)}{word(330, 40, 160, 'vai')}
    {arrow(200, 108, 200, 176, ACC, 4)}{arrow(410, 108, 410, 176, MUTE)}
    {word(120, 192, 160, 'a gente', OK, OKBG)}{word(330, 192, 160, 'vai')}
    {t(200, 290, 'troca', { s: 25, c: ACC, b: true })}{t(410, 290, 'fica igual', { s: 25, c: INK2 })}
  </>),
  'Escapou. E agora?': duo('Depois do erro, uma pessoa pede desculpa e volta; a outra diz a frase seguinte com nós fizemos',
    bad('Voltar', <>{say(24, 26, 252, ['desculpa, eu quis', 'dizer… “nós”'], 130)}{person(150, 196, 'triste', 1.2)}{t(150, 316, 'todos olham o erro', { s: 24 })}</>),
    good('Seguir', <>{say(24, 26, 252, ['e nós fizemos', 'os testes também'], 130)}{person(150, 196, 'feliz', 1.2)}{t(150, 316, 'todos seguem a ideia', { s: 24 })}</>)),
  'O começo e o fim somem': solo('A palavra estamos em três pedaços: es, ta e mos. O es e o s do fim somem na fala rápida, e sobra tamo', <>
    {r(60, 40, 130, 84, { r: 12, c: BAD, d: '8 6' })}{t(125, 97, 'es', { b: true, s: 42, c: BAD })}
    {r(202, 40, 130, 84, { r: 12, c: STRONG })}{t(267, 97, 'ta', { b: true, s: 42 })}
    {r(344, 40, 146, 84, { r: 12, c: STRONG })}{t(417, 97, 'mo', { b: true, s: 42 })}
    {r(502, 40, 62, 84, { r: 12, c: BAD, d: '8 6' })}{t(533, 97, 's', { b: true, s: 42, c: BAD })}
    {t(125, 158, 'some', { s: 24, c: BAD })}{t(533, 158, 'some', { s: 24, c: BAD })}
    {arrow(342, 146, 342, 208, INK2)}{word(252, 224, 180, 'tamo', MUTE, undefined, 32)}
    {t(342, 312, 'Treine os pedaços: es-ta-mos', { s: 25 })}
  </>),
  'Não misture as duas': solo('A gente liga com vai e nós liga com vamos. Os caminhos cruzados estão errados', <>
    {word(40, 60, 180, 'a gente', ACC, SEL, 30)}{word(400, 60, 180, 'vai', ACC, SEL, 30)}
    {word(40, 216, 180, 'nós', OK, OKBG, 30)}{word(400, 216, 180, 'vamos', OK, OKBG, 30)}
    {arrow(230, 87, 390, 87, ACC, 5)}{arrow(230, 243, 390, 243, OK, 5)}
    {p('M232 112L388 218M232 218L388 112', { c: BAD, w: 3, d: '9 8' })}{r(284, 139, 52, 52, { r: 26, c: BAD })}{cross(310, 165)}
    {tick(310, 58)}{tick(310, 278)}
  </>),
  'O s até o fim da frase': duo('Os documento novo chegou tem um só plural; os documentos novos chegaram tem plural em todas as palavras',
    side('Informal', stack([['o', 's'], ['documento', ''], ['novo', ''], ['chegou', '']], ACC)),
    good('Formal', stack([['o', 's'], ['documento', 's'], ['novo', 's'], ['chega', 'ram']], OK))),
  'Quase o mesmo som': duo('Fala e falam só mudam no fim e enganam o ouvido; foi e foram são bem diferentes',
    bad('Engana', <>{word(70, 46, 160, 'fala')}{word(70, 168, 160, 'falam', BAD)}{p('M130 116v36M170 116v36', { c: MUTE, w: 5 })}{t(150, 280, 'quase igual:', { s: 25 })}{t(150, 310, 'treine mais estes', { s: 24, c: INK2 })}</>),
    good('Salta ao ouvido', <>{word(70, 46, 160, 'foi')}{word(70, 168, 160, 'foram', OK)}{p('M130 116v36M170 116v36', { c: MUTE, w: 5 })}{p('M124 148l52-28', { c: OK, w: 5 })}{t(150, 280, 'bem diferente:', { s: 25 })}{t(150, 310, 'escapa menos', { s: 24, c: INK2 })}</>)),
  'Ache quem faltou': solo('Duas cadeiras vazias numa mesa de quatro: quem faltou foram duas pessoas, então o verbo é faltaram', <>
    {[0, 1, 2, 3].map((i) => (i < 2 ? <g key={i}>{person(70 + i * 118, 74, 'neutra', 1)}</g> : <g key={i}>{r(28 + i * 118, 46, 84, 102, { r: 20, c: BAD, d: '8 6' })}{t(70 + i * 118, 108, '?', { s: 38, b: true, c: BAD })}</g>))}
    {p('M20 164h452', { c: LINE, w: 10 })}
    {t(546, 92, 'Quem', { s: 27, b: true })}{t(546, 124, 'faltou?', { s: 27, b: true })}
    {t(170, 232, 'faltou duas pessoas', { s: 27, c: INK2 })}{cross(26, 224)}
    {arrow(310, 224, 350, 224, INK2)}
    {t(484, 232, 'faltaram duas', { s: 27, b: true })}{t(484, 264, 'pessoas', { s: 27, b: true })}{tick(376, 226)}
    {t(310, 312, 'Duas pessoas é plural, e o verbo acompanha.', { s: 24, c: INK2 })}
  </>),
  'Duas perguntas antes de falar': solo('Duas perguntas, com quem e onde, levam à fala formal ou à fala de sempre', <>
    {r(16, 40, 210, 100, { r: 14, c: ACC, f: SEL })}{ico(User, 60, 90, 48, ACC)}{t(146, 99, 'Com quem?', { b: true, s: 24 })}
    {r(16, 190, 210, 100, { r: 14, c: ACC, f: SEL })}{ico(Building2, 60, 240, 48, ACC)}{t(146, 249, 'Onde?', { b: true, s: 24 })}
    {arrow(236, 96, 306, 96, INK2)}{arrow(236, 234, 306, 234, INK2)}
    {r(318, 40, 286, 112, { r: 14, c: STRONG })}{t(461, 86, 'recrutador, reunião', { s: 24 })}{t(461, 126, 'fala formal', { s: 27, b: true })}
    {r(318, 178, 286, 112, { r: 14, c: STRONG })}{t(461, 224, 'amigo, churrasco', { s: 24 })}{t(461, 264, 'fala de sempre', { s: 27, b: true })}
  </>),
} satisfies Drawings
