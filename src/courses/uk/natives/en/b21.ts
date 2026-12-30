import type { BlockPack } from '../../../../content/native.ts'

export const b21: BlockPack = {
  title: 'What I think',
  items: [
    ['opinion, thought', 'What’s your opinion?'],
    ['question, issue', 'I have a question.'],
    ['answer', 'I’m waiting for an answer.', 'It’s feminine.'],
    ['reason, cause', 'That’s no reason.'],
    ['example', 'Give me an example.', '‘For example’ is one word: *напри́клад*.'],

    ['sense, point', 'There’s some sense in that.'],
    ['thing', 'It’s a very useful thing.', 'It’s feminine. The plural, *ре́чі*, is also ‘belongings’.'],
    ['think, consider', 'I think it’s a mistake.', 'It’s for opinions, and sounds a little more weighty than *ду́мати*.'],
    ['agree', 'I agree with you.'],
    ['believe', 'I believe you.', 'It takes the dative: *ві́рити дру́гові*.'],

    ['seem', 'It seems to me that he’s right.'],
    ['explain', 'Can you explain it again?'],
    ['that (linking word)', 'I know that you’re here.', 'English often drops ‘that’. *Що* always stays, with a comma before it.'],
    ['because', 'I didn’t come because I was ill.', 'More formal: *тому́ що*.'],
    ['although', 'Although it was late, we went for a walk.'],

    ['so, that’s why', 'It’s raining, so I’m at home.'],
    ['however, but still', 'It’s expensive, but still, it’s good quality.'],
    ['of course', 'Of course I’ll help!'],
    ['even', 'Even children know that.'],
    ['different', 'We have different opinions.'],

    ['In my opinion, it’s a good idea.', 'What do you say? – In my opinion, it’s a good idea.'],
    ['I don’t agree.', 'Sorry, but I don’t agree.', 'That’s a man speaking. A woman says *Я не зго́дна*.'],
    ['It depends on the weather.', 'Will you come? – It depends on the weather.', '‘On’ is *від* here, with the genitive.'],
    ['What do you mean? (to a friend)', 'I don’t understand. What do you mean?'],

    ['There are as many opinions as people.', 'We don’t agree. There are as many opinions as people.', 'Literally: ‘As many people, so many thoughts.’'],

    ['Joking aside.', 'Joking aside, what do you think?', 'Literally: ‘Jokes to the side.’'],
    ['rubbish, nonsense', 'Don’t talk rubbish!'],
  ],
  grammar: {
    title: 'Linking sentences: that, because, so, although',
    body: [
      '*Що* links an opinion to the rest: *Я ду́маю, що це пра́вда.* In English you can say ‘I think it’s true’; in Ukrainian you can’t leave *що* out.',
      'The reason comes after *бо* or *тому́ що*: *Я вдо́ма, бо хво́рий.* – ‘I’m at home because I’m ill.’',
      'The result comes after *тому́*: *Я хво́рий, тому́ я вдо́ма.* – ‘I’m ill, so I’m at home.’',
      'For a contrast, use *але́*, *проте́* or *хоча́*: ‘but’, ‘however’ or ‘although’.',
      'For a question inside a sentence, ‘if’ or ‘whether’ is *чи*, never *якщо́*: *Я не зна́ю, чи він при́йде.* – ‘I don’t know if he’ll come.’',
      'When these words link two sentences, put a comma between them, even where English has none.',
    ],
  },
  gaps: [
    'I think that it’s true.',
    'He’s at home because he’s ill.',
    'I don’t know if she’ll come.',
    'It’s raining, so we’re at home.',
    'Although it’s cold, the children are out for a walk.',
    'I think you’re right.',
    'It seems to me that it’s going to rain.',
    'We agree with you.',
    'I don’t believe you!',
    'In my opinion, it’s expensive.',
  ],
  hints: { 1: 'that', 2: 'because', 3: 'if, whether', 4: 'so', 5: 'although' },
  conversation: [
    'What do you think of this film?',
    'Say that in your opinion it’s interesting, but long.',
    'Well, it seems to me that it’s bad.',
    'Ask why.',
    'Because you can’t understand a thing!',
    'Say you don’t agree.',
    'Then explain it to me!',
    'Explain: he came back because he loved his family.',
    'Ah, now I understand. You’re right.',
    'Use the saying: there are as many opinions as people.',
  ],
}
