import type { BlockPack } from '../../../../content/native.ts'

export const b16: BlockPack = {
  title: 'Plans',
  items: [
    ['plan', 'Have you got plans for Saturday?'],
    ['holiday, holidays', 'I’m going on holiday in August.', 'Always plural, even for one short break: *as férias foram curtas*.'],
    ['decide', 'We haven’t decided yet.'],
    ['ready', 'Are you ready to go out?', 'On its own, *Pronto!* means ‘Right, that’s that’ or ‘OK then’. You’ll hear it all day long.'],
    ['the day after tomorrow', 'The concert is the day after tomorrow.'],

    ['booking, reservation', 'I have a booking in the name of Olena.'],
    ['book, reserve', 'I’m going to book a table.'],
    ['concert', 'The concert will be in the open air.'],
    ['next; near, close', 'I’ll be away next week.'],
    ['soon', 'See you soon! I’ll be back before long.'],

    ['meeting; date', 'The meeting’s been set for nine.'],
    ['cancel (an appointment)', 'I had to cancel dinner.'],
    ['postpone, put off', 'We’re going to postpone the trip.'],
    ['arranged, fixed', 'It’s all arranged.'],
    ['definitely, for sure', 'They’re definitely coming.'],

    ['diary (for appointments)', 'I’ll check my diary.', 'The agenda of a meeting is usually *a ordem de trabalhos*.'],
    ['surprise', 'It’s going to be a surprise!'],
    ['make the most of', 'Make the most of the good weather!'],
    ['turn up, drop by', 'Drop by our place on Sunday!'],
    ['perfect', 'At eight? Perfect!'],

    ['What are you doing later? (to a friend)', 'Hi! What are you doing later?', '*Logo* means later today, most often this evening.'],
    ['Do you fancy going to the cinema? (to a friend)', 'It’s raining. Do you fancy going to the cinema?', '*Apetece-me* – ‘I fancy’, literally ‘it appeals to me’: *Apetece-me um gelado.*'],
    ['That’s fine by me.', '‘At nine?’ ‘That’s fine by me.’'],
    ['Another time, then.', 'I can’t today. Another time, then.'],

    ['Never put off till tomorrow what you can do today.', 'Ring the doctor now! Never put off till tomorrow what you can do today.'],

    ['pull an all-nighter', 'I pulled an all-nighter to finish the work.'],
    ['bail, not turn up', 'Tiago bailed on dinner.'],
  ],
  grammar: {
    title: 'The future: vou fazer and farei',
    body: [
      'In conversation people nearly always use *ir* + infinitive, just like ‘going to’, but without a word for ‘to’: *Vou ligar-te amanhã.* – ‘I’m going to ring you tomorrow’.',
      'For plans close at hand the present is enough: *Amanhã trabalho.* – ‘I’m working tomorrow’.',
      'The one-word future is more formal than ‘will’. It belongs to news, announcements and promises: *O concerto será às nove.*',
      'Add the endings to the whole infinitive: *falar-ei, comer-ás, abrir-á*, written as one word. There are only three exceptions: *farei, direi, trarei*.',
      'It also expresses a guess, like ‘that’ll be the postman’: *Onde estará o Rui?* – ‘Where can Rui be?’ *Serão dez horas.* – ‘It must be about ten’.',
    ],
  },
  gaps: [
    'I’m going to have dinner out tomorrow.',
    'What are you all going to do on Saturday?',
    'The concert will be at nine in the evening. (formal)',
    'We’re going to make the most of the sun.',
    'The president will speak tomorrow. (formal)',
    'I will do everything I can to help. (a promise)',
    'Where can Marta be at this hour? (a guess)',
    'Are you going to book the table?',
    'I will never tell anyone that secret. (a promise)',
    'The shops will be closed on the bank holiday. (formal)',
    'We will be back soon. (formal)',
    'They will bring good news. (formal)',
  ],
  conversation: [
    'Hi! What are you doing on Saturday?',
    'Say you haven’t got any plans yet.',
    'There’s a concert the day after tomorrow. Do you fancy going?',
    'Say that’s fine by you, and offer to book a table.',
    'Great! But Tiago always bails…',
    'Say that this time he’ll definitely turn up.',
    'So, eight o’clock at the restaurant?',
    'Agree: perfect, it’s all arranged!',
    'And what if it rains? It’s in the open air!',
    'Say that in that case you’ll move everything to Sunday.',
  ],
}
