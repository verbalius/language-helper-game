import type { BlockPack } from '../../../../content/native.ts'

export const b24: BlockPack = {
  title: 'Agreeing and arguing',
  items: [
    ['reason; being right', 'You’re right.', 'In Portuguese you ‘have’ reason: *ter razão* – ‘to be right’.'],
    ['fault, blame', 'It’s not my fault.'],
    ['disagree', 'I completely disagree.'],
    ['obvious', 'It’s obvious that he lied.'],
    ['so, therefore', 'There’s no bread, so I’m going to the shop.'],

    ['argument (a point you make)', 'That argument doesn’t convince me.'],
    ['convince', 'You’ve convinced me!'],
    ['admit', 'Admit you were wrong!'],
    ['absurd', 'That’s absurd!'],
    ['however, nevertheless', 'It’s expensive; however, it’s worth it.'],

    ['argument, row', 'We had a nasty row.', 'A false friend: it’s usually a quarrel, not a calm discussion.'],
    ['agreement, deal', 'We reached an agreement.', '*Estar de acordo* – ‘to agree’.'],
    ['defend, stand up for', 'She always stands up for her brother.'],
    ['insist', 'If you insist, I’ll go.'],
    ['fair; tight', 'It’s not fair!', 'Tight as in clothes: *calças justas*.'],

    ['point of view', 'I understand your point of view.'],
    ['example', 'Give me an example.'],
    ['interrupt', 'Don’t interrupt me!'],
    ['similar, alike', 'Our ideas are similar.'],
    ['besides, what’s more', 'It’s late and, what’s more, it’s raining.'],

    ['You’re absolutely right. (to a friend)', 'Sorry, you’re absolutely right.'],
    ['Let me finish! (to a friend)', 'Hang on, let me finish!'],
    ['So what’s it going to be?', 'Well, are we going or not? So what’s it going to be?', 'It’s what you ask when a discussion has gone on long enough and it’s time to settle something.'],
    ['On the one hand… on the other…', 'On the one hand it’s close, on the other it’s expensive.', 'Portuguese has sides, not hands: *lado* is ‘side’.'],

    ['Each to their own.', 'Some want the beach, others the mountains. Each to their own.', 'Literally: ‘Every head, its own verdict’.'],

    ['rubbish, nonsense', 'That’s rubbish!', 'In the plural: *Deixa-te de tretas!* – ‘Stop talking rubbish!’'],
    ['Fuck!', 'Fuck, that gave me a fright!', 'Literally ‘cock’. It’s one of the strongest swear words, though you’ll often hear it in relaxed talk between friends. Never say it to strangers or older people, or at work.'],
  ],
  grammar: {
    title: 'Linking words',
    body: [
      'Reason: *porque* (because), *como* (as, since – at the start of the sentence). Result: *por isso, portanto* (so, that’s why).',
      'Contrast: *mas* (but), *no entanto* (however), *apesar de* + noun or infinitive (despite).',
      '*Embora* (although) needs the subjunctive: *Embora seja caro, vou comprar.* *Apesar de* takes the infinitive, where English has ‘despite being’: *Apesar de ser caro, vou comprar.*',
      'Adding something: *além disso* (besides), *também* (also), *nem… nem…* (neither… nor…). With *nem… nem…* the verb still has *não* before it: *Não quero nem chá nem café.*',
      'Purpose: *para* + infinitive, or *para que* + subjunctive when someone else does the action: *Explico para que percebas.* – ‘I’m explaining so that you understand’.',
    ],
  },
  gaps: [
    'I didn’t go because I was ill.',
    'I was tired, so I stayed at home.',
    'Although it’s expensive, it’s worth it.',
    'Despite the rain, we went out.',
    'It’s late and, what’s more, it’s cold.',
    'I want neither tea nor coffee.',
    'Although he has money, he doesn’t spend it.',
    'Despite it being far away, I always go.',
    'I speak slowly so that you understand.',
    'As I didn’t have a key, I waited at the door.',
    'He’s stubborn; however, he’s a good person.',
    'Hurry up, or else we’ll be late.',
  ],
  hints: { 1: '‘because’', 2: '‘so’', 3: '‘although’', 4: 'de + article', 6: '‘neither’', 10: '‘as’, giving a reason', 11: '‘however’', 12: '‘or else’' },
  conversation: [
    'Admit it: the row was your fault!',
    'Say you disagree: it’s not your fault.',
    'But you arrived late and then you…',
    'Ask your friend to let you finish and not to interrupt.',
    'All right, go on. What’s your point of view?',
    'Say that although you were late, you did let your friend know.',
    'True, you did. However, I stood in the rain for an hour!',
    'Admit that your friend is absolutely right, and say sorry.',
    'OK, forget it. So what’s it going to be?',
    'Suggest going for dinner – and what’s more, you’re paying!',
  ],
}
