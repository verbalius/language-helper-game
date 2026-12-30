import type { BlockPack } from '../../../../content/native.ts'

export const b23: BlockPack = {
  title: 'Feelings',
  items: [
    ['love', 'Love changes people.', 'It’s feminine. Romantic love is also called *коха́ння*.'],
    ['joy', 'What a joy to see you!'],
    ['fear', 'Fear is normal.'],
    ['sadness', 'There was sadness in his eyes.'],
    ['soul', 'He sings from the heart.', 'Where English talks about the heart, Ukrainian often has the soul.'],

    ['hope', 'Hope dies last.'],
    ['feeling', 'It’s a lovely feeling.'],
    ['mood', 'I’m in a good mood today.', 'You don’t say you’re ‘in’ a mood, you ‘have’ it: *у ме́не до́брий на́стрій*.'],
    ['relationship', 'They have a good relationship.', 'It’s used in the plural.'],
    ['love (a partner)', 'I love you.', 'Only for romantic love. To parents, children and friends, say *люблю́*.'],

    ['miss; be sad', 'I miss you.', 'It takes *за* and the instrumental: *сумува́ти за ма́мою*.'],
    ['be glad', 'The children are happy about the snow.'],
    ['cry', 'Why are you crying?'],
    ['laugh', 'We laughed for a long time.'],
    ['be angry', 'Don’t be angry with me!'],

    ['hope (verb)', 'I hope everything will be fine.'],
    ['dream', 'She dreams of the sea.', 'It’s about wishes, not about what you see in your sleep.'],
    ['feel, sense', 'I feel that something’s wrong.'],
    ['happy', 'I’m very happy.'],
    ['in love', 'He’s in love with her.', 'It’s an adjective, so a woman is *зако́хана*.'],

    ['I miss you so much! (to a friend)', 'When are you coming? I miss you so much!'],
    ['I’m happy for you! (to a friend)', 'A new job? I’m happy for you!', 'That’s a man speaking. A woman says *Я ра́да за те́бе!*'],
    ['I’m so sorry.', 'My cat has died. – I’m so sorry.', 'It’s sympathy. To apologise, say *ви́бач* or *ви́бачте*.'],
    ['Hang in there! (to a friend)', 'I know it’s hard for you. Hang in there!'],

    ['The heart wants what it wants.', 'Why does she love him? – The heart wants what it wants.', 'Literally: ‘You can’t give orders to the heart.’'],

    ['crush', 'That’s my crush from school.', 'It comes from the English word.'],
    ['It drives me mad!', 'No internet again. It drives me mad!'],
  ],
  grammar: {
    title: 'I want you to come',
    body: [
      'English says ‘I want you to come’. Ukrainian says ‘I want that you came’, with *щоб* and the verb in the past: *Я хо́чу, щоб ти прийшо́в.*',
      'Only the form is past. The meaning is present or future, a bit like ‘It’s time you came’.',
      'The verb agrees with whoever is going to do it: *щоб вона́ прийшла́, щоб вони́ прийшли́*.',
      'If it’s the same person, use the basic form, as with ‘to’ in English: *Я прийшо́в, щоб допомогти́.* – ‘I came to help.’',
      'Use *щоб* after *хоті́ти, проси́ти, сказа́ти* (when you’re telling someone to do something) and *тре́ба*.',
      'After *сподіва́тися* and *ду́мати*, use *що*: *Сподіва́юся, що ти при́йдеш.* – ‘I hope that you’ll come.’',
    ],
  },
  gaps: [
    'I want you to be happy.',
    'Mum wants me to come back home. (Oleh)',
    'He’s asking her to come.',
    'I rang to say ‘thank you’.',
    'I hope that you’ll come.',
    'Everyone needs to know the truth.',
    'Why are the children crying?',
    'They always laugh together.',
    'I miss my mum.',
    'What do you dream of?',
  ],
  hints: { 1: 'that (a wish)', 5: 'that (a statement)' },
  conversation: [
    'Hi… I’m in a bad mood.',
    'Ask what’s happened.',
    'I miss my family.',
    'Say you understand her and that you miss yours too. (to a friend)',
    'My mum wants me to come back.',
    'Ask what she herself wants. (to a friend)',
    'I want them to come here.',
    'Say you hope everything will be fine.',
    'Thank you. You’re a good friend.',
    'Tell her to hang in there. (to a friend)',
  ],
}
