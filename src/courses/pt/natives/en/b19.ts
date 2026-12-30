import type { BlockPack } from '../../../../content/native.ts'

export const b19: BlockPack = {
  title: 'Offices and paperwork',
  items: [
    ['ticket (for a queue); password', 'I took ticket number twenty.', 'In any office, look for the ticket machine first. A password for a website is more often *palavra-passe*.'],
    ['queue', 'There’s a huge queue!'],
    ['fill in', 'Fill in this form, please.'],
    ['compulsory', 'This field is compulsory.'],
    ['below', 'Sign below.'],

    ['form (to fill in)', 'Where’s the form?'],
    ['address (where you live)', 'What’s your address?'],
    ['sign', 'Don’t sign without reading it.'],
    ['valid', 'The visa is valid until May.'],
    ['in person', 'You have to come in person.'],

    ['deadline', 'The deadline is Friday.'],
    ['renew', 'I need to renew my passport.'],
    ['hand in, deliver', 'Hand in the documents over there.'],
    ['necessary', 'You don’t need to pay.'],
    ['attached (to an email)', 'I’m sending the document attached.'],

    ['signature; subscription', 'Your signature is missing.'],
    ['proof (a document)', 'Have you brought proof of address?'],
    ['send', 'Send everything by email.'],
    ['be missing', 'Two documents are missing.', 'It agrees with what is missing: *falta um, faltam dois*.'],
    ['free (of charge)', 'The service is free.', 'Only about money. A free seat or a free evening is *livre*.'],

    ['Is any document missing?', 'Is everything in order, or is any document missing?'],
    ['How long does it take?', 'And the new card, how long does it take?'],
    ['Where do I sign?', 'I’ve filled everything in. Where do I sign?'],
    ['It’s your turn. (formal)', 'Ticket twenty? It’s your turn.'],

    ['More haste, less speed.', 'Read everything calmly. More haste, less speed.', 'Literally: ‘Haste is the enemy of perfection’.'],

    ['What a pain!', 'There’s a paper missing again? What a pain!', 'A clean substitute for stronger words. You can say it in front of anyone.'],
    ['pull strings (for someone)', 'His cousin pulled some strings.', '*Uma cunha* is a wedge – and also the contact who gets you in.'],
  ],
  grammar: {
    title: 'Polite instructions, and telling people not to',
    body: [
      'English says ‘Sign!’ to everyone; Portuguese has a separate form for people you don’t know well. Swap the vowel: *-ar → -e* (*Assine!*), *-er/-ir → -a* (*Preencha! Abra!*).',
      'Start from the ‘I’ form and replace the *-o*: *trago → Traga!*, *venho → Venha!*, *faço → Faça!*',
      'A few to learn by heart: *Vá! Seja! Esteja! Dê!*',
      'To tell a friend not to do something, use the same form plus *-s*: *Não assines! Não vás! Não digas nada!* Compare: *Assina! Vai! Diz!* *Não* alone does the work of ‘don’t’.',
      'After *não* the pronoun moves in front: *Sente-se*, but *Não se sente aí.*',
    ],
  },
  gaps: [
    'Sign here, please. (formal)',
    'Fill in this form. (formal)',
    'Don’t forget, Rita!',
    'Bring the documents tomorrow. (formal)',
    'Don’t tell anyone that, João. (to a friend)',
    'Go to counter two. (formal)',
    'Take a seat, please.',
    'Pedro, don’t stand in the wrong queue. (to a friend)',
    'Open the door, please. (formal)',
    'Don’t be afraid, Ana. (to a friend)',
    'Make a photocopy, please. (formal)',
    'Gentlemen, please go in through the door on the left.',
  ],
  conversation: [
    'Ticket twenty! Good morning, how can I help?',
    'Say you need to renew your ID. (use the word for ‘document’)',
    'Fill in this form and sign below.',
    'Say you’ve filled everything in, and ask if any document is missing.',
    'The proof of address is missing.',
    'Ask if you can send it by email.',
    'You can, but don’t miss the deadline: it’s Friday.',
    'Ask how long it takes.',
    'Two weeks. Then come here in person.',
    'Say thank you, and ask if it’s free.',
  ],
}
