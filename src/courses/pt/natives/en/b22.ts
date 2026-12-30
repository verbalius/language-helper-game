import type { BlockPack } from '../../../../content/native.ts'

export const b22: BlockPack = {
  title: 'News and opinions',
  items: [
    ['piece of news', 'Have you heard the news?', 'It can be counted: *uma notícia, duas notícias*. The news on TV is *as notícias*.'],
    ['think, reckon', 'I think you’re right.', 'For opinions; *pensar* is what goes on in your head. After *acho que* the verb is ordinary, after *não acho que* it’s subjunctive.'],
    ['true; real', 'The story is true.'],
    ['government', 'The government made a statement yesterday.'],
    ['unfortunately', 'Unfortunately, there’s no money.'],

    ['newspaper', 'Do you still read the newspaper?'],
    ['strike', 'There’s a train strike tomorrow.'],
    ['agree', 'I agree with you.'],
    ['worrying', 'The situation is worrying.'],
    ['according to', 'According to the newspaper, it’s going to rain.', 'It also means ‘second’, both the number and the one on a clock.'],

    ['rise, increase', 'I asked my boss for a rise.'],
    ['housing', 'Housing is incredibly expensive.'],
    ['argue; discuss', 'I don’t want to discuss politics.', 'Careful: it often means a heated argument, not a calm discussion.'],
    ['public, state-run', 'The public hospital is over there.'],
    ['currently, nowadays', 'I currently live in Portugal.', 'A false friend: it isn’t ‘actually’, which is *na verdade*.'],

    ['vote', 'It’s important that everyone votes.'],
    ['ban, forbid', 'They’re going to ban cars in the centre.'],
    ['criticise', 'It’s easy to criticise.'],
    ['tax', 'Taxes have gone up again.'],
    ['corrupt', 'They say he’s corrupt.'],

    ['What do you think of this? (to a friend)', 'Read this article. What do you think of this?'],
    ['In my opinion…', 'In my opinion, this is a mistake.'],
    ['It depends.', '‘Is it good living here?’ ‘It depends.’'],
    ['I’ve no idea.', '‘Who’s going to win the election?’ ‘I’ve no idea.’'],

    ['There’s no smoke without fire.', 'They say the bank’s in trouble. There’s no smoke without fire.'],

    ['a load of hot air, lies', 'That’s all a load of hot air!', '*Estar a dar tanga* – ‘to be winding someone up’.'],
    ['land a cushy job', 'The minister’s cousin landed a cushy job.', 'Literally ‘get hold of a cooking pot’. It’s a job you get through contacts, not merit.'],
  ],
  grammar: {
    title: 'The subjunctive: how to form it',
    body: [
      'The subjunctive is for judgements, wishes and doubts rather than facts. English has a trace of it in ‘It’s important that he be told’, not ‘is told’. *É importante que votes.* – ‘It’s important that you vote’.',
      'Take the ‘I’ form of the present, drop the *-o* and swap the vowel: *falo → fale, como → coma, tenho → tenha, faço → faça*.',
      'You already know these forms from polite instructions: *Fale! Não digas!*',
      'Seven exceptions: *ser → seja, estar → esteja, ir → vá, dar → dê, saber → saiba, querer → queira, haver → haja*.',
      'You need it after judgements with *que*: *é importante que, é preciso que, é pena que, é bom que, é melhor que*.',
    ],
  },
  gaps: [
    'It’s important that you tell the truth.',
    'We need to talk to him.',
    'It’s a shame they don’t have any money.',
    'It’s good that the newspaper is independent.',
    'It’s better if I go now.',
    'There may be a strike tomorrow.',
    'It’s important that you all know this.',
    'The government needs to do something.',
    'It’s a shame you can’t come.',
    'It’s good that we’re together.',
    'It’s normal for her to want to stay at home.',
    'It’s better if you eat more fruit.',
  ],
  conversation: [
    'Have you heard the news? There’s another strike tomorrow!',
    'Say that unfortunately you have.',
    'According to the newspaper, they want a rise. What do you think of this?',
    'Say it’s important that the government listens to them.',
    'But people need the trains to get to work!',
    'Say you agree, but they need to earn a decent wage.',
    'And housing? That’s what’s really worrying.',
    'Agree: housing is very expensive.',
    'The politicians say they’re going to bring prices down…',
    'Say that’s all a load of hot air.',
  ],
}
