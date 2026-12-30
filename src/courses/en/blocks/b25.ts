import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(25)

export const b25: Block = {
  id: 25,
  level: 5,
  title: 'Як місцеві',
  words: [
    word('stranger', 'noun', 'stranger', 'незнайомець, незнайомка', 'He chats to strangers on the bus.', 'Він балакає з незнайомцями в автобусі.', { note: 'Не «іноземець»: це *foreigner*, і в очі так краще не казати.' }),
    word('small-talk', 'noun', 'small talk', 'розмова ні про що', 'I’m terrible at small talk.', 'Я зовсім не вмію вести розмови ні про що.', { note: 'Найбезпечніша тема, звісно, погода.' }),
    word('manners', 'noun', 'manners', 'манери, вихованість', 'Where are your manners?', 'Де твої манери?', { note: 'У цьому значенні – завжди множина.' }),
    word('awkward', 'adj', 'awkward', 'незручний, ніяковий', 'There was an awkward silence.', 'Запала незручна тиша.', { note: 'Про взуття чи стілець – *uncomfortable*.' }),
    word('accent', 'noun', 'accent', 'акцент', 'I love your accent!', 'Мені дуже подобається ваш акцент!'),

    word('joke', 'noun', 'joke', 'жарт', 'I didn’t get the joke.', 'Я не зрозумів жарту.', { note: 'Розповідати жарти – *tell jokes*.' }),
    word('banter', 'noun', 'banter', 'дружні кпини', 'Don’t be upset, it’s just banter.', 'Не ображайся, це просто дружні кпини.', { note: 'Друзі піддражнюють одне одного, і ніхто не ображається.' }),
    word('sarcastic', 'adj', 'sarcastic', 'саркастичний', 'Are you being sarcastic?', 'Це сарказм?'),
    word('sense-of-humour', 'noun', 'sense of humour', 'почуття гумору', 'She’s got a great sense of humour.', 'У неї чудове почуття гумору.'),
    word('gossip', 'noun', 'gossip', 'плітки', 'Sit down and tell me the gossip!', 'Сідай і розповідай плітки!', { note: 'Множини не має. *A gossip* – це вже людина, пліткар.' }),

    word('habit', 'noun', 'habit', 'звичка', 'It’s hard to break a habit.', 'Важко позбутися звички.'),
    word('give-up', 'verb', 'give up', 'здаватися; кидати (звичку)', 'Don’t give up now!', 'Не здавайся зараз!', { note: 'Кинути щось робити – *give up* + *-ing*: *give up smoking*.' }),
    word('figure-out', 'verb', 'figure out', 'розібратися, збагнути', 'I can’t figure out this map.', 'Не можу розібратися в цій карті.', { alts: ['work out'] }),
    word('get-on-with', 'verb', 'get on with', 'ладнати з', 'I get on with my neighbours.', 'Я ладнаю із сусідами.', { alts: ['get along with'], note: 'А *Get on with it!* – «Ну ж бо, роби вже!»' }),
    word('put-up-with', 'verb', 'put up with', 'терпіти, миритися з', 'How do you put up with the noise?', 'Як ви терпите цей шум?'),

    word('look-forward-to', 'verb', 'look forward to', 'чекати з нетерпінням', 'I look forward to the weekend.', 'Я з нетерпінням чекаю вихідних.', { note: 'Далі – іменник або *-ing*. Офіційний лист часто закінчують так: *I look forward to hearing from you.*' }),
    word('run-out-of', 'verb', 'run out of', 'залишитися без (скінчилося)', 'We’ve run out of milk.', 'У нас скінчилося молоко.'),
    word('turn-up', 'verb', 'turn up', 'з’явитися, прийти', 'He turned up an hour late.', 'Він з’явився на годину пізніше.', { alts: ['show up'], note: 'Про звук – «зробити гучніше»: *Turn it up!*' }),
    word('fancy', 'verb', 'fancy', 'мати охоту; западати на', 'Do you fancy a walk?', 'Хочеш прогулятися?', { note: 'Далі – іменник або *-ing*. Про людину – «подобатися»: *He fancies her.*' }),
    word('cosy', 'adj', 'cosy', 'затишний', 'What a cosy little pub!', 'Який затишний маленький паб!'),
  ],
  phrases: [
    phrase('lovely-day', 'Lovely day, isn’t it?', 'Чудовий день, правда?', 'Good morning! Lovely day, isn’t it?', 'Доброго ранку! Чудовий день, правда?', { alts: ['It’s a lovely day, isn’t it', 'It is a lovely day, isn’t it', 'Nice day, isn’t it', 'Beautiful day, isn’t it'], note: 'Це не запитання, а запрошення поговорити. Відповідають: *Yes, isn’t it?*' }),
    phrase('not-too-bad', 'Not too bad, thanks.', 'Дякую, непогано.', 'How are you? – Not too bad, thanks.', 'Як справи? – Дякую, непогано.', { alts: ['Not too bad, thank you', 'Not bad, thanks', 'Not bad, thank you'], note: 'Насправді це «добре». Захват у таких відповідях звучить підозріло.' }),
    phrase('keen', 'I’m not too keen on it.', 'Я від цього не в захваті.', 'Do you like jazz? – I’m not too keen on it.', 'Тобі подобається джаз? – Я від нього не в захваті.', { alts: ['I’m not very keen on it', 'I’m not that keen on it', 'I’m not keen on it', 'I’m not really keen on it'], note: 'Ввічливий спосіб сказати «мені це не подобається».' }),
    phrase('fancy-a-cup', 'Fancy a cup of tea?', 'Чаю хочеш?', 'You look cold. Fancy a cup of tea?', 'Ти, бачу, змерз. Чаю хочеш?', { alts: ['Do you fancy a cup of tea', 'Do you want a cup of tea', 'Would you like a cup of tea', 'Fancy a cuppa'], note: 'Чай пропонують з радості, з горя і коли нема чого сказати.' }),
  ],
  saying: saying('jest', 'Many a true word is spoken in jest.', 'У кожному жарті є частка правди.', 'He was only joking, but many a true word is spoken in jest.', 'Він лише пожартував, але в кожному жарті є частка правди.', { note: 'Дослівно: «Багато правдивих слів сказано жартома».' }),
  slang: [
    slang('mickey', 'friendly', 'take the mickey', 'глузувати, кепкувати', 'Are you taking the mickey out of me?', 'Ти що, глузуєш із мене?', { note: 'З кого саме – через *out of*. Кажуть і *take the mick*.', alts: ['take the mick'] }),
    slang('wind-up', 'friendly', 'wind up', 'підколювати; діставати', 'Ignore him, he’s just winding you up.', 'Не зважай, він тебе просто підколює.', { note: '*Wind* тут читається «вайнд», як у *wind a clock* – «накручувати годинник».' }),
  ],
  grammar: {
    title: 'Get on, isn’t it? і «непогано»',
    body: [
      'Маленьке слово міняє дієслово повністю: *give* – «давати», *give up* – «здаватися»; *turn* – «повертати», *turn up* – «з’явитися». Учіть їх як одне слово.',
      'Якщо останнім стоїть прийменник *to, with, of*, то після нього – іменник або *-ing*: *I’m looking forward to seeing you.*',
      'Наше «правда ж?» – одне на всі випадки, а англійське залежить від дієслова. До ствердження додають заперечення, і навпаки: *It’s cold, isn’t it? You don’t smoke, do you?*',
      'Повторюють допоміжне дієслово: *She has left, hasn’t she? You’ll come, won’t you?* Якщо його немає, беруть *do*: *He works here, doesn’t he?*',
      'Два винятки: *I’m late, aren’t I?* та *Let’s go, shall we?*',
      'Британці применшують. *Not bad* – це «дуже добре», *a bit of a problem* – «велика проблема», а *That’s an interesting idea* часто означає «ні».',
    ],
    gaps: [
      gap(1, 'It’s cold today, ___ it?', 'isn’t', 'Сьогодні холодно, правда?'),
      gap(2, 'You don’t eat meat, ___ you?', 'do', 'Ви ж не їсте м’яса, правда?'),
      gap(3, 'She has left already, ___ she?', 'hasn’t', 'Вона вже пішла, так?'),
      gap(4, 'You’ll call me, ___ you?', 'won’t', 'Ти ж мені подзвониш, правда?'),
      gap(5, 'They turned up late, ___ they?', 'didn’t', 'Вони прийшли пізно, так?'),
      gap(6, 'Let’s go home, ___ we?', 'shall', 'Ходімо додому, га?'),
      gap(7, 'We’ve run out ___ coffee.', 'of', 'У нас скінчилася кава.'),
      gap(8, 'I’m looking forward to ___ you.', 'seeing', 'Я з нетерпінням чекаю нашої зустрічі.', 'see'),
      gap(9, 'I can’t put up ___ this noise.', 'with', 'Я не можу терпіти цей шум.'),
      gap(10, 'My dad gave ___ smoking last year.', 'up', 'Тато торік кинув курити.'),
      gap(11, 'She gets ___ well with everyone.', 'on', 'Вона з усіма добре ладнає.', undefined, ['along']),
      gap(12, 'I’m late again, ___ I?', 'aren’t', 'Я знову спізнився, так?'),
    ],
  },
  conversation: [
    them('Lovely weather, isn’t it? Only three hours of rain so far!', 'Чудова погода, правда? Дощ іде лише три години!'),
    pick('Підтримайте жарт: у вас скінчилося сухе взуття.', 'Gorgeous! I’ve run out of dry shoes.', 'Gorgeous! I’ve run out dry shoes.', 'Gorgeous! I’ve ran away of dry shoes.'),
    them('Ha! You’re not from round here, are you?', 'Ха! Ви ж не тутешні, правда?'),
    write('Скажіть, що ні, ви переїхали сюди торік.', 'No, I moved here last year', 'No, I’m not. I moved here last year', 'I moved here last year', 'No, I came here last year', 'No, I only moved here last year', 'No, I’m not from here. I moved here last year', 'No, we moved here last year', 'No, I moved here a year ago'),
    them('Well, your English isn’t bad at all.', 'Що ж, ваша англійська зовсім непогана.'),
    pick('Подякуйте, але визнайте, що ніяк не розберете акценту.', 'Thanks! I still can’t figure out the accent, though.', 'Thanks! I still can’t to figure out the accent, though.', 'Thanks! I still can’t put up the accent, though.'),
    them('Nor can I, and I was born here! Do you get on with your neighbours?', 'Я теж ніяк, а я тут народилася! А із сусідами ладнаєте?'),
    pick('Скажіть, що так, хоча вони трохи галасливі.', 'Yes, although they’re a bit noisy.', 'Yes, despite they’re a bit noisy.', 'Yes, although they’re a bit noise.'),
    them('A bit noisy? A nightmare, then! Fancy a cup of tea?', 'Трохи галасливі? Тобто жах! Чаю хочете?'),
    write('Залюбки погодьтеся.', 'I’d love one', 'I would love one', 'Yes, please', 'Yes, I’d love one', 'Yes, I would love one', 'I’d love one, thanks', 'I would love one, thanks', 'I’d love one, thank you', 'I would love one, thank you', 'I’d love a cup of tea', 'I would love a cup of tea', 'I’d love some', 'I would love some', 'I’d love to', 'I would love to', 'Yes, I’d love to', 'Yes, I would love to', 'That would be lovely', 'That’d be lovely', 'Yes, that would be lovely', 'Oh, yes, please', 'With pleasure', 'Yes, thank you', 'Yes, thanks', 'Go on, then'),
  ],
}
