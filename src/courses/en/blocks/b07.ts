import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(7)

export const b07: Block = {
  id: 7,
  level: 2,
  title: 'У дорозі',
  words: [
    word('train', 'noun', 'train', 'поїзд', 'The train is late again.', 'Поїзд знову запізнюється.'),
    word('station', 'noun', 'station', 'вокзал, станція', 'The station is on the left.', 'Вокзал ліворуч.', { alts: ['train station', 'railway station'] }),
    word('ticket', 'noun', 'ticket', 'квиток', 'Two tickets to London, please.', 'Два квитки до Лондона, будь ласка.'),
    word('arrive', 'verb', 'arrive', 'прибувати', 'We arrived at six.', 'Ми прибули о шостій.', { note: 'До міста чи країни – *arrive in*, на вокзал чи в аеропорт – *arrive at*.' }),
    word('leave', 'verb', 'leave', 'вирушати, від’їжджати', 'What time does the train leave?', 'О котрій відправляється поїзд?', { alts: ['depart'] }),

    word('bus', 'noun', 'bus', 'автобус', 'We waited an hour for the bus.', 'Ми чекали на автобус годину.'),
    word('stop', 'noun', 'stop', 'зупинка', 'This is my stop.', 'Це моя зупинка.', { alts: ['bus stop'] }),
    word('miss', 'verb', 'miss', 'спізнитися (на транспорт)', 'I missed the last bus.', 'Я спізнився на останній автобус.', { note: 'Також «сумувати за кимось»: *I miss you.*' }),
    word('near', 'other', 'near', 'біля, неподалік', 'The hotel is near the station.', 'Готель біля вокзалу.', { alts: ['by', 'next to', 'close to', 'nearby'] }),
    word('far', 'adv', 'far', 'далеко', 'It isn’t far from here.', 'Це недалеко звідси.', { alts: ['far away'] }),

    word('airport', 'noun', 'airport', 'аеропорт', 'I’m already at the airport.', 'Я вже в аеропорту.'),
    word('flight', 'noun', 'flight', 'рейс, політ', 'My flight is at nine.', 'Мій рейс о дев’ятій.'),
    word('luggage', 'noun', 'luggage', 'багаж', 'Where’s my luggage?', 'Де мій багаж?', { alts: ['baggage'], note: 'Множини немає: *My luggage is here.*' }),
    word('travel', 'verb', 'travel', 'подорожувати', 'She travels a lot.', 'Вона багато подорожує.'),
    word('fast', 'adj', 'fast', 'швидкий', 'This train is really fast.', 'Цей поїзд справді швидкий.', { alts: ['quick'] }),

    word('car', 'noun', 'car', 'автомобіль, машина', 'They travelled by car.', 'Вони подорожували машиною.'),
    word('road', 'noun', 'road', 'дорога', 'This road is very old.', 'Ця дорога дуже стара.'),
    word('drive', 'verb', 'drive', 'водити (машину)', 'Can you drive?', 'Ви вмієте водити?', { note: 'У Британії їздять ліворуч.' }),
    word('walk', 'verb', 'walk', 'йти пішки', 'I walked home last night.', 'Учора ввечері я йшла додому пішки.', { note: 'Літера *l* не читається.' }),
    word('slow', 'adj', 'slow', 'повільний', 'The bus is too slow.', 'Автобус надто повільний.'),
  ],
  phrases: [
    phrase('how-get', 'How do I get to the station?', 'Як дістатися до вокзалу?', 'Excuse me, how do I get to the station?', 'Перепрошую, як дістатися до вокзалу?', { alts: ['How can I get to the station', 'How do you get to the station'] }),
    phrase('return', 'A return to London, please.', 'Квиток до Лондона й назад, будь ласка.', '– Single or return? – A return to London, please.', '– В один бік чи туди й назад? – Квиток до Лондона й назад, будь ласка.', { alts: ['A return ticket to London, please', 'A return to London'] }),
    phrase('seat', 'Is this seat taken?', 'Це місце зайняте?', 'Excuse me, is this seat taken?', 'Перепрошую, це місце зайняте?', { alts: ['Is anyone sitting here', 'Is someone sitting here'] }),
    phrase('safe-journey', 'Have a safe journey!', 'Щасливої дороги!', 'Your train is here. Have a safe journey!', 'Ось і ваш поїзд. Щасливої дороги!', { alts: ['Have a good journey', 'Have a good trip', 'Have a nice trip', 'Safe journey', 'Safe travels'] }),
  ],
  saying: saying('better-late', 'Better late than never.', 'Краще пізно, ніж ніколи.', 'The bus arrived at last. Better late than never!', 'Автобус нарешті приїхав. Краще пізно, ніж ніколи!', { note: 'Збігається з українською слово в слово.' }),
  slang: [
    slang('cheers', 'friendly', 'Cheers!', 'Дякую! (по-дружньому); Будьмо!', 'This is my stop. Cheers, mate!', 'Це моя зупинка. Дякую, друже!', { note: 'Виходячи з автобуса, британці часто дякують водієві.' }),
    slang('leg-it', 'friendly', 'leg it', 'бігти щодуху, чкурнути', 'The bus is leaving. Leg it!', 'Автобус від’їжджає. Біжи щодуху!', { note: 'Від *leg* – «нога».' }),
  ],
  grammar: {
    title: 'Past simple: правильні дієслова',
    tense: 'past',
    verbs: ['arrive', 'travel'],
    body: [
      '*Past simple* – це те, що сталося й закінчилося. До дієслова додають *-ed*: *We arrived at six.*',
      'Форма одна для всіх: *I walked* – і «я йшов», і «я йшла», *they walked* – «вони йшли».',
      'Як це пишуть: *arrive – arrived*, *stop – stopped*, *try – tried*. А британське *travelled* має дві *l*.',
      'У запереченні й запитанні минулий час показує *did*, а дієслово стоїть без *-ed*: *I didn’t miss the train. Did you walk?*',
      '*-ed* звучить як «т» у *walked*, як «д» в *arrived* і як «ід» у *waited*. Окремий склад виходить лише після *t* і *d*.',
      'У *be* минулі форми свої: *I was late. The trains were slow.* Вони обходяться без *did*.',
    ],
    gaps: [
      gap(1, 'We ___ at the airport at six.', 'arrived', 'Ми прибули в аеропорт о шостій.', 'arrive'),
      gap(2, 'I ___ the last train.', 'missed', 'Я спізнився на останній поїзд.', 'miss'),
      gap(3, 'Yesterday she ___ home.', 'walked', 'Учора вона йшла додому пішки.', 'walk'),
      gap(4, '___ you walk to the station yesterday?', 'Did', 'Ви вчора йшли на вокзал пішки?', 'do'),
      gap(5, 'The bus ___ near the park.', 'stopped', 'Автобус зупинився біля парку.', 'stop'),
      gap(6, 'I ___ miss my flight.', 'didn’t', 'Я не спізнився на рейс.', undefined, ['did not']),
      gap(7, 'Last year they ___ by car.', 'travelled', 'Торік вони подорожували машиною.', 'travel'),
      gap(8, 'We ___ for an hour.', 'waited', 'Ми чекали годину.', 'wait'),
      gap(9, 'Did your luggage ___?', 'arrive', 'Ваш багаж прибув?', 'arrive'),
      gap(10, 'The train ___ very slow yesterday.', 'was', 'Поїзд учора був дуже повільний.', 'be'),
      gap(11, 'The tickets ___ cheap, so I bought two.', 'were', 'Квитки були дешеві, тож я купив два.', 'be'),
      gap(12, 'My flight was late, but I ___ happy.', 'was', 'Мій рейс запізнився, але я був щасливий.', 'be'),
    ],
  },
  conversation: [
    them('Hello! Where would you like to go?', 'Добрий день! Куди бажаєте їхати?'),
    write('Попросіть квиток до Лондона.', 'A ticket to London, please', 'One ticket to London, please', 'Can I have a ticket to London, please', 'Could I have a ticket to London, please', 'I’d like a ticket to London, please', 'I would like a ticket to London, please', 'I need a ticket to London, please', 'To London, please', 'London, please', 'A ticket to London', 'Can I have a ticket to London'),
    them('Single or return?', 'В один бік чи туди й назад?'),
    pick('Скажіть, що туди й назад, і спитайте, о котрій поїзд.', 'Return, please. What time does the train leave?', 'Return, please. What time leaves the train?', 'Return, please. What time does the train leaves?'),
    them('In five minutes. Did you miss the ten o’clock train?', 'За п’ять хвилин. Ви спізнилися на поїзд о десятій?'),
    pick('Скажіть: так, бо ваш автобус запізнився.', 'Yes, I missed it. My bus was late.', 'Yes, I did missed it. My bus was late.', 'Yes, I missed it. My bus were late.'),
    them('Don’t worry, this one is fast. Have you got any luggage?', 'Не хвилюйтеся, цей швидкий. Багаж маєте?'),
    write('Скажіть, що маєте лише одну сумку.', 'Only one bag', 'Just one bag', 'Yes, only one bag', 'Yes, just one bag', 'I’ve only got one bag', 'I’ve got only one bag', 'I’ve just got one bag', 'I only have one bag', 'I have only one bag', 'I just have one bag', 'Yes, I’ve only got one bag', 'Yes, I only have one bag', 'Only a bag', 'Just a bag'),
    them('Great. Have a safe journey!', 'Чудово. Щасливої дороги!'),
    write('Подякуйте й побажайте гарного дня.', 'Thank you! Have a nice day!', 'Thanks! Have a nice day', 'Cheers! Have a nice day', 'Thank you! Have a good day', 'Thanks! Have a good day', 'Cheers! Have a good day', 'Thank you! Have a lovely day', 'Thanks! Have a lovely day', 'Thank you very much! Have a nice day', 'Thank you very much! Have a good day'),
  ],
}
