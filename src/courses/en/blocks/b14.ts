import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(14)

export const b14: Block = {
  id: 14,
  level: 3,
  title: 'Винаймаємо квартиру',
  words: [
    word('rent', 'noun', 'rent', 'орендна плата', 'The rent is too high.', 'Орендна плата зависока.'),
    word('landlord', 'noun', 'landlord', 'господар квартири, орендодавець', 'My landlord lives in Spain.', 'Господар моєї квартири живе в Іспанії.', { note: 'Жінка – *landlady*.' }),
    word('deposit', 'noun', 'deposit', 'застава', 'Did you get your deposit back?', 'Вам повернули заставу?'),
    word('contract', 'noun', 'contract', 'договір', 'Read the contract before you sign.', 'Прочитайте договір, перш ніж підписувати.'),
    word('included', 'adj', 'included', 'включений (у ціну)', 'Is breakfast included?', 'Сніданок включено?'),

    word('furniture', 'noun', 'furniture', 'меблі', 'We need some new furniture.', 'Нам потрібні нові меблі.', { note: 'Завжди однина: *The furniture is old.* Один предмет – *a piece of furniture*.' }),
    word('kettle', 'noun', 'kettle', 'чайник (електричний)', 'Put the kettle on!', 'Постав чайник!', { note: 'Чайник для заварювання – *teapot*.' }),
    word('washing-machine', 'noun', 'washing machine', 'пральна машина', 'The washing machine is in the kitchen.', 'Пральна машина стоїть на кухні.', { note: 'У британських квартирах це звичне для неї місце.' }),
    word('heating', 'noun', 'heating', 'опалення', 'It’s cold. Is the heating on?', 'Холодно. Опалення ввімкнене?'),
    word('turn-on', 'verb', 'turn on', 'вмикати', 'Can you turn on the light?', 'Можете ввімкнути світло?', { alts: ['switch on'], note: 'Займенник стоїть посередині: *turn it on*.' }),

    word('turn-off', 'verb', 'turn off', 'вимикати', 'Turn off the TV and go to bed.', 'Вимкни телевізор і лягай спати.', { alts: ['switch off'] }),
    word('broken', 'adj', 'broken', 'зламаний, розбитий', 'The lift is broken again.', 'Ліфт знову зламаний.'),
    word('fix', 'verb', 'fix', 'лагодити', 'Can you fix my bike?', 'Можете полагодити мій велосипед?', { alts: ['repair', 'mend'] }),
    word('damp', 'adj', 'damp', 'вологий, сирий', 'The bedroom walls are damp.', 'У спальні сирі стіни.', { note: 'Вічна біда старих британських будинків.' }),
    word('noisy', 'adj', 'noisy', 'гучний, галасливий', 'Our street is very noisy.', 'Наша вулиця дуже гучна.', { alts: ['loud'] }),

    word('floor', 'noun', 'floor', 'поверх; підлога', 'My flat is on the second floor.', 'Моя квартира на третьому поверсі.', { note: 'Перший поверх – *ground floor*, тому *first floor* – це наш другий.' }),
    word('stairs', 'noun', 'stairs', 'сходи', 'Be careful on the stairs!', 'Обережно на сходах!'),
    word('upstairs', 'adv', 'upstairs', 'нагорі, поверхом вище', 'The bathroom is upstairs.', 'Ванна кімната нагорі.', { note: 'Протилежне – *downstairs*.' }),
    word('move', 'verb', 'move', 'переїжджати; рухати(ся)', 'We’re moving to a bigger flat.', 'Ми переїжджаємо до більшої квартири.'),
    word('share', 'verb', 'share', 'ділити(ся), мати спільне', 'I share the kitchen with two students.', 'У мене спільна кухня з двома студентами.'),
  ],
  phrases: [
    phrase('bills', 'Are bills included?', 'Комунальні послуги включено?', 'Eight hundred a month? Are bills included?', 'Вісімсот на місяць? Комунальні послуги включено?', { alts: ['Are the bills included'] }),
    phrase('move-in', 'When can I move in?', 'Коли можна заселитися?', 'I love this flat! When can I move in?', 'Ця квартира чудова! Коли можна заселитися?'),
    phrase('look-round', 'Can I have a look round?', 'Можна все оглянути?', 'What a nice flat! Can I have a look round?', 'Яка гарна квартира! Можна все оглянути?', { alts: ['Can I have a look around', 'Can I look round', 'Can I look around', 'Could I have a look round', 'Could I have a look around', 'May I have a look round'] }),
    phrase('not-working', 'The heating isn’t working.', 'Опалення не працює.', 'Hello, I live in flat four. The heating isn’t working.', 'Добрий день, я з четвертої квартири. Опалення не працює.', { alts: ['The heating doesn’t work', 'The heating is not working'] }),
  ],
  saying: saying('aint-broke', 'If it ain’t broke, don’t fix it.', 'Від добра добра не шукають.', 'A new kettle? If it ain’t broke, don’t fix it.', 'Новий чайник? Від добра добра не шукають.', { note: 'Дослівно: «Якщо не зламане, не лагодь». *Ain’t* – просторічне *isn’t*; поза приказками й піснями його краще уникати.' }),
  slang: [
    slang('gaff', 'friendly', 'gaff', 'хата (житло)', 'Come round to my gaff later.', 'Заходь пізніше до мене на хату.'),
    slang('dodgy', 'friendly', 'dodgy', 'підозрілий, ненадійний', 'That landlord looks a bit dodgy.', 'Цей господар якийсь підозрілий.', { note: 'І про речі: *a dodgy kettle* – чайник, що от-от зламається.' }),
  ],
  grammar: {
    title: 'Який: who, which, that. Занадто й досить: too, enough',
    body: [
      '«Який» про людей – *who*, про речі – *which*, а *that* у розмові підходить для обох: *the man who lives upstairs, the kettle that I bought*.',
      'На відміну від «який, яка, які», ці слова ніколи не змінюються. Кома перед ними тут не потрібна.',
      'Якщо далі йде інший підмет, *that* можна пропустити: *the flat (that) we saw*. Про місце кажуть *where*: *the street where I live*.',
      '*Too* – «занадто», а не «дуже»: *It’s too noisy.* З іменником – *too much noise, too many stairs*.',
      '*Enough* стоїть після прикметника, але перед іменником: *big enough, enough chairs*.',
    ],
    gaps: [
      gap(1, 'The man ___ lives upstairs is very noisy.', 'who', 'Чоловік, який живе нагорі, дуже гучний.', undefined, ['that']),
      gap(2, 'I’m looking for a flat ___ isn’t damp.', 'that', 'Я шукаю квартиру, у якій не сиро.', undefined, ['which']),
      gap(3, 'The flat is ___ expensive for me.', 'too', 'Ця квартира для мене задорога.'),
      gap(4, 'The kitchen isn’t big ___.', 'enough', 'Кухня недостатньо велика.'),
      gap(5, 'This is the kettle ___ doesn’t work.', 'which', 'Це той чайник, що не працює.', undefined, ['that']),
      gap(6, 'Have we got ___ chairs for everyone?', 'enough', 'У нас вистачить стільців на всіх?'),
      gap(7, 'There are too ___ stairs!', 'many', 'Тут забагато сходів!'),
      gap(8, 'That’s the woman ___ fixed my washing machine.', 'who', 'Це та жінка, яка полагодила мою пральну машину.', undefined, ['that']),
      gap(9, 'There’s too ___ furniture in this room.', 'much', 'У цій кімнаті забагато меблів.'),
      gap(10, 'This is the street ___ I used to live.', 'where', 'Це вулиця, де я колись жив.'),
      gap(11, 'He’s ___ young to live alone.', 'too', 'Він замолодий, щоб жити сам.'),
      gap(12, 'The people ___ share the flat are students.', 'who', 'Люди, які разом живуть у цій квартирі, – студенти.', undefined, ['that']),
    ],
  },
  conversation: [
    them('Come in! This is the flat I told you about.', 'Заходьте! Це та квартира, про яку я вам казала.'),
    write('Спитайте, скільки коштує оренда.', 'How much is the rent?', 'How much is the rent a month?', 'How much is the rent per month?', 'How much is it a month?', 'How much is it per month?', 'How much is it?', 'What’s the rent?', 'What is the rent?'),
    them('Nine hundred pounds a month. Water is included.', 'Дев’ятсот фунтів на місяць. Вода включена.'),
    pick('Спитайте, чи включене опалення.', 'Is the heating included too?', 'Does the heating included too?', 'Is the heating include too?'),
    them('No, sorry. But the kitchen has everything you need.', 'На жаль, ні. Зате на кухні є все, що треба.'),
    pick('Скажіть, що пральна машина, здається, зламана.', 'I think the washing machine is broken.', 'I think the washing machine who is broken.', 'I think the washing machine is break.'),
    them('Oh yes, I’ll fix it before you move in.', 'А, так, я її полагоджу, перш ніж ви заселитеся.'),
    write('Спитайте, хто живе нагорі.', 'Who lives upstairs?', 'And who lives upstairs?', 'Who’s living upstairs?', 'Who is living upstairs?'),
    them('A man who plays the drums. But only at night.', 'Чоловік, який грає на барабанах. Але лише вночі.'),
    pick('Ввічливо відмовтеся: для вас тут занадто гучно.', 'Thank you, but it’s too noisy for me.', 'Thank you, but it’s enough noisy for me.', 'Thank you, but it’s too much noisy for me.'),
  ],
}
