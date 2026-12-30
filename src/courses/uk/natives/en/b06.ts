import type { BlockPack } from '../../../../content/native.ts'

export const b06: BlockPack = {
  title: 'Yesterday',
  items: [
    ['yesterday', 'Yesterday I was at home.'],
    ['today', 'Today is Sunday.'],
    ['morning', 'Good morning!', '‘In the morning’ is a single word: *вра́нці*.'],
    ['evening', 'Good evening!', '‘In the evening’ is *уве́чері*.'],
    ['night', 'It was a quiet night.', 'It ends in a consonant, but it’s feminine.'],

    ['day', 'It was a good day.'],
    ['week', 'We were there for a week.'],
    ['time', 'I don’t have time.', 'To ask what time it is, though, you use *годи́на*, ‘hour’.'],
    ['hour', 'What time is it?'],
    ['minute', 'One minute, please!'],

    ['be', 'Where were you?'],
    ['do, make', 'What did you do yesterday?'],
    ['see', 'I saw your brother.'],
    ['speak, talk', 'We talked for a long time.'],
    ['think', 'I was thinking about you.'],

    ['sleep', 'The child slept well.'],
    ['read', 'In the evening I was reading.'],
    ['watch, look', 'We watched a film.'],
    ['then, afterwards', 'Then we drank tea.'],
    ['already', 'I’ve already read this.'],

    ['What did you do yesterday? (to a male friend)', 'What did you do yesterday? – Nothing.', 'That’s to a man. To a woman, say *Що ти роби́ла?*'],
    ['Long time no see!', 'Oh, hi! Long time no see!'],
    ['What time is it?', 'What time is it? – Two o’clock.', 'You answer with ‘the second’, ‘the third’, ‘the fifth’: *дру́га*, *тре́тя*, *п’я́та*.'],
    ['Good night!', 'I’m going to bed. Good night!', 'As in English, only when someone is off to bed.'],

    ['Sleep on it.', 'Don’t think about it now. Sleep on it.', 'Literally: ‘The morning is wiser than the evening.’'],

    ['hang out, party', 'Yesterday we were hanging out in the centre.'],
    ['Brutal! That’s mad!', 'I slept for two hours. – Brutal!', 'Literally: ‘sheet metal’. It’s for awful things and, sometimes, amazing ones.'],
  ],
  grammar: {
    title: 'The past',
    body: [
      'The past is easy: take off *-ти* and add *-в*, *-ла*, *-ло* or *-ли*. *Чита́ти: чита́в, чита́ла, чита́ло, чита́ли.* It covers both ‘I read’ and ‘I was reading’.',
      'What matters is not the person but the gender and number: a man says *я чита́в*, a woman says *я чита́ла*. English has nothing like it.',
      'The plural has just one form: *ми чита́ли, ви чита́ли, вони́ чита́ли*. Use it with the polite *ви* too, even for one person.',
      '‘Am’ and ‘is’ are left out, but ‘was’ and ‘were’ are not: *Я був удо́ма.* – *Вона́ була́ тут.*',
      '*Іти́* is irregular, just like ‘go’ and ‘went’: *ішо́в, ішла́, ішло́, ішли́*.',
      'In verbs with *-ся*, the past ending goes before it: *диви́вся, диви́лася, диви́лися*.',
    ],
  },
  gaps: [
    'Ana was at home yesterday.',
    'My brother was at work.',
    'We were in the centre.',
    'Mum was drinking coffee.',
    'Dad slept all night.',
    'They watched a film.',
    'My sister talked about it.',
    'Grandad didn’t see me.',
    'Maria, what did you do?',
    'The milk was cold.',
  ],
  conversation: [
    'Oh, hi! Long time no see!',
    'Say hi and ask how things are.',
    'Good! Where were you yesterday?',
    'You’re Ana. Say you were at home yesterday.',
    'And what did you do?',
    'Say you read and then watched a film.',
    'Cool! I was at work.',
    'Ask him what time it is.',
    'It’s nine already! I’m going to bed.',
    'Wish him good night.',
  ],
}
