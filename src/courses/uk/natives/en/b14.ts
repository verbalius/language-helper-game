import type { BlockPack } from '../../../../content/native.ts'

export const b14: BlockPack = {
  title: 'Clothes and shopping',
  items: [
    ['clothes', 'I need warm clothes.', 'It’s singular in Ukrainian: *те́плий о́дяг*.'],
    ['shirt', 'This shirt suits you.'],
    ['trousers', 'These trousers are too small.', 'Always plural, as in English.'],
    ['dress', 'What a beautiful dress!'],
    ['jacket', 'Take a jacket, it’s cold.'],

    ['shoes, footwear', 'Take your shoes off, please.', 'It covers all footwear and it’s singular.'],
    ['woolly hat', 'Where’s my hat?'],
    ['size', 'What size are you?'],
    ['white', 'The white shirt is in the wardrobe.'],
    ['black', 'Do you have it in black?'],

    ['red', 'She likes the colour red.'],
    ['dark blue, navy', 'I’m looking for navy trousers.', 'Light blue is a separate colour, with its own name: *блаки́тний*.'],
    ['green', 'I like the green one more.'],
    ['long', 'This dress is too long.'],
    ['short', 'In summer I wear shorts.', 'Shorts are literally ‘short trousers’ here. You’ll also hear *шо́рти*.'],

    ['wear', 'He always wears black.', 'It also means ‘carry’.'],
    ['try on; measure', 'Can I try it on?'],
    ['more', 'I want more!'],
    ['less, fewer', 'There are fewer people here.'],
    ['than', 'This one is cheaper than that one.', '*Ніж* is also ‘knife’.'],

    ['Can I try it on?', 'Nice jacket! Can I try it on?'],
    ['Do you have a bigger size? (formal)', 'This one’s too small. Do you have a bigger size?'],
    ['I’m just looking.', 'Can I help you? – Thanks, I’m just looking.'],
    ['It really suits you! (to a friend)', 'A new dress? It really suits you!'],

    ['Look after number one.', 'He only thinks of himself. Look after number one, as they say.', 'Literally: ‘Your own shirt is closer to your body.’'],

    ['outfit, get-up', 'Cool outfit!'],
    ['rags, togs', 'New togs again?'],
  ],
  grammar: {
    title: 'Comparing: bigger, better, the best',
    body: [
      'Where English adds ‘-er’, Ukrainian swaps the ending for *-ший* or *-іший*: *деше́вий – деше́вший*, *нови́й – нові́ший*, *те́плий – теплі́ший*.',
      'The most common ones have to be learnt, just like ‘good’ and ‘better’: *вели́кий – бі́льший*, *мале́нький – ме́нший*, *до́брий – кра́щий*, *пога́ний – гі́рший*.',
      '‘Than’ is *ніж* or *за*. *За* takes the accusative: *Він ви́щий за ме́не.* – *Він ви́щий, ніж я.* Both mean ‘He’s taller than me.’',
      'For ‘the most’ or ‘-est’, put *най-* in front: *найкра́щий, найбі́льший, найнові́ший*.',
      'Adverbs end in *-ше* or *-че*: *бі́льше, ме́нше, кра́ще, гі́рше, деше́вше, доро́жче*.',
      'For ‘too’, put *за-* in front: *вели́кий – завели́кий*, *дороги́й – задороги́й*.',
    ],
    tables: [{ title: 'The most common ones', rows: [['bigger', 'бі́льший'], ['smaller', 'ме́нший'], ['better', 'кра́щий'], ['worse', 'гі́рший'], ['taller, higher', 'ви́щий'], ['more expensive', 'доро́жчий'], ['older', 'ста́рший'], ['younger', 'моло́дший']] }],
  },
  gaps: [
    'This jacket is cheaper than that one.',
    'My brother is taller than me.',
    'The weather is better today than yesterday.',
    'Do you have a bigger size? This one’s too small.',
    'This is the best borscht in town!',
    'My sister is younger than me: she’s ten.',
    'He’s taller than me.',
    'Meat is more expensive than fish.',
    'Please speak more slowly.',
    'I wear a black jacket.',
  ],
  hints: { 7: 'than' },
  conversation: [
    'Good afternoon! Can I help you?',
    'Say you’re looking for a jacket.',
    'Here’s a black one, it’s very warm.',
    'Ask if you can try it on.',
    'Yes, of course. How is it?',
    'Say it’s too small and ask for a bigger one. (formal)',
    'Here’s a bigger one. It really suits you!',
    'Ask if there’s a cheaper one.',
    'There’s a navy one, it costs a thousand.',
    'Ask if you can pay by card.',
  ],
}
