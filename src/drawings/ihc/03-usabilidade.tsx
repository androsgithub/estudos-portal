import { Apple, Bold, Bus, Car, Dog, Gamepad2, GraduationCap, HandMetal, Headphones, Heart, Milk, Palette, Sandwich, ScanSearch, Server, Smile, VolumeX, Wifi, WifiOff } from 'lucide-react'
import { ACC, arrow, bad, BAD, BG, btn, clock, cross, duo, field, good, hand, ico, INK, INK2, key, lines, list, MUTE, o, OK, p, PANEL, person, phone, r, say, SEL, side, solo, STRONG, t, tick, win, type Drawings } from '../kit'

const pt = (x: number, y: number, name: string, value: string, c = INK) => <g>{t(x, y, value, { b: true, s: 44, c })}{t(x, y + 32, name, { s: 23, c: INK2 })}</g>
const formBad = (yes: boolean) => win(<>{field(28, 92, 244, 'Nome', 'Ana')}{field(28, 172, 244, 'CPF', '123', { bad: yes })}{yes ? t(28, 244, 'O CPF tem 11 números.', { a: 'start', s: 21, c: BAD }) : <>{r(28, 236, 244, 48, { f: BAD })}{t(150, 268, 'Campo inválido', { b: true, c: BG })}</>}</>)
const tabbed = (order: number[]) => win(<>{[0, 1, 2, 3].map((i) => <g key={i}>{r(74, 60 + i * 62, 196, 44, { c: STRONG })}{t(172, 90 + i * 62, ['Nome', 'E-mail', 'Senha', 'Entrar'][i], { c: INK2 })}{o(42, 82 + i * 62, 18, { f: order[i] === i + 1 ? OK : BAD })}{t(42, 90 + i * 62, order[i], { b: true, c: BG })}</g>)}</>)
const caption = (on: boolean) => <g>{r(6, 40, 288, 200, { r: 12, f: '#27272a' })}{person(150, 110, 'feliz', 1, '#60a5fa')}{on ? <>{r(30, 194, 240, 36, { r: 6, f: '#000' })}{t(150, 220, 'Hoje: lei de Fitts', { c: '#fff' })}</> : null}</g>
const pay = (error: boolean) => phone(<>{t(150, 64, 'Pix', { b: true, s: 28 })}{t(150, 128, error ? 'R$ 500' : 'R$ 50', { b: true, s: 38, c: error ? BAD : INK })}{t(150, 160, 'era R$ 50', { c: INK2 })}{error ? cross(150, 214, 1.7) : tick(150, 214, 1.9)}</>)
const menu = (kb: boolean) => win(<>{r(22, 58, 90, 40, { f: SEL, c: ACC })}{t(67, 86, 'Menu', { b: true })}{r(22, 104, 180, 124, { c: STRONG })}{['Notas', 'Provas', 'Faltas'].map((x, i) => <g key={x}>{t(38, 136 + i * 36, x, { a: 'start' })}</g>)}{kb ? <>{key(70, 246, 70, 'Tab', 46)}{key(150, 246, 90, 'Enter', 46)}</> : hand(94, 82, 1.2)}</>)

