import type { BlockPack } from '../../../../content/native.ts'

export const b25: BlockPack = {
  title: 'Stories and culture',
  items: [
    ['story; history', 'Tell me that story!', 'One word for both.'],
    ['fairy tale', 'Grandma’s reading a fairy tale.'],
    ['culture', 'I’m interested in Ukrainian culture.'],
    ['tradition', 'It’s an old tradition of ours.'],
    ['writer', 'Who’s your favourite writer?', 'A woman is *письме́нниця*.'],

    ['poem', 'We learnt this poem at school.', 'The best-loved Ukrainian poet is Taras Shevchenko.'],
    ['museum', 'The museum is closed today.'],
    ['theatre', 'We often go to the theatre.'],
    ['cinema', 'Let’s go to the cinema this evening!', 'Its form never changes.'],
    ['embroidered shirt', 'On special days everyone wears embroidered shirts.', 'It even has its own day, the third Thursday in May.'],

    ['childhood', 'It’s a song from my childhood.'],
    ['memory', 'It’s my best memory.', 'It’s something you remember. Your ability to remember is *па́м’ять*.'],
    ['tell (a story)', 'Grandad likes telling stories.'],
    ['be born', 'Where were you born?'],
    ['grow up', 'I grew up in a village.'],

    ['end', 'How did the fairy tale end?'],
    ['once, long ago; one day', 'There was once a forest here.'],
    ['suddenly', 'Suddenly someone knocked.'],
    ['finally, at last', 'You’re here at last!'],
    ['famous, well-known', 'It’s a very famous song.'],

    ['Once upon a time there lived an old man and an old woman.', 'Listen to the story: once upon a time there lived an old man and an old woman…', 'This is how Ukrainian fairy tales begin.'],
    ['Tell me about yourself. (to a friend)', 'We hardly know each other. Tell me about yourself.'],
    ['How do you say this in Ukrainian?', 'Excuse me, how do you say this in Ukrainian?'],
    ['I’ve learnt Ukrainian!', 'Do you hear that? I’ve learnt Ukrainian!', 'That’s a man speaking. A woman says *Я ви́вчила украї́нську!*'],

    ['You live and learn.', 'I’m seventy and I’m learning a language. You live and learn!', 'Literally: ‘Live a lifetime, learn a lifetime.’'],

    ['absolutely brilliant, the bomb', 'That concert was the bomb!'],
    ['No way! Get away!', 'I’ve learnt Ukrainian. – Get away!'],
  ],
  grammar: {
    title: 'The plural in all the cases',
    body: [
      'In the plural, the three genders have almost the same endings. There are just three to learn.',
      'To whom: *-ам* or *-ям*. *Ді́тям, дру́зям, жінка́м.* With whom: *-ами* or *-ями*. *З дру́зями, з книжка́ми.* Where: *-ах* or *-ях*. *У міста́х, на поля́х.*',
      'The genitive varies the most. Masculine nouns take *-ів*: *бага́то брати́в*. Feminine and neuter ones often lose their ending altogether: *бага́то книжо́к, бага́то міст*.',
      'Learn the most common ones by heart: *люде́й, діте́й, дру́зів, гроше́й, ро́ків*.',
      'For people, the accusative is the same as the genitive: *Я ба́чу люде́й.*',
      'That’s the end of the grammar in this course. The rest comes from reading, listening and talking.',
    ],
    tables: [
      { title: 'Friends', rows: [['who', 'дру́зі'], ['a lot of', 'бага́то дру́зів'], ['I help', 'допомага́ю дру́зям'], ['I see', 'ба́чу дру́зів'], ['with', 'з дру́зями'], ['in', 'у дру́зях']] },
      { title: 'Cities', rows: [['what', 'міста́'], ['a lot of', 'бага́то міст'], ['to', 'міста́м'], ['with', 'з міста́ми'], ['in', 'у міста́х']] },
    ],
  },
  gaps: [
    'I have a lot of friends.',
    'He lives with friends.',
    'Grandma’s reading a fairy tale to the children.',
    'What a lot of people there are here!',
    'There are a lot of museums in big cities.',
    'I’m thirty-five.',
    'She has five books.',
    'I don’t have any money.',
    'Maria was born in Lisbon.',
    'Grandad tells interesting stories every evening.',
  ],
  conversation: [
    'You speak really well! Tell me about yourself.',
    'Say you were born in Portugal and grew up by the sea.',
    'And why are you learning Ukrainian?',
    'Say you have a lot of friends from Ukraine.',
    'That’s so cool! What do you like most?',
    'Say you like Ukrainian songs.',
    'Then let’s go to a concert on Saturday!',
    'Say yes, with enthusiasm.',
    'It’s a deal! You live and learn!',
    'Say thank you and see you on Saturday.',
  ],
}
