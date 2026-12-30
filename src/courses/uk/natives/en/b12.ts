import type { BlockPack } from '../../../../content/native.ts'

export const b12: BlockPack = {
  title: 'Travel',
  items: [
    ['journey, trip', 'It was a long journey.', 'It ends in a consonant, but it’s feminine.'],
    ['ticket', 'One ticket to Lviv, please.'],
    ['train', 'The train is in five minutes.'],
    ['plane', 'The plane is already in the sky.'],
    ['suitcase', 'My suitcase is very heavy.'],

    ['passport', 'Where’s my passport?'],
    ['border', 'We waited a long time at the border.'],
    ['country', 'Portugal is a beautiful country.'],
    ['hotel', 'Our hotel is by the sea.'],
    ['road, way', 'What a terrible road!'],

    ['mountain', 'In summer we go to the mountains.'],
    ['month', 'I was there for a month.', 'It also means ‘moon’.'],
    ['year', 'We’ve been living here for a year.', 'You count *оди́н рік, два ро́ки, п’ять ро́ків*.'],
    ['go by transport (now)', 'I’m going home.', 'It’s for cars, buses and trains. If you’re walking home, it’s *Я йду додо́му.*'],
    ['go by transport (regularly)', 'I travel to work every day.'],

    ['go on foot (regularly), walk', 'The children go to school.'],
    ['fly', 'Tomorrow we’re flying to Lisbon.'],
    ['come back', 'When are you coming back?'],
    ['where to', 'Where are you going?', 'English uses ‘where’ for both: *де* is where something is, *куди́* is where it’s going.'],
    ['home (going there)', 'It’s time for me to go home.', '‘At home’ is a different word, *вдо́ма*.'],

    ['Have a good journey!', 'Are you off already? Have a good journey!'],
    ['When’s the next train?', 'Excuse me, when’s the next train to Kyiv?'],
    ['A return, please.', 'A single? – A return, please.', 'Literally: ‘There and back’.'],
    ['Is this seat free?', 'Excuse me, is this seat free? – Yes, have a seat.'],

    ['Slow and steady wins the race.', 'Don’t rush! Slow and steady wins the race.', 'Literally: ‘The slower you go, the further you’ll get.’'],

    ['Get yourself over here!', 'Where are you? Get yourself over here!', 'Literally: ‘Blow over here!’'],
    ['the back of beyond', 'He lives in the back of beyond.', 'People who come from there may take offence.'],
  ],
  grammar: {
    title: 'Going: on foot or by transport, once or regularly',
    body: [
      'English has one verb, ‘go’, where Ukrainian makes you choose. On foot it’s *іти́*; by car, bus or train it’s *ї́хати*.',
      'Each has a partner. *Іти́* and *ї́хати* are one journey, now, like ‘I’m going’: *Я йду додо́му.* *Ходи́ти* and *ї́здити* are a habit, like ‘I go’, or a trip there and back: *Я ходжу́ на робо́ту.*',
      'Where you’re going answers *куди́*. After *у* or *на* it takes the accusative: *Я йду в шко́лу.* If you’re already there, it’s the locative: *Я в шко́лі.* The preposition is the same, the ending does the work of ‘to’ and ‘at’.',
      'You can also use *до* and the genitive: *до шко́ли*, *до Ки́єва*.',
      '‘By’ train or bus has no word of its own, you just use the instrumental: *ї́хати по́їздом, авто́бусом, маши́ною*.',
      '*Ї́хати: ї́ду, ї́деш. Ї́здити: ї́зджу, ї́здиш. Ходи́ти: ходжу́, хо́диш.*',
    ],
  },
  gaps: [
    'I’m travelling on the bus right now.',
    'We go to the seaside every summer.',
    'She walks to the park every day.',
    'Where are you walking to now?',
    'The children are walking to school.',
    'The children are already at school.',
    'I’m going by train.',
    'We’re going to Kyiv.',
    'Yesterday we went to the mountains by car.',
    'I go to work on foot.',
  ],
  conversation: [
    'Good morning! Where are you going?',
    'Ask for a ticket to Lviv, please.',
    'A single?',
    'Say you want a return.',
    'When are you coming back?',
    'Say you’re coming back in a week.',
    'All right. Your train is at eight.',
    'Ask if you can walk to the station.',
    'Yes, it’s close. Have a good journey!',
    'Say thank you.',
  ],
}
