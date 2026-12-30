import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(24)

export const b24: Block = {
  id: 24,
  level: 5,
  title: 'Якби ж то…',
  words: [
    word('mistake', 'noun', 'mistake', 'помилка', 'We all make mistakes.', 'Усі ми помиляємося.', { alts: ['error'], note: 'Завжди з *make*, а не *do*. Зробити щось помилково – *by mistake*.' }),
    word('regret', 'verb', 'regret', 'шкодувати (про зроблене)', 'I regret selling my old car.', 'Я шкодую, що продав свою стару машину.', { note: 'Після нього – форма на *-ing*.' }),
    word('realise', 'verb', 'realise', 'усвідомити, зрозуміти', 'I didn’t realise it was so late.', 'Я й не помітив, що вже так пізно.'),
    word('fault', 'noun', 'fault', 'вина, провина', 'Sorry, that was my fault.', 'Вибачте, це була моя вина.'),
    word('blame', 'verb', 'blame', 'звинувачувати', 'Don’t blame me for the weather!', 'Не звинувачуй мене в поганій погоді!', { alts: ['accuse'], note: 'За що саме – через *for*. *I don’t blame you* – «я тебе розумію».' }),

    word('advice', 'noun', 'advice', 'порада, поради', 'Can I give you some advice?', 'Можна дати тобі пораду?', { note: 'Множини не має. Одна порада – *a piece of advice*.' }),
    word('warn', 'verb', 'warn', 'попереджати', 'I warned you about that dog!', 'Я ж попереджав тебе про того собаку!'),
    word('ignore', 'verb', 'ignore', 'ігнорувати, не зважати', 'Just ignore him.', 'Просто не зважай на нього.'),
    word('stubborn', 'adj', 'stubborn', 'упертий', 'He’s as stubborn as his father.', 'Він такий самий упертий, як його батько.'),
    word('wise', 'adj', 'wise', 'мудрий', 'That was a wise decision.', 'Це було мудре рішення.'),

    word('opportunity', 'noun', 'opportunity', 'нагода, можливість', 'Don’t miss this opportunity!', 'Не проґав цієї нагоди!', { alts: ['chance'] }),
    word('consequence', 'noun', 'consequence', 'наслідок', 'Every choice has consequences.', 'Кожен вибір має наслідки.'),
    word('avoid', 'verb', 'avoid', 'уникати', 'I avoid driving at night.', 'Я намагаюся не їздити вночі.', { note: 'Після нього – форма на *-ing*, а не *to*.' }),
    word('deserve', 'verb', 'deserve', 'заслуговувати', 'You deserve a holiday.', 'Ти заслуговуєш на відпустку.'),
    word('otherwise', 'adv', 'otherwise', 'бо інакше', 'Hurry up, otherwise we’ll be late.', 'Поквапся, бо інакше запізнимося.', { alts: ['or else'] }),

    word('expect', 'verb', 'expect', 'очікувати, сподіватися', 'I didn’t expect to see you here!', 'Не сподівався тебе тут побачити!', { note: '*Expect* – думати, що так буде. *Hope* – хотіти цього. *Wait* – чекати на зупинці.' }),
    word('cope', 'verb', 'cope', 'давати раду', 'How do you cope with three kids?', 'Як ти даєш раду з трьома дітьми?'),
    word('eventually', 'adv', 'eventually', 'зрештою, урешті-решт', 'Eventually, we found the keys.', 'Зрештою ми знайшли ключі.', { note: 'Тобто нарешті, хоч і довелося чекати.', alts: ['in the end', 'finally'] }),
    word('meanwhile', 'adv', 'meanwhile', 'тим часом', 'I’ll cook. Meanwhile, you can rest.', 'Я приготую їсти. А ти тим часом відпочинь.'),
    word('unfortunately', 'adv', 'unfortunately', 'на жаль', 'Unfortunately, it’s sold out.', 'На жаль, усе розпродано.'),
  ],
  phrases: [
    phrase('if-only', 'If only I’d known!', 'Якби ж я знав!', 'You were at home all day? If only I’d known!', 'Ти був удома цілий день? Якби ж я знав!', { alts: ['If only I had known', 'I wish I’d known', 'I wish I had known'] }),
    phrase('not-your-fault', 'It’s not your fault.', 'Ти не винен.', 'Don’t cry. It’s not your fault.', 'Не плач. Ти не винен.', { alts: ['It isn’t your fault', 'It is not your fault', 'That’s not your fault', 'You’re not to blame'] }),
    phrase('should-have-told', 'You should have told me.', 'Треба було мені сказати.', 'You’re allergic to nuts? You should have told me.', 'У тебе алергія на горіхи? Треба було мені сказати.', { alts: ['You should’ve told me'], note: 'У мовленні *should have* зливається в *should’ve*.' }),
    phrase('worse', 'It could have been worse.', 'Могло бути й гірше.', 'We only lost one bag. It could have been worse.', 'Ми загубили лише одну сумку. Могло бути й гірше.', { alts: ['It could’ve been worse', 'It might have been worse'] }),
  ],
  saying: saying('spilt-milk', 'It’s no use crying over spilt milk.', 'Що з воза впало, те пропало.', 'You failed the test, but it’s no use crying over spilt milk.', 'Ти не склав іспиту, але що з воза впало, те пропало.', { alts: ['There’s no use crying over spilt milk', 'Don’t cry over spilt milk'], note: 'Дослівно: «Марно плакати над розлитим молоком».' }),
  slang: [
    slang('cock-up', 'rude', 'cock-up', 'прокол, лажа', 'Sorry about the cock-up with the tickets.', 'Вибач за прокол із квитками.', { note: 'Грубувато, але не лайка. На роботі безпечніше сказати *mix-up*.' }),
    slang('muppet', 'friendly', 'muppet', 'бевзь, роззява', 'I left my keys inside. I’m such a muppet!', 'Я залишив ключі всередині. От я роззява!', { note: 'Від імені лялькових героїв телешоу. Кажуть здебільшого жартома.' }),
  ],
  grammar: {
    title: 'Третій умовний та I wish',
    body: [
      'Про те, чого вже не змінити: *If* + *had* + третя форма, *would have* + третя форма: *If I had known, I would have come.* – «Якби я знав, я б прийшов».',
      'Українське «якби я знав, я б прийшов» може бути і про зараз, і про минуле. В англійській це різні речення: *If I knew, I would come* – про зараз.',
      'У мовленні *had* і *would* скорочуються однаково – *’d*: *If I’d known, I’d have come.* Перед *have* – це *would*.',
      '*I wish* або *If only* – «якби ж». Про минуле – з *had*: *I wish I had listened.* Про теперішнє – з минулим часом: *I wish I had a garden.*',
      '*Should have* – «треба було»: *You should have called.* – «Треба було подзвонити».',
      'Коли вас щось дратує, кажіть *I wish… would*: *I wish it would stop raining!*',
    ],
    gaps: [
      gap(1, 'If I ___ known, I would have called you.', 'had', 'Якби я знав, я б тобі подзвонив.', 'have'),
      gap(2, 'If you’d told me, I would ___ helped.', 'have', 'Якби ти мені сказав, я б допоміг.', 'have'),
      gap(3, 'I wish I ___ listened to you.', 'had', 'Якби ж я тебе послухав.', 'have'),
      gap(4, 'I wish I ___ more free time these days.', 'had', 'Якби ж у мене зараз було більше вільного часу.', 'have'),
      gap(5, 'If we’d left earlier, we wouldn’t have ___ the train.', 'missed', 'Якби ми вийшли раніше, ми б не спізнилися на поїзд.', 'miss'),
      gap(6, 'If only I ___ speak Spanish!', 'could', 'Якби ж я вмів говорити іспанською!', 'can'),
      gap(7, 'You ___ have told me earlier.', 'should', 'Треба було сказати мені раніше.', undefined, ['ought to']),
      gap(8, 'If she’d ___ harder, she would have passed.', 'studied', 'Якби вона старанніше вчилася, то склала б іспит.', 'study'),
      gap(9, 'We wouldn’t have got lost if we’d ___ a map.', 'taken', 'Ми б не заблукали, якби взяли карту.', 'take'),
      gap(10, 'It’s so cold! I wish it ___ summer.', 'were', 'Так холодно! Якби ж зараз було літо.', 'be', ['was']),
      gap(11, 'What would you have ___ in my place?', 'done', 'Що б ти зробив на моєму місці?', 'do'),
      gap(12, 'I regret ___ so much money.', 'spending', 'Я шкодую, що витратив стільки грошей.', 'spend', ['having spent']),
    ],
  },
  conversation: [
    them('You look terrible! What happened?', 'На тобі лиця немає! Що сталося?'),
    write('Скажіть, що спізнилися на літак.', 'I missed my flight', 'I’ve missed my flight', 'I missed the flight', 'I’ve missed the flight', 'I missed my plane', 'I’ve missed my plane', 'I missed the plane', 'I’ve missed the plane'),
    them('Oh no! But I warned you about the traffic!', 'Ой! Я ж попереджала тебе про затори!'),
    pick('Визнайте: якби ж ви послухалися.', 'I know. I wish I’d listened to you.', 'I know. I wish I listen to you.', 'I know. I wish I’ve listened to you.'),
    them('If you’d taken the train, you would have been on time.', 'Якби ти поїхав поїздом, то встиг би.'),
    pick('Скажіть, що не очікували таких заторів.', 'True, but I didn’t expect so much traffic.', 'True, but I didn’t expected so much traffic.', 'True, but I didn’t expect so many traffic.'),
    them('So what did you do?', 'І що ж ти зробив?'),
    pick('Скажіть, що зрештою купили інший квиток.', 'Eventually, I bought another ticket.', 'Otherwise, I bought another ticket.', 'Eventually, I’ve buy another ticket.'),
    them('That must have cost a fortune! Never mind, it could have been worse.', 'Це ж, мабуть, коштувало шалених грошей! Нічого, могло бути й гірше.'),
    write('Визнайте, що це була ваша вина.', 'It was my fault', 'It’s my fault', 'It is my fault', 'It was my own fault', 'It’s my own fault', 'It was all my fault', 'It’s all my fault', 'I know, it was my fault', 'I know, it’s my fault', 'I admit it was my fault', 'I admit it, it was my fault', 'You’re right, it was my fault', 'Yes, but it was my fault'),
  ],
}
