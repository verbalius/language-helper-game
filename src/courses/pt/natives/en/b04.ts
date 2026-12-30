import type { BlockPack } from '../../../../content/native.ts'

export const b04: BlockPack = {
  title: 'Shopping and money',
  items: [
    ['shop', 'The shop opens at nine.'],
    ['price', 'What’s the price?'],
    ['bring', 'I bring a bag from home.', '*Trazer* is towards the person speaking, *levar* is away from them, like ‘bring’ and ‘take’.'],
    ['cheap', 'Fish is cheap today.'],
    ['expensive', 'This coat is very expensive.'],

    ['bag, carrier bag', 'Would you like a bag?'],
    ['trainers', 'I want some new trainers.'],
    ['try on, try out', 'Can I try it on?'],
    ['tight', 'The trousers are tight.'],
    ['too, too much', 'It’s too expensive!', 'It comes after the adjective: *caro demais*.'],

    ['clothes', 'The clothes are on offer.', 'Always singular: *a roupa é cara* – ‘clothes are expensive’.'],
    ['wide, loose', 'This jumper is loose.', 'Not ‘large’, which is *grande*.'],
    ['exchange, swap', 'I’d like to exchange this shirt.'],
    ['give', 'Can you give me the bag?'],
    ['so much, that much', 'I can’t spend that much.'],

    ['special offer', 'Are there any special offers today?', 'At work, it’s also a promotion.'],
    ['receipt', 'Have you got the receipt?'],
    ['spend (money)', 'Do you spend a lot on clothes?', 'You spend money *em* something. Spending time is *passar*.'],
    ['ask for, order', 'I always ask for a discount.', '*Pedir* is to ask for something, *perguntar* is to ask a question. There’s no ‘for’ after *pedir*.'],
    ['so, then', 'So, are you taking it or not?'],

    ['I’m just looking.', '‘Do you need any help?’ ‘No, thank you, I’m just looking.’'],
    ['How much is this?', 'Excuse me, how much is this?'],
    ['It suits you! (to a friend)', 'What a lovely coat! It suits you!'],
    ['Would you like your tax number on the receipt? (formal)', 'That’s ten euros. Would you like your tax number on the receipt?', 'You’ll be asked this at the till. The *número de contribuinte* is your NIF, the Portuguese tax number. If you don’t need it, say *Não, obrigado*, or *obrigada* if you’re a woman.'],

    ['Buy cheap, buy twice.', 'These trainers have holes in them already. Buy cheap, buy twice!', 'Literally: ‘Cheap turns out expensive.’'],

    ['dosh, cash', 'I’m out of cash.'],
    ['cost an arm and a leg', 'This phone costs an arm and a leg.', 'Literally ‘to cost the eyes in your face’.'],
  ],
  grammar: {
    title: 'The present: other irregular verbs',
    body: [
      'With many verbs only the *eu* form is irregular and the rest are normal: *peço, pedes, pede*; *ouço, ouves, ouve*; *trago, trazes, traz*.',
      '*Saber* is both ‘know’ and ‘know how to’. For skills, English says ‘can’, Portuguese *saber*: *Sei cozinhar.* – ‘I can cook.’',
      'Don’t mix up *vêm* – ‘they come’ (from *vir*) and *veem* – ‘they see’ (from *ver*).',
      'In the third person, *traz*, *faz* and *diz* have no *-e* at the end.',
      '‘Leave’ a place is *sair de*, literally ‘go out of’: *Saio de casa às oito.*',
    ],
  },
  gaps: [
    'I want these trainers.',
    'I don’t know the price.',
    'Are you bringing the receipt?',
    'I always ask Ana for help.',
    'They’re coming shopping with us.',
    'We leave home at ten.',
    'The shop gives out paper bags.',
    'I can’t see anything without my glasses.',
    'Do you want a bag?',
    'I’ll bring the clothes tomorrow.',
    'Do you all know where the shop is?',
    'I leave work at six.',
  ],
  conversation: [
    'Good afternoon! Do you need any help?',
    'Say no, thank you, you’re just looking.',
    'Take your time. The trainers are on offer.',
    'Ask if you can try these on.',
    'Of course! So, do they fit?',
    'Say they’re a bit tight.',
    'I’ll bring you the next size up.',
    'Ask how much they are.',
    'Forty euros. Would you like your tax number on the receipt?',
    'Say yes to the tax number, and ask for a bag. (formal)',
  ],
}
