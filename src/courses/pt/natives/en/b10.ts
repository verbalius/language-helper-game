import type { BlockPack } from '../../../../content/native.ts'

export const b10: BlockPack = {
  title: 'Weather and the sea',
  items: [
    ['rain', 'I don’t like walking in the rain.'],
    ['wind', 'It’s very windy today.'],
    ['get up', 'I get up at seven.'],
    ['freezing, ice-cold', 'The water is freezing!', '*Um gelado* is an ice cream.'],
    ['away, off (as in ‘go away’)', 'I’m off, it’s late.', 'Mostly used in *ir-se embora* – ‘leave’, ‘go away’.'],

    ['wave', 'The waves are big today.'],
    ['sand', 'I’ve got sand in my shoes.'],
    ['swim', 'Can you swim?'],
    ['deep', 'The sea is deep here.'],
    ['sit down', 'We sat down on the sand.', 'The *-s* drops before *-nos*: *sentamos + nos = sentamo-nos*.'],

    ['towel', 'I left my towel in the car.', 'A tablecloth is also *uma toalha*.'],
    ['get wet', 'I got soaked.'],
    ['wet', 'Your hair is wet.'],
    ['fog', 'There’s always fog in the morning.'],
    ['now and then', 'Now and then it rains in summer.'],

    ['tide', 'The tide is out.', '*Maré alta* is high tide, *maré baixa* is low tide.'],
    ['get dressed', 'I get dressed in five minutes.'],
    ['go to bed, lie down', 'What time do you go to bed?'],
    ['calm', 'The sea is calm.'],
    ['more and more', 'It’s getting hotter and hotter.', 'It goes before the word: *cada vez mais caro* – ‘more and more expensive’.'],

    ['It’s bitterly cold!', 'Close the window, it’s bitterly cold!', 'Literally ‘a cold that splits things’.'],
    ['It’s going to rain.', 'Take your umbrella, it’s going to rain.'],
    ['I’m going for a dip.', 'It’s hot, I’m going for a dip.', 'Literally ‘give a dive’.'],
    ['What strange weather!', 'Sun and rain at the same time. What strange weather!', '*Tempo* is both ‘weather’ and ‘time’, as the example shows.'],

    ['After the storm comes the calm.', 'Don’t worry, it’ll pass. After the storm comes the calm.'],

    ['It’s all good!', 'Sun, beach, a beer… It’s all good!', 'Short for *está-se bem*. Only in speech and chats.'],
    ['drizzle', 'It’s drizzling again.'],
  ],
  grammar: {
    title: 'Reflexive verbs',
    body: [
      'Many everyday actions need a little word like ‘myself’ or ‘yourself’, where English has nothing. It changes with the person: *levanto-me, levantas-te, levanta-se, levantamo-nos, levantam-se*.',
      'In an ordinary sentence it comes after the verb, with a hyphen: *Levanto-me cedo.*',
      'It jumps in front after a negative, a question word, and *já, ainda, também, sempre, que*: *Não me levanto cedo. A que horas te levantas?*',
      'The *nós* form loses its *-s*: *sentamo-nos*, not ‘sentamos-nos’.',
      'Don’t expect ‘-self’ to match every time: *chamo-me Ana* is simply ‘my name’s Ana’, and ‘laugh’ can be *rir* or *rir-se*.',
    ],
  },
  gaps: [
    'I get up at seven.',
    'You go to bed late.',
    'Rui gets dressed in five minutes.',
    'We sit down on the sand.',
    'They feel good here.',
    'I don’t get up early on Sundays.',
    'What time do you go to bed?',
    'I got soaked yesterday.',
    'I feel tired today.',
    'Do you all get up early?',
    'She hurt herself too.',
    'We’re leaving now.',
  ],
  conversation: [
    'Good morning! You got up early today!',
    'Say you always get up early.',
    'Shall we go to the beach? But look at the fog…',
    'Ask if it’s going to rain.',
    'No, the fog will lift in the afternoon. What’s the sea like?',
    'Say it’s calm, but the water is freezing.',
    'I’m going for a dip anyway! What about you?',
    'Say you’re going to sit on the sand.',
    'Then will you look after my towel?',
    'Say of course you will, and that it’s all good.',
  ],
}
