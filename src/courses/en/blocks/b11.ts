import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(11)

export const b11: Block = {
  id: 11,
  level: 3,
  title: 'Коли я був малим',
  words: [
    word('childhood', 'noun', 'childhood', 'дитинство', 'I had a happy childhood.', 'У мене було щасливе дитинство.'),
    word('young', 'adj', 'young', 'молодий; малий (про вік)', 'My parents were very young then.', 'Мої батьки були тоді дуже молоді.'),
    word('toy', 'noun', 'toy', 'іграшка', 'This was my favourite toy.', 'Це була моя улюблена іграшка.'),
    word('play', 'verb', 'play', 'грати, гратися', 'The children are playing outside.', 'Діти граються надворі.', { note: 'Без прийменника: *play football*, але *play the guitar*.' }),
    word('game', 'noun', 'game', 'гра', 'Let’s play a different game.', 'Пограймо в іншу гру.'),

    word('school', 'noun', 'school', 'школа', 'I walked to school every day.', 'Я щодня ходив до школи пішки.', { note: '*Go to school* – без *the*, якщо йдеться про навчання.' }),
    word('teacher', 'noun', 'teacher', 'учитель, учителька', 'Our teacher was very funny.', 'Наш учитель був дуже кумедний.'),
    word('strict', 'adj', 'strict', 'суворий, вимогливий', 'My father was strict but kind.', 'Мій батько був суворий, але добрий.'),
    word('learn', 'verb', 'learn', 'вчитися, вивчати', 'Where did you learn English?', 'Де ви вивчили англійську?', { alts: ['study'] }),
    word('teach', 'verb', 'teach', 'навчати, викладати', 'My mother taught me to cook.', 'Мама навчила мене готувати.', { note: 'Минулий час – *taught*. *Teach* – вчити когось, *learn* – вчитися самому.' }),

    word('village', 'noun', 'village', 'село', 'There’s only one shop in the village.', 'У селі лише одна крамниця.'),
    word('grandmother', 'noun', 'grandmother', 'бабуся', 'My grandmother makes the best cakes.', 'Моя бабуся пече найкращі торти.', { alts: ['grandma', 'gran', 'granny', 'nan'] }),
    word('grandfather', 'noun', 'grandfather', 'дідусь', 'My grandfather had three dogs.', 'У мого дідуся було три собаки.', { alts: ['grandad', 'grandpa'] }),
    word('laugh', 'verb', 'laugh', 'сміятися', 'Why are you laughing?', 'Чому ви смієтеся?', { note: 'Читається «лаф». «Сміятися з когось» – *laugh at*.' }),
    word('often', 'adv', 'often', 'часто', 'We often go there in summer.', 'Улітку ми часто туди їздимо.'),

    word('dream', 'noun', 'dream', 'мрія; сон', 'I had a strange dream last night.', 'Минулої ночі мені наснився дивний сон.'),
    word('grow-up', 'verb', 'grow up', 'виростати, дорослішати', 'I grew up in a small town.', 'Я виріс у маленькому місті.'),
    word('remember', 'verb', 'remember', 'пам’ятати; згадувати', 'I don’t remember his name.', 'Я не пам’ятаю його імені.'),
    word('memory', 'noun', 'memory', 'спогад; пам’ять', 'I have good memories of that summer.', 'У мене добрі спогади про те літо.'),
    word('once', 'adv', 'once', 'один раз; якось', 'I’ve only been there once.', 'Я був там лише один раз.', { note: '«Двічі» – *twice*, а далі *three times, four times*.' }),
  ],
  phrases: [
    phrase('little', 'when I was little', 'коли я був малим', 'We lived by the sea when I was little.', 'Коли я був малим, ми жили біля моря.', { alts: ['when I was small', 'when I was a child', 'when I was a kid', 'when I was young'] }),
    phrase('days', 'Those were the days!', 'Оце були часи!', 'No phones, only friends. Those were the days!', 'Жодних телефонів, лише друзі. Оце були часи!'),
    phrase('never-forget', 'I’ll never forget it.', 'Я цього ніколи не забуду.', 'What a day! I’ll never forget it.', 'Який день! Я цього ніколи не забуду.', { alts: ['I’ll never forget that', 'I’ll never forget this'] }),
    phrase('long-ago', 'It was a long time ago.', 'Це було давно.', 'I don’t remember, it was a long time ago.', 'Не пам’ятаю, це було давно.', { alts: ['That was a long time ago', 'It was long ago', 'It was ages ago', 'That was ages ago'] }),
  ],
  saying: saying('old-dog', 'You can’t teach an old dog new tricks.', 'Чого Івась не навчився, того й Іван не знатиме.', 'Grandad hates his new phone. You can’t teach an old dog new tricks.', 'Дідусь терпіти не може свій новий телефон. Старого вже не перевчиш.', { note: 'Дослівно: «Старого собаку нових трюків не навчиш». Про себе кажуть жартома, про інших – обережно.' }),
  slang: [
    slang('daft', 'friendly', 'daft', 'дурненький, безглуздий', 'Don’t be daft, you’re not old!', 'Не вигадуй дурниць, ти не старий!', { note: 'М’якше, ніж *stupid*, часто навіть лагідно.' }),
    slang('nick', 'friendly', 'nick', 'поцупити, цупити', 'We used to nick apples from the garden.', 'Ми цупили яблука із саду.', { note: 'Також *the nick* – «буцегарня».' }),
  ],
  grammar: {
    title: 'Used to та past continuous',
    body: [
      '*Used to* + дієслово – те, що колись було звичним, а тепер уже ні: *I used to play here.* – «Колись я тут грався».',
      'Після *did* літера *d* зникає: *I didn’t use to like milk. Did you use to live here?*',
      '*Used to* буває лише про минуле. Про теперішні звички кажіть *usually*: *I usually get up at seven.*',
      '*Was / were* + *-ing* – дія, що саме тривала: *At nine I was sleeping.* – «О дев’ятій я спав».',
      'Довга дія – тло, коротка її перериває: *I was playing when Grandma called me.*',
      'Дієслова *know, like, want* зазвичай не вживають з *-ing*: *I knew him*, а не *I was knowing him*.',
    ],
    tense: 'pastContinuous',
    gaps: [
      gap(1, 'We ___ to play in the garden.', 'used', 'Колись ми гралися в саду.', 'use'),
      gap(2, 'I ___ sleeping when you called.', 'was', 'Я спав, коли ви зателефонували.', 'be'),
      gap(3, 'Did you ___ to live in a village?', 'use', 'Ви колись жили в селі?', 'use'),
      gap(4, 'They were ___ football when it started to rain.', 'playing', 'Вони грали у футбол, коли почався дощ.', 'play'),
      gap(5, 'She didn’t ___ to like school.', 'use', 'Раніше вона не любила школу.', 'use'),
      gap(6, 'What ___ you doing at nine o’clock?', 'were', 'Що ви робили о дев’ятій?', 'be'),
      gap(7, 'My grandfather used to ___ English.', 'teach', 'Мій дідусь колись викладав англійську.', 'teach'),
      gap(8, 'I was walking home when I ___ my old teacher.', 'met', 'Я йшов додому, коли зустрів свого колишнього вчителя.', 'meet'),
      gap(9, 'He was ___ a book when I came in.', 'reading', 'Він читав книжку, коли я зайшов.', 'read'),
      gap(10, 'We ___ laughing at you.', 'weren’t', 'Ми сміялися не з вас.', 'be + not', ['were not']),
      gap(11, 'There ___ to be a cinema here.', 'used', 'Колись тут був кінотеатр.', 'use'),
      gap(12, 'It was ___, so we stayed at home.', 'raining', 'Ішов дощ, тож ми залишилися вдома.', 'rain'),
    ],
  },
  conversation: [
    them('Is this you in the photo?', 'Це ти на фото?'),
    write('Скажіть, що так, вам тоді було шість років.', 'Yes, I was six', 'Yes, I was six then', 'Yes, I was six years old', 'Yes, I was six years old then', 'Yes, it’s me, I was six', 'Yes, it is me, I was six', 'Yes, that’s me, I was six', 'Yes, that’s me, I was six then', 'Yes, that is me, I was six then', 'Yes, that is me, I was six', 'Yes, I was only six'),
    them('And who’s the woman with the cake?', 'А хто ця жінка з тортом?'),
    pick('Скажіть, що це ваша бабуся, вона колись жила в селі.', 'That’s my grandmother. She used to live in a village.', 'That’s my grandmother. She use to live in a village.', 'That’s my grandmother. She was used live in a village.'),
    them('Did you often go there?', 'Ти часто туди їздив?'),
    write('Скажіть, що так, щоліта.', 'Yes, every summer', 'Yes, I did, every summer', 'Yes, I went every summer', 'Yes, I went there every summer', 'Yes, we went there every summer', 'Yes, I used to go every summer', 'Yes, I used to go there every summer', 'Yes, we used to go there every summer'),
    them('Why are you all laughing in this one?', 'А чому ви всі смієтеся на цьому?'),
    pick('Поясніть: дідусь саме танцював, коли мама зробила фото.', 'Grandad was dancing when Mum took the photo.', 'Grandad is dancing when Mum took the photo.', 'Grandad was dancing when Mum was take the photo.'),
    them('What a lovely memory! Is the house still there?', 'Який гарний спогад! А той будинок ще стоїть?'),
    pick('Скажіть, що так, але тепер там ніхто не живе.', 'Yes, but nobody lives there now.', 'Yes, but nobody used to live there now.', 'Yes, but nobody doesn’t live there now.'),
  ],
}
