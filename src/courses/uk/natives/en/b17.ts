import type { BlockPack } from '../../../../content/native.ts'

export const b17: BlockPack = {
  title: 'At a friend’s house',
  items: [
    ['sit down', 'Sit down, please.', 'It’s the movement. ‘To be sitting’ is *сиді́ти*.'],
    ['take', 'Have some more dumplings!'],
    ['take (once)', 'I’ll have a coffee.', 'It’s also how you order: *Я візьму́…* is ‘I’ll have…’.'],
    ['give', 'Pass me the salt, please.'],
    ['give (regularly)', 'He always gives good advice.'],

    ['put', 'Don’t put your phone on the table.'],
    ['bring', 'Bring another glass.'],
    ['show', 'Show me the photos!'],
    ['try, taste', 'Try it, it’s delicious!'],
    ['stay', 'Stay for dinner!'],

    ['plate', 'The plates are on the table.'],
    ['cup', 'A cup of coffee, and then to work!'],
    ['towel', 'The towel is in the bathroom.', 'Embroidered *рушники́* are a symbol of Ukraine: on special occasions, bread is served on them.'],
    ['fork', 'I need a fork.'],
    ['dog', 'Don’t be afraid, the dog’s friendly.', 'It’s usually masculine, in spite of the *-а*. You’ll also hear *пес*.'],

    ['cat', 'Our cat likes fish.', 'A female cat is *кі́шка*.'],
    ['host, owner', 'The host is bringing in the borscht.', 'A woman is *господи́ня*.'],
    ['careful, carefully', 'Careful, it’s hot!'],
    ['enough; quite', 'Thank you, that’s enough for me.'],
    ['(in order) to, so that', 'I came to help.', 'English often makes do with just ‘to’. In Ukrainian, *щоб* gives the purpose.'],

    ['Help yourself! (formal)', 'It’s all on the table. Help yourself!', 'You also say it to several people. To one friend, it’s *Пригоща́йся!*'],
    ['Do you want a hand? (to a friend)', 'What a lot of dishes! Do you want a hand?'],
    ['Thank you for dinner!', 'Thank you for dinner, it was all delicious!'],
    ['Don’t worry! (to a friend)', 'Don’t worry, everything will be fine.'],

    ['A guest is a blessing.', 'Come in, come in! A guest is a blessing.', 'Literally: ‘A guest in the house is God in the house.’'],

    ['Don’t sweat it!', 'Don’t sweat it, I’ll wash up.'],
    ['Sod off!', 'Sod off and leave me alone!', 'It’s aggressive. Good to understand, not to use.'],
  ],
  grammar: {
    title: 'The imperative: asking and suggesting',
    body: [
      'In English you just say ‘read!’ or ‘take!’. In Ukrainian there are two endings when you talk to a friend. After a vowel, *-й*: *чита́й, дава́й*. After a consonant, nearly always *-и*: *скажи́, бери́*.',
      'For several people, or to be polite, the ending is *-йте* or *-іть*: *чита́йте, скажі́ть*.',
      'A few have no vowel at the end: *будь – бу́дьте, сядь – ся́дьте*.',
      '‘Let’s’ is the ending *-мо*: *ході́мо, спро́буймо*. Or use *дава́й*: *Дава́й чита́ти!*',
      'For ‘don’t’, use *не* with the first verb of the pair: *Не роби́ цього́!*',
      'To make it gentler, add *будь ла́ска*. English likes ‘could you…?’; in Ukrainian, an imperative with ‘please’ is perfectly polite.',
    ],
  },
  gaps: [
    'Please speak more slowly.',
    'Pass me the salt, brother. (to a friend)',
    'Have some more borscht!',
    'Please sit down, Mrs Oksana! (formal)',
    'Don’t worry, everything’s fine!',
    'Tell me the truth.',
    'Show me the photos!',
    'Don’t drink that, it’s cold.',
    'Be careful!',
    'Let’s go for a walk!',
  ],
  conversation: [
    'Come in! Sit down, help yourself!',
    'Say thank you and that it’s all delicious.',
    'Have some more dumplings!',
    'Say no: that’s enough for you, thank you.',
    'Oh, all right. Goodness, what a lot of dishes…',
    'Offer to help. (to a friend)',
    'No, no, stay where you are! Do you want to see our photos?',
    'Say yes and ask to see them. (to a friend)',
    'Here we are in the Carpathians.',
    'It’s time to leave. Say thank you for dinner.',
  ],
}
