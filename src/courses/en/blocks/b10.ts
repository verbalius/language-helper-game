import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(10)

export const b10: Block = {
  id: 10,
  level: 2,
  title: 'Погода й плани',
  words: [
    word('weather', 'noun', 'weather', 'погода', 'The weather is lovely today.', 'Сьогодні чудова погода.', { note: 'Завжди без *a*: *What lovely weather!*' }),
    word('rain', 'noun', 'rain', 'дощ', 'I don’t like walking in the rain.', 'Я не люблю ходити під дощем.'),
    word('sun', 'noun', 'sun', 'сонце', 'Let’s sit in the sun.', 'Сядьмо на сонці.'),
    word('wind', 'noun', 'wind', 'вітер', 'The wind is very strong today.', 'Сьогодні дуже сильний вітер.'),
    word('snow', 'noun', 'snow', 'сніг', 'The children are playing in the snow.', 'Діти граються в снігу.'),

    word('cloud', 'noun', 'cloud', 'хмара', 'Look at that big black cloud!', 'Подивіться на ту велику чорну хмару!'),
    word('umbrella', 'noun', 'umbrella', 'парасолька', 'Take an umbrella, it’s raining.', 'Візьміть парасольку, йде дощ.'),
    word('wet', 'adj', 'wet', 'мокрий', 'My shoes are wet.', 'У мене мокрі черевики.'),
    word('coat', 'noun', 'coat', 'пальто', 'Put your coat on, it’s cold.', 'Вдягніть пальто, холодно.'),
    word('wear', 'verb', 'wear', 'носити (одяг), бути вдягненим у', 'She always wears black.', 'Вона завжди носить чорне.', { note: 'Минулий час – *wore*, третя форма – *worn*.' }),

    word('spring', 'noun', 'spring', 'весна', 'The garden is beautiful in spring.', 'Навесні сад дуже гарний.'),
    word('summer', 'noun', 'summer', 'літо', 'We go to the beach every summer.', 'Щоліта ми їздимо на море.'),
    word('autumn', 'noun', 'autumn', 'осінь', 'It rains a lot in autumn.', 'Восени часто йдуть дощі.', { note: 'Американці кажуть *fall*, британці – лише *autumn*.' }),
    word('winter', 'noun', 'winter', 'зима', 'It gets dark early in winter.', 'Узимку рано темніє.'),
    word('warm', 'adj', 'warm', 'теплий', 'It’s warm enough to eat outside.', 'Досить тепло, щоб поїсти надворі.'),

    word('plan', 'noun', 'plan', 'план', 'Have you got any plans for Saturday?', 'У вас є плани на суботу?'),
    word('stay', 'verb', 'stay', 'залишатися', 'I want to stay in bed today.', 'Я хочу сьогодні залишитися в ліжку.'),
    word('hope', 'verb', 'hope', 'сподіватися', 'I hope it doesn’t rain.', 'Сподіваюся, дощу не буде.'),
    word('tomorrow', 'adv', 'tomorrow', 'завтра', 'See you tomorrow!', 'До завтра!'),
    word('maybe', 'adv', 'maybe', 'можливо, може', 'Maybe he’s at work.', 'Може, він на роботі.', { alts: ['perhaps'] }),
  ],
  phrases: [
    phrase('weather-like', 'What’s the weather like?', 'Яка там погода?', 'You’re in London? What’s the weather like?', 'Ви в Лондоні? Яка там погода?', { alts: ['What is the weather like', 'How’s the weather', 'How is the weather'] }),
    phrase('pouring', 'It’s pouring!', 'Ллє як із відра!', 'Don’t go out now, it’s pouring!', 'Не виходьте зараз, ллє як із відра!', { alts: ['It is pouring', 'It’s pouring down', 'It’s pouring with rain'] }),
    phrase('depends', 'It depends on the weather.', 'Залежить від погоди.', 'The beach? Maybe. It depends on the weather.', 'На пляж? Можливо. Залежить від погоди.', { note: 'Після *depend* завжди *on*, а не *from*.' }),
    phrase('weekend', 'Have a good weekend!', 'Гарних вихідних!', 'See you on Monday. Have a good weekend!', 'До понеділка. Гарних вихідних!', { alts: ['Have a nice weekend', 'Have a great weekend', 'Have a lovely weekend'] }),
  ],
  saying: saying('silver-lining', 'Every cloud has a silver lining.', 'Нема лиха без добра.', 'I missed the train, but I met Tom. Every cloud has a silver lining.', 'Я спізнився на поїзд, зате зустрів Тома. Нема лиха без добра.', { note: 'Дослівно: «У кожної хмари є срібна підкладка».' }),
  slang: [
    slang('nippy', 'friendly', 'nippy', 'прохолодний, холодненький', 'It’s a bit nippy this morning.', 'Сьогодні зранку холоднувато.'),
    slang('brolly', 'friendly', 'brolly', 'парасолька (розмовне)', 'Don’t forget your brolly!', 'Не забудь парасольку!'),
  ],
  grammar: {
    title: 'Плани на майбутнє: be going to',
    body: [
      '*Be going to* + дієслово – це намір: *I’m going to stay at home.* – «Я збираюся залишитися вдома».',
      'Змінюється лише *be*: *I am, he is, we are going to*. Дієслово після *to* завжди в початковій формі.',
      'Для заперечення додайте *not*, для питання винесіть *be* наперед: *She isn’t going to come. Are you going to wear a coat?*',
      'Так само говорять про те, що ось-ось станеться, бо це вже видно: *Look at that cloud! It’s going to rain.*',
      'Українською досить сказати «Завтра піде дощ», а англійською потрібні всі частини: *It’s going to rain tomorrow.*',
      'У розмові *going to* часто звучить як *gonna*. Пишуть так лише друзям.',
    ],
    gaps: [
      gap(1, 'Look at those clouds! It’s ___ to rain.', 'going', 'Подивіться на ті хмари! Зараз піде дощ.', 'go'),
      gap(2, 'I ___ going to stay at home.', 'am', 'Я збираюся залишитися вдома.', 'be'),
      gap(3, 'She ___ going to buy a new coat.', 'is', 'Вона збирається купити нове пальто.', 'be'),
      gap(4, 'What are you going to ___ tomorrow?', 'wear', 'Що ви завтра вдягнете?', 'wear'),
      gap(5, '___ they going to travel this summer?', 'Are', 'Вони збираються подорожувати цього літа?', 'be'),
      gap(6, 'We aren’t going ___ wait.', 'to', 'Ми не збираємося чекати.'),
      gap(7, 'It ___ going to snow tonight.', 'isn’t', 'Сьогодні вночі снігу не буде.', 'be + not', ['is not']),
      gap(8, 'He’s going to ___ his friends in spring.', 'see', 'Навесні він побачиться з друзями.', 'see'),
      gap(9, 'I’m not going to ___ today.', 'cook', 'Я сьогодні не готуватиму.', 'cook'),
      gap(10, '___ it going to be warm tomorrow?', 'Is', 'Завтра буде тепло?', 'be'),
      gap(11, 'They ___ going to sell their house in autumn.', 'are', 'Восени вони збираються продати будинок.', 'be'),
      gap(12, 'You’re going to ___ the bus!', 'miss', 'Ви зараз спізнитеся на автобус!', 'miss'),
    ],
  },
  conversation: [
    them('Have you got any plans for tomorrow?', 'Маєш якісь плани на завтра?'),
    write('Скажіть, що збираєтеся на пляж.', 'I’m going to the beach', 'I’m going to go to the beach', 'Yes, I’m going to the beach', 'Yes, I’m going to go to the beach', 'I’m going to the beach tomorrow', 'I’m planning to go to the beach'),
    them('The beach? Have you seen the weather?', 'На пляж? А ти бачив погоду?'),
    pick('Спитайте, чи буде дощ.', 'Why, is it going to rain?', 'Why, does it going to rain?', 'Why, is it go to rain?'),
    them('Yes, and the wind is going to be very strong.', 'Так, і вітер буде дуже сильний.'),
    pick('Скажіть, що тоді візьмете парасольку.', 'Then I’m going to take an umbrella.', 'Then I’m going take an umbrella.', 'Then I’m going to wear an umbrella.'),
    them('An umbrella in this wind? Good luck!', 'Парасольку в такий вітер? Ну, щасти!'),
    write('Скажіть, що, може, залишитеся вдома.', 'Maybe I’ll stay at home', 'Maybe I’ll stay home', 'Maybe I’m going to stay at home', 'Perhaps I’ll stay at home', 'Perhaps I’ll stay home', 'I might stay at home', 'I might stay home', 'Then maybe I’ll stay at home', 'OK, maybe I’ll stay at home'),
    them('Or come to my place. I’m going to make a cake.', 'Або приходь до мене. Я збираюся спекти торт.'),
    pick('Зрадійте і спитайте, о котрій прийти.', 'Great! What time shall I come?', 'Great! What time I come?', 'Great! What weather shall I come?'),
  ],
}
