import type { BlockPack } from '../../../../content/native.ts'

export const b17: BlockPack = {
  title: 'Festivals and traditions',
  items: [
    ['party; festival', 'The party starts at ten.'],
    ['sing', 'Everybody was singing.'],
    ['lively', 'The street is very lively.'],
    ['market, fair', 'There’s a market on Wednesdays.', 'It’s an open-air market held on certain days. The everyday covered one is *o mercado*.'],
    ['until, as far as; even', 'We danced until four.'],

    ['fireworks', 'The fireworks are at midnight.', 'Singular in Portuguese: literally ‘fire of artifice’.'],
    ['local festival in honour of a saint', 'We’re going to the saint’s festival on Sunday.', 'It combines a mass, a procession, music, food and dancing.'],
    ['celebrate', 'We celebrate Christmas with the family.'],
    ['traditional', 'It’s a traditional recipe.'],
    ['during', 'It rained during the procession.'],

    ['saint', 'Every place has its own saint.'],
    ['traditional costume', 'The bride wore an old traditional costume.'],
    ['parade, walk in a procession', 'The women parade with gold on their chests.'],
    ['decorate', 'We decorated the street with flowers.'],
    ['colourful', 'The scarves are very colourful.'],

    ['small button accordion', 'My grandfather used to play the accordion.', 'Not quite an English concertina: it’s bigger, and it’s the sound of every village festival in the north.'],
    ['play (an instrument); touch', 'Do you play an instrument?', 'For games and sport, ‘play’ is a different verb: *jogar*.'],
    ['last, go on', 'The festival lasts three days.'],
    ['typical, local', 'I tried a local sweet.'],
    ['around', 'We danced around the bonfire.'],

    ['Season’s greetings!', 'Season’s greetings to all the family!', 'It covers both Christmas and New Year.'],
    ['Shall we have a little dance?', 'This music’s great! Shall we have a little dance?', 'Literally: ‘Shall we give a little foot of dance?’'],
    ['We stayed until all hours.', 'It was a good party, we stayed until all hours.'],
    ['Merry Christmas!', 'Merry Christmas and a happy New Year!'],

    ['A little of what you fancy does you good.', 'Have another slice of cake! A little of what you fancy does you good.', 'Literally: ‘One day isn’t days’. It’s the excuse for a small treat: just this once won’t hurt.'],

    ['be tipsy, have had a few', 'Uncle’s already had a few.', 'Literally: ‘be with the glasses’.'],
    ['partying, a night on the town', 'We went out on the town last night.'],
  ],
  grammar: {
    title: 'Por or para?',
    body: [
      'Both can be ‘for’ in English. *Para* looks ahead, to a purpose, a person, a destination or a deadline: *para ti* – ‘for you’, *para o Porto* – ‘to Porto’, *para amanhã* – ‘for tomorrow’, *para dançar* – ‘(in order) to dance’.',
      '*Por* is the reason, the route, the exchange or the rate: *por amor* – ‘out of love’, *pela rua* – ‘along the street’, *por dez euros* – ‘for ten euros’, *por ano* – ‘a year’.',
      '*Por* merges with ‘the’: *por + o = pelo, por + a = pela, por + os = pelos, por + as = pelas*.',
      'Thanks always go with *por*: *Obrigado pelo convite. Obrigada pela ajuda.*',
      '‘Go to’ can be *ir a* or *ir para*: *Vou ao Porto* – for a short visit, *Vou para o Porto* – for a long stay, or to live.',
    ],
  },
  gaps: [
    'This present is for you.',
    'Thank you for the invitation!',
    'The procession goes along our street.',
    'I bought the scarf for ten euros.',
    'I need the costume for Saturday.',
    'We went to the market to buy sweets.',
    'He did it out of love.',
    'Thank you for the flowers!',
    'The bus to Porto leaves at eight.',
    'We strolled through the gardens.',
    'I go home twice a year.',
    'This wine is good with fish.',
  ],
  hints: { 2: 'por / para + article', 3: 'por / para + article', 8: 'por / para + article', 10: 'por / para + article' },
  conversation: [
    'Have you seen? The whole street’s decorated for the festival!',
    'Ask how many days the festival lasts.',
    'Three! There’s a procession today, and fireworks tonight.',
    'Ask if the procession comes along this street.',
    'It does! And the women parade in traditional costume.',
    'Say the costumes are beautiful and very colourful.',
    'Hey, do you want to try a local sweet?',
    'Say yes: just this once won’t hurt! (use the saying)',
    'That’s the spirit! Can you hear the accordion?',
    'Invite your friend to have a little dance.',
  ],
}
