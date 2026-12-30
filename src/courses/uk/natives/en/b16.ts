import type { BlockPack } from '../../../../content/native.ts'

export const b16: BlockPack = {
  title: 'Plans',
  items: [
    ['tomorrow', 'Tomorrow I’ll be at home.'],
    ['soon', 'It’ll soon be summer!'],
    ['after', 'After work I’m going to the gym.', 'It takes the genitive.'],
    ['before; in front of', 'Wash your hands before lunch.', 'It takes the instrumental.'],
    ['in (a time from now); because of', 'I’ll come in an hour.', '‘In an hour’, meaning an hour from now, is always *че́рез*, never *у*.'],

    ['plan', 'What are your plans for tomorrow?'],
    ['dream (a wish)', 'It’s my dream!', 'It’s something you hope for. A dream you have in your sleep is *сон*.'],
    ['holiday (from work)', 'I’m on holiday in August.', 'School holidays are *кані́кули*, and a festive day is *свя́то*.'],
    ['summer', 'It was a hot summer.'],
    ['winter', 'Winter in Ukraine is cold.'],

    ['spring', 'It’s very beautiful here in spring.', '‘In spring’ is one word: *навесні́*.'],
    ['autumn', 'Autumn is my favourite season.', 'It’s feminine. ‘In autumn’ is *восени́*.'],
    ['plan (verb)', 'What are you planning to do?'],
    ['meet (up)', 'Where shall we meet?'],
    ['go, leave (on foot)', 'I’ll go with you.'],

    ['go, leave (by transport)', 'In summer we’ll go to the Carpathians.'],
    ['say, tell', 'I’ll tell you tomorrow.'],
    ['make it in time, have time', 'We won’t make it!'],
    ['probably', 'It’ll probably rain.'],
    ['definitely', 'I’ll definitely come.'],

    ['See you tomorrow!', 'I have to go. See you tomorrow!'],
    ['It’s a deal!', 'At six by the café? – It’s a deal!'],
    ['Are you free tomorrow? (to a male friend)', 'Are you free tomorrow? Let’s go to the cinema!', 'To a woman, say *Ти за́втра ві́льна?*'],
    ['Unfortunately, I can’t.', 'Thank you, but unfortunately I can’t.'],

    ['Don’t count your chickens before they’re hatched.', 'We haven’t won yet. Don’t count your chickens before they’re hatched.', 'Literally: ‘Don’t say ‘hop’ until you’ve jumped over.’'],

    ['fix a time, shake on it', 'That’s fixed, then: tomorrow at seven!'],
    ['bail, flake out', 'He’s bailed again.', 'It’s for someone who makes plans and then doesn’t turn up.'],
  ],
  grammar: {
    title: 'The future',
    body: [
      'There are two futures, one for each verb of the pair.',
      'For something that will go on for a while or be repeated, use *бу́ду* and the basic form, much like ‘I’ll be reading’: *Я бу́ду чита́ти.* There’s also a short form, *чита́тиму*, which means the same.',
      'For a single, finished action, the second verb is enough on its own: *Я прочита́ю.* – ‘I’ll read it (to the end).’ The endings are those of the present, but it’s about the future.',
      '*Бу́ти: бу́ду, бу́деш, бу́де, бу́демо, бу́дете, бу́дуть.*',
      'English puts ‘will’ in front of any verb. Don’t do that here: *бу́ду* never goes with a verb of the second kind.',
      '*Сказа́ти: скажу́, ска́жеш. Піти́: піду́, пі́деш. Пої́хати: пої́ду, пої́деш.*',
    ],
  },
  gaps: [
    'Tomorrow I’ll be working.',
    'What are you going to do?',
    'It’ll probably rain tomorrow.',
    'We’re going to the cinema tonight.',
    'I’ll tell you tomorrow.',
    'In summer they’ll go to the mountains by car.',
    'When shall we meet?',
    'I’ll do it in an hour, I promise.',
    'Will you buy some bread? – Yes, on the way.',
    'Will you come to our place for dinner?',
  ],
  conversation: [
    'Hi! What are your plans for tomorrow?',
    'You’re Ana. Say you’ll be working, but you’re free in the evening.',
    'Great! Shall we go to the cinema?',
    'Say yes and ask what time.',
    'At seven. Where shall we meet?',
    'Suggest meeting by the station.',
    'OK. And after the film?',
    'Say that then you’ll go for dinner together.',
    'Cool! Don’t be late!',
    'Say it’s a deal, see you tomorrow.',
  ],
}
