import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(6)

export const b06: Block = {
  id: 6,
  level: 2,
  title: 'На роботі',
  words: [
    word('job', 'noun', 'job', 'робота (посада)', 'I like my new job.', 'Мені подобається моя нова робота.', { note: '*Job* можна порахувати: *a job*, *two jobs*. *Work* – ні: *I’ve got a lot of work.*' }),
    word('boss', 'noun', 'boss', 'начальник, шеф', 'Our boss is very nice.', 'Наш начальник дуже приємний.', { alts: ['manager'] }),
    word('colleague', 'noun', 'colleague', 'колега', 'She’s having lunch with a colleague.', 'Вона обідає з колегою.'),
    word('office', 'noun', 'office', 'офіс', 'He isn’t in the office today.', 'Його сьогодні немає в офісі.'),
    word('busy', 'adj', 'busy', 'зайнятий', 'Sorry, I’m busy now.', 'Вибачте, я зараз зайнята.'),

    word('email', 'noun', 'email', 'електронний лист', 'I’ve got fifty new emails.', 'У мене п’ятдесят нових листів.'),
    word('phone', 'noun', 'phone', 'телефон', 'Your phone is ringing.', 'У тебе телефон дзвонить.', { alts: ['mobile', 'mobile phone', 'telephone'] }),
    word('computer', 'noun', 'computer', 'комп’ютер', 'My computer isn’t working.', 'Мій комп’ютер не працює.'),
    word('write', 'verb', 'write', 'писати', 'Who are you writing to?', 'Кому ти пишеш?'),
    word('send', 'verb', 'send', 'надсилати', 'I’m sending you the photos.', 'Надсилаю тобі фотографії.'),

    word('meeting', 'noun', 'meeting', 'нарада, зустріч', 'The meeting starts at ten.', 'Нарада починається о десятій.'),
    word('call', 'verb', 'call', 'телефонувати', 'I’m calling about the job.', 'Я телефоную щодо роботи.', { alts: ['ring', 'phone'], note: 'Без прийменника: *Call me!* – «Зателефонуй мені!»' }),
    word('read', 'verb', 'read', 'читати', 'What are you reading?', 'Що ти читаєш?'),
    word('wait', 'verb', 'wait', 'чекати', 'Who are you waiting for?', 'На кого ви чекаєте?', { note: 'Чекають *for* когось: *Wait for me!*' }),
    word('now', 'adv', 'now', 'зараз, тепер', 'What are you doing now?', 'Що ти зараз робиш?'),

    word('holiday', 'noun', 'holiday', 'відпустка', 'Anna is on holiday this week.', 'Анна цього тижня у відпустці.', { note: 'Також «свято». Державний вихідний у Британії – *bank holiday*.' }),
    word('day-off', 'noun', 'day off', 'вихідний день', 'Friday is my day off.', 'П’ятниця в мене вихідний.'),
    word('help', 'verb', 'help', 'допомагати', 'Can you help me?', 'Можете мені допомогти?'),
    word('easy', 'adj', 'easy', 'легкий, простий', 'It’s an easy job.', 'Це легка робота.', { alts: ['simple'] }),
    word('difficult', 'adj', 'difficult', 'важкий, складний', 'English isn’t difficult!', 'Англійська не складна!', { alts: ['hard'] }),
  ],
  phrases: [
    phrase('minute', 'Have you got a minute?', 'Маєте хвилинку?', 'Excuse me, have you got a minute?', 'Перепрошую, маєте хвилинку?', { alts: ['Do you have a minute', 'Have you got a moment', 'Do you have a moment', 'Got a minute'] }),
    phrase('from-home', 'I’m working from home.', 'Я сьогодні працюю з дому.', 'I’m not in the office, I’m working from home.', 'Я не в офісі, я сьогодні працюю з дому.', { alts: ['I’m working from home today'] }),
    phrase('call-back', 'I’ll call you back.', 'Я вам передзвоню.', 'Sorry, I’m in a meeting. I’ll call you back.', 'Перепрошую, я на нараді. Я вам передзвоню.', { alts: ['I’ll ring you back', 'I’ll phone you back'] }),
    phrase('good-work', 'Keep up the good work!', 'Так тримати!', 'This is great. Keep up the good work!', 'Це чудово. Так тримати!', { alts: ['Keep it up'] }),
  ],
  saying: saying('many-hands', 'Many hands make light work.', 'Гуртом і батька легше бити.', 'Come and help us! Many hands make light work.', 'Ходіть допоможіть нам! Гуртом і батька легше бити.', { note: 'Дослівно: «Багато рук роблять роботу легкою».' }),
  slang: [
    slang('skive', 'friendly', 'skive', 'відлинювати від роботи, прогулювати', 'He isn’t ill, he’s skiving!', 'Він не хворий, він просто відлинює!', { alts: ['skive off'] }),
    slang('crack-on', 'friendly', 'crack on', 'братися до діла, не гаяти часу', 'It’s late. Let’s crack on!', 'Уже пізно. До роботи!'),
  ],
  grammar: {
    title: 'Present continuous: просто зараз',
    tense: 'continuous',
    verbs: ['write', 'wait'],
    body: [
      '*Present continuous* розповідає, що відбувається просто зараз: *I’m writing an email.* – «Я пишу листа».',
      'Він складається з *am / are / is* і дієслова з *-ing*: *he is reading*, *we are waiting*.',
      'Українською обидва речення звучать «я працюю», але *I work in an office* – це взагалі, а *I’m working from home* – сьогодні, тимчасово.',
      'Запитання й заперечення – як із *be*: *Are you waiting for me? She isn’t working today.*',
      'Кінцеве *-e* зникає: *write – writing*, *have – having*. Після одного короткого голосного остання літера подвоюється: *get – getting*, *stop – stopping*.',
      '*Know, want, like, need, understand* уживають у *present simple*, навіть якщо це зараз: *I need help now.*',
    ],
    gaps: [
      gap(1, 'I ___ an email now.', 'am writing', 'Я зараз пишу листа.', 'write'),
      gap(2, 'She is ___ a book.', 'reading', 'Вона читає книжку.', 'read'),
      gap(3, 'We ___ for the boss now.', 'are waiting', 'Ми зараз чекаємо на начальника.', 'wait'),
      gap(4, '___ you working today?', 'Are', 'Ви сьогодні працюєте?', 'be'),
      gap(5, 'They ___ working now.', 'aren’t', 'Вони зараз не працюють.', 'not be', ['are not']),
      gap(6, 'Who are you ___?', 'calling', 'Кому ти телефонуєш?', 'call'),
      gap(7, 'I ___ coffee every day.', 'drink', 'Я п’ю каву щодня.', 'drink'),
      gap(8, 'Sorry, I ___ lunch now.', 'am having', 'Вибачте, я зараз обідаю.', 'have'),
      gap(9, 'What ___ he doing?', 'is', 'Що він робить?', 'be'),
      gap(10, 'Tom always ___ lunch at one.', 'has', 'Том завжди обідає о першій.', 'have'),
      gap(11, 'I ___ your help now.', 'need', 'Мені зараз потрібна ваша допомога.', 'need'),
      gap(12, 'Kate ___ a colleague now.', 'is helping', 'Кейт зараз допомагає колезі.', 'help'),
    ],
  },
  conversation: [
    them('Good morning! Are you busy?', 'Доброго ранку! Ви зайняті?'),
    write('Скажіть: так, пишете електронного листа.', 'Yes, I’m writing an email', 'I’m writing an email', 'Yes, I am. I’m writing an email', 'Yes, I’m busy. I’m writing an email', 'Yes, I’m just writing an email'),
    them('Sorry! Where’s the boss? He isn’t in his office.', 'Вибачте! А де начальник? Його немає в кабінеті.'),
    pick('Скажіть, що він цього тижня у відпустці.', 'He’s on holiday this week.', 'He’s in holiday this week.', 'He on holiday this week.'),
    them('Oh no! I’m waiting for his email.', 'О ні! А я чекаю на його лист.'),
    pick('Спитайте, чи потрібна допомога.', 'Do you need any help?', 'Do you needing any help?', 'Does you need any help?'),
    them('Yes, please! My computer isn’t working.', 'Так, будь ласка! У мене комп’ютер не працює.'),
    write('Скажіть: без проблем, можете допомогти.', 'No problem, I can help', 'No problem, I can help you', 'No problem, I’ll help you', 'No problem, I’ll help', 'No problem! I can help you with that', 'No problem! I can help with that'),
    them('Thank you! The meeting starts in ten minutes.', 'Дякую! Нарада починається за десять хвилин.'),
    pick('Заспокойте: це не складно, час є.', 'It isn’t difficult. We have time.', 'It doesn’t difficult. We have time.', 'It isn’t difficult. We having time.'),
  ],
}
