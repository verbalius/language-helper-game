import type { BlockPack } from '../../../../content/native.ts'

export const b10: BlockPack = {
  title: 'Free time',
  items: [
    ['weather', 'The weather is lovely today.'],
    ['sun', 'The sun is shining.'],
    ['rain', 'It’s raining.', 'Literally: ‘Rain is going.’'],
    ['snow', 'There’s a lot of snow here in winter.'],
    ['sea', 'The sea is cold today.'],

    ['park', 'We went for a walk in the park.'],
    ['day off', 'I have a day off tomorrow.', 'The plural, *вихідні́*, is ‘weekend’.'],
    ['music', 'What music do you like?', 'Mind the stress: *музи́ка* is ‘musician’.'],
    ['song', 'This is my favourite song.'],
    ['book', 'The book is on the table.'],

    ['play', 'He plays the guitar.', 'A game takes *у*: *гра́ти у футбо́л*. An instrument takes *на*: *гра́ти на гіта́рі*.'],
    ['go for a walk', 'I like going for walks by the sea.'],
    ['listen to', 'We’re listening to music.', 'There’s no word for ‘to’: *слу́хати му́зику*.'],
    ['run', 'I run in the morning.'],
    ['swim', 'Can you swim?'],

    ['sit, be sitting', 'We’re sitting in a café.'],
    ['can, know how to', 'I can’t cook.', '*Вмі́ти* is a skill you’ve learnt. *Могти́* is being able to do something right now: *Я не мо́жу спа́ти.*'],
    ['it’s cold', 'It’s cold outside.'],
    ['it’s warm', 'It’s warm here.'],
    ['sometimes', 'Sometimes we play chess.'],

    ['What’s the weather like today?', 'What’s the weather like today? – It’s warm!'],
    ['What do you do in your free time? (to a friend)', 'What do you do in your free time? – I read.'],
    ['Let’s go for a walk!', 'The sun’s shining! Let’s go for a walk!', 'In everyday speech you’ll also hear *Пішли́!*'],
    ['I like this song.', 'I like this song. Who’s singing?', 'Literally: ‘This song is pleasing to me.’ For something new to you, it’s more natural than *люби́ти*.'],

    ['There’s no such thing as bad weather, only the wrong clothes.', 'Rain? Never mind! There’s no such thing as bad weather, only the wrong clothes.', 'Literally: ‘There’s no bad weather, there are bad clothes.’'],

    ['bliss', 'Sea, sun… Bliss!'],
    ['chill', 'Today we’re just chilling.', 'It comes from the English word.'],
  ],
  grammar: {
    title: 'The present: verbs in -yty and -ity',
    body: [
      'You already know *люблю́, лю́биш*. This is the second group of verbs: the endings have *-и-* instead of *-є-*.',
      '*Роби́ти: роблю́, ро́биш, ро́бить, ро́бимо, ро́бите, ро́блять.*',
      'In the *я* form, the consonant often changes: *сиді́ти – сиджу́*, *ходи́ти – ходжу́*, *проси́ти – прошу́*.',
      'After *б, п, в, м*, an *л* appears: *люблю́, лю́блять; сплю, сплять*.',
      'The ‘it’ in ‘it’s cold’ has no equivalent, one word is enough: *Хо́лодно.* For the past, add *було́*: *Було́ хо́лодно.*',
      'With *подо́батися*, the thing you like is the subject, as in ‘it appeals to me’: *Мені́ подо́бається мо́ре*, but *Мені́ подо́баються пісні́*.',
    ],
  },
  gaps: [
    'What are you doing?',
    'I’m not doing anything.',
    'They’re sitting in the park.',
    'I’m sitting at home.',
    'Do you like music?',
    'The children are already asleep.',
    'We speak Ukrainian.',
    'It was cold yesterday.',
    'I like this city.',
    'He plays football.',
  ],
  conversation: [
    'Hi! What are you doing?',
    'Say you’re at home, reading.',
    'The weather’s so lovely! Let’s go for a walk!',
    'Ask if it isn’t cold outside.',
    'No, it’s warm, the sun’s shining. Where do you want to go?',
    'Say you want to go to the sea.',
    'Cool! Can you swim?',
    'Say yes, but the sea is cold.',
    'Never mind, we’ll just sit in a café.',
    'Agree.',
  ],
}
