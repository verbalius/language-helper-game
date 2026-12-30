import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(2)

export const b02: Block = {
  id: 2,
  level: 1,
  title: 'Conhecer pessoas',
  words: [
    word('ya', 'other', 'я', 'eu', 'Я з Португа́лії.', 'Sou de Portugal.'),
    word('ty', 'other', 'ти', 'tu', 'Ти тут живе́ш?', 'Vives aqui?'),
    word('vy', 'other', 'ви', 'o senhor, a senhora, vocês', 'Ви розумі́єте?', 'O senhor percebe?', { note: '*Ви* serve para várias pessoas e para tratar alguém com respeito. O verbo fica sempre no plural.' }),
    word('khto', 'other', 'хто', 'quem', 'Хто це?', 'Quem é?'),
    word('yak', 'other', 'як', 'como', 'Як спра́ви?', 'Como vai isso?'),

    word('imia', 'noun', 'ім’я́', 'nome próprio', 'Яке́ га́рне ім’я́!', 'Que nome tão bonito!', { note: 'Termina em *-я*, mas é neutro: *моє́ ім’я́*.' }),
    word('druh', 'noun', 'друг', 'amigo', 'Це мій друг Андрі́й.', 'Este é o meu amigo Andrii.'),
    word('podruha', 'noun', 'по́друга', 'amiga', 'Моя́ по́друга живе́ в Ки́єві.', 'A minha amiga vive em Kyiv.'),
    word('liudyna', 'noun', 'люди́на', 'pessoa', 'Він до́бра люди́на.', 'Ele é boa pessoa.', { note: 'O plural é outra palavra: *лю́ди*.' }),
    word('mova', 'noun', 'мо́ва', 'língua', 'Украї́нська мо́ва ду́же га́рна.', 'A língua ucraniana é muito bonita.'),

    word('znaty', 'verb', 'зна́ти', 'saber, conhecer', 'Я не зна́ю.', 'Não sei.'),
    word('rozumity', 'verb', 'розумі́ти', 'perceber, compreender', 'Я ма́йже все розумі́ю.', 'Percebo quase tudo.'),
    word('zhyty', 'verb', 'жи́ти', 'viver, morar', 'Ми живемо́ в По́рту.', 'Vivemos no Porto.'),
    word('vyvchaty', 'verb', 'вивча́ти', 'estudar, aprender', 'Я вивча́ю украї́нську.', 'Estou a aprender ucraniano.'),
    word('zvaty', 'verb', 'зва́ти', 'chamar', 'Як тебе́ звуть?', 'Como te chamas?', { note: 'À letra: «Como te chamam?»' }),

    word('de', 'adv', 'де', 'onde', 'Де ти живе́ш?', 'Onde vives?'),
    word('zvidky', 'adv', 'зві́дки', 'de onde', 'Зві́дки ви?', 'De onde é?'),
    word('tut', 'adv', 'тут', 'aqui', 'Я тут живу́.', 'Vivo aqui.'),
    word('trokhy', 'adv', 'тро́хи', 'um pouco', 'Я тро́хи розумі́ю.', 'Percebo um pouco.'),
    word('harnyi', 'adj', 'га́рний', 'bonito', 'Яки́й га́рний день!', 'Que dia tão bonito!', { alts: ['га́рна', 'га́рне'] }),
  ],
  phrases: [
    phrase('mene-zvut', 'Мене́ звуть А́на.', 'Chamo-me Ana.', 'Приві́т! Мене́ звуть А́на.', 'Olá! Chamo-me Ana.'),
    phrase('pryiemno', 'Ду́же приє́мно.', 'Muito prazer.', 'Я Петро́. – Ду́же приє́мно.', '– Sou o Petro. – Muito prazer.'),
    phrase('povilnishe', 'Говорі́ть, будь ла́ска, повільні́ше.', 'Fale mais devagar, por favor.', 'Ви́бачте, я не розумі́ю. Говорі́ть, будь ла́ска, повільні́ше.', 'Desculpe, não percebo. Fale mais devagar, por favor.'),
    phrase('do-pobachennia', 'До поба́чення!', 'Até à próxima!', 'Дя́кую, до поба́чення!', 'Obrigado, até à próxima!', { note: 'Serve para toda a gente. Entre amigos diz-se *бува́й* ou *па-па́*.' }),
  ],
  saying: saying('druzi', 'Дру́зі пізнаю́ться в біді́.', 'Os amigos conhecem-se nas horas difíceis.', 'Він мені́ допомі́г. Дру́зі пізнаю́ться в біді́.', 'Ele ajudou-me. É nas horas difíceis que se veem os amigos.'),
  slang: [
    slang('pryvit', 'friendly', 'Приві́т, як ти?', 'Olá, estás bom?', 'Приві́т, як ти? – Норма́льно!', '– Olá, estás bom? – Tudo bem!'),
    slang('normalno', 'friendly', 'Норм.', 'Tudo bem. / Tá-se bem.', 'Як спра́ви? – Норм.', '– Como é que é? – Tá-se bem.', { note: 'Forma curta de *норма́льно*. Muito usada em mensagens.' }),
  ],
  grammar: {
    title: 'O presente dos verbos em -ати e -іти',
    body: [
      'O infinitivo termina em *-ти*. Em *зна́ти*, tire *-ти* e junte as terminações: *зна́ю, зна́єш, зна́є, зна́ємо, зна́єте, зна́ють*.',
      'O pronome diz-se quase sempre: *Я зна́ю.* Só cai quando está claro de quem se fala.',
      '*Жи́ти* muda de forma no presente: *живу́, живе́ш, живе́*. *Зва́ти* também: *звуть* é «chamam».',
      'Há um só presente: *я вивча́ю* é «aprendo» e «estou a aprender».',
      'Para perguntar, basta mudar a entoação: *Ти розумі́єш?* Pode juntar *чи* no início: *Чи ти розумі́єш?*',
    ],
    tense: 'present',
    verbs: ['зна́ти', 'розумі́ти', 'жи́ти'],
    gaps: [
      gap(1, 'Я не ___.', 'зна́ю', 'Não sei.', 'зна́ти'),
      gap(2, 'Ти мене́ ___?', 'розумі́єш', 'Percebes-me?', 'розумі́ти'),
      gap(3, 'Ви ___ украї́нську?', 'розумі́єте', 'O senhor percebe ucraniano?', 'розумі́ти'),
      gap(4, 'Він ___ в По́рту.', 'живе́', 'Ele vive no Porto.', 'жи́ти'),
      gap(5, 'Я ___ тут.', 'живу́', 'Eu vivo aqui.', 'жи́ти'),
      gap(6, 'Ми ___ мо́ву.', 'вивча́ємо', 'Estamos a aprender a língua.', 'вивча́ти'),
      gap(7, 'Вони́ все ___.', 'зна́ють', 'Eles sabem tudo.', 'зна́ти'),
      gap(8, 'Мене́ ___ Марі́я.', 'звуть', 'Chamo-me Maria.', 'зва́ти'),
      gap(9, 'Де ти ___?', 'живе́ш', 'Onde vives?', 'жи́ти'),
      gap(10, 'Ми вас не ___.', 'розумі́ємо', 'Não o percebemos.', 'розумі́ти'),
    ],
  },
  conversation: [
    them('Приві́т! Як тебе́ звуть?', 'Olá! Como te chamas?'),
    pick('Diga que se chama Ana.', 'Приві́т! Мене́ звуть А́на.', 'Приві́т! Тебе́ звуть А́на.', 'Приві́т! Я живу́ А́на.'),
    them('Ду́же приє́мно, я Окса́на. Зві́дки ти?', 'Muito prazer, sou a Oksana. De onde és?'),
    write('Diga que é de Portugal.', 'Я з Португа́лії', 'З Португа́лії'),
    them('Кла́сно! Ти розумі́єш украї́нську?', 'Que fixe! Percebes ucraniano?'),
    write('Diga que percebe um pouco.', 'Я тро́хи розумі́ю', 'Тро́хи розумі́ю', 'Так, тро́хи', 'Тро́хи', 'Так, я тро́хи розумі́ю', 'Я розумі́ю тро́хи', 'Розумі́ю тро́хи'),
    them('А де ти живе́ш?', 'E onde vives?'),
    pick('Diga que vive aqui, no Porto.', 'Я живу́ тут, у По́рту.', 'Я живе́ш тут, у По́рту.', 'Я живе́ тут, у По́рту.'),
    them('Чудо́во! Ну, до поба́чення!', 'Ótimo! Bem, até à próxima!'),
    write('Despeça-se.', 'До поба́чення', 'Бува́й', 'Па-па́', 'До зу́стрічі'),
  ],
}
