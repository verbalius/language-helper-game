import type { BlockPack } from '../../../../content/native.ts'

export const b25: BlockPack = {
  title: 'An evening with friends',
  items: [
    ['snack to share over drinks', 'Let’s order some snacks!', 'Think of Spanish tapas: small plates in the middle of the table for everyone.'],
    ['bottle', 'Open another bottle!'],
    ['serve, pour', 'Will you pour me a glass of wine?'],
    ['satisfied; full (after a meal)', 'Thank you, I’m full.', 'More polite than *estou cheio*.'],
    ['finally, at last', 'You’re here at last!'],

    ['company (being with people)', 'Thank you for your company!'],
    ['joke', 'I didn’t get the joke.', '*Ter piada* – ‘to be funny’: *Isso não tem piada nenhuma!*'],
    ['share', 'Shall we share the dessert?'],
    ['home-made', 'The wine is home-made.'],
    ['again', 'Tell that one again!'],

    ['toast (with drinks)', 'Let’s make a toast!'],
    ['raise a glass, drink a toast', 'Let’s raise a glass to friendship!'],
    ['wish, desire', 'I don’t feel like leaving.', '*Ter vontade de* – ‘to feel like (doing something)’.'],
    ['at ease, at home', 'Make yourself at home!'],
    ['overdo it; exaggerate', 'I overdid it with the wine yesterday.'],

    ['hangover', 'I’ve got such a hangover…'],
    ['drunk', 'He’s a bit drunk.'],
    ['bear, hold out', 'I can’t take any more!'],
    ['say goodbye', 'He left without saying goodbye.', 'Without *-se*, *despedir* means ‘to sack’.'],
    ['unforgettable', 'It was an unforgettable night.'],

    ['Help yourself! (to a friend)', 'There are more snacks in the kitchen. Help yourself!'],
    ['We must do this again!', 'What a night! We must do this again!'],
    ['It’s getting late.', 'Well, it’s getting late. I’ll be off.', 'A gentle way to start saying goodbye.'],
    ['Let me know when you get home. (to a friend)', 'Good night! Let me know when you get home.', '*Quando chegares* is a special form about the future. For now, learn the phrase as a whole.'],

    ['Business is business.', 'We’re cousins, but I want a contract. Business is business.', 'Literally: ‘Friends are friends, business is separate’.'],

    ['be hammered', 'Zé was hammered last night!'],
    ['really enjoy, be into', 'I really enjoyed the evening!'],
  ],
  grammar: {
    title: 'All together: revision',
    body: [
      'You’ve reached the last block! There’s nothing new here, just everything you’ve learnt, mixed together.',
      'First ask yourself: is it a fact, a memory, a plan, a piece of advice or a wish? That decides the form of the verb.',
      'Something that happened and finished: *fui, fiz, disse*. Background or habit, like ‘was doing’ and ‘used to do’: *era, fazia, dizia*.',
      'Plans: *vou fazer*. Advice and politeness: *devias, podia, queria*. Wishes and doubts: *quero que faças, talvez faça*.',
      'And one more thing: *não me digas*, but *diz-me*. After *não, que, já* the pronoun jumps in front.',
    ],
  },
  gaps: [
    'We went out for dinner with the gang yesterday.',
    'When I was little, I didn’t like fish.',
    'I want you to hear this story.',
    'Don’t tell me you’re leaving already!',
    'You should drink more water.',
    'This wine is better than the other one.',
    'Thank you for dinner!',
    'Perhaps they’ll come later.',
    'We were making a toast and the glass fell.',
    'The gang’s dancing in the living room.',
    'I’d like another bottle, please. (polite)',
    'Although it’s late, nobody wants to leave.',
  ],
  hints: { 4: '‘me’', 7: 'por / para + article' },
  conversation: [
    'At last! Come in, make yourself at home. What are you drinking?',
    'Ask politely for a glass of wine.',
    'It’s home-made, my grandfather made it. Do you remember Zé?',
    'Say yes, you met at the wedding.',
    'He was telling a joke. Zé, tell it again!',
    'Say you want him to tell it slowly!',
    'Wow, you speak Portuguese better than me now!',
    'Propose a toast: to friendship!',
    'Cheers! Are you off already? It’s still early!',
    'Say it’s getting late, but you must do this again.',
  ],
}
