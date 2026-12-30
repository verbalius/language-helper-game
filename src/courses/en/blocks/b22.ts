import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(22)

export const b22: Block = {
  id: 22,
  level: 5,
  title: 'Планета',
  words: [
    word('environment', 'noun', 'environment', 'довкілля', 'Plastic is bad for the environment.', 'Пластик шкодить довкіллю.', { note: 'Про довкілля – завжди з *the*.' }),
    word('planet', 'noun', 'planet', 'планета', 'We only have one planet.', 'Планета в нас лише одна.'),
    word('climate', 'noun', 'climate', 'клімат', 'The climate is getting warmer.', 'Клімат теплішає.'),
    word('global', 'adj', 'global', 'глобальний, світовий', 'It’s a global problem.', 'Це глобальна проблема.'),
    word('nowadays', 'adv', 'nowadays', 'у наш час', 'Nowadays, everyone has a phone.', 'У наш час телефон є в кожного.', { alts: ['these days'] }),

    word('pollution', 'noun', 'pollution', 'забруднення', 'Air pollution is worse in winter.', 'Узимку повітря забруднене сильніше.'),
    word('harmful', 'adj', 'harmful', 'шкідливий', 'Is this harmful to fish?', 'Це шкідливо для риб?', { note: 'Протилежне – *harmless*: «нешкідливий».' }),
    word('affect', 'verb', 'affect', 'впливати', 'The weather affects my mood.', 'Погода впливає на мій настрій.', { alts: ['influence'], note: 'Без прийменника. А «вплив» – *effect*, через *e*.' }),
    word('destroy', 'verb', 'destroy', 'знищувати', 'The fire destroyed the whole forest.', 'Пожежа знищила весь ліс.'),
    word('flood', 'noun', 'flood', 'повінь', 'They lost everything in the flood.', 'Вони втратили все під час повені.', { note: 'Читається «флад», а не «флуд».' }),

    word('waste', 'noun', 'waste', 'відходи; марна трата', 'What a waste of food!', 'Стільки їжі пропало!', { note: '*A waste of time* – «марна трата часу».' }),
    word('recycle', 'verb', 'recycle', 'здавати на переробку, переробляти', 'We recycle paper and glass.', 'Ми здаємо на переробку папір і скло.'),
    word('reduce', 'verb', 'reduce', 'зменшувати', 'We need to reduce our costs.', 'Нам треба зменшити витрати.'),
    word('effort', 'noun', 'effort', 'зусилля', 'It takes a bit of effort.', 'Для цього треба докласти трохи зусиль.', { note: 'Докладати зусиль – *make an effort*.' }),
    word('solution', 'noun', 'solution', 'розв’язання, вихід', 'There’s no easy solution.', 'Простого виходу немає.', { note: 'Далі йде *to*: *a solution to the problem*.' }),

    word('energy', 'noun', 'energy', 'енергія', 'Old fridges use a lot of energy.', 'Старі холодильники споживають багато енергії.'),
    word('renewable', 'adj', 'renewable', 'відновлюваний', 'Wind is a renewable source of energy.', 'Вітер – відновлюване джерело енергії.'),
    word('wildlife', 'noun', 'wildlife', 'дика природа, дикі тварини', 'The park is full of wildlife.', 'У парку повно диких тварин.', { note: 'Множини не має.' }),
    word('protect', 'verb', 'protect', 'захищати', 'This cream protects you from the sun.', 'Цей крем захищає від сонця.'),
    word('therefore', 'adv', 'therefore', 'отже, тому (книжне)', 'It’s cheaper and therefore more popular.', 'Це дешевше, а отже, популярніше.', { alts: ['thus', 'hence', 'so'], note: 'Книжне слово. У розмові кажуть *so*.' }),
  ],
  phrases: [
    phrase('up-to-us', 'It’s up to us.', 'Усе залежить від нас.', 'Nobody else will do it. It’s up to us.', 'Ніхто інший цього не зробить. Усе залежить від нас.', { alts: ['It is up to us'], note: '*It’s up to you* – також «вирішуй сам».' }),
    phrase('difference', 'It makes a difference.', 'Це має значення.', 'Turn off the lights. It makes a difference.', 'Вимикай світло. Це має значення.'),
    phrase('out-of-time', 'We’re running out of time.', 'У нас закінчується час.', 'Hurry up! We’re running out of time.', 'Швидше! У нас закінчується час.', { alts: ['We are running out of time'] }),
    phrase('whats-the-point', 'What’s the point?', 'Який у цьому сенс?', 'Why recycle if nobody else does? What’s the point?', 'Навіщо здавати сміття на переробку, якщо більше ніхто цього не робить? Який у цьому сенс?', { alts: ['What is the point'] }),
  ],
  saying: saying('reap', 'You reap what you sow.', 'Що посієш, те й пожнеш.', 'He was never kind to anyone. You reap what you sow.', 'Він ні до кого не був добрим. Що посієш, те й пожнеш.', { note: 'Дослівно так само. *Sow* («сіяти») римується з *go*.' }),
  slang: [
    slang('bothered', 'friendly', 'can’t be bothered', 'ліньки, неохота', 'I can’t be bothered to cook tonight.', 'Мені сьогодні ліньки готувати.', { note: 'А *I’m not bothered* – «мені байдуже».' }),
    slang('chuck', 'friendly', 'chuck', 'кинути, жбурнути', 'Don’t chuck it in the bin!', 'Не кидай це у смітник!', { note: '*Chuck out* – «викинути»: *I chucked out my old shoes.*' }),
  ],
  grammar: {
    title: 'Другий умовний: «якби я мав…»',
    tense: 'conditional',
    verbs: ['save', 'do'],
    body: [
      'Так говорять про уявне зараз або в майбутньому: *If* + минулий час, *would* + інфінітив: *If I had time, I would help.* – «Якби я мав час, я б допоміг».',
      'Як і в нашому «якби я мав», час минулий, а мова не про минуле.',
      'Наше «б» стоїть в обох частинах, а *would* – лише в одній. Після *if* його не буває: *If I knew, I’d tell you.*',
      '*Be* має форму *were* для всіх осіб: *If I were you…* – «На вашому місці я б…» У розмові чути й *was*.',
      'Замість *would* може стояти *could* – «міг би» – або *might* – «можливо, б».',
      'Порівняйте: *If it rains, I’ll stay* – дощ цілком можливий. *If it rained, I’d stay* – це лише уява.',
    ],
    gaps: [
      gap(1, 'If I ___ more time, I’d walk to work.', 'had', 'Якби я мав більше часу, я б ходив на роботу пішки.', 'have'),
      gap(2, 'If I were you, I ___ take the train.', 'would', 'На твоєму місці я б поїхав поїздом.'),
      gap(3, 'If everyone recycled, there would ___ less waste.', 'be', 'Якби всі здавали сміття на переробку, відходів було б менше.'),
      gap(4, 'If petrol ___ more, people would drive less.', 'cost', 'Якби бензин коштував дорожче, люди менше їздили б машиною.', 'cost'),
      gap(5, 'What would you do if you ___ a million pounds?', 'won', 'Що б ти зробив, якби виграв мільйон фунтів?', 'win'),
      gap(6, 'If people ___ less, the air would be cleaner.', 'flew', 'Якби люди менше літали, повітря було б чистіше.', 'fly'),
      gap(7, 'If I ___ rich, I’d buy an electric car.', 'were', 'Якби я був багатий, я б купив електромобіль.', 'be', ['was']),
      gap(8, 'She’d help us if she ___.', 'could', 'Вона б нам допомогла, якби могла.', 'can'),
      gap(9, 'I ___ live here if it weren’t so green.', 'wouldn’t', 'Я б тут не жив, якби тут не було так зелено.', 'not', ['would not']),
      gap(10, 'If they ___ the forest, the birds would disappear.', 'destroyed', 'Якби вони знищили ліс, птахи зникли б.', 'destroy'),
      gap(11, 'If we ___ waste so much food, we’d save money.', 'didn’t', 'Якби ми не викидали стільки їжі, ми б заощаджували гроші.', 'not do', ['did not']),
      gap(12, 'Where would you live if you could ___?', 'choose', 'Де б ти жив, якби міг вибирати?', 'choose'),
    ],
  },
  conversation: [
    them('Look at all this plastic! But what can one person do?', 'Глянь, скільки пластику! Але що може зробити одна людина?'),
    write('Скажіть: якби всі здавали сміття на переробку, відходів було б менше.', 'If everyone recycled, there would be less waste', 'If everyone recycled, there’d be less waste', 'If everybody recycled, there would be less waste', 'If everybody recycled, there’d be less waste', 'There would be less waste if everyone recycled', 'There’d be less waste if everyone recycled', 'There would be less waste if everybody recycled', 'There’d be less waste if everybody recycled', 'If we all recycled, there would be less waste', 'If we all recycled, there’d be less waste'),
    them('True, but I can’t be bothered to wash every bottle.', 'Правда, але мені ліньки мити кожну пляшку.'),
    pick('Скажіть, що це забирає лише хвилину, зате має значення.', 'It only takes a minute, and it makes a difference.', 'It only takes a minute, and it does a difference.', 'It only take a minute, and it makes a difference.'),
    them('All right! What would you do if you were prime minister?', 'Гаразд! А що б ти зробив, якби був прем’єр-міністром?'),
    pick('Скажіть, що захищали б природу й зменшили б забруднення.', 'I’d protect wildlife and reduce pollution.', 'I’d protected wildlife and reduced pollution.', 'I’d to protect wildlife and reduce pollution.'),
    them('Would you stop flying, too?', 'І літати перестав би?'),
    write('Скажіть, що літали б менше, якби поїзди були дешевші.', 'I would fly less if trains were cheaper', 'I’d fly less if trains were cheaper', 'I would fly less if the trains were cheaper', 'I’d fly less if the trains were cheaper', 'If trains were cheaper, I would fly less', 'If trains were cheaper, I’d fly less', 'If the trains were cheaper, I would fly less', 'If the trains were cheaper, I’d fly less', 'I would fly less if train tickets were cheaper', 'I’d fly less if train tickets were cheaper'),
    them('Good answer. So where do we start?', 'Гарна відповідь. То з чого почнемо?'),
    pick('Запропонуйте почати зі світла: хай його вимкне.', 'With the lights. Could you turn them off?', 'With the lights. Could you turn off them?', 'With the lights. Could you turned them off?'),
  ],
}
