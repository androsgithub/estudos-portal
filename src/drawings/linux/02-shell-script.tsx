import { ACC, arrow, BAD, BG, cross, duo, INK, INK2, list, MUTE, OK, PANEL, r, seal, SEL, side, solo, t, win, type Drawings } from '../kit'

const mono = (x: number, y: number, text: string, c = INK, s = 24) => <text x={x} y={y} fontSize={s} fill={c} style={{ fontFamily: 'ui-monospace, Consolas, monospace' }}>{text}</text>

export default {
  'Um roteiro para o bash': solo('Um arquivo com três comandos numerados; o bash lê um por vez, de cima para baixo', <>
    {r(24, 34, 290, 262, { r: 14, c: MUTE, w: 2.5 })}{t(44, 72, 'ola.sh', { a: 'start', b: true, s: 25, c: INK2 })}
    {list(3, (i) => <>{r(44, 96 + i * 62, 250, 48, { r: 10, f: i ? BG : SEL, c: i ? MUTE : ACC })}{mono(60, 128 + i * 62, [`1 mkdir site`, `2 cd site`, `3 touch a.txt`][i], i ? INK : ACC)}</>)}
    {arrow(410, 120, 322, 120, ACC)}{r(420, 78, 170, 90, { r: 14, c: ACC, w: 3 })}{t(505, 134, 'bash', { b: true, s: 32, c: ACC })}
    {arrow(505, 184, 505, 266, INK2)}{t(505, 304, 'uma por vez', { s: 25, c: INK2 })}
  </>),
  'A primeira linha': solo('A primeira linha, com cerquilha e exclamação, aponta para o bash; a segunda, só com cerquilha, é ignorada', <>
    {r(20, 60, 340, 200, { r: 14, c: MUTE, w: 2.5 })}{r(34, 76, 312, 48, { r: 10, f: SEL, c: ACC })}{mono(50, 109, '#!/bin/bash', ACC, 27)}
    {mono(50, 168, '# meu script', MUTE, 27)}{mono(50, 226, 'echo oi', INK, 27)}
    {arrow(352, 100, 430, 100, ACC)}{r(440, 62, 160, 78, { r: 14, c: ACC, w: 3 })}{t(520, 112, 'bash', { b: true, s: 30, c: ACC })}
    {arrow(352, 160, 430, 184, MUTE)}{t(520, 194, 'ignorada', { s: 26, c: MUTE })}
  </>),
  'Antes e depois do chmod': duo('Antes, as permissões não têm x, e o script é recusado. Depois do chmod mais x, ele roda',
    side('Antes', <>{mono(66, 70, 'rw-r--r--', INK2, 31)}{mono(84, 144, './ola.sh')}{seal(150, 212, false)}{t(150, 282, 'recusado', { b: true, s: 26, c: BAD })}</>),
    side('chmod +x', <>{mono(66, 70, 'rwxr-xr-x', OK, 31)}{mono(84, 144, './ola.sh')}{seal(150, 212, true)}{t(150, 282, 'roda', { b: true, s: 26, c: OK })}</>)),
  'Outro bash faz o trabalho': solo('O seu bash fica em til; o bash do script vai para a raiz e se encerra', <>
    {win(null, 6, 6, 608, 318)}{r(28, 58, 564, 248, { r: 14, f: PANEL, c: ACC, w: 3 })}
    {t(140, 104, 'o seu bash', { b: true, s: 26, c: ACC })}{t(140, 176, 'continua em', { s: 25 })}{mono(126, 226, '~', ACC, 44)}
    {arrow(246, 160, 322, 160, INK2)}
    {r(334, 88, 236, 188, { r: 14, f: BG, c: OK, w: 3 })}{t(452, 128, 'bash do script', { b: true, s: 26, c: OK })}{mono(416, 178, 'cd /', INK, 27)}{t(452, 218, 'vai para /', { s: 25 })}{t(452, 252, 'e se encerra', { s: 25 })}
  </>),
  // Semana 2
  'Uma etiqueta e um valor': solo('nome igual a Ana cria uma caixa com a etiqueta nome e o valor Ana; cifrão nome entrega o valor', <>
    {t(120, 52, 'criar', { s: 25, c: INK2 })}{mono(40, 104, 'nome=Ana', INK, 32)}{arrow(120, 126, 226, 184, INK2)}
    {r(236, 150, 150, 130, { r: 14, f: PANEL, c: ACC, w: 3 })}{r(252, 126, 118, 48, { r: 10, f: BG, c: ACC, w: 3 })}{mono(277, 159, 'nome', ACC, 28)}{t(311, 240, 'Ana', { b: true, s: 40 })}
    {t(504, 52, 'usar', { s: 25, c: INK2 })}{mono(448, 104, '$nome', INK, 32)}{arrow(396, 222, 470, 222, OK)}{t(530, 236, 'Ana', { b: true, s: 40, c: OK })}
  </>),
  'Aspas simples e duplas': duo('Com aspas simples, aparece o texto com cifrão nome. Com aspas duplas, aparece Ana',
    side('simples', <>{mono(34, 84, "echo '$nome'", INK, 31)}{arrow(150, 112, 150, 168, INK2)}{r(40, 182, 220, 92, { r: 14, f: PANEL, c: MUTE, w: 3 })}{mono(98, 241, '$nome', INK, 36)}</>),
    side('duplas', <>{mono(34, 84, 'echo "$nome"', INK, 31)}{arrow(150, 112, 150, 168, INK2)}{r(40, 182, 220, 92, { r: 14, f: PANEL, c: OK, w: 3 })}{mono(117, 241, 'Ana', OK, 36)}</>)),
  'Do comando para a variável': solo('O comando date roda uma vez, e o texto que ele mostraria fica guardado na variável hoje', <>
    {mono(186, 52, 'hoje=$(date)', INK, 34)}
    {r(20, 136, 150, 96, { r: 14, c: ACC, w: 3 })}{mono(57, 195, 'date', ACC, 32)}{t(95, 274, 'roda uma vez', { s: 24, c: INK2 })}
    {arrow(180, 184, 236, 184, INK2)}{t(312, 194, '30 dez', { b: true, s: 32 })}{t(312, 274, 'o que mostraria', { s: 24, c: INK2 })}{arrow(388, 184, 438, 184, INK2)}
    {r(450, 128, 150, 112, { r: 14, f: PANEL, c: OK, w: 3 })}{r(466, 104, 118, 46, { r: 10, f: BG, c: OK, w: 3 })}{mono(491, 136, 'hoje', OK, 28)}{t(525, 212, '30 dez', { b: true, s: 30 })}{t(525, 274, 'guardado', { s: 24, c: INK2 })}
  </>),
  'O espaço no nome': duo('Sem aspas, o rm recebe dois nomes: nota e antiga.txt. Com aspas, recebe um só: nota antiga.txt',
    side('sem aspas', <>{mono(84, 70, 'rm $arq', INK, 32)}{r(8, 124, 118, 76, { r: 12, c: BAD, w: 3 })}{t(67, 171, 'nota', { b: true, s: 25 })}{r(138, 124, 154, 76, { r: 12, c: BAD, w: 3 })}{t(215, 171, 'antiga.txt', { b: true, s: 25 })}{t(150, 262, 'dois nomes', { b: true, s: 27, c: BAD })}</>),
    side('com aspas', <>{mono(66, 70, 'rm "$arq"', INK, 32)}{r(28, 124, 244, 76, { r: 12, c: OK, w: 3 })}{t(150, 171, 'nota antiga.txt', { b: true, s: 27 })}{t(150, 262, 'um nome', { b: true, s: 27, c: OK })}</>)),
  // Semana 3
  'Cada palavra no seu número': solo('No comando ./copiar.sh foto.jpg docs, o nome do script é cifrão 0, foto.jpg é cifrão 1 e docs é cifrão 2', <>
    {([['./copiar.sh', '$0', 'o script', 14, 220, MUTE], ['foto.jpg', '$1', 'o primeiro', 248, 176, ACC], ['docs', '$2', 'o segundo', 438, 168, OK]] as const).map(([word, n, who, x, w, c]) => (
      <g key={n}>{r(x, 50, w, 76, { r: 12, c, w: 3 })}<text x={x + w / 2} y={98} fontSize={29} fill={INK} textAnchor="middle" style={{ fontFamily: 'ui-monospace, Consolas, monospace' }}>{word}</text>
        {arrow(x + w / 2, 136, x + w / 2, 178, INK2)}<text x={x + w / 2} y={232} fontSize={46} fontWeight={700} fill={c === MUTE ? INK2 : c} textAnchor="middle" style={{ fontFamily: 'ui-monospace, Consolas, monospace' }}>{n}</text>{t(x + w / 2, 284, who, { s: 26, c: INK2 })}</g>))}
  </>),
  'O espaço separa os argumentos': duo('Sem aspas, minha vai para cifrão 1 e foto.jpg para cifrão 2. Com aspas, minha foto.jpg vai inteiro para cifrão 1',
    side('minha foto.jpg', <>{r(20, 50, 260, 80, { r: 12, c: BAD, w: 3 })}{mono(40, 101, '$1', BAD, 32)}{t(180, 100, 'minha', { b: true, s: 28 })}{r(20, 154, 260, 80, { r: 12, c: BAD, w: 3 })}{mono(40, 205, '$2', BAD, 32)}{t(180, 204, 'foto.jpg', { b: true, s: 28 })}{t(150, 290, 'cortou o nome', { b: true, s: 26, c: BAD })}</>),
    side('"minha foto.jpg"', <>{r(10, 102, 280, 80, { r: 12, c: OK, w: 3 })}{mono(24, 153, '$1', OK, 32)}{t(178, 152, 'minha foto.jpg', { b: true, s: 26 })}{t(150, 290, 'chegou inteiro', { b: true, s: 26, c: OK })}</>)),
  'Só o primeiro ou todos': duo('Com cifrão 1, só a.txt entra no wc. Com cifrão arroba, entram a.txt, b.txt e c.txt',
    side('"$1"', <>{list(3, (i) => <>{r(20, 40 + i * 76, 110, 58, { r: 10, c: i ? MUTE : OK, w: i ? 2 : 3, d: i ? '7 6' : undefined })}{t(75, 78 + i * 76, ['a.txt', 'b.txt', 'c.txt'][i], { s: 25, c: i ? MUTE : INK, b: !i })}</>)}{arrow(138, 69, 206, 120, OK)}{r(212, 108, 76, 76, { r: 12, c: ACC, w: 3 })}{mono(236, 156, 'wc', ACC, 26)}{t(150, 306, 'só um', { b: true, s: 26 })}</>),
    side('"$@"', <>{list(3, (i) => <>{r(20, 40 + i * 76, 110, 58, { r: 10, c: OK, w: 3 })}{t(75, 78 + i * 76, ['a.txt', 'b.txt', 'c.txt'][i], { s: 25, b: true })}{arrow(138, 69 + i * 76, 206, 124 + i * 22, OK)}</>)}{r(212, 108, 76, 76, { r: 12, c: ACC, w: 3 })}{mono(236, 156, 'wc', ACC, 26)}{t(150, 306, 'todos', { b: true, s: 26 })}</>)),
  'Pedir antes ou durante': duo('Com argumento, o valor Ana já vem com o comando. Com read, o script para, pergunta e espera',
    side('argumento', <>{r(176, 50, 68, 48, { r: 8, c: OK, w: 3 })}{mono(36, 84, './ola.sh Ana', INK, 30)}{arrow(150, 118, 150, 172, INK2)}{mono(90, 216, 'Oi, Ana', OK, 30)}{t(150, 290, 'não para', { b: true, s: 26 })}</>),
    side('read', <>{mono(78, 70, './ola.sh', INK, 30)}{r(24, 100, 252, 62, { r: 10, f: SEL, c: ACC, w: 3 })}{mono(44, 140, 'Seu nome? _', ACC, 29)}{arrow(150, 172, 150, 206, INK2)}{mono(90, 244, 'Oi, Ana', OK, 30)}{t(150, 300, 'para e espera', { b: true, s: 26 })}</>)),
  // Semana 4
  'O número que o comando deixa': duo('ls docs dá certo e deixa 0. ls viagem falha e deixa 2',
    side('deu certo', <>{mono(76, 62, 'ls docs', INK, 34)}{arrow(150, 86, 150, 132, INK2)}{r(90, 144, 120, 104, { r: 14, f: PANEL, c: OK, w: 3 })}{t(150, 220, '0', { b: true, s: 66, c: OK })}{mono(130, 300, '$?', INK2, 34)}</>),
    side('deu errado', <>{mono(56, 62, 'ls viagem', INK, 34)}{arrow(150, 86, 150, 132, INK2)}{r(90, 144, 120, 104, { r: 14, f: PANEL, c: BAD, w: 3 })}{t(150, 220, '2', { b: true, s: 66, c: BAD })}{mono(130, 300, '$?', INK2, 34)}</>)),
  'Dois caminhos': solo('if roda cd docs. Se o número é 0, vai para then; se é outro, vai para else', <>
    {r(16, 116, 220, 98, { r: 14, f: SEL, c: ACC, w: 3 })}{mono(36, 176, 'if cd docs', ACC, 30)}
    {arrow(244, 142, 388, 80, OK)}{arrow(244, 188, 388, 250, BAD)}{t(296, 78, '0', { b: true, s: 40, c: OK })}{t(286, 270, 'outro', { b: true, s: 27, c: BAD })}
    {r(400, 32, 200, 96, { r: 14, c: OK, w: 3 })}{mono(458, 72, 'then', OK, 32)}{t(500, 108, 'achei', { s: 26 })}
    {r(400, 202, 200, 96, { r: 14, c: BAD, w: 3 })}{mono(458, 242, 'else', BAD, 32)}{t(500, 278, 'não achei', { s: 26 })}
  </>),
  'Se deu certo, se deu errado': duo('Em a && b, o b roda se a deu certo. Em a || b, o b roda se a deu errado',
    side('a && b', <>{r(30, 40, 90, 74, { r: 12, c: OK, w: 3 })}{mono(66, 88, 'a', OK, 34)}{arrow(130, 77, 176, 77, OK)}{r(186, 40, 90, 74, { r: 12, c: OK, w: 3 })}{mono(222, 88, 'b', OK, 34)}{t(150, 152, 'roda', { b: true, s: 26, c: OK })}{r(30, 190, 90, 74, { r: 12, c: BAD, w: 3 })}{mono(66, 238, 'a', BAD, 34)}{r(186, 190, 90, 74, { r: 12, c: MUTE, d: '7 6' })}{mono(222, 238, 'b', MUTE, 34)}{t(150, 304, 'não roda', { b: true, s: 26 })}</>),
    side('a || b', <>{r(30, 40, 90, 74, { r: 12, c: OK, w: 3 })}{mono(66, 88, 'a', OK, 34)}{r(186, 40, 90, 74, { r: 12, c: MUTE, d: '7 6' })}{mono(222, 88, 'b', MUTE, 34)}{t(150, 152, 'não roda', { b: true, s: 26 })}{r(30, 190, 90, 74, { r: 12, c: BAD, w: 3 })}{mono(66, 238, 'a', BAD, 34)}{arrow(130, 227, 176, 227, OK)}{r(186, 190, 90, 74, { r: 12, c: OK, w: 3 })}{mono(222, 238, 'b', OK, 34)}{t(150, 304, 'roda', { b: true, s: 26, c: OK })}</>)),
  'Parar antes do estrago': duo('Sem proteção, o cd falha e o rm apaga na pasta errada. Com ou exit, o script para antes do rm',
    side('sem proteção', <>{r(20, 34, 260, 62, { r: 10, c: BAD, w: 3 })}{mono(40, 74, 'cd pendrive', INK, 29)}{arrow(150, 104, 150, 138, BAD)}{r(20, 148, 260, 62, { r: 10, c: BAD, w: 3 })}{mono(40, 188, 'rm *.tmp', INK, 29)}{seal(150, 250, false, 0.9)}{t(150, 312, 'pasta errada', { b: true, s: 26, c: BAD })}</>),
    side('com || exit', <>{r(20, 34, 260, 62, { r: 10, c: OK, w: 3 })}{mono(30, 74, 'cd … || exit', INK, 29)}{t(150, 128, 'para aqui', { s: 24, c: INK2 })}{r(20, 148, 260, 62, { r: 10, c: MUTE, d: '7 6' })}{mono(40, 188, 'rm *.tmp', MUTE, 29)}{seal(150, 250, true, 0.9)}{t(150, 312, 'nada apagado', { b: true, s: 26, c: OK })}</>)),
  // Semana 5
  'Um nome por vez': solo('Três arquivos na lista; em cada volta, um deles entra na caixa f e os comandos rodam', <>
    {list(3, (i) => <>{r(16, 34 + i * 92, 150, 70, { r: 12, c: i === 1 ? ACC : MUTE, w: i === 1 ? 3 : 2, f: i === 1 ? SEL : BG })}{t(91, 78 + i * 92, ['a.txt', 'b.txt', 'c.txt'][i], { b: i === 1, s: 27, c: i === 1 ? ACC : INK })}</>)}
    {arrow(176, 161, 246, 161, ACC)}{r(256, 104, 142, 114, { r: 14, f: PANEL, c: ACC, w: 3 })}{r(302, 82, 50, 44, { r: 10, f: BG, c: ACC, w: 3 })}{mono(319, 113, 'f', ACC, 28)}{t(327, 180, 'b.txt', { b: true, s: 30 })}{t(327, 262, '2ª volta', { s: 26, c: INK2 })}
    {arrow(408, 161, 462, 161, INK2)}{r(472, 118, 132, 86, { r: 14, c: OK, w: 3 })}{t(538, 154, 'roda os', { s: 25 })}{t(538, 186, 'comandos', { s: 25 })}
  </>),
  'Trocar o fim do nome': solo('nota.txt perde o .txt, vira nota, ganha .md e vira nota.md', <>
    {r(14, 116, 170, 80, { r: 14, c: MUTE, w: 2.5 })}{t(99, 166, 'nota.txt', { b: true, s: 30 })}
    {arrow(192, 156, 244, 156, INK2)}{r(252, 116, 116, 80, { r: 14, c: ACC, w: 3 })}{t(310, 166, 'nota', { b: true, s: 30, c: ACC })}
    {arrow(376, 156, 428, 156, INK2)}{r(436, 116, 170, 80, { r: 14, c: OK, w: 3 })}{t(521, 166, 'nota.md', { b: true, s: 30, c: OK })}
    {mono(26, 254, '$f', INK2, 27)}{mono(226, 254, '${f%.txt}', ACC, 27)}{mono(412, 254, '${f%.txt}.md', OK, 27)}
    {t(218, 90, 'tira .txt', { s: 25, c: INK2 })}{t(402, 90, 'põe .md', { s: 25, c: INK2 })}
  </>),
  'Enquanto o teste der certo': solo('Contador 3, 2 e 1: o teste maior que 0 dá certo e o laço repete. Com 0, o teste falha e ele para', <>
    {mono(150, 48, 'while [ $n -gt 0 ]', INK, 29)}
    {([[3, true], [2, true], [1, true], [0, false]] as const).map(([n, yes], i) => <g key={n}>{r(26 + i * 152, 92, 100, 100, { r: 16, c: yes ? OK : BAD, w: 3, f: PANEL })}{t(76 + i * 152, 164, n, { b: true, s: 58, c: yes ? OK : BAD })}{i < 3 && arrow(132 + i * 152, 142, 172 + i * 152, 142, INK2)}{seal(76 + i * 152, 232, yes, 0.8)}{t(76 + i * 152, 298, yes ? 'repete' : 'para', { b: true, s: 26 })}</g>)}
  </>),
  'Ensaiar antes': duo('Com echo rm, os nomes aparecem e nada é apagado. Com rm, os arquivos somem',
    side('echo rm "$f"', <>{r(20, 40, 260, 156, { r: 12, f: PANEL, c: OK, w: 3 })}{list(3, (i) => mono(44, 84 + i * 44, ['rm a.txt', 'rm b.txt', 'rm c.txt'][i], INK, 28))}{t(150, 246, 'só mostra', { b: true, s: 27, c: OK })}{t(150, 288, 'dá para desistir', { s: 25, c: INK2 })}</>),
    side('rm "$f"', <>{r(20, 40, 260, 156, { r: 12, c: BAD, d: '8 7', w: 3 })}{cross(150, 118, 2.8)}{t(150, 246, 'apaga', { b: true, s: 27, c: BAD })}{t(150, 288, 'sem volta', { s: 25, c: INK2 })}</>)),
  // Semana 6
  'Uma pasta num arquivo só': solo('A pasta docs, com três arquivos, passa pelo tar e vira copia.tar.gz', <>
    {r(16, 40, 214, 248, { r: 14, f: PANEL, c: ACC, w: 3 })}{t(123, 80, 'docs', { b: true, s: 28, c: ACC })}{list(3, (i) => <>{r(38, 98 + i * 60, 170, 48, { r: 9, c: MUTE })}{t(123, 131 + i * 60, ['livro.txt', 'lista.txt', 'foto.jpg'][i], { s: 25 })}</>)}
    {arrow(240, 164, 366, 164, INK2)}{mono(256, 140, 'tar -czf', INK, 20)}
    {r(378, 100, 230, 128, { r: 14, c: OK, w: 3 })}{t(493, 158, 'copia.tar.gz', { b: true, s: 29, c: OK })}{t(493, 200, 'um arquivo só', { s: 25, c: INK2 })}
  </>),
  'Copiar, conferir, apagar': solo('Três passos: copiar, conferir e apagar as antigas. Se a conferência falha, as antigas ficam', <>
    {([['1', 'copiar', ACC, 14], ['2', 'conferir', ACC, 222], ['3', 'apagar', OK, 430]] as const).map(([n, name, c, x], i) => <g key={n}>{r(x, 48, 176, 110, { r: 14, c, w: 3 })}{t(x + 88, 90, n, { b: true, s: 30, c })}{t(x + 88, 134, name, { b: true, s: 29 })}{i < 2 && arrow(x + 180, 103, x + 204, 103, INK2)}</g>)}
    {t(518, 192, 'as antigas', { s: 25, c: INK2 })}
    {arrow(310, 166, 310, 226, BAD)}{t(376, 206, 'falhou', { b: true, s: 25, c: BAD })}{r(150, 236, 320, 72, { r: 14, c: BAD, w: 3 })}{t(310, 282, 'as antigas ficam', { b: true, s: 28 })}
  </>),
  'Mesmo disco ou outro disco': duo('No mesmo disco, o defeito leva o original e a cópia. Em outro disco, a cópia continua',
    side('mesmo disco', <>{r(20, 40, 260, 180, { r: 16, c: BAD, w: 3, d: '9 7' })}{t(150, 80, 'original', { s: 25, c: INK2 })}{t(150, 112, 'e cópia', { s: 25, c: INK2 })}{cross(150, 166, 3)}{t(150, 282, 'perdeu as duas', { b: true, s: 27, c: BAD })}</>),
    side('outro disco', <>{r(14, 40, 128, 180, { r: 16, c: BAD, w: 3, d: '9 7' })}{t(78, 74, 'original', { s: 25, c: INK2 })}{cross(78, 146, 3)}{r(158, 40, 128, 180, { r: 16, c: OK, w: 3 })}{t(222, 74, 'cópia', { b: true, s: 25 })}{seal(222, 146, true, 1.2)}{t(150, 282, 'a cópia ficou', { b: true, s: 27, c: OK })}</>)),
  'A data que põe em ordem': duo('Com o dia na frente, janeiro de 2027 aparece antes de dezembro de 2026. Com o ano na frente, a ordem fica certa',
    side('dia na frente', <>{list(3, (i) => <>{r(30, 40 + i * 74, 240, 58, { r: 10, c: i ? MUTE : BAD, w: i ? 2 : 3 })}{mono(52, 79 + i * 74, ['02-01-2027', '10-02-2026', '30-12-2026'][i], i ? INK : BAD, 31)}</>)}{t(150, 302, 'fora de ordem', { b: true, s: 27, c: BAD })}</>),
    side('ano na frente', <>{list(3, (i) => <>{r(30, 40 + i * 74, 240, 58, { r: 10, c: OK, w: 2.5 })}{mono(52, 79 + i * 74, ['2026-02-10', '2026-12-30', '2027-01-02'][i], INK, 31)}</>)}{t(150, 302, 'em ordem', { b: true, s: 27, c: OK })}</>)),
} satisfies Drawings
