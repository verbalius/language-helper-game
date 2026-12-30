import type { BlockPack } from '../../../../content/native.ts'

export const b20: BlockPack = {
  title: 'Advice',
  items: [
    ['piece of advice', 'Thanks for the advice!', 'Unlike ‘advice’, it can be counted: *одна́ пора́да, дві пора́ди*.'],
    ['problem', 'I have a big problem.'],
    ['decision; solution', 'It’s the right decision.'],
    ['mistake', 'It’s my mistake.'],
    ['opportunity, possibility', 'It’s a good opportunity!', 'Words in *-ість* are feminine and often match English ones in ‘-ity’ or ‘-ness’.'],

    ['truth', 'Tell me the truth.'],
    ['advise', 'What do you advise me to do?'],
    ['decide; solve', 'I haven’t decided yet.'],
    ['try, make an effort', 'I’m trying to understand.', 'To try food, or to try something once, is *спро́бувати*.'],
    ['change', 'I want to change jobs.'],

    ['ask', 'Don’t be afraid to ask.', 'It’s for questions. To ask for something is *проси́ти*.'],
    ['be afraid', 'I’m afraid of dogs.', 'It takes the genitive.'],
    ['if (imagined)', 'If I knew, I’d tell you.'],
    ['if (really possible)', 'If it rains, we’ll stay at home.'],
    ['better; had better', 'You’d better ring him.'],

    ['maybe, perhaps', 'Maybe you’re right.'],
    ['really', 'Do you really think so?'],
    ['important', 'It’s a very important question.'],
    ['right, correct', 'That’s the right answer.'],
    ['easy; light', 'That’s an easy question.', 'Here the *г* is pronounced almost like *х*.'],

    ['If I were you, I’d go. (to a friend)', 'What are you waiting for? If I were you, I’d go.', 'Literally: ‘In your place, I’d go.’ That’s a man speaking. A woman says *я б пішла́*.'],
    ['You’re right. (to a friend)', 'Yes, you’re right, it’s a mistake.'],
    ['What should I do?', 'I’ve lost my passport. What should I do?'],
    ['Can you recommend something? (to a friend)', 'I don’t know what to buy. Can you recommend something?'],

    ['You learn from your mistakes.', 'It’s not the end of the world! You learn from your mistakes.'],

    ['slip-up, mess-up', 'Sorry, that was my slip-up.', 'It’s also slang for a joint. The context helps.'],
    ['no worries, no problem', 'Will you help me? – No worries!'],
  ],
  grammar: {
    title: 'If it rains, if I were you',
    body: [
      'For something possible, use *якщо́* with the present or the future: *Якщо́ бу́де час, я прийду́.* – ‘If there’s time, I’ll come.’ Unlike in English, the future is fine after this ‘if’.',
      'For something imagined, there’s a different ‘if’: *якби́* and the past, with *б* or *би* in the other half, where English has ‘would’: *Якби́ я мав час, я б прийшо́в.* – ‘If I had time, I’d come.’',
      'The verb is always in the past, so it changes with the gender: *я б хоті́в, я б хоті́ла*.',
      'Use *б* after a vowel and *би* after a consonant: *я б пішо́в, він би пішо́в*.',
      'It’s also the polite way to ask for something, like ‘I’d like’: *Я хоті́ла б ка́ву.*',
      'To give advice, say *На твоє́му мі́сці я б…* or *Кра́ще* with the basic form or the imperative: *Кра́ще запита́ти. Кра́ще запита́й.*',
    ],
  },
  gaps: [
    'I’d like a tea, please. (Ana)',
    'If it rains, we’ll stay at home.',
    'If I were rich, I’d buy a house.',
    'If I were you, I’d go to the doctor.',
    'He would help, but he can’t.',
    'If she knew, she’d say.',
    'If you want, I’ll help.',
    'You’d better ask him.',
    'If we had time, we’d go to the seaside by car.',
    'You’re right.',
  ],
  hints: { 2: 'if (really possible)', 3: 'if (imagined)', 8: 'better' },
  conversation: [
    'I have a problem. Can you give me some advice?',
    'Ask what’s happened.',
    'I’ve been offered a job in another city.',
    'Ask if she wants to change jobs. (to a friend)',
    'I do, but I’m scared.',
    'Say that if you were her, you’d say yes. (to a friend)',
    'Really? And what if it’s a mistake?',
    'Say that you learn from your mistakes.',
    'You’re probably right. Thank you!',
    'Tell her not to worry. (to a friend)',
  ],
}
