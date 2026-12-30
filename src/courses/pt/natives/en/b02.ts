import type { BlockPack } from '../../../../content/native.ts'

export const b02: BlockPack = {
  title: 'Neighbours',
  items: [
    ['neighbour', 'My neighbour is a teacher.', 'A woman is *a vizinha*. Jobs take no article: *é professor* – ‘he’s a teacher’.'],
    ['floor, storey', 'I live on the third floor.', 'Counted as in Britain: the ground floor is *o rés do chão*, and the first floor is above it.'],
    ['live (somewhere)', 'Rita lives next door.'],
    ['nice, friendly', 'The neighbours are very friendly.', 'Not ‘sympathetic’, though it looks like it.'],
    ['near, close by', 'The supermarket is close by.'],

    ['block of flats, building', 'Our building is old.'],
    ['key', 'The key is in the door.'],
    ['stay; become; be located', 'I’m staying at home today.'],
    ['know (a person, a place)', 'Do you know the neighbour on the second floor?', 'For people and places use *conhecer*, for facts *saber*.'],
    ['quiet, peaceful (of a place)', 'This street is very quiet.'],

    ['noise', 'What’s that noise?'],
    ['noisy', 'The children are noisy.'],
    ['lift', 'The lift is out of order.'],
    ['help', 'Will you help Rosa with her shopping?', '*Dona* before a first name is a polite way to speak of an older woman; for a man it’s *senhor*.'],
    ['early', 'Manuel gets up early.'],

    ['rubbish', 'The rubbish goes downstairs.'],
    ['quiet, silent (of a person)', 'You’re very quiet today.'],
    ['change; move house', 'Ana is moving house this month.', 'When you swap one thing for another of the same kind, it’s *mudar de*: *mudar de casa*, *mudar de roupa*.'],
    ['lend', 'Can you lend me your stepladder?', '‘Borrow’ is *pedir emprestado*, literally ‘ask for as a loan’.'],
    ['here, round here', 'They’ve lived here for ten years.', '*Aqui* is an exact spot; *cá* is wider: ‘here where we are’.'],

    ['Is everything all right with you? (formal)', 'Good morning, Rosa! Is everything all right with you?', '*Consigo* is the polite ‘with you’. To a friend, say *contigo*.'],
    ['Sorry to bother you. (formal)', 'Sorry to bother you, have you got my key?'],
    ['Any time! (answer to thanks, formal)', '‘Thank you very much!’ ‘Any time!’', 'Literally ‘whenever you need’.'],
    ['Are you from round here? (to a friend)', 'Are you from round here or on holiday?'],

    ['The grass is always greener on the other side.', 'Do you like his car? The grass is always greener on the other side.', 'Literally: ‘The neighbour’s hen is always better than mine.’'],

    ['mate; hey; you know', 'Oh, come on, mate, it’s nothing!', 'A filler you’ll hear everywhere, but only in relaxed conversation.'],
    ['beside, next to', 'The café is next to the chemist’s.'],
  ],
  grammar: {
    title: 'Ser, estar or ficar',
    body: [
      'Where English has one verb, ‘be’, Portuguese has three to choose from.',
      '*Ser* is for what someone or something is: job, origin, character, and also the time. *A Ana é simpática. São três horas.*',
      '*Estar* is for how or where someone is at the moment: mood, state, temporary place. *A Ana está cansada. Estou em casa.*',
      '*Ficar* is for where things that don’t move are, and it also means ‘stay’ and ‘become’. *O café fica perto. Fico contente!*',
      'The choice changes the meaning: *Ele é calado* – he’s a quiet person, *Ele está calado* – he isn’t saying anything right now.',
    ],
  },
  gaps: [
    'I’m Ukrainian.',
    'Are you tired?',
    'The post office is next to the bank.',
    'We’re neighbours.',
    'The neighbours are at home.',
    'Are you from round here?',
    'I’m staying at home today.',
    'The soup is still hot.',
    'They’re teachers.',
    'We’re in the lift.',
    'António is very nice.',
    'The children are pleased with the present (it makes them happy).',
  ],
  conversation: [
    'Good morning! Are you the new neighbour from the third floor?',
    'Say that you are, and that you’re from Ukraine.',
    'Welcome! I’m Rosa. Do you like the building?',
    'Say yes, it’s very quiet.',
    'It is, isn’t it? It’s just that the lift is out of order…',
    'Offer to help her with her shopping.',
    'How kind! And do you know where the rubbish goes?',
    'Check: is the rubbish downstairs?',
    'That’s right. Thank you so much for your help!',
    'Answer: ‘Any time!’ (formal)',
  ],
}
