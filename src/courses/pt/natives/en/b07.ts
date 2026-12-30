import type { BlockPack } from '../../../../content/native.ts'

export const b07: BlockPack = {
  title: 'Travel and transport',
  items: [
    ['train', 'The train arrived on time.'],
    ['ticket', 'I bought two tickets.'],
    ['catch', 'We caught the seven o’clock train.'],
    ['far, a long way', 'The station is a long way from here.'],
    ['fast, quick', 'This train is faster.'],

    ['journey, trip', 'The journey was tiring.'],
    ['suitcase; handbag', 'My suitcase hasn’t arrived!'],
    ['return, come back', 'When did you get back?', '*Voltar a* + infinitive means to do something again: *voltei a ligar* – ‘I rang again’.'],
    ['heavy', 'This suitcase is very heavy.'],
    ['there', 'I was there in the summer.'],

    ['bus', 'The bus is late.'],
    ['stop (for buses)', 'I’m getting off at the next stop.'],
    ['lose; miss (a bus, a train)', 'I missed the bus!', 'Missing a person is quite different: *ter saudades*.'],
    ['direct', 'Is there a direct train?'],
    ['quickly, in a hurry', 'Hurry up, it’s late!'],

    ['plane', 'The plane leaves at six.'],
    ['travel', 'I like travelling alone.'],
    ['rent, hire', 'I hired a car for three days.'],
    ['drive', 'You drive very fast.'],
    ['motorway toll', 'The toll was expensive.'],

    ['Have a good trip!', 'Have you got your ticket? Have a good trip, then!'],
    ['A return, please.', 'A ticket to Porto. A return, please.', 'Literally ‘going and coming back’. A single is *só ida*.'],
    ['What time does it leave?', 'The next train, what time does it leave?'],
    ['Is this seat taken?', 'Excuse me, is this seat taken?'],

    ['If you don’t ask, you don’t get.', 'Don’t know the way? Ask someone! If you don’t ask, you don’t get.', 'Literally: ‘If you’ve got a mouth, you’ll get to Rome.’ By asking, you’ll find your way anywhere.'],

    ['old banger', 'My old banger broke down on the motorway.'],
    ['mess up, slip up', 'I messed up: I bought a ticket for yesterday.', 'Literally ‘to take in water’, like a leaky boat.'],
  ],
  grammar: {
    title: 'The completed past: ser, ir, estar, ter',
    body: [
      '*Ser* and *ir* are identical in this tense: *fui* is both ‘I was’ and ‘I went’. The context tells you which.',
      '*Fui ao Porto* – ‘I went to Porto’. *A viagem foi boa* – ‘The journey was good’.',
      '*Estive* is ‘I was’ in the sense of being or spending time somewhere: *Estive em Lisboa dois dias.* It’s also how you say ‘I’ve been to’.',
      '*Tive* – ‘I had’: *Tive um problema.* And *tive de* – ‘I had to’: *Tive de apanhar um táxi.*',
      'Don’t mix up *esteve* (he was) and *estive* (I was), or *teve* (he had) and *tive* (I had).',
    ],
  },
  gaps: [
    'I went to Porto by train.',
    'The journey was very long.',
    'Have you ever been to Lisbon?',
    'We had to wait an hour.',
    'They went by plane.',
    'I had a problem with my suitcase.',
    'Rui was at home all day yesterday.',
    'Did you go to the station?',
    'We were there in the summer.',
    'Ana had to get a taxi.',
    'We were the last to arrive.',
    'You were all lucky!',
  ],
  conversation: [
    'Good afternoon! Where would you like to go?',
    'Ask for a ticket to Porto.',
    'Just a single?',
    'Say you want a return, and ask if there’s a direct train.',
    'There is, but it’s just left. You were unlucky.',
    'Explain that you missed the bus and had to walk.',
    'The next one isn’t direct, but it’s fast.',
    'Ask what time it leaves.',
    'At ten past four. Have you been to Porto before?',
    'Say you have, you were there in the summer.',
  ],
}
