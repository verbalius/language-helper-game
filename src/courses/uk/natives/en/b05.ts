import type { BlockPack } from '../../../../content/native.ts'

export const b05: BlockPack = {
  title: 'In town',
  items: [
    ['city, town', 'Lviv is a very beautiful city.', 'Ukrainian uses one word for both.'],
    ['street', 'I live in this street.'],
    ['square', 'The café is on the square.'],
    ['centre', 'We’re in the centre now.'],
    ['station', 'Where’s the station?'],

    ['(bus) stop', 'The stop is over there, by the shop.'],
    ['bus', 'The bus is already here.'],
    ['car', 'Is your car in the street?'],
    ['chemist’s', 'The chemist’s is on the right.'],
    ['school', 'The children are at school now.'],

    ['on the left', 'The bank is on the left.', 'It also means ‘to the left’: *Іді́ть ліво́руч* is ‘Go left’.'],
    ['on the right', 'Then right.'],
    ['straight on', 'Go straight on.'],
    ['far', 'Is it far?'],
    ['near, close', 'No, it’s really close.'],

    ['there', 'There’s a café there.'],
    ['in', 'She lives in Lviv.', '*У* and *в* are the same word. You choose whichever is easier to say between the sounds around it.'],
    ['on, at', 'The coffee is on the table.'],
    ['go (on foot), walk', 'Where are you going?'],
    ['wait', 'I’m waiting at the stop.', '‘For’ is often left out: *Я чека́ю авто́бус* is ‘I’m waiting for the bus’.'],

    ['How do I get to the station?', 'Excuse me, how do I get to the station?', 'It asks for the way on foot.'],
    ['Excuse me, where’s the chemist’s? (formal)', 'Excuse me, where’s the chemist’s? – Just there.', '*Ви́бачте* is both ‘excuse me’ and ‘sorry’.'],
    ['I’m lost.', 'Please help me! I’m lost.', 'That’s a man speaking. A woman says *Я заблука́ла*.'],
    ['Five minutes on foot.', 'Is it far? – No, five minutes on foot.'],

    ['Better to ask the way than go astray.', 'Don’t know where it is? Ask! Better to ask the way than go astray.', 'Literally: ‘Your tongue will take you to Kyiv.’ If you ask, you can find anything.'],

    ['wheels, motor (car)', 'Nice wheels!', 'Literally: ‘wheelbarrow’.'],
    ['Let’s go! We’re off!', 'Everyone here? Let’s go!'],
  ],
  grammar: {
    title: 'The locative: where something is',
    body: [
      'To say where something is, use *у (в)* for ‘in’ and *на* for ‘on’ or for open places. In English the noun stays as it is; in Ukrainian it goes into the locative case.',
      'The most common ending is *-і*: *шко́ла – у шко́лі*, *вокза́л – на вокза́лі*, *мі́сто – у мі́сті*.',
      'Before *-і*, some consonants change: *апте́ка – в апте́ці*, *по́друга – по́друзі*. *К* becomes *ц*, *г* becomes *з* and *х* becomes *с*.',
      'Many short masculine nouns take *-у*: *у саду́*, *у снігу́*.',
      'Some places take *на* where English often has ‘at’: *робо́та*, *вокза́л*, *по́шта* and *ри́нок*. *Я на робо́ті.* – ‘I’m at work.’',
      '*Іти́* is to go on foot: *я йду, ти йдеш, він іде́*.',
    ],
  },
  gaps: [
    'The children are at school.',
    'He’s waiting at the stop.',
    'We’re in the chemist’s.',
    'She lives in the city.',
    'I’m at the station.',
    'The café is on the square.',
    'Where are you going?',
    'I’m going to the market.',
    'We’re waiting for the bus.',
    'I live in this street.',
  ],
  conversation: [
    'Say excuse me and ask where the chemist’s is. (formal)',
    'The chemist’s? Go straight on, then left.',
    'Ask if it’s far.',
    'No, five minutes on foot.',
    'Check: straight on, and then left?',
    'Yes. The chemist’s is on the square.',
    'Ask if there’s a bus stop there.',
    'Yes, the bus is there.',
    'Say thank you.',
  ],
}
