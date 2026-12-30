import type { BlockPack } from '../../../../content/native.ts'

export const b11: BlockPack = {
  title: 'What’s he like?',
  items: [
    ['tall, high', 'My brother is very tall.'],
    ['low, short', 'The table is too low.'],
    ['young', 'Our doctor is still young.'],
    ['old', 'He’s an old friend of mine.'],
    ['clever', 'What a clever child!'],

    ['cheerful, fun', 'She’s always cheerful.'],
    ['sad', 'Why are you so sad?'],
    ['calm, quiet', 'We live in a quiet street.'],
    ['strong', 'He’s strong, but kind.'],
    ['honest', 'Tell me honestly: do you like it?', '‘Honestly’ is *че́сно*. Many adjectives make an adverb this way, with *-о* where English has ‘-ly’.'],

    ['hair', 'She has long hair.', 'It’s neuter and, as in English, singular.'],
    ['face', 'I remember his face.'],
    ['smile', 'What a beautiful smile!'],
    ['character, temperament', 'Grandad has a difficult character.', 'It’s someone’s nature, not a person in a film.'],
    ['neighbour', 'Our neighbour is a musician.', 'A woman is *сусі́дка*.'],

    ['boy, lad; boyfriend', 'He’s her boyfriend.'],
    ['girl, young woman; girlfriend', 'Who’s that girl?', 'It’s for teenagers and young women. A little girl is *ді́вчинка*.'],
    ['colour', 'What’s your favourite colour?'],
    ['remember', 'Do you remember me?'],
    ['so, such', 'He’s so much fun!', 'It’s an adjective, so it changes: *таки́й весе́лий*, *така́ весе́ла*.'],

    ['What’s he like?', 'Do you know Oleh? What’s he like?', 'About a woman, ask *Яка́ вона́?*'],
    ['You look like your dad. (to a male friend)', 'You look like your dad, and your sister looks like your mum.', 'That’s to a man. To a woman, say *Ти схо́жа на та́та.*'],
    ['You look great! (to a friend)', 'Oh, hi! You look great!'],
    ['Let me introduce you: this is Marko. (formal)', 'Let me introduce you: this is Marko, my neighbour.', 'Literally: ‘Get to know each other’.'],

    ['Don’t judge a book by its cover.', 'He dresses simply, but he’s clever. Don’t judge a book by its cover.', 'Literally: ‘They greet you by your clothes, but see you off by your mind.’ Looks count at first, brains in the end.'],

    ['star, legend; good-looking guy', 'Did you do this yourself? You legend!'],
    ['bore, killjoy', 'Don’t be such a bore!'],
  ],
  grammar: {
    title: 'Adjectives change with the noun',
    body: [
      'In English, ‘new’ is always ‘new’. In Ukrainian, the adjective takes the same case as its noun. In the feminine accusative, *-а* becomes *-у*: *нова́ маши́на – нову́ маши́ну*.',
      'In the genitive, masculine and neuter end in *-ого*: *без старо́го дру́га*. Feminine ends in *-ої*: *без ново́ї маши́ни*.',
      'That *г* is read as it’s written, like an ‘h’ and never a ‘v’: *до́брого* sounds like ‘dóbroho’.',
      'In the instrumental: *з до́брим дру́гом*, *з до́брою по́другою*.',
      'In the locative: *у ново́му до́мі*, *у нові́й кварти́рі*.',
      'The plural is the same for all genders: *нові́ дру́зі*. In the genitive it ends in *-их*: *бага́то нови́х дру́зів*.',
    ],
    tables: [
      { title: 'A new friend', rows: [['who it is', 'нови́й друг'], ['I see', 'ново́го дру́га'], ['without', 'без ново́го дру́га'], ['I help', 'ново́му дру́гові'], ['with', 'з нови́м дру́гом']] },
      { title: 'A new flat', rows: [['what it is', 'нова́ кварти́ра'], ['I see', 'нову́ кварти́ру'], ['without', 'без ново́ї кварти́ри'], ['with', 'з ново́ю кварти́рою'], ['in', 'у нові́й кварти́рі']] },
    ],
  },
  gaps: [
    'I can see the new car.',
    'He’s drinking hot coffee.',
    'I don’t have an older brother.',
    'We live in a new flat.',
    'I talked to a good doctor.',
    'She lives in a big city.',
    'A glass of cold water, please.',
    'There are a lot of good people here.',
    'I remember his face.',
    'My old friends live there.',
  ],
  conversation: [
    'Do you have a brother? What’s he like?',
    'Say he’s tall and fun.',
    'And does he look like you?',
    'Say no, he looks like your dad.',
    'What does he do for a living?',
    'Say he works in a big hospital.',
    'Wow! He must be clever.',
    'Say yes, he’s very clever.',
    'Will you introduce us?',
    'Say yes.',
  ],
}
