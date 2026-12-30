import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(20)

export const b20: Block = {
  id: 20,
  level: 4,
  title: 'Екрани й ґаджети',
  words: [
    word('screen', 'noun', 'screen', 'екран', 'I’ve cracked my screen again.', 'Я знову розбив екран.'),
    word('password', 'noun', 'password', 'пароль', 'I’ve forgotten my password again.', 'Я знову забув пароль.'),
    word('file', 'noun', 'file', 'файл', 'Where did you save the file?', 'Де ти зберіг файл?'),
    word('website', 'noun', 'website', 'вебсайт', 'Their website is really slow.', 'У них дуже повільний сайт.', { alts: ['site'] }),
    word('search', 'verb', 'search', 'шукати (в інтернеті)', 'I searched for a cheaper flight.', 'Я шукав дешевший рейс.', { note: 'Перед тим, що шукають, стоїть *for*. А *search my bag* – «обшукати мою сумку».' }),

    word('battery', 'noun', 'battery', 'акумулятор, батарея', 'My battery only lasts half a day.', 'Мого акумулятора вистачає лише на пів дня.'),
    word('charger', 'noun', 'charger', 'зарядний пристрій', 'Can I borrow your charger?', 'Можна позичити твою зарядку?'),
    word('device', 'noun', 'device', 'пристрій', 'Please turn off all your devices.', 'Будь ласка, вимкніть усі пристрої.'),
    word('connect', 'verb', 'connect', 'під’єднувати(ся)', 'It won’t connect to the printer.', 'Він не під’єднується до принтера.'),
    word('wireless', 'adj', 'wireless', 'бездротовий', 'I’ve lost one of my wireless headphones.', 'Я загубив один бездротовий навушник.'),

    word('app', 'noun', 'app', 'застосунок', 'There’s an app for everything now.', 'Тепер на все є застосунок.'),
    word('update', 'verb', 'update', 'оновлювати', 'I need to update my phone.', 'Мені треба оновити телефон.', { note: 'Дієслово має наголос на *-date*, а іменник *an update* – на *up-*.' }),
    word('download', 'verb', 'download', 'завантажувати (собі)', 'Download the map before you go.', 'Завантаж карту, перш ніж їхати.', { note: 'Завантажити в мережу – *upload*.' }),
    word('delete', 'verb', 'delete', 'видаляти', 'Don’t delete that photo!', 'Не видаляй цього фото!', { alts: ['remove', 'erase'] }),
    word('crash', 'verb', 'crash', 'зависати, вилітати (про програму)', 'My laptop crashed during the meeting.', 'Мій ноутбук завис під час наради.', { alts: ['freeze'], note: 'Про машину – «розбитися»: *He crashed his car.*' }),

    word('reply', 'verb', 'reply', 'відповідати (на лист)', 'She never replies to my messages.', 'Вона ніколи не відповідає на мої повідомлення.', { alts: ['answer', 'respond'], note: 'Після нього потрібне *to*, а після *answer* – ні: *answer a question*.' }),
    word('invent', 'verb', 'invent', 'винаходити', 'Who invented the internet?', 'Хто винайшов інтернет?'),
    word('online', 'adv', 'online', 'в інтернеті, онлайн', 'I buy most things online.', 'Майже все я купую в інтернеті.'),
    word('useful', 'adj', 'useful', 'корисний', 'That’s a really useful app.', 'Це справді корисний застосунок.', { note: 'Протилежне – *useless*. Корисний для здоров’я – *healthy*.' }),
    word('properly', 'adv', 'properly', 'як слід, належно', 'The sound isn’t working properly.', 'Звук працює не так, як слід.'),
  ],
  phrases: [
    phrase('not-working', 'It’s not working.', 'Воно не працює.', 'Can you help with the printer? It’s not working.', 'Допоможеш із принтером? Він не працює.', { alts: ['It isn’t working', 'It is not working', 'It doesn’t work'] }),
    phrase('off-and-on', 'Have you tried turning it off and on again?', 'А ви пробували вимкнути й увімкнути?', 'It’s frozen? Have you tried turning it off and on again?', 'Зависло? А ви пробували вимкнути й увімкнути?', { note: 'Перша порада кожного айтівця, а тому й улюблений жарт.' }),
    phrase('about-to-die', 'My battery’s about to die.', 'У мене зараз сяде батарея.', 'I’ll call you later. My battery’s about to die.', 'Я зателефоную пізніше. У мене зараз сяде батарея.', { alts: ['My battery is about to die', 'My phone’s about to die', 'My phone is about to die'], note: '*Be about to* – «от-от щось зробити».' }),
    phrase('wifi', 'What’s the wifi password?', 'Який пароль від вайфаю?', 'Lovely café! What’s the wifi password?', 'Чудова кав’ярня! Який пароль від вайфаю?', { alts: ['What is the wifi password', 'What’s the wi-fi password', 'What is the wi-fi password'] }),
  ],
  saying: saying('necessity', 'Necessity is the mother of invention.', 'Голота на вигадки хитра.', 'He fixed his glasses with a paper clip. Necessity is the mother of invention.', 'Він полагодив окуляри скріпкою. Голота на вигадки хитра.', { note: 'Дослівно: «Потреба – мати винахідливості».' }),
  slang: [
    slang('blink', 'friendly', 'on the blink', 'глючить, вередує (про техніку)', 'The telly’s on the blink again.', 'Телик знову глючить.'),
    slang('sods-law', 'friendly', 'sod’s law', 'закон підлості', 'It only crashes when I’m busy. Sod’s law!', 'Він зависає, лише коли я зайнятий. Закон підлості!', { note: 'Саме слово *sod* грубувате, але цей вислів кажуть усі.' }),
  ],
  grammar: {
    title: 'Пасивний стан: «його видалили»',
    body: [
      'Коли важливо, що сталося, а не хто це зробив, беруть *be* + третю форму: *The file was deleted.* – «Файл видалили».',
      'Українською ми зазвичай кажемо «видалили», «роблять», «оновлять» без підмета. В англійській дієслову потрібен підмет, тому й виручає пасив.',
      'Час показує тільки *be*: *is made* – «роблять», *was made* – «зробили», *will be made* – «зроблять», *has been made* – «вже зробили».',
      'Просто зараз – *is being*: *My phone is being repaired.* – «Мій телефон саме ремонтують».',
      'Після *can, must, should* стоїть *be*: *It can be fixed.* – «Це можна полагодити».',
      'Хто це зробив, додають через *by*: *It was made by a student.*',
    ],
    gaps: [
      gap(1, 'The first email ___ sent in 1971.', 'was', 'Перший електронний лист надіслали 1971 року.', 'be'),
      gap(2, 'All my photos were ___ by accident.', 'deleted', 'Усі мої фото випадково видалили.', 'delete'),
      gap(3, 'When ___ the telephone invented?', 'was', 'Коли винайшли телефон?', 'be'),
      gap(4, 'The app is ___ every month.', 'updated', 'Застосунок оновлюють щомісяця.', 'update'),
      gap(5, 'My phone was ___ on the bus.', 'stolen', 'У мене в автобусі вкрали телефон.', 'steal'),
      gap(6, 'These phones ___ made in China.', 'are', 'Ці телефони роблять у Китаї.', 'be'),
      gap(7, 'Don’t worry, your files have ___ saved.', 'been', 'Не хвилюйтеся, ваші файли збережено.', 'be'),
      gap(8, 'The website was made ___ a student.', 'by', 'Сайт зробив студент.'),
      gap(9, 'Your password must be ___ today.', 'changed', 'Ваш пароль треба змінити сьогодні.', 'change'),
      gap(10, 'It will ___ fixed by Friday.', 'be', 'До п’ятниці це полагодять.', 'be'),
      gap(11, 'English ___ spoken here.', 'is', 'Тут розмовляють англійською.', 'be'),
      gap(12, 'My laptop is ___ repaired right now.', 'being', 'Мій ноутбук саме ремонтують.', 'be'),
    ],
  },
  conversation: [
    them('What’s wrong? You look angry.', 'Що таке? Ти якийсь сердитий.'),
    write('Скажіть, що ваш ноутбук знову завис.', 'My laptop’s crashed again', 'My laptop has crashed again', 'My laptop crashed again', 'My laptop is frozen again', 'My laptop’s frozen again', 'My laptop has frozen again', 'My laptop froze again', 'My computer has crashed again', 'My computer’s crashed again', 'My computer crashed again'),
    them('Oh no! Have you tried turning it off and on again?', 'Ой! А ти пробував вимкнути й увімкнути?'),
    pick('Скажіть: так, але він усе одно не працює як слід.', 'Yes, but it still isn’t working properly.', 'Yes, but it still isn’t work properly.', 'Yes, but it still doesn’t working properly.'),
    them('When was it last updated?', 'Коли його востаннє оновлювали?'),
    write('Скажіть, що, здається, його оновили вчора.', 'I think it was updated yesterday', 'I think it was yesterday', 'It was updated yesterday, I think', 'Yesterday, I think', 'I think yesterday', 'It was updated yesterday', 'I think that it was updated yesterday'),
    them('That’s probably the problem. Were any files deleted?', 'Мабуть, у цьому й річ. Якісь файли видалилися?'),
    pick('Скажіть, що ні: усе збережено в інтернеті.', 'No, everything was saved online.', 'No, everything was save online.', 'No, everything were saving online.'),
    them('Good! I’ll have a look, but I need the charger.', 'Добре! Я гляну, але мені потрібна зарядка.'),
    pick('Дайте зарядку: батарея от-от сяде.', 'Here it is. The battery’s about to die.', 'Here it is. The battery’s about die.', 'Here it is. The battery about to dying.'),
  ],
}
