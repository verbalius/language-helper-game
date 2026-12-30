import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(5)

export const b05: Block = {
  id: 5,
  level: 1,
  title: 'Мій день',
  words: [
    word('morning', 'noun', 'morning', 'ранок', 'I drink tea in the morning.', 'Уранці я п’ю чай.'),
    word('breakfast', 'noun', 'breakfast', 'сніданок', 'I have breakfast at seven.', 'Я снідаю о сьомій.', { note: '«Снідати» – *have breakfast*, без артикля. Так само *have lunch*, *have dinner*.' }),
    word('get-up', 'verb', 'get up', 'вставати (з ліжка)', 'I get up at six.', 'Я встаю о шостій.'),
    word('early', 'adv', 'early', 'рано', 'We have lunch early.', 'Ми обідаємо рано.'),
    word('always', 'adv', 'always', 'завжди', 'She’s always happy.', 'Вона завжди щаслива.'),

    word('evening', 'noun', 'evening', 'вечір', 'We’re at home in the evening.', 'Увечері ми вдома.'),
    word('dinner', 'noun', 'dinner', 'вечеря', 'What’s for dinner?', 'Що на вечерю?', { note: 'На півночі Англії вечерю часто називають *tea*.' }),
    word('come', 'verb', 'come', 'приходити', 'Come to dinner on Friday!', 'Приходь на вечерю в п’ятницю!'),
    word('late', 'adv', 'late', 'пізно', 'I get up late on Sundays.', 'Щонеділі я встаю пізно.', { note: '*I’m late* – «я спізнився».' }),
    word('usually', 'adv', 'usually', 'зазвичай', 'I usually work at home.', 'Я зазвичай працюю вдома.', { alts: ['normally'] }),

    word('time', 'noun', 'time', 'час', 'I don’t have time today.', 'Сьогодні в мене немає часу.'),
    word('lunch', 'noun', 'lunch', 'обід', 'Lunch is at one.', 'Обід о першій.'),
    word('start', 'verb', 'start', 'починати(ся)', 'The film starts at eight.', 'Фільм починається о восьмій.', { alts: ['begin'] }),
    word('finish', 'verb', 'finish', 'закінчувати(ся)', 'What time do you finish?', 'О котрій ви закінчуєте?', { alts: ['end'] }),
    word('work', 'verb', 'work', 'працювати', 'She works in a shop.', 'Вона працює в магазині.'),

    word('week', 'noun', 'week', 'тиждень', 'I work five days a week.', 'Я працюю п’ять днів на тиждень.'),
    word('weekend', 'noun', 'weekend', 'вихідні (субота й неділя)', 'Have a nice weekend!', 'Гарних вихідних!'),
    word('go', 'verb', 'go', 'йти, їхати', 'We go to the park on Sundays.', 'Щонеділі ми ходимо в парк.', { note: 'Байдуже, пішки чи транспортом: усе це *go*.' }),
    word('sometimes', 'adv', 'sometimes', 'іноді', 'I sometimes cook dinner.', 'Іноді я готую вечерю.'),
    word('never', 'adv', 'never', 'ніколи', 'He never has breakfast.', 'Він ніколи не снідає.'),
  ],
  phrases: [
    phrase('what-time', 'What time is it?', 'Котра година?', 'Excuse me, what time is it?', 'Перепрошую, котра година?', { alts: ['What’s the time', 'What is the time'] }),
    phrase('nice-day', 'Have a nice day!', 'Гарного дня!', 'Bye! Have a nice day!', 'Бувайте! Гарного дня!', { alts: ['Have a good day', 'Have a lovely day'] }),
    phrase('hurry', 'I’m in a hurry.', 'Я поспішаю.', 'Sorry, I’m in a hurry.', 'Вибачте, я поспішаю.'),
    phrase('see-you', 'See you tomorrow!', 'До завтра!', 'It’s late. See you tomorrow!', 'Уже пізно. До завтра!'),
  ],
  saying: saying('early-bird', 'The early bird catches the worm.', 'Хто рано встає, тому Бог дає.', 'Get up! The early bird catches the worm.', 'Вставай! Хто рано встає, тому Бог дає.', { note: 'Дослівно: «Рання пташка ловить черв’яка».' }),
  slang: [
    slang('knackered', 'friendly', 'knackered', 'виснажений, без сил', 'I’m knackered after work.', 'Після роботи я ледве живий.', { note: 'Перша *k* не читається. Начальникові краще скажіть *very tired*.' }),
    slang('lie-in', 'friendly', 'lie-in', 'ранок, коли можна довше поспати', 'I always have a lie-in on Sundays.', 'У неділю я завжди довго вилежуюся.'),
  ],
  grammar: {
    title: 'In, on, at із часом; always, never',
    body: [
      'З годинами – *at*: *at six*, *at half past seven*. Це наше «о шостій».',
      'З днями – *on*: *on Monday*, *on Sunday morning*. Закінчення *-s* означає «щоразу»: *on Sundays* – «щонеділі».',
      'З частинами дня, місяцями й роками – *in*: *in the morning*, *in the evening*, *in May*.',
      'А ці два запам’ятайте: *at night* – «уночі», *at the weekend* – «на вихідних».',
      '*Always, usually, sometimes, never* стоять перед дієсловом: *I always get up early.* Але після *be*: *She is always late.*',
      'З *never* друге заперечення зайве: *I never work on Sundays.* – «Я ніколи не працюю в неділю».',
    ],
    gaps: [
      gap(1, 'I get up ___ six.', 'at', 'Я встаю о шостій.'),
      gap(2, 'We don’t work ___ Sundays.', 'on', 'Щонеділі ми не працюємо.'),
      gap(3, 'She drinks tea ___ the morning.', 'in', 'Уранці вона п’є чай.'),
      gap(4, 'What do you do ___ the weekend?', 'at', 'Що ви робите на вихідних?'),
      gap(5, 'Lunch is ___ one o’clock.', 'at', 'Обід о першій.'),
      gap(6, 'Tom works ___ night.', 'at', 'Том працює вночі.'),
      gap(7, 'I ___ have breakfast.', 'never', 'Я ніколи не снідаю.'),
      gap(8, 'Kate is ___ late.', 'always', 'Кейт завжди спізнюється.'),
      gap(9, 'I ___ cook in the evening.', 'sometimes', 'Іноді ввечері я готую.'),
      gap(10, 'We ___ finish at five.', 'usually', 'Ми зазвичай закінчуємо о п’ятій.'),
      gap(11, 'Come to dinner ___ Friday!', 'on', 'Приходьте на вечерю в п’ятницю!'),
      gap(12, 'Ben always ___ up early.', 'gets', 'Бен завжди встає рано.', 'get'),
    ],
  },
  conversation: [
    them('You look tired. What time do you get up?', 'У вас утомлений вигляд. О котрій ви встаєте?'),
    write('Скажіть, що зазвичай встаєте о шостій.', 'I usually get up at six', 'Usually I get up at six', 'I usually get up at six o’clock', 'Usually at six', 'I get up at six, usually', 'I usually get up at 6'),
    them('That’s early! Do you have breakfast?', 'Рано! А ви снідаєте?'),
    pick('Скажіть, що завжди снідаєте о сьомій.', 'Yes, I always have breakfast at seven.', 'Yes, I always have breakfast on seven.', 'Yes, I always has breakfast at seven.'),
    them('And when do you finish work?', 'А коли закінчуєте роботу?'),
    write('Скажіть, що закінчуєте о п’ятій.', 'I finish at five', 'I finish work at five', 'At five', 'At five o’clock', 'I finish at five o’clock', 'I finish work at five o’clock', 'I finish at 5', 'I finish work at 5', 'At 5'),
    them('Do you work at the weekend?', 'А на вихідних працюєте?'),
    pick('Скажіть, що ніколи не працюєте на вихідних.', 'No, I never work at the weekend.', 'No, I don’t never work at the weekend.', 'No, I never works at the weekend.'),
    them('Great! Then come to dinner on Saturday!', 'Чудово! Тоді приходьте на вечерю в суботу!'),
    write('Подякуйте й спитайте, о котрій.', 'Thank you! What time?', 'Thanks! What time', 'Thank you! At what time', 'Thanks! At what time', 'Thank you very much! What time', 'Thank you! What time is dinner', 'Thanks! What time is dinner', 'Thank you! What time should I come', 'Thanks! What time should I come', 'Thank you! What time shall I come', 'Thanks! What time shall I come'),
  ],
}
