import type { BlockPack } from '../../../../content/native.ts'

export const b03: BlockPack = {
  title: 'Family and home',
  items: [
    ['mum', 'My mum is at home.'],
    ['dad', 'Dad’s still at work.', 'It ends in *-о*, but it’s masculine: *мій та́то*.'],
    ['brother', 'My brother lives in Lviv.'],
    ['sister', 'My sister is learning Portuguese.'],
    ['child', 'The child is already asleep.', 'It’s always feminine, even for a boy. The plural is *ді́ти*.'],

    ['son', 'Our son is already big.'],
    ['daughter', 'My daughter likes milk.'],
    ['grandma', 'Grandma lives in a village.'],
    ['grandad', 'Grandad knows everything.'],
    ['family', 'We have a big family.'],

    ['man, husband', 'My husband is a chef.'],
    ['wife', 'His wife is from Odesa.'],
    ['house, home', 'Our house is old.'],
    ['flat', 'The flat is small, but lovely.'],
    ['room', 'This is my room.'],

    ['there is, there are', 'I have a brother.', '‘I have’ is literally ‘by me there is’: *у ме́не є*.'],
    ['big', 'What a big cat!'],
    ['small, little', 'My brother is still little.'],
    ['love, like', 'I love my family.'],
    ['at home', 'Are you home already?'],

    ['I have two children.', 'We live here. I have two children.'],
    ['How old are you? (to a friend)', 'How old are you? – I’m twenty.', 'Literally: ‘How many years to you?’ To someone you call *ви*, say *Скі́льки вам ро́ків?*'],
    ['Come in, please! (formal)', 'Good afternoon! Come in, please!', 'To a friend, say *захо́дь*. In a Ukrainian home, you take your shoes off at the door.'],
    ['Make yourself at home. (formal)', 'Sit down, make yourself at home.'],

    ['There’s no place like home.', 'Here at last! There’s no place like home.', 'Literally: ‘It’s good everywhere, but best at home.’'],

    ['kid, little one', 'Where’s your little one? – At school.', 'A little girl is *мала́*.'],
    ['the old folks (parents)', 'My old folks are at home today.', 'Literally: ‘ancestors’. Don’t say it in front of the parents.'],
  ],
  grammar: {
    title: 'Saying ‘I have’ and forming plurals',
    body: [
      '‘I have’ is *у ме́не є*, literally ‘by me there is’. The thing you have stays in its dictionary form: *У ме́не є брат.*',
      'Where English adds ‘-s’, Ukrainian nearly always ends in *-и* or *-і*: *брат – брати́*, *ма́ма – ма́ми*, *бабу́ся – бабу́сі*. Neuter nouns take *-а*: *вікно́ – ві́кна*.',
      'A few plurals just have to be learnt, like ‘people’ and ‘children’ in English: *люди́на – лю́ди*, *дити́на – ді́ти*, *друг – дру́зі*.',
      'Sometimes *і* turns into *о*: *дім – доми́*, *кіт – коти́*. This is very common in Ukrainian.',
      'In the plural, one form does for all three genders: *мої́*, *твої́*, *га́рні*, *вели́кі*.',
    ],
    tables: [
      { title: 'To have', rows: [['I have', 'у ме́не є'], ['you have (to a friend)', 'у те́бе є'], ['he has', 'у ньо́го є'], ['she has', 'у не́ї є'], ['we have', 'у нас є'], ['you have (polite or plural)', 'у вас є'], ['they have', 'у них є']] },
      { title: 'Whose is it?', rows: [['our', 'наш, на́ша'], ['your (polite or plural)', 'ваш, ва́ша'], ['his', 'його́'], ['her', 'її́'], ['their', 'ї́хній']] },
    ],
  },
  gaps: [
    'I have a sister.',
    'Do you have children?',
    'She has a cat.',
    'Do you have a brother?',
    'My brothers live here.',
    'These are my children.',
    'These are good people.',
    'My friends are learning the language.',
    'This is our house.',
    'Are the houses there old? – Yes, they’re old.',
  ],
  hints: { 1: 'I', 9: 'our', 10: 'they' },
  conversation: [
    'Good afternoon! Come in, please!',
    'Say thank you.',
    'This is my family. Do you have children?',
    'Say yes: a son and a daughter.',
    'Wonderful! And where are they?',
    'Say they’re at home.',
    'And this is our flat. It’s small.',
    'Say that the flat is very beautiful, though.',
    'Thank you! Tea or coffee?',
    'Ask for tea, please.',
  ],
}
