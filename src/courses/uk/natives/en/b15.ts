import type { BlockPack } from '../../../../content/native.ts'

export const b15: BlockPack = {
  title: 'Celebrations',
  items: [
    ['holiday, celebration', 'Tomorrow is a big holiday.', 'It’s a day people celebrate, not time off work or a trip.'],
    ['birthday', 'When’s your birthday?', 'Literally: ‘day of birth’.'],
    ['present', 'This is a present for you.'],
    ['guest', 'The guests are already here!', 'The plural is *го́сті*. ‘To go and visit someone’ is *іти́ в го́сті*.'],
    ['flower', 'These flowers are for Mum.', 'The plural is *кві́ти*. Always give an odd number: even numbers are for funerals.'],

    ['cake (for a celebration)', 'Who wants cake?', 'It’s a big one that you cut into slices. A small one is *ті́стечко*.'],
    ['wine', 'This is Portuguese wine.'],
    ['Christmas', 'At Christmas we’re all at home.', 'It’s celebrated on 25 December, with twelve meatless dishes the evening before.'],
    ['Easter', 'At Easter people bake a sweet bread.', 'The bread is called *па́ска* and the painted eggs are *писанки́*.'],
    ['happiness', 'I wish you happiness!'],

    ['celebrate', 'We celebrate at home.'],
    ['give (as a present)', 'What do you give your mum?'],
    ['give (as a present, once)', 'He gave me a book.'],
    ['invite', 'I’m inviting you to dinner.'],
    ['sing', 'We always sing on holidays.'],

    ['dance', 'Do you dance?'],
    ['make, do (and finish)', 'I’ve made a cake!'],
    ['buy (once)', 'Did you buy the wine?'],
    ['come, arrive (on foot)', 'Everyone’s here now.'],
    ['together', 'Let’s go together!'],

    ['Happy birthday!', 'Happy birthday! This is for you.'],
    ['Happy holiday!', 'Happy holiday to you all!', 'It works for any celebration or public holiday.'],
    ['Merry Christmas!', 'Christ is born! – Let us praise Him!', 'The traditional Christmas greeting, literally ‘Christ is born!’ The answer is *Сла́вімо Його́!*'],
    ['I wish you health and happiness!', 'Happy birthday! I wish you health and happiness!', 'There’s no word for ‘you’ here, so you can say it to anyone.'],

    ['It’s not much, but you’re welcome to it.', 'Come and sit down! It’s not much, but you’re welcome to it.', 'Literally: ‘What we’re rich in, we’re glad to share.’ You say it when you serve your guests.'],

    ['party, bash', 'That was a great bash!'],
    ['booze, get drunk', 'He doesn’t booze any more.', 'Only for alcohol, and not very elegant.'],
  ],
  grammar: {
    title: 'Verb pairs: doing it and getting it done',
    body: [
      'Almost all Ukrainian verbs come in pairs. One describes an action in progress or repeated: *роби́ти*. The other describes an action done once, with a result: *зроби́ти*.',
      'English does this with tenses: *Я роби́в торт.* – ‘I was making a cake.’ *Я зроби́в торт.* – ‘I’ve made a cake (and it’s ready).’',
      'Often the pair is made by adding a letter or syllable at the front: *писа́ти – написа́ти*, *чита́ти – прочита́ти*, *дарува́ти – подарува́ти*.',
      'Sometimes it’s the inside that changes: *купува́ти – купи́ти*, *допомага́ти – допомогти́*, *почина́ти – поча́ти*.',
      'Words like *за́вжди, ча́сто, щодня́* (always, often, every day) call for the first verb; *вже, наре́шті, ра́птом* (already, finally, suddenly) nearly always call for the second.',
      'The second verb has no present: something finished can’t still be going on.',
    ],
  },
  gaps: [
    'I’ve already made dinner. Sit down! (Oleh)',
    'She always buys flowers at the market.',
    'Maria finally bought a dress yesterday.',
    'My brother gave me a book for Christmas.',
    'We often sing together.',
    'The guests have already arrived.',
    'I spent a long time reading this book, but I didn’t finish it.',
    'Ana has already written the letter.',
    'They celebrate every year.',
    'The cake’s ready! Who made it, Oleh?',
  ],
  conversation: [
    'Hi! Come in, everyone’s here already!',
    'Wish her a happy birthday.',
    'Thank you! Oh, what’s this?',
    'Say it’s a present for her. (to a friend)',
    'Thank you, it’s beautiful! Come and sit at the table.',
    'Ask who made the cake.',
    'I did! Would you like some?',
    'Say yes, please.',
    'Here you are. And later we’re going to dance!',
    'Wish her health and happiness. (to a friend)',
  ],
}
