import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(13)

export const b13: Block = {
  id: 13,
  level: 3,
  title: 'Історії та плітки',
  words: [
    word('historia', 'noun', 'a história', 'історія', 'Que história é essa?', 'Що це за історія?'),
    word('acontecer', 'verb', 'acontecer', 'траплятися', 'O que aconteceu?', 'Що сталося?', { alts: ['passar-se'] }),
    word('namorado', 'noun', 'o namorado', 'хлопець (у стосунках)', 'Ela tem um namorado novo.', 'У неї новий хлопець.'),
    word('curioso', 'adj', 'curioso', 'допитливий, цікавий', 'Fiquei curioso.', 'Мені стало цікаво.', { alts: ['curiosa'] }),
    word('de-repente', 'adv', 'de repente', 'раптом', 'De repente, a luz apagou-se.', 'Раптом згасло світло.'),

    word('casamento', 'noun', 'o casamento', 'весілля; шлюб', 'O casamento foi em maio.', 'Весілля було в травні.'),
    word('namorar', 'verb', 'namorar', 'зустрічатися (про пару)', 'Eles namoravam às escondidas.', 'Вони зустрічалися потай.'),
    word('solteiro', 'adj', 'solteiro', 'неодружений', 'O meu primo ainda é solteiro.', 'Мій двоюрідний брат досі неодружений.', { alts: ['solteira'] }),
    word('descobrir', 'verb', 'descobrir', 'дізнаватися, відкривати', 'A mãe descobriu tudo.', 'Мама про все дізналася.'),
    word('afinal', 'adv', 'afinal', 'зрештою; виявляється', 'Afinal, era mentira.', 'Виявилося, що це брехня.'),

    word('boato', 'noun', 'o boato', 'чутка', 'É só um boato.', 'Це лише чутка.'),
    word('susto', 'noun', 'o susto', 'переляк', 'Apanhei cá um susto!', 'Ну й налякався ж я!'),
    word('gritar', 'verb', 'gritar', 'кричати', 'Quem é que gritou?', 'Хто крикнув?'),
    word('fugir', 'verb', 'fugir', 'тікати', 'O cão fugiu ontem à noite.', 'Собака втік учора ввечері.'),
    word('furioso', 'adj', 'furioso', 'розлючений', 'O pai ficou furioso.', 'Батько розлютився.', { alts: ['furiosa'] }),

    word('vergonha', 'noun', 'a vergonha', 'сором', 'Que vergonha!', 'Який сором!'),
    word('sogra', 'noun', 'a sogra', 'свекруха; теща', 'A minha sogra vem jantar.', 'На вечерю прийде моя теща.'),
    word('adivinhar', 'verb', 'adivinhar', 'вгадувати', 'Adivinha quem encontrei!', 'Угадай, кого я зустрів!'),
    word('gravida', 'adj', 'grávida', 'вагітна', 'A irmã dela está grávida.', 'Її сестра вагітна.'),
    word('pelos-vistos', 'adv', 'pelos vistos', 'мабуть, як видно', 'Pelos vistos, ninguém sabia.', 'Як видно, ніхто не знав.'),
  ],
  phrases: [
    phrase('imaginas', 'Nem imaginas!', 'Ти й не уявляєш!', 'Nem imaginas quem vi ontem!', 'Ти й не уявляєш, кого я вчора бачив!'),
    phrase('entre-nos', 'Isto fica entre nós.', 'Це між нами.', 'Eu conto, mas isto fica entre nós.', 'Я розповім, але це між нами.', { alts: ['Fica entre nós'] }),
    phrase('serio', 'Estás a falar a sério?', 'Ти серйозно?', 'Vão casar? Estás a falar a sério?', 'Вони одружуються? Ти серйозно?', { alts: ['A sério'] }),
    phrase('e-depois', 'E depois, o que aconteceu?', 'І що було далі?', 'Ela fugiu? E depois, o que aconteceu?', 'Вона втекла? І що було далі?'),
  ],
  saying: saying('conto', 'Quem conta um conto acrescenta um ponto.', 'Хто переказує, той і прикрашає.', 'Já dizem que eram dez ladrões! Quem conta um conto acrescenta um ponto.', 'Уже кажуть, що злодіїв було десять! Хто переказує, той і прикрашає.', { note: 'Дослівно: «Хто розповідає казку, той додає стібок».' }),
  slang: [
    slang('cusca', 'friendly', 'a cusca', 'пліткарка, цікава Варвара', 'A vizinha é uma cusca!', 'Сусідка – та ще пліткарка!', { note: 'Дієслово: *cuscar* – «пхати носа».', alts: ['o cusco'] }),
    slang('bufo', 'rude', 'o bufo', 'стукач', 'Quem foi o bufo que contou ao chefe?', 'Який стукач розповів начальникові?'),
  ],
  grammar: {
    title: 'Falei чи falava? Два минулі часи',
    verbs: [],
    body: [
      'Незавершений малює тло, завершений рухає історію: *Chovia (тло) e, de repente, a luz apagou-se (подія).*',
      'Дія, яку перервали, – незавершений; те, що її перервало, – завершений: *Eu dormia quando tocaste à porta.*',
      'Українська підказка: «робив» часто – *fazia*, «зробив» – *fiz*. Але вона не завжди діє: «Учора я працював» – це *Ontem trabalhei*, бо день закінчився.',
      'Звичка – незавершений: *Todos os dias íamos ao café.* Один раз – завершений: *Ontem fomos ao café.*',
      'Замість *dormia* у розмові часто кажуть *estava a dormir*.',
    ],
    gaps: [
      gap(1, 'Eu dormia quando tu ___.', 'chegaste', 'Я спав, коли ти прийшов.', 'chegar'),
      gap(2, '___ quando saímos de casa.', 'Chovia', 'Йшов дощ, коли ми вийшли з дому.', 'chover'),
      gap(3, 'Todos os dias ela ___ comigo.', 'falava', 'Щодня вона зі мною розмовляла.', 'falar'),
      gap(4, 'De repente, alguém ___.', 'gritou', 'Раптом хтось крикнув.', 'gritar'),
      gap(5, 'Ontem eles ___ um jantar romântico.', 'tiveram', 'Учора в них була романтична вечеря.', 'ter', ['fizeram']),
      gap(6, 'Quando eu ___ pequeno, tinha medo do escuro.', 'era', 'Коли я був малим, то боявся темряви.', 'ser'),
      gap(7, 'Nós estávamos a jantar e o telefone ___.', 'tocou', 'Ми вечеряли, і задзвонив телефон.', 'tocar'),
      gap(8, 'Antigamente eles ___ às escondidas.', 'namoravam', 'Колись вони зустрічалися потай.', 'namorar'),
      gap(9, 'No ano passado a Rita ___.', 'casou', 'Торік Ріта вийшла заміж.', 'casar'),
      gap(10, 'O homem ___ alto e tinha barba.', 'era', 'Чоловік був високий і мав бороду.', 'ser'),
      gap(11, 'Ele viu a polícia e ___.', 'fugiu', 'Він побачив поліцію і втік.', 'fugir'),
      gap(12, 'Enquanto eu cozinhava, ele ___ televisão.', 'via', 'Поки я готував, він дивився телевізор.', 'ver'),
    ],
  },
  conversation: [
    them('Nem imaginas o que aconteceu ontem!', 'Ти й не уявляєш, що вчора сталося!'),
    write('Попросіть: розкажи! Мені цікаво.', 'Conta! Estou curioso', 'Conta! Estou curiosa', 'Conta, estou curioso', 'Conta, estou curiosa', 'Conta-me! Estou curioso', 'Conta-me! Estou curiosa', 'Conta! Fiquei curioso', 'Conta! Fiquei curiosa'),
    them('Eu estava no café e, de repente, entrou a Rita com o namorado novo.', 'Я була в кафе, і раптом зайшла Ріта з новим хлопцем.'),
    pick('Здивуйтеся: хіба вона не була неодружена?', 'A sério? Ela não era solteira?', 'A sério? Ela não foi solteira amanhã?', 'A sério? Ela não era sogra?'),
    them('Pelos vistos, eles já namoravam às escondidas!', 'Як видно, вони вже давно зустрічалися потай!'),
    pick('Спитайте, як про це дізналася мати.', 'E como é que a mãe descobriu?', 'E como é que a mãe descobria-se?', 'E como é que a mãe descobri?'),
    them('A vizinha contou-lhe. Ela ficou furiosa!', 'Їй розповіла сусідка. Вона розлютилася!'),
    write('Спитайте: і що було далі?', 'E depois, o que aconteceu?', 'E depois?', 'O que aconteceu depois?', 'E o que aconteceu depois?', 'E depois o que é que aconteceu?', 'E depois, o que se passou?'),
    them('Gritaram, choraram… e afinal vai haver casamento! Mas isto fica entre nós.', 'Кричали, плакали… і зрештою буде весілля! Але це між нами.'),
    pick('Скажіть, що вмієте берегти таємниці.', 'Claro, eu sei guardar segredos.', 'Claro, eu sabia guardar boatos.', 'Claro, eu soube guardar sustos.'),
  ],
}