export default {
  'Pix que ninguém termina': solo('Quatro passos do Pix; 100 pessoas começam e 40 terminam, com o servidor funcionando', <>
    {([[100, 'Valor'], [80, 'Chave'], [55, 'Senha'], [40, 'Pronto']] as const).map(([n, x], i) => <g key={x}>{r(24 + i * 150, 56 + (100 - n) * 0.75, 122, 30 + n * 1.5, { r: 8, f: i === 3 ? BAD : ACC, })}{t(85 + i * 150, 154, n, { b: true, s: 34, c: BG })}{t(85 + i * 150, 268, x, { s: 25 })}</g>)}
    {t(24, 36, 'pessoas em cada passo', { a: 'start', s: 23, c: INK2 })}{ico(Server, 408, 28, 36, OK)}{t(434, 36, 'servidor no ar', { a: 'start', s: 23, c: OK })}{t(310, 316, '60 desistiram no meio', { b: true, s: 26, c: BAD })}
  </>),
  'Rápido e errado': duo('Pix feito em 40 segundos com valor errado e Pix feito em 60 segundos com o valor certo', bad('40 s, valor errado', pay(true)), good('60 s, valor certo', pay(false))),
  'Aplicativo de ônibus sem internet': duo('Aplicativo mostrando o ônibus em casa, com internet, e tela vazia no ponto, sem internet',
    good('Em casa', phone(<>{ico(Wifi, 210, 48, 34, OK)}{ico(Bus, 150, 130, 90, ACC)}{t(150, 218, 'Linha 12', { b: true, s: 26 })}{t(150, 254, 'em 4 min', { s: 25 })}</>)),
    bad('No ponto', phone(<>{ico(WifiOff, 210, 48, 34, BAD)}{ico(Bus, 150, 130, 90, STRONG)}{t(150, 218, 'Sem dados', { b: true, s: 26, c: BAD })}{t(150, 254, 'e agora?', { s: 25 })}</>))),
  'GPS que avisa tarde': duo('GPS que manda virar em cima da curva e GPS que avisa 300 metros antes',
    bad('Em cima da curva', <>{r(100, 10, 90, 310, { r: 0, f: '#52525b' })}{r(190, 80, 104, 80, { r: 0, f: '#52525b' })}{ico(Car, 145, 140, 70, '#fbbf24', 2)}{r(8, 196, 284, 50, { r: 12, f: BAD })}{t(150, 229, 'Vire AGORA!', { b: true, c: BG, s: 26 })}</>),
    good('300 m antes', <>{r(100, 10, 90, 310, { r: 0, f: '#52525b' })}{r(190, 40, 104, 80, { r: 0, f: '#52525b' })}{ico(Car, 145, 280, 70, '#fbbf24', 2)}{p('M145 236V82h80', { c: '#4ade80', d: '10 9', w: 5 })}{r(8, 160, 284, 50, { r: 12, f: OK })}{t(150, 193, 'Vire em 300 m', { b: true, c: BG, s: 26 })}</>)),

  'Frequência de erros': solo('15 erros divididos por 50 minutos dão 0,3 erro por minuto', <>
    {list(15, (i) => cross(50 + (i % 5) * 34, 70 + Math.floor(i / 5) * 38, 1.1))}{t(118, 206, '15 erros', { b: true, s: 26 })}{t(234, 122, '÷', { s: 50, b: true })}{clock(330, 106, 62, 50)}{t(330, 206, '50 minutos', { b: true, s: 26 })}{t(430, 122, '=', { s: 50, b: true })}{pt(530, 116, 'erro por minuto', '0,3', ACC)}{arrow(560, 288, 60, 288, OK, 4)}{t(310, 272, 'quanto mais perto de zero, melhor', { s: 24, c: OK })}
  </>),
  'Tarefas terminadas': solo('Dez pessoas tentaram comprar a passagem; nove conseguiram e uma não', <>
    {list(10, (i) => <>{person(62 + (i % 5) * 80, 60 + Math.floor(i / 5) * 146, i === 9 ? 'triste' : 'feliz', 0.8, i === 9 ? BAD : OK)}</>)}{pt(520, 150, 'de eficácia', '90%', OK)}{t(520, 230, '9 de 10', { s: 27 })}{t(520, 262, 'compraram', { s: 24, c: INK2 })}
  </>),
  'Tempo até concluir': duo('A versão A leva 5 minutos e a versão B leva 2 minutos', side('Versão A', <>{clock(150, 130, 104, 25)}{t(150, 290, '5 minutos', { b: true, s: 30 })}</>), good('Versão B', <>{clock(150, 130, 104, 10, OK)}{t(150, 290, '2 minutos', { b: true, s: 30, c: OK })}</>)),
  'Notas de 1 a 5': solo('A pergunta Foi fácil usar e as notas de 1 a 5, com mais gente marcando 4', <>
    {t(310, 40, 'Foi fácil usar?', { b: true, s: 30 })}{[4, 9, 20, 58, 32].map((n, i) => <g key={i}>{r(74 + i * 98, 226 - n * 2.6, 78, n * 2.6, { r: 6, f: i === 3 ? ACC : STRONG })}{o(113 + i * 98, 264, 24, { c: i === 3 ? ACC : MUTE, f: i === 3 ? SEL : 'none' })}{t(113 + i * 98, 273, i + 1, { b: true, s: 26 })}</g>)}{t(74, 318, 'difícil', { a: 'start', s: 23, c: INK2 })}{t(544, 318, 'fácil', { a: 'end', s: 23, c: INK2 })}
  </>),

  'Vídeo sem legenda': duo('Vídeo sem legenda para quem está sem som, e o mesmo vídeo com legenda',
    bad('Sem som, sem nada', <>{caption(false)}{ico(VolumeX, 258, 74, 44, '#f87171', 2)}{t(150, 286, 'o que ele disse?', { b: true, s: 25, c: BAD })}</>),
    good('Com legenda', <>{caption(true)}{ico(VolumeX, 258, 74, 44, '#f87171', 2)}{t(150, 286, 'dá para acompanhar', { b: true, s: 25, c: OK })}</>)),
  'Site da Caixa': solo('Site com um atalho para pular ao conteúdo, para leitor de tela, e um tradutor de Libras', win(<>
    {r(30, 56, 236, 42, { f: ACC })}{t(148, 85, 'Pular ao conteúdo', { b: true, c: 'var(--acc-ink)' })}{lines(30, 122, 340, 6, 24)}{r(430, 70, 160, 170, { r: 14, f: SEL, c: ACC })}{ico(HandMetal, 510, 142, 92, ACC)}{t(510, 222, 'Libras', { b: true, s: 25 })}{ico(Headphones, 52, 292, 34, INK2)}{t(80, 300, 'atalhos para o leitor de tela', { a: 'start', s: 23, c: INK2 })}
  </>, 10, 10, 600, 310)),
  'Menu que só abre com o mouse': duo('Menu que abre só com a mão do mouse e menu que abre também com as teclas Tab e Enter', bad('Só com o mouse', menu(false)), good('Também no teclado', menu(true))),
  'Contrato em juridiquês': duo('Contrato com palavras difíceis e o mesmo contrato em linguagem simples',
    bad('Ninguém entende', <>{r(14, 20, 272, 210, { c: MUTE })}{['Rescindir-se-á', 'ipso facto o', 'pacto em tela', 'por inadimplemento'].map((x, i) => <g key={x}>{t(150, 66 + i * 42, x, { s: 25 })}</g>)}{t(150, 286, '?', { s: 60, b: true, c: BAD })}</>),
    good('Dá para entender', <>{r(14, 20, 272, 210, { c: MUTE })}{['Se você não', 'pagar, o contrato', 'acaba.'].map((x, i) => <g key={x}>{t(150, 86 + i * 46, x, { s: 27 })}</g>)}{tick(150, 272, 2)}</>)),

  'Cinza-claro no branco': duo('Texto cinza-claro em fundo branco e o mesmo texto em cinza-escuro',
    bad('Contraste 1,6 para 1', <>{r(10, 50, 280, 220, { r: 12, f: '#fff', c: STRONG })}{['Prova na', 'segunda-feira'].map((x, i) => <g key={x}>{t(150, 146 + i * 48, x, { s: 34, b: true, c: '#cfcfd4' })}</g>)}</>),
    good('Contraste 10 para 1', <>{r(10, 50, 280, 220, { r: 12, f: '#fff', c: STRONG })}{['Prova na', 'segunda-feira'].map((x, i) => <g key={x}>{t(150, 146 + i * 48, x, { s: 34, b: true, c: '#3f3f46' })}</g>)}</>)),
  'Botão que ignora a tecla Tab': duo('A tecla Tab pula o botão Enviar, e o contorno do foco aparece no botão',
    bad('O Tab pula', win(<>{field(28, 88, 244, 'Nome')}{btn(28, 160, 244, 'Enviar', { h: 54 })}{key(100, 240, 100, 'Tab', 50)}{p('M214 262q70-20 66-108t-30-60', { c: BAD, d: '7 7' })}{cross(280, 188, 1)}</>)),
    good('O Tab chega', win(<>{field(28, 88, 244, 'Nome')}{r(20, 152, 260, 70, { r: 14, c: OK, w: 4 })}{btn(28, 160, 244, 'Enviar', { h: 54 })}{key(100, 246, 100, 'Tab', 48)}</>))),
  '"Campo inválido" e só': duo('Mensagem Campo inválido sem dizer qual, e mensagem no campo do CPF dizendo o que falta', bad('Qual campo?', formBad(false)), good('Aqui, e assim', formBad(true))),
  'Botão feito de caixa comum': duo('O leitor de tela diz só Enviar, sem dizer que é botão, e depois diz Enviar, botão',
    bad('Só parece botão', <>{btn(50, 24, 200, 'Enviar', { h: 62, s: 26 })}{ico(Headphones, 60, 236, 70, INK2)}{say(100, 150, 184, ['“Enviar”'], 116, { s: 25 })}{t(180, 274, 'e daí?', { b: true, c: BAD, s: 25 })}</>),
    good('É botão mesmo', <>{btn(50, 24, 200, 'Enviar', { h: 62, s: 26 })}{ico(Headphones, 60, 236, 70, INK2)}{say(100, 150, 190, ['“Enviar, botão”'], 116, { s: 24 })}{t(190, 274, 'dá para apertar', { b: true, c: OK, s: 24 })}</>)),

  'Foto descrita como "imagem123"': duo('Foto com a descrição imagem123 e a mesma foto com a descrição Cão pulando na praia',
    bad('Verificador aprova', <>{r(20, 20, 260, 170, { f: '#bae6fd' })}{r(20, 140, 260, 50, { r: 4, f: '#fde68a' })}{ico(Dog, 150, 106, 100, '#92400e', 2)}{ico(Headphones, 48, 252, 48, INK2)}{t(176, 260, '“imagem123”', { b: true, s: 26, c: BAD })}</>),
    good('A pessoa entende', <>{r(20, 20, 260, 170, { f: '#bae6fd' })}{r(20, 140, 260, 50, { r: 4, f: '#fde68a' })}{ico(Dog, 150, 106, 100, '#92400e', 2)}{ico(Headphones, 48, 252, 48, INK2)}{t(180, 246, '“Cão pulando', { b: true, s: 26, c: OK })}{t(180, 278, 'na praia”', { b: true, s: 26, c: OK })}</>)),
  'Contraste de 2,8 para 1': solo('Verificador medindo um texto cinza: 2,8 para 1, abaixo do mínimo de 4,5', <>
    {r(20, 60, 240, 190, { r: 12, f: '#fff', c: STRONG })}{t(140, 170, 'Aa', { s: 90, b: true, c: '#9b9ba1' })}{ico(ScanSearch, 320, 155, 76, ACC)}{arrow(376, 155, 416, 155, INK2, 4)}{t(516, 118, '2,8 : 1', { s: 48, b: true, c: BAD })}{t(516, 160, 'mínimo: 4,5 : 1', { s: 25, c: INK2 })}{cross(516, 214, 1.8)}{t(310, 306, 'conta exata: a máquina acha na hora', { s: 25, c: INK2 })}
  </>),
  'Ordem do Tab embaralhada': duo('Campos em que o Tab vai na ordem 1, 4, 2, 3 e campos na ordem 1, 2, 3, 4', bad('1, 4, 2, 3', tabbed([1, 4, 2, 3])), good('1, 2, 3, 4', tabbed([1, 2, 3, 4]))),
  'Scanner do Google': solo('Celular com três problemas marcados: rótulo, tamanho do toque e contraste', <>
    {phone(<>{r(84, 50, 44, 44, { c: BAD, w: 3, d: '6 5' })}{ico(Heart, 106, 72, 26, INK)}{r(84, 128, 26, 26, { c: BAD, w: 3, d: '6 5' })}{t(97, 149, 'x', { c: INK })}{lines(84, 184, 130, 2)}{r(78, 232, 144, 48, { c: BAD, w: 3, d: '6 5' })}{t(150, 264, 'Comprar', { c: STRONG, b: true })}</>, 60)}
    {([[72, 'ícone sem nome'], [142, 'alvo pequeno demais'], [256, 'contraste baixo']] as const).map(([y, x], i) => <g key={x}>{arrow(338, y, [196, 178, 290][i], y, BAD)}{t(350, y + 8, x, { a: 'start', s: 25 })}</g>)}
  </>),

  'Porta giratória do banco': solo('Pessoa presa na porta giratória do banco, com gente olhando', <>
    {o(200, 170, 140, { f: PANEL, c: MUTE, w: 4 })}{p('M101 71l198 198M299 71l-198 198', { c: '#60a5fa', w: 6 })}{person(200, 90, 'triste', 0.95)}{say(352, 14, 250, ['Tire as chaves!'], 380, { c: BAD, s: 25 })}{[410, 490, 570].map((x) => <g key={x}>{person(x, 190, 'neutra', 0.95, MUTE)}</g>)}{t(490, 306, 'todo mundo olhando', { s: 25, c: INK2 })}
  </>),
  'Reconhecimento facial na entrada': duo('Câmera reconhecendo o rosto com precisão, e a pessoa que não quer mostrar o rosto',
    side('Funciona', <>{person(150, 130, 'neutra', 1.5)}{p('M88 90V68h22M190 68h22v22M212 170v22h-22M110 192H88v-22', { c: OK, w: 5 })}{t(150, 296, '99% certo', { b: true, s: 28, c: OK })}</>),
    bad('Ela não quer', <>{person(150, 190, 'triste', 1.3)}{say(14, 30, 272, ['Para onde vai', 'a foto do meu rosto?'], 130, { s: 24 })}</>)),
  'Aplicativo que pede celular novo': duo('Aplicativo que abre no celular novo e não instala no celular antigo',
    good('Celular novo', phone(<>{ico(Smile, 150, 130, 100, OK)}{t(150, 236, 'Abriu', { b: true, s: 28, c: OK })}</>)),
    bad('O da maioria', <>{r(74, 40, 152, 250, { r: 10, c: MUTE, w: 2.5 })}{r(86, 62, 128, 170, { r: 2, f: PANEL })}{o(150, 262, 13, { c: MUTE })}{cross(150, 116, 1.8)}{t(150, 178, 'Versão', { s: 23 })}{t(150, 206, 'antiga', { s: 23 })}</>)),
  'Sistema caro demais': solo('Balança: o sistema custa 80 mil e a escola tem 20 mil', <>
    {p('M310 300V60M250 300h120', { c: INK2, w: 6 })}{p('M130 110L490 40', { c: INK2, w: 6 })}{p('M130 110l-60 80h120zM490 40l-60 80h120z', { c: MUTE })}{r(40, 190, 180, 78, { r: 12, f: BAD })}{t(130, 224, 'R$ 80 mil', { b: true, s: 29, c: BG })}{t(130, 254, 'o sistema', { c: BG, s: 23 })}{r(410, 120, 160, 78, { r: 12, f: OK })}{t(490, 154, 'R$ 20 mil', { b: true, s: 29, c: BG })}{t(490, 184, 'a escola tem', { c: BG, s: 23 })}{t(490, 290, 'resolve, e não cabe', { s: 25, c: INK2 })}
  </>),

  'Editor sem opção de salvar': duo('Editor bonito em que o texto some ao fechar, e editor com botão Salvar',
    bad('Bonito e inútil', <>{win(<>{r(18, 50, 264, 40, { r: 0, f: '#ddd6fe' })}{ico(Bold, 44, 70, 24, '#5b21b6', 2.5)}{ico(Palette, 86, 70, 24, '#5b21b6', 2)}{lines(30, 112, 230, 4, 22, '#a78bfa')}{t(150, 252, 'Como eu salvo?', { b: true, c: BAD, s: 26 })}</>)}</>),
    good('Serve para algo', win(<>{r(18, 50, 264, 48, { r: 0, f: PANEL })}{btn(166, 54, 108, 'Salvar', { h: 40 })}{lines(30, 120, 230, 5, 22)}{tick(150, 268, 1.7)}</>))),
  'Função escondida em seis menus': solo('Seis menus abertos em sequência até achar Exportar', <>
    {['Arquivo', 'Mais', 'Avançado', 'Outros', 'Geral', 'Exportar'].map((x, i) => <g key={x}>{r(14 + i * 92, 12 + i * 50, 134, 46, { f: i === 5 ? SEL : BG, c: i === 5 ? ACC : STRONG })}{t(81 + i * 92, 43 + i * 50, x, { b: i === 5 })}</g>)}{hand(590, 288, 1.3)}{t(150, 270, '6 cliques', { b: true, s: 34, c: BAD })}{t(150, 304, 'quem adivinha?', { s: 24, c: INK2 })}
  </>),
  'Jogo que não diverte': duo('Jogo em que tudo funciona, e o jogador entediado',
    good('Botões: funcionam', <>{ico(Gamepad2, 150, 120, 210, OK, 1.2)}{t(150, 280, '0 defeitos', { b: true, s: 30, c: OK })}</>),
    bad('Diversão: zero', <>{person(150, 150, 'neutra', 1.7)}{t(238, 78, 'z', { s: 30, b: true, c: MUTE })}{t(262, 52, 'z', { s: 40, b: true, c: MUTE })}{t(150, 316, 'fechou em 2 min', { b: true, s: 25, c: BAD })}</>)),
  'Máquina de cartão': duo('Máquina em que não se sabe o lado do cartão, e máquina com o desenho do lado certo',
    bad('De que lado?', <>{r(70, 10, 160, 210, { r: 16, f: '#3f3f46' })}{r(88, 28, 124, 60, { r: 6, f: '#bbf7d0' })}{list(9, (i) => r(92 + (i % 3) * 42, 104 + Math.floor(i / 3) * 32, 32, 22, { r: 4, f: '#a1a1aa' }))}{r(96, 250, 108, 66, { r: 8, f: '#60a5fa' })}{t(50, 292, '?', { s: 48, b: true, c: BAD })}{t(250, 292, '?', { s: 48, b: true, c: BAD })}</>),
    good('O desenho mostra', <>{r(70, 10, 160, 210, { r: 16, f: '#3f3f46' })}{r(88, 28, 124, 60, { r: 6, f: '#bbf7d0' })}{r(118, 38, 64, 40, { r: 5, f: '#60a5fa', c: '#1e3a8a' })}{r(142, 42, 16, 12, { r: 2, f: '#facc15' })}{list(9, (i) => r(92 + (i % 3) * 42, 104 + Math.floor(i / 3) * 32, 32, 22, { r: 4, f: '#a1a1aa' }))}{r(96, 250, 108, 66, { r: 8, f: '#60a5fa' })}{r(140, 256, 22, 16, { r: 3, f: '#facc15' })}{arrow(60, 310, 60, 250, OK, 5)}</>)),

  'Imposto de Renda': solo('Calendário do ano com um único mês marcado; a pessoa esqueceu como se faz', <>
    {list(12, (i) => <>{r(24 + (i % 4) * 76, 30 + Math.floor(i / 4) * 88, 66, 74, { r: 8, f: i === 4 ? ACC : PANEL })}{t(57 + (i % 4) * 76, 76 + Math.floor(i / 4) * 88, 'JFMAMJJASOND'[i], { b: true, s: 28, c: i === 4 ? 'var(--acc-ink)' : MUTE })}</>)}{person(480, 190, 'neutra', 1.4)}{say(350, 22, 256, ['Como era mesmo?'], 470, { s: 25 })}{t(180, 318, 'uma vez por ano', { s: 25, c: INK2 })}
  </>),
  'Caixa de supermercado': solo('Operadora passando produtos o dia inteiro: 2 mil por dia, cada segundo conta', <>
    {person(110, 120, 'neutra', 1.4, '#0d9488')}{r(20, 224, 580, 34, { r: 6, f: '#52525b' })}{ico(Milk, 270, 184, 78, '#2563eb')}{ico(Apple, 370, 192, 66, '#dc2626')}{ico(Sandwich, 470, 192, 66, '#d97706')}{p('M210 150v66', { c: BAD, w: 5 })}{t(430, 80, '2 mil por dia', { b: true, s: 34 })}{t(430, 116, 'cada segundo conta', { s: 25, c: INK2 })}{arrow(560, 292, 240, 292, INK2, 4)}
  </>),
  'Totem do aeroporto': duo('Totem com um menu cheio e totem com uma pergunta só',
    bad('Precisa de curso', <>{r(60, 8, 180, 260, { r: 12, c: MUTE, w: 2.5 })}{r(130, 268, 40, 52, { r: 0, f: MUTE })}{list(18, (i) => r(74 + (i % 3) * 52, 24 + Math.floor(i / 3) * 40, 46, 30, { r: 4, f: STRONG }))}</>),
    good('Aprende na hora', <>{r(60, 8, 180, 260, { r: 12, c: MUTE, w: 2.5 })}{r(130, 268, 40, 52, { r: 0, f: MUTE })}{t(150, 62, 'Seu código', { b: true, s: 25 })}{r(80, 82, 140, 48, { c: ACC, w: 3 })}{t(150, 116, 'KX7P2', { s: 27 })}{btn(80, 156, 140, 'Embarcar', { h: 72, s: 25 })}{hand(196, 206, 1.2)}</>)),
  'Tutorial que não dá para pular': duo('Tutorial de 12 telas sem saída e o mesmo tutorial com o botão Pular',
    bad('Preso em 12 telas', phone(<>{ico(GraduationCap, 150, 104, 80, ACC)}{t(150, 178, 'Passo 1 de 12', { b: true, s: 23 })}{btn(72, 236, 156, 'Próximo')}</>)),
    good('Quem sabe, pula', phone(<>{t(226, 56, 'Pular', { a: 'end', b: true, c: ACC, s: 25 })}{ico(GraduationCap, 150, 114, 80, ACC)}{t(150, 184, 'Passo 1 de 12', { b: true, s: 23 })}{btn(72, 236, 156, 'Próximo')}{hand(208, 58, 1.2)}</>))),
} satisfies Drawings
