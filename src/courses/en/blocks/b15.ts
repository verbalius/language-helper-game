import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(15)

export const b15: Block = {
  id: 15,
  level: 3,
  title: 'Почуття',
  words: [
    word('feeling', 'noun', 'feeling', 'почуття, відчуття', 'It’s a wonderful feeling.', 'Це чудове відчуття.'),
    word('love', 'verb', 'love', 'любити, кохати', 'I love you.', 'Я тебе кохаю.', { note: 'І про речі: *I love this song!*' }),
    word('hate', 'verb', 'hate', 'ненавидіти, терпіти не могти', 'I hate getting up early.', 'Ненавиджу рано вставати.'),
    word('enjoy', 'verb', 'enjoy', 'насолоджуватися, діставати задоволення', 'Did you enjoy the film?', 'Вам сподобався фільм?', { note: 'Далі йде або іменник, або *-ing*: *I enjoy cooking.*' }),
    word('excited', 'adj', 'excited', 'радісно схвильований, у передчутті', 'The children are excited about the trip.', 'Діти не можуть дочекатися поїздки.'),

    word('argument', 'noun', 'argument', 'сварка, суперечка', 'We had an argument about money.', 'Ми посварилися через гроші.', { alts: ['row', 'quarrel'], note: 'У розмові – найчастіше саме сварка, а не «аргумент».' }),
    word('angry', 'adj', 'angry', 'сердитий, злий', 'Are you angry with me?', 'Ви на мене сердитеся?', { alts: ['cross', 'mad'], note: 'На людину – *angry with*, через щось – *angry about*.' }),
    word('apologise', 'verb', 'apologise', 'вибачатися', 'He apologised for being late.', 'Він вибачився за запізнення.', { alts: ['say sorry'] }),
    word('forgive', 'verb', 'forgive', 'пробачати', 'Please forgive me.', 'Будь ласка, пробачте мені.', { note: '*Forgive – forgave – forgiven*.' }),
    word('hug', 'noun', 'hug', 'обійми', 'Give me a hug!', 'Обійми мене!'),

    word('sad', 'adj', 'sad', 'сумний', 'Why are you so sad?', 'Чому ви такий сумний?'),
    word('cry', 'verb', 'cry', 'плакати', 'I always cry at weddings.', 'Я завжди плачу на весіллях.'),
    word('lonely', 'adj', 'lonely', 'самотній', 'He feels lonely in the big city.', 'У великому місті він почувається самотнім.', { note: '*Alone* – просто сам, *lonely* – самотній і від цього сумний.' }),
    word('worry', 'verb', 'worry', 'хвилюватися, непокоїтися', 'Don’t worry, everything is fine.', 'Не хвилюйтеся, усе гаразд.'),
    word('scared', 'adj', 'scared', 'наляканий', 'I’m scared of spiders.', 'Я боюся павуків.', { alts: ['frightened', 'afraid'], note: '*Be scared of* – «боятися».' }),

    word('secret', 'noun', 'secret', 'таємниця, секрет', 'Can you keep a secret?', 'Ви вмієте берегти таємниці?'),
    word('surprise', 'noun', 'surprise', 'сюрприз, несподіванка', 'What a lovely surprise!', 'Яка приємна несподіванка!'),
    word('jealous', 'adj', 'jealous', 'ревнивий; заздрісний', 'You’re going to Italy? I’m so jealous!', 'Ви їдете до Італії? Я так заздрю!'),
    word('proud', 'adj', 'proud', 'гордий', 'I’m very proud of my daughter.', 'Я дуже пишаюся своєю донькою.', { note: '*Be proud of* – «пишатися».' }),
    word('embarrassed', 'adj', 'embarrassed', 'зніяковілий, збентежений', 'I forgot his name. I was so embarrassed!', 'Я забув його ім’я. Мені було так ніяково!'),
  ],
  phrases: [
    phrase('bothering', 'What’s bothering you?', 'Що вас непокоїть?', 'I can see you’re upset. What’s bothering you?', 'Я бачу, ви засмучені. Що вас непокоїть?', { alts: ['What is bothering you', 'What’s worrying you', 'What is worrying you'] }),
    phrase('worry-about', 'Don’t worry about it.', 'Не переймайтеся цим.', 'You broke a cup? Don’t worry about it.', 'Ви розбили чашку? Не переймайтеся цим.'),
    phrase('mean-to', 'I didn’t mean to hurt you.', 'Я не хотів вас образити.', 'I’m so sorry, I didn’t mean to hurt you.', 'Пробачте, я не хотів вас образити.'),
    phrase('cheer-up', 'Cheer up!', 'Не вішайте носа!', 'Cheer up! Tomorrow is another day.', 'Не вішайте носа! Завтра буде новий день.'),
  ],
  saying: saying('blind', 'Love is blind.', 'Любов сліпа.', 'What does she see in him? Love is blind.', 'Що вона в ньому знайшла? Любов сліпа.', { note: 'Збігається з українською слово в слово.' }),
  slang: [
    slang('gutted', 'friendly', 'gutted', 'страшенно засмучений', 'We lost the match. I’m gutted.', 'Ми програли матч. Я просто вбитий.', { note: 'Дослівно «випотрошений», як риба.' }),
    slang('chuffed', 'friendly', 'chuffed', 'страшенно задоволений', 'She’s chuffed with her new job.', 'Вона страшенно задоволена новою роботою.', { alts: ['chuffed to bits'] }),
  ],
  grammar: {
    title: 'Bored чи boring? Doing чи to do?',
    body: [
      '*-ed* – що відчуває людина, *-ing* – що це почуття викликає: *I’m bored, because the film is boring.*',
      'Обережно: *I’m boring* означає «Я нудна людина», а «Мені нудно» – це *I’m bored*.',
      'Після *enjoy, finish, mind* ставимо *-ing*: *I enjoy cooking.*',
      'Після *want, need, hope, decide, promise* – *to*: *I want to apologise.* Українською в обох випадках інфінітив.',
      'Після *love, like, hate, start* можна і так, і так: *I love swimming. I love to swim.*',
      'Після прийменників – завжди *-ing*: *I’m scared of flying. Sorry for being late.*',
    ],
    gaps: [
      gap(1, 'The film was so ___ that I fell asleep.', 'boring', 'Фільм був такий нудний, що я заснув.', 'bore'),
      gap(2, 'She enjoys ___ for her friends.', 'cooking', 'Вона залюбки готує для друзів.', 'cook'),
      gap(3, 'I want ___ to her.', 'to apologise', 'Я хочу перед нею вибачитися.', 'apologise'),
      gap(4, 'We were ___ by the news.', 'surprised', 'Нас здивувала ця новина.', 'surprise'),
      gap(5, 'He hopes ___ a new job.', 'to find', 'Він сподівається знайти нову роботу.', 'find'),
      gap(6, 'I’m scared of ___.', 'flying', 'Я боюся літати.', 'fly'),
      gap(7, 'Are you ___ in music?', 'interested', 'Ви цікавитеся музикою?', 'interest'),
      gap(8, 'Have you finished ___ the email?', 'writing', 'Ви вже дописали листа?', 'write'),
      gap(9, 'It was a very ___ day.', 'tiring', 'Це був дуже виснажливий день.', 'tire'),
      gap(10, 'I need ___ to someone.', 'to speak', 'Мені треба з кимось поговорити.', 'speak'),
      gap(11, 'Sorry for ___ late.', 'being', 'Вибачте за запізнення.', 'be'),
      gap(12, 'The children are really ___ about the party.', 'excited', 'Діти не можуть дочекатися свята.', 'excite'),
    ],
  },
  conversation: [
    them('You look sad. What’s the matter?', 'Ти якийсь сумний. Що сталося?'),
    write('Скажіть, що посварилися із сестрою.', 'I had an argument with my sister', 'I’ve had an argument with my sister', 'My sister and I had an argument', 'I argued with my sister', 'I’ve argued with my sister', 'I had a row with my sister', 'I had a fight with my sister'),
    them('Oh no! What happened?', 'Ой! А що сталося?'),
    pick('Поясніть: ви забули про її день народження, і вона розсердилася.', 'I forgot her birthday and she got angry.', 'I forgot her birthday and she got anger.', 'I forgetted her birthday and she got angry.'),
    them('I see. Do you want to call her?', 'Зрозуміло. Хочеш їй зателефонувати?'),
    pick('Скажіть, що хочете вибачитися, але вам страшно.', 'I want to apologise, but I’m scared.', 'I want to apologise, but I’m scary.', 'I want apologising, but I’m scared.'),
    them('Everyone makes mistakes. She’ll forgive you.', 'Усі помиляються. Вона тобі пробачить.'),
    write('Спитайте, чи він справді так думає.', 'Do you really think so?', 'Do you think so?', 'You think so?', 'You really think so?', 'Really? Do you think so?'),
    them('Yes! And take her some flowers.', 'Так! І принеси їй квіти.'),
    pick('Подякуйте і скажіть, що вона любить отримувати сюрпризи.', 'Thanks! She enjoys getting surprises.', 'Thanks! She enjoys to get surprises.', 'Thanks! She enjoys get surprises.'),
  ],
}
