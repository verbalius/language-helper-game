import type { BlockPack } from '../../../../content/native.ts'

export const b08: BlockPack = {
  title: 'Food and cooking',
  items: [
    ['recipe; prescription', 'It’s my grandmother’s recipe.'],
    ['onion', 'Chop the onion, please.'],
    ['cut, chop', 'I cut my finger in the kitchen.', 'With parts of the body Portuguese says ‘the’, not ‘my’: *cortei o dedo*.'],
    ['cook', 'Who cooked today?'],
    ['tasty', 'The rice turned out tasty.'],

    ['garlic', 'I put in too much garlic.'],
    ['saucepan, pot', 'The pan is on the heat.'],
    ['boil', 'The water has boiled.'],
    ['salty', 'The soup is too salty.'],
    ['slowly', 'The rice is cooking slowly.'],

    ['frying pan', 'Where did you put the frying pan?'],
    ['stir; touch, fiddle with', 'Stir the soup while I cut the bread.'],
    ['add; put together', 'Then I added the garlic.'],
    ['spicy, hot', 'I don’t like spicy food.', 'Only for spices. Hot from the oven is *quente*.'],
    ['quite, rather', 'Fish is quite expensive.'],

    ['oven', 'The cod is in the oven.'],
    ['bowl', 'Would you like a bowl of soup?'],
    ['roast, grill', 'In summer we grill sardines.'],
    ['raw', 'The meat is still raw.'],
    ['without', 'I want a burger without onion.'],

    ['Enjoy your meal!', 'It’s on the table. Enjoy your meal!'],
    ['That smells good!', 'That smells good! What’s for dinner?'],
    ['Just a little bit.', '‘Would you like some more?’ ‘Just a little bit.’'],
    ['Cheers! (a toast)', 'Has everyone got some wine? Cheers!', 'In full, *à nossa saúde* – ‘to our health’.'],

    ['Hunger is the best sauce.', 'I ate all the soup, even though it was cold. Hunger is the best sauce.', 'Literally: ‘Hunger is the best seasoning.’'],

    ['the munchies', 'I’ve got the munchies!'],
    ['scoff, wolf down', 'They wolfed down their francesinhas in five minutes.', 'A *francesinha* is Porto’s famous meat sandwich, covered in melted cheese and a spicy sauce.'],
  ],
  grammar: {
    title: 'The completed past: fazer, dizer, trazer, pôr',
    body: [
      'Like ‘bring’ and ‘brought’, these verbs change their stem: *fazer → fiz*, *dizer → disse*, *trazer → trouxe*, *pôr → pus*.',
      'The *eu* and *ele* forms don’t have the usual endings: *eu fiz, ele fez*; *eu pus, ele pôs*. With *disse* and *trouxe* they’re the same: *eu disse, ele disse*.',
      'The other forms are built on the same stem: *fizeste, fizemos, fizeram*; *trouxeste, trouxemos, trouxeram*.',
      'In *trouxe* the *x* sounds like ‘s’, and the final *-e* is barely heard.',
      '*Pôr* isn’t only ‘put’, but also ‘add’ and ‘lay’: *pus sal*, *pus a mesa*.',
    ],
  },
  gaps: [
    'I made dinner yesterday.',
    'What did she say?',
    'Did you bring the wine?',
    'I put the pan on the heat.',
    'Rui made a tasty soup.',
    'We laid the table.',
    'They brought fresh bread.',
    'I’ve already told you that I don’t like garlic.',
    'Who put so much salt in the food?',
    'What did you all do yesterday?',
    'Grandma brought a cake for everyone.',
    'They said the food was cold.',
  ],
  conversation: [
    'Come in, come in! Dinner’s almost ready.',
    'Say that it smells good, and that you’ve brought some wine.',
    'Thank you! I’ve made cod in the oven.',
    'Ask your friend if it’s her grandmother’s recipe.',
    'It is! But I put in too much garlic. Do you want to try it?',
    'Say just a little bit, and tell her it’s tasty.',
    'Isn’t it too salty?',
    'Say no, it’s very good.',
    'Great! Have you put the glasses on the table?',
    'Say you have, and make a toast.',
  ],
}
