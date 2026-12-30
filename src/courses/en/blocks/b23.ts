import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(23)

export const b23: Block = {
  id: 23,
  level: 5,
  title: 'Відстояти свою думку',
  words: [
    word('opinion', 'noun', 'opinion', 'думка, погляд', 'Nobody asked for your opinion.', 'Твоєї думки ніхто не питав.', { note: 'На мою думку – *in my opinion*.' }),
    word('point', 'noun', 'point', 'суть, слушна думка', 'You’ve got a point there.', 'Тут твоя правда.', { note: '*Get to the point!* – «Ближче до суті!»' }),
    word('reason', 'noun', 'reason', 'причина', 'Give me one good reason.', 'Назви мені хоч одну вагому причину.', { note: 'Далі йде *for*: *the reason for the delay*.' }),
    word('issue', 'noun', 'issue', 'питання, проблема', 'Money isn’t the issue here.', 'Річ тут не в грошах.', { alts: ['problem'] }),
    word('actually', 'adv', 'actually', 'насправді', 'It’s actually quite cheap.', 'Насправді це досить дешево.', { alts: ['in fact'], note: 'Не «актуально»! «Актуальний» – *current* чи *relevant*. А ще *actually* пом’якшує заперечення: *Actually, I don’t agree.*' }),

    word('argue', 'verb', 'argue', 'сперечатися', 'Let’s not argue about money.', 'Не сперечаймося через гроші.'),
    word('convince', 'verb', 'convince', 'переконувати', 'You’ve convinced me!', 'Ти мене переконав!', { alts: ['persuade'] }),
    word('evidence', 'noun', 'evidence', 'докази', 'Is there any evidence for that?', 'Цьому є якісь докази?', { alts: ['proof'], note: 'Множини не має. Один доказ – *a piece of evidence*.' }),
    word('obvious', 'adj', 'obvious', 'очевидний', 'The answer is obvious.', 'Відповідь очевидна.'),
    word('admit', 'verb', 'admit', 'визнавати', 'I admit I was wrong.', 'Визнаю, я помилявся.'),

    word('advantage', 'noun', 'advantage', 'перевага', 'The main advantage is the price.', 'Головна перевага – ціна.', { alts: ['benefit'], note: 'У розмові «за і проти» – *pros and cons*.' }),
    word('disadvantage', 'noun', 'disadvantage', 'недолік', 'The only disadvantage is the noise.', 'Єдиний недолік – шум.'),
    word('although', 'other', 'although', 'хоча', 'Although it’s small, it’s cosy.', 'Хоча там і тісно, та затишно.', { alts: ['though', 'even though'] }),
    word('however', 'adv', 'however', 'однак, проте', 'It’s a nice flat. However, it’s expensive.', 'Квартира гарна. Однак дорога.', { note: 'Звучить трохи офіційно. У розмові частіше просто *but*.' }),
    word('whereas', 'other', 'whereas', 'тоді як', 'I love tea, whereas he hates it.', 'Я обожнюю чай, тоді як він його терпіти не може.', { alts: ['while'] }),

    word('disagree', 'verb', 'disagree', 'не погоджуватися', 'I’m sorry, but I disagree.', 'Вибачте, але я не згоден.', { note: 'Це дієслово, тож без *am*: *I disagree*, а не «I am disagree».' }),
    word('suggest', 'verb', 'suggest', 'пропонувати', 'I suggest waiting until Monday.', 'Пропоную зачекати до понеділка.', { alts: ['propose'], note: 'Після нього – форма на *-ing*, а не *to*. Запропонувати чай чи допомогу – *offer*.' }),
    word('consider', 'verb', 'consider', 'обмірковувати, розглядати', 'Have you considered moving?', 'А ви не думали про переїзд?', { note: 'Після нього також *-ing*.' }),
    word('compromise', 'noun', 'compromise', 'компроміс', 'In the end, we reached a compromise.', 'Урешті ми дійшли компромісу.'),
    word('reasonable', 'adj', 'reasonable', 'розумний, прийнятний', 'That sounds like a reasonable price.', 'Схоже, ціна прийнятна.'),
  ],
  phrases: [
    phrase('see-your-point', 'I see your point.', 'Я розумію, про що ви.', 'I see your point, but it’s too late now.', 'Я розумію, про що ви, але вже запізно.', { alts: ['I see what you mean', 'I understand your point', 'I take your point'] }),
    phrase('agree-more', 'I couldn’t agree more.', 'Цілковито згоден.', 'It’s far too expensive. – I couldn’t agree more.', 'Це занадто дорого. – Цілковито згоден.', { note: 'Це повна згода, а не відмова: дослівно «я не міг би погодитися ще більше».', alts: ['I completely agree', 'I totally agree'] }),
    phrase('depends', 'It depends.', 'Залежно від обставин.', 'Is it better to rent or buy? – It depends.', 'Краще винаймати чи купувати? – Залежно від обставин.', { note: 'Далі йде *on*: *It depends on the price.*', alts: ['That depends'] }),
    phrase('agree-to-disagree', 'Let’s agree to disagree.', 'Хай кожен лишиться при своїй думці.', 'We’ll be here all night. Let’s agree to disagree.', 'Так ми до ранку не скінчимо. Хай кожен лишиться при своїй думці.', { alts: ['Let us agree to disagree'] }),
  ],
  saying: saying('two-sides', 'There are two sides to every story.', 'У кожної медалі два боки.', 'Talk to him first. There are two sides to every story.', 'Спершу поговори з ним. У кожної медалі два боки.', { note: 'Дослівно: «У кожної історії є дві сторони». Так радять вислухати обох.' }),
  slang: [
    slang('bang-on', 'friendly', 'bang on', 'у яблучко, точнісінько', 'Your advice was bang on.', 'Твоя порада була в яблучко.', { note: 'А *bang on about something* – «торочити про щось».' }),
    slang('fair-enough', 'friendly', 'fair enough', 'ну, логічно; гаразд', 'You’re tired? Fair enough, let’s go home.', 'Ти втомився? Ну, логічно, ходімо додому.', { note: 'Так приймають чужий довід, навіть якщо самі думають інакше.' }),
  ],
  grammar: {
    title: 'Хоча, однак, попри',
    body: [
      '*Although* – «хоча», за ним ціле речення: *Although it was late, we stayed.* «Але» в другій частині вже не додають.',
      '*Despite* – «попри», за ним іменник або форма на *-ing*: *despite the rain, despite being tired*. Без *of*! З *of* буває лише *in spite of* – те саме.',
      '*However* – «однак», починає нове речення, і після нього кома: *It’s small. However, it’s cheap.*',
      '*Whereas* – «тоді як», порівнює двох: *I’m tidy, whereas he isn’t.*',
      'Згода: *I agree with you. You’re right about that.* «Згоден» – тут дієслово, тому не «I am agree».',
      'Незгода по-британськи починається з м’якого: *I see your point, but… That’s true, but… I’m not sure about that.* Останнє часто означає просто «ні».',
    ],
    gaps: [
      gap(1, '___ it was raining, we went for a walk.', 'Although', 'Хоча йшов дощ, ми пішли гуляти.', undefined, ['Though', 'Even though', 'While']),
      gap(2, '___ the rain, we went for a walk.', 'Despite', 'Попри дощ, ми пішли гуляти.', undefined, ['In spite of']),
      gap(3, 'The flat is tiny. ___, it’s near the station.', 'However', 'Квартира крихітна. Однак вона біля вокзалу.', undefined, ['Still', 'Nevertheless', 'Nonetheless']),
      gap(4, 'She loves the city, ___ I prefer the country.', 'whereas', 'Вона любить місто, тоді як я віддаю перевагу селу.', undefined, ['while']),
      gap(5, 'Despite ___ tired, she helped us.', 'being', 'Попри втому, вона нам допомогла.', 'be'),
      gap(6, 'I completely agree ___ you.', 'with', 'Я цілковито з вами згоден.'),
      gap(7, 'I suggest ___ a short break.', 'taking', 'Пропоную зробити коротку перерву.', 'take'),
      gap(8, '___ my opinion, it’s too risky.', 'In', 'На мою думку, це занадто ризиковано.'),
      gap(9, 'You’re right ___ the price.', 'about', 'Щодо ціни ви маєте рацію.'),
      gap(10, 'It’s small, but on the other ___, it’s cheap.', 'hand', 'Там тісно, але, з іншого боку, дешево.'),
      gap(11, 'Have you considered ___ a new job?', 'finding', 'А ви не думали знайти нову роботу?', 'find'),
      gap(12, 'It depends ___ the weather.', 'on', 'Це залежить від погоди.', undefined, ['upon']),
    ],
  },
  conversation: [
    them('In my opinion, they should ban cars from the city centre.', 'На мою думку, треба заборонити машини в центрі міста.'),
    pick('Скажіть, що розумієте цю думку, але не згодні.', 'I see your point, but I disagree.', 'I see your point, but I’m disagree.', 'I see your point, but I not agree.'),
    them('Really? The air would be so much cleaner!', 'Справді? Повітря ж було б набагато чистіше!'),
    write('Погодьтеся, але додайте: не всі можуть ходити пішки.', 'That’s true, but not everyone can walk', 'That is true, but not everyone can walk', 'True, but not everyone can walk', 'That’s true. However, not everyone can walk', 'That is true. However, not everyone can walk', 'True. However, not everyone can walk', 'That’s true, but not everybody can walk', 'That is true, but not everybody can walk', 'True, but not everybody can walk', 'I agree, but not everyone can walk', 'I agree, but not everybody can walk', 'You’re right, but not everyone can walk', 'You’re right, but not everybody can walk', 'Yes, but not everyone can walk', 'Yes, but not everybody can walk'),
    them('They could take the bus.', 'Вони могли б їздити автобусом.'),
    pick('Заперечте: попри нові автобуси, дорога забирає годину.', 'Despite the new buses, it takes an hour.', 'Although the new buses, it takes an hour.', 'Despite of the new buses, it takes an hour.'),
    them('Fair enough. What do you suggest, then?', 'Ну, логічно. Що ж ви тоді пропонуєте?'),
    pick('Запропонуйте закривати центр на вихідних.', 'I suggest closing the centre at weekends.', 'I suggest to close the centre at weekends.', 'I suggest you closing the centre at weekends.'),
    them('That’s actually a very reasonable compromise.', 'А це, до речі, дуже розумний компроміс.'),
    write('Скажіть, що раді, що ви порозумілися.', 'I’m glad we agree', 'I’m glad that we agree', 'I’m happy we agree', 'I’m happy that we agree', 'I’m so glad we agree', 'Great, I’m glad we agree', 'I’m glad we agreed', 'I’m glad you agree', 'I’m glad you agree with me', 'I’m glad we reached a compromise', 'I’m glad we’ve reached a compromise'),
  ],
}
