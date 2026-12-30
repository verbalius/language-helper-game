import type { BlockPack } from '../../../../content/native.ts'

export const b01: BlockPack = {
  title: 'At the café',
  items: [
    ['café terrace, outdoor tables', 'The terrace gets full on Sundays.', 'Not a seafront promenade, as ‘esplanade’ is in English.'],
    ['bill', 'The bill, please.'],
    ['have (a coffee, breakfast)', 'I always have a coffee after lunch.', 'With coffee and breakfast the Portuguese say *tomar*, rather than *beber* or *comer*.'],
    ['pay', 'I’m paying today.'],
    ['still, yet', 'The coffee is still hot.'],

    ['milky coffee in a tall glass', 'I’ll have a milky coffee and some buttered toast.'],
    ['ham and cheese toastie', 'The toasties here are enormous.'],
    ['taste, try (food)', 'Will you try my cake?'],
    ['hot', 'The milk is very hot.'],
    ['only, just', 'I’m only having one glass.'],

    ['small draught beer (0.2 l)', 'Two small beers and some lupin seeds, please.', 'Salted lupin seeds, *tremoços*, are the classic snack with beer.'],
    ['glass (for drinking)', 'The glass is empty.', 'Looks like ‘cup’, but a cup is *uma chávena*.'],
    ['drink', 'My friends don’t drink wine.'],
    ['split, share', 'Shall we split the bill?'],
    ['fresh, nice and cool', 'A cool juice is lovely in summer.'],

    ['breakfast', 'On Saturdays we have breakfast out.', 'Literally ‘little lunch’.'],
    ['change (money back)', 'Here’s your change.'],
    ['like', 'I really like this café.', '*Gostar* is always followed by *de*: *gosto de bolos*.'],
    ['full', 'The café is full of people.'],
    ['really (for emphasis)', 'This cake is really good!'],

    ['I’d like a coffee.', 'Good morning! I’d like a coffee and a custard tart.', 'Literally ‘I wanted’, which is the polite way to order. *Quero um café* sounds rather blunt.'],
    ['It’s to take away.', '‘Is it to eat in?’ ‘No, it’s to take away.’'],
    ['Can I pay by card?', 'Can I pay by card, or only in cash?'],
    ['I’ll get this one. (I’m paying this time.)', 'Put your wallet away, I’ll get this one.', 'Putting *eu* after the verb stresses it: I’m the one who’s paying.'],

    ['Nothing ventured, nothing gained.', 'Go and talk to her! Nothing ventured, nothing gained.', 'Literally: ‘If you don’t take risks, you don’t get to nibble.’ *Petiscar* means to pick at small savoury dishes.'],

    ['cool, great (slang)', 'This place is really cool.', 'Sounds like ‘feesh’. The same for masculine and feminine.'],
    ['Let’s go! Come on!', 'Fancy a coffee?', 'Short for *embora*. Only among friends.'],
  ],
  grammar: {
    title: 'The present: regular verbs',
    body: [
      'Verbs fall into three groups by their ending: *-ar*, *-er*, *-ir*. Take the ending off and add the one for the person.',
      'You can usually leave out ‘I’, ‘you’ or ‘we’, because the ending shows who it is: *tomo* – ‘I have’, *tomas* – ‘you have’.',
      'The third person is used for *ele / ela* and also to address someone politely: *O senhor paga com cartão?* – ‘Are you paying by card, sir?’',
      'In conversation, *a gente* often replaces *nós*. The verb is then in the third person singular: *A gente toma um café.*',
      'There is no ‘do’ in questions or negatives: *Bebes vinho? Não bebo.*',
      'The present often covers the near future, where English has ‘I’ll’ or ‘I’m …ing’: *Hoje pago eu.* – ‘I’m paying today.’',
    ],
  },
  gaps: [
    'I drink coffee without sugar.',
    'Do you drink a lot of water?',
    'Ana always pays by card.',
    'We split the bill.',
    'They don’t like milky coffee.',
    'Do you like cakes?',
    'Will you have another beer, sir?',
    'We have breakfast on the terrace.',
    'I’ll share the toastie with you.',
    'We try a little bit of everything.',
    'My parents are paying for lunch.',
    'We’re only having one glass.',
  ],
  conversation: [
    'Hi! Shall we have a beer on the terrace?',
    'Agree: come on, you like this terrace.',
    'It isn’t full today. Do you have breakfast here?',
    'Say yes, you have breakfast here.',
    'The toastie is really good. Will you try it?',
    'Say you will, and suggest sharing it.',
    'Good afternoon! What will you have?',
    'Order two small beers, please.',
    'That’s three euros. Is that everything?',
    'Say you’re paying this time, and ask if you can use your card.',
  ],
}
