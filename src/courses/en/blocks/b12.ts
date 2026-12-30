import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(12)

export const b12: Block = {
  id: 12,
  level: 3,
  title: 'Які вони?',
  words: [
    word('tall', 'adj', 'tall', 'високий (на зріст)', 'Your son is very tall!', 'Ваш син дуже високий!', { note: 'Про людей, дерева й будинки. Про гори та ціни – *high*.' }),
    word('height', 'noun', 'height', 'зріст; висота', 'We’re the same height.', 'Ми однакові на зріст.', { note: 'Римується з *white*.' }),
    word('hair', 'noun', 'hair', 'волосся', 'She’s got long dark hair.', 'У неї довге темне волосся.', { note: 'Однина, як і в українській: *Her hair is long.*' }),
    word('eyes', 'noun', 'eyes', 'очі', 'He’s got his mother’s eyes.', 'У нього мамині очі.'),
    word('beautiful', 'adj', 'beautiful', 'гарний, вродливий', 'What a beautiful photo!', 'Яке гарне фото!', { alts: ['pretty', 'lovely'], note: 'Про чоловіків частіше кажуть *handsome* або *good-looking*.' }),

    word('smile', 'noun', 'smile', 'усмішка', 'She has a lovely smile.', 'У неї чарівна усмішка.'),
    word('look', 'verb', 'look', 'мати вигляд', 'You look tired today.', 'Ви сьогодні маєте втомлений вигляд.'),
    word('seem', 'verb', 'seem', 'здаватися', 'He seems nice.', 'Він здається приємним.'),
    word('shy', 'adj', 'shy', 'сором’язливий', 'Don’t be shy, come in!', 'Не соромтеся, заходьте!'),
    word('both', 'other', 'both', 'обидва, обоє', 'Both my brothers live in London.', 'Обидва мої брати живуть у Лондоні.'),

    word('character', 'noun', 'character', 'характер; персонаж', 'He has a strong character.', 'У нього сильний характер.'),
    word('kind', 'adj', 'kind', 'добрий, чуйний (про людину)', 'It’s very kind of you.', 'Дуже люб’язно з вашого боку.'),
    word('honest', 'adj', 'honest', 'чесний', 'Be honest: do you like it?', 'Скажіть чесно: вам подобається?', { note: '*H* не вимовляється, тому *an honest man*.' }),
    word('polite', 'adj', 'polite', 'ввічливий', 'The waiter was very polite.', 'Офіціант був дуже ввічливий.'),
    word('patient', 'adj', 'patient', 'терплячий', 'You must be patient with children.', 'З дітьми треба бути терплячим.', { note: 'Той самий *patient* – ще й «пацієнт».' }),

    word('clever', 'adj', 'clever', 'розумний, кмітливий', 'Your dog is so clever!', 'Ваш собака такий розумний!', { alts: ['smart', 'intelligent'] }),
    word('lazy', 'adj', 'lazy', 'лінивий', 'I’m too lazy to cook.', 'Мені ліньки готувати.'),
    word('rude', 'adj', 'rude', 'грубий, нечемний', 'It’s rude to point at people.', 'Показувати на людей пальцем нечемно.'),
    word('trust', 'verb', 'trust', 'довіряти', 'I trust you.', 'Я вам довіряю.'),
    word('enough', 'adv', 'enough', 'досить, достатньо', 'He isn’t old enough to drive.', 'Він ще замалий, щоб водити машину.', { note: 'Читається «інаф».' }),
  ],
  phrases: [
    phrase('what-like', 'What’s she like?', 'Яка вона людина?', 'I haven’t met your boss. What’s she like?', 'Я не знайомий з вашою начальницею. Яка вона людина?', { alts: ['What is she like'], note: 'Відповідають про характер, а не про смаки: *She’s kind.*' }),
    phrase('look-like', 'What does he look like?', 'Який він на вигляд?', 'I’m meeting Tom at the station. What does he look like?', 'Я зустрічаю Тома на вокзалі. Який він на вигляд?'),
    phrase('takes-after', 'She takes after her mum.', 'Вона вдалася в маму.', 'Anna is tall and clever. She takes after her mum.', 'Анна висока й розумна. Вона вдалася в маму.', { alts: ['She takes after her mother'] }),
    phrase('good-fun', 'He’s good fun.', 'З ним весело.', 'Invite Jack too, he’s good fun.', 'Запросіть і Джека, з ним весело.', { alts: ['He is good fun', 'He’s fun', 'He’s a good laugh', 'He’s great fun'] }),
  ],
  saying: saying('book-cover', 'Don’t judge a book by its cover.', 'Зустрічають за одягом, а проводжають за розумом.', 'He looks strict, but he’s very kind. Don’t judge a book by its cover.', 'Він здається суворим, але дуже добрий. Не судіть за зовнішністю.', { note: 'Дослівно: «Не судіть про книжку за обкладинкою».' }),
  slang: [
    slang('cheeky', 'friendly', 'cheeky', 'зухвалий, нахабнуватий', 'You ate my cake? You cheeky boy!', 'Ти з’їв мій торт? От нахаба!', { note: 'Часто жартома. *A cheeky drink* – келишок, який ніби й не варто, але хочеться.' }),
    slang('posh', 'friendly', 'posh', 'шикарний, панський', 'She lives in a posh part of London.', 'Вона живе в шикарному районі Лондона.', { note: '*A posh accent* – вимова вищого світу.' }),
  ],
  grammar: {
    title: 'Вищий, найвищий: порівняння',
    body: [
      'До коротких прикметників додаємо *-er* та *-est*: *tall – taller – the tallest*. Кінцеве *-y* стає *-i-*: *lazy – lazier – the laziest*.',
      'Перед довгими ставимо *more* та *the most*: *more patient, the most beautiful*. Обидва способи разом не можна: не *more taller*.',
      '«Ніж» або «за» – це *than*: *She’s taller than me.* – «Вона вища за мене».',
      'Винятки: *good – better – the best*, *bad – worse – the worst*, *far – further – the furthest*.',
      '«Такий самий, як» – *as … as*: *He’s as tall as his father.* «Не такий, як» – *not as … as*.',
      'Перед найвищим ступенем потрібне *the*: *She’s the kindest person I know.*',
    ],
    gaps: [
      gap(1, 'My brother is ___ than me.', 'taller', 'Мій брат вищий за мене.', 'tall'),
      gap(2, 'It’s the ___ beach in the country.', 'most beautiful', 'Це найгарніший пляж у країні.', 'beautiful'),
      gap(3, 'Her English is ___ than mine.', 'better', 'Її англійська краща за мою.', 'good'),
      gap(4, 'He’s the ___ person in the office.', 'laziest', 'Він найлінивіший у всьому офісі.', 'lazy'),
      gap(5, 'She’s older ___ her husband.', 'than', 'Вона старша за свого чоловіка.'),
      gap(6, 'You’re ___ patient than your father.', 'more', 'Ви терплячіші за свого батька.'),
      gap(7, 'It was the ___ day of my life.', 'worst', 'Це був найгірший день у моєму житті.', 'bad'),
      gap(8, 'Anna is as tall ___ her mother.', 'as', 'Анна така сама висока, як її мати.'),
      gap(9, 'Today is ___ than yesterday.', 'hotter', 'Сьогодні спекотніше, ніж учора.', 'hot'),
      gap(10, 'The book is ___ than the film.', 'more boring', 'Книжка нудніша за фільм.', 'boring'),
      gap(11, 'She’s the ___ person I know.', 'kindest', 'Вона найдобріша людина, яку я знаю.', 'kind'),
      gap(12, 'My new job is ___ from home than the old one.', 'further', 'Нова робота далі від дому, ніж стара.', 'far', ['farther']),
    ],
  },
  conversation: [
    them('So, what’s your new neighbour like?', 'Ну що, яка твоя нова сусідка?'),
    pick('Скажіть, що вона добра, але трохи сором’язлива.', 'She’s kind, but a bit shy.', 'She looks like kind, but a bit shy.', 'She’s kind, but a bit height.'),
    them('And what does she look like?', 'А яка вона на вигляд?'),
    write('Скажіть, що вона вища за вас.', 'She’s taller than me', 'She is taller than me', 'She’s taller than I am', 'She is taller than I am', 'Taller than me'),
    them('Taller than you? Is she older too?', 'Вища за тебе? І старша теж?'),
    pick('Скажіть, що ні, ви однолітки.', 'No, she’s the same age as me.', 'No, she’s the same age than me.', 'No, she has the same age like me.'),
    them('Is she nicer than your last neighbour?', 'Вона приємніша за твого попереднього сусіда?'),
    write('Скажіть: звісно, він був найгірший!', 'Of course, he was the worst!', 'Of course she is, he was the worst', 'Yes, of course, he was the worst', 'Yes, he was the worst', 'Definitely, he was the worst', 'He was the worst'),
    them('True! He was the rudest man in the street.', 'Правда! Він був найбільший грубіян на всій вулиці.'),
    pick('Додайте, що він ще й був гучніший за поїзд.', 'And he was louder than a train!', 'And he was more louder than a train!', 'And he was loud than a train!'),
  ],
}
