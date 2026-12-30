import type { BlockPack } from '../../../../content/native.ts'

export const b14: BlockPack = {
  title: 'Polite requests',
  items: [
    ['favour', 'Could you do me a favour?'],
    ['doubt; question', 'I have a question.', '*Tenho uma dúvida* is what you say when something isn’t clear to you: in class, in a shop, on the phone.'],
    ['explain', 'Could you explain that again?'],
    ['possible', 'Would it be possible to change the time?'],
    ['maybe, probably', 'Maybe it’s better to wait.', 'Very common in conversation. The verb after it stays in its ordinary form: *se calhar vou*.'],

    ['help (noun)', 'Thank you for your help.'],
    ['request; order', 'I have a request to make.'],
    ['repeat', 'Could you repeat that, please?'],
    ['available, free', 'Is the doctor free?'],
    ['by the way, while we’re at it', 'By the way, do you know what time it is?'],

    ['message (left for someone)', 'Would you like to leave a message?'],
    ['thank', 'I’d like to thank you for your help.', 'You thank the thing itself, with no word for ‘for’: *agradecer a ajuda*.'],
    ['wait; hope', 'Could you wait a minute?'],
    ['polite, well-mannered', 'The boy is very polite.', 'A false friend: it’s about manners, not schooling.'],
    ['instead of', 'I’d like tea instead of coffee.'],

    ['permission', 'Do you have permission to go in?'],
    ['call (on the phone)', 'I missed your call.'],
    ['lower, turn down', 'Could you turn the music down?'],
    ['excuse, forgive', 'Sorry, I didn’t mean to.'],
    ['urgent', 'It’s an urgent matter.'],

    ['Would you mind repeating that?', 'I didn’t hear you properly. Would you mind repeating that?'],
    ['Shall we call each other ‘tu’?', 'We’re colleagues. Shall we call each other ‘tu’?', 'English has only one ‘you’. In Portugal, this question is how you move from the formal one to the friendly one.'],
    ['Excuse me! (to get past or come in)', 'Excuse me! Can I get past?', 'To get someone’s attention, say *Desculpe!* instead.'],
    ['Sorry to bother you.', 'Sorry to bother you, have you got a minute?'],

    ['If you don’t ask, you don’t get.', 'Ask your boss for a rise! If you don’t ask, you don’t get.', 'Literally: ‘The baby that doesn’t cry doesn’t get fed’.'],

    ['No problem! No worries!', '‘Could you give me a lift home?’ ‘No worries!’'],
    ['cadge, scrounge', 'Rui is always cadging cigarettes.'],
  ],
  grammar: {
    title: 'Being polite: queria, podia and the formal ‘you’',
    body: [
      'A past form makes a request softer, just as ‘could’ is softer than ‘can’: *Queria um café* – ‘I’d like a coffee’. *Podia ajudar-me?* – ‘Could you help me?’',
      'A direct *Quero…* or *Preciso que…* sounds as blunt in a shop as ‘I want…’ does in English.',
      'With strangers and older people, use the ‘he/she’ form of the verb, usually with no word for ‘you’: *Podia repetir? Sabe as horas?*',
      '*Você* can sound cold or even rude in Portugal. *O senhor, a senhora* or the person’s name is better: *A dona Rosa podia…?* – literally ‘Could Dona Rosa…?’, said to her face.',
      'With friends and people your own age, use *tu*: *Podias ajudar-me?* With several people, *vocês*: *Podiam ajudar-me?*',
    ],
  },
  gaps: [
    'Good morning, I’d like a ticket.',
    'Could you help me, sir?',
    'Rita, could you close the window?',
    'We’d like a table for four.',
    'Do you know what time it is, madam?',
    'I’d like to speak to the manager.',
    'Could you all speak more quietly?',
    'Would you like a coffee, Dona Rosa? (a simple question)',
    'Pedro, would you do me a favour?',
    'Would you mind waiting, sir?',
    'Would it be possible to change the appointment?',
    'They’d like to speak to you.',
  ],
  hints: { 11: '‘possible’' },
  conversation: [
    'São João Clinic, good morning.',
    'Say you’d like to speak to the doctor.',
    'The doctor isn’t available. Is it urgent?',
    'Say no, but you have a question.',
    'You can ring at three. Or would you like to leave a message?',
    'Ask her to repeat that.',
    'Of course. The doctor takes calls at three.',
    'Ask if you could change the appointment instead of ringing.',
    'Maybe that’s better. Would Thursday at ten suit you?',
    'Say that’s fine and thank her for her help.',
  ],
}
