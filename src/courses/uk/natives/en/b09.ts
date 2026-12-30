import type { BlockPack } from '../../../../content/native.ts'

export const b09: BlockPack = {
  title: 'Health',
  items: [
    ['head', 'I have a headache.'],
    ['hand, arm', 'Give me your hand.', 'One word covers everything from the shoulder to the fingertips.'],
    ['leg, foot', 'My leg doesn’t hurt any more.', 'Here too, one word does for both.'],
    ['eye', 'She has green eyes.', 'The plural is *о́чі*.'],
    ['stomach, tummy', 'The child has a tummy ache.'],

    ['tooth', 'This tooth has been hurting for a week.'],
    ['heart', 'She has a kind heart.'],
    ['health', 'How’s your health?'],
    ['hospital', 'Grandma’s in hospital.'],
    ['medicine', 'This medicine helps.', 'It’s always plural in Ukrainian: *ці лі́ки*.'],

    ['temperature', 'I have a temperature.', 'As in English, ‘having a temperature’ means having a fever.'],
    ['cough', 'She has a bad cough.', 'Literally ‘a strong cough’.'],
    ['hurt', 'Where does it hurt?', 'You only need *боли́ть* and, for several things, *боля́ть*. ‘My head hurts’ is literally ‘by me hurts head’.'],
    ['rest', 'You need to rest.'],
    ['can, be able to', 'I can’t sleep.'],

    ['need to, have to', 'I need to see a doctor.', 'It never changes. Literally: ‘to me it’s necessary’.'],
    ['ill', 'He’s ill today.'],
    ['healthy', 'I’m well again now.'],
    ['badly, unwell', 'I feel unwell.'],
    ['well, fine', 'I feel fine now.', 'You also say it to agree, like ‘all right’.'],

    ['I have a sore throat.', 'Good morning. I have a sore throat.', 'Change the last word to say what else hurts: *У ме́не боли́ть зуб.*'],
    ['I don’t feel well.', 'I don’t feel well, I need to go home.'],
    ['Call an ambulance! (formal)', 'He’s unwell! Call an ambulance!', '*Швидка́* is literally ‘the fast one’. The number is 103 or 112.'],
    ['Get well soon! (to a friend)', 'Are you ill? Get well soon!', 'The polite form is *Оду́жуйте!*'],

    ['A healthy mind in a healthy body.', 'I run every day. A healthy mind in a healthy body!', 'Literally: ‘In a healthy body, a healthy spirit.’'],

    ['wiped out, knackered', 'I’m completely wiped out today.', 'A woman says *ніяка́*.'],
    ['Forget it! Don’t worry about it!', 'Don’t worry about it, it’ll be fine.'],
  ],
  grammar: {
    title: 'The dative: to me, to you',
    body: [
      'The dative shows who something is given to, said to or happening to: *Дай мені́ ру́ку.* – ‘Give me your hand.’ English uses ‘to’ or just word order.',
      'Many feelings are in the dative. Where you say ‘I am cold’, Ukrainian says ‘to me it’s cold’: *Мені́ хо́лодно.* In the same way, *Йому́ пога́но.* – ‘He feels unwell.’',
      'So is your age: *Мені́ со́рок ро́ків.* – ‘I’m forty.’',
      'And so are things you have to do: *Тобі́ тре́ба відпочива́ти.* – ‘You need to rest.’',
      'Nouns: masculine in *-ові* or *-у* (*бра́тові*), feminine in *-і* (*ма́мі, сестрі́*).',
      '*Могти́*: *мо́жу, мо́жеш, мо́же, мо́жемо, мо́жете, мо́жуть*.',
    ],
    tables: [{ title: 'To whom?', rows: [['to me', 'мені́'], ['to you (to a friend)', 'тобі́'], ['to him', 'йому́'], ['to her', 'їй'], ['to us', 'нам'], ['to you (polite or plural)', 'вам'], ['to them', 'їм']] }],
  },
  gaps: [
    'I’m cold.',
    'You need to rest.',
    'He feels unwell, he’s ill.',
    'She’s thirty, she’s a doctor.',
    'Can I help you, sir?',
    'I’m writing to my mum.',
    'He’s helping his sister.',
    'I can’t sleep.',
    'Can you help me?',
    'I have toothache.',
  ],
  conversation: [
    'Good morning! Where does it hurt?',
    'Say you have a headache.',
    'And do you have a temperature?',
    'Say yes, you have a temperature and a cough.',
    'When did it start?',
    'Say it was yesterday.',
    'You need to rest. Here’s some medicine.',
    'Ask if you can work.',
    'No, a week at home. Get well soon!',
    'Say thank you and goodbye.',
  ],
}
