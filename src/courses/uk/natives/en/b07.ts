import type { BlockPack } from '../../../../content/native.ts'

export const b07: BlockPack = {
  title: 'In the kitchen',
  items: [
    ['food', 'The food is already on the table.'],
    ['breakfast', 'Breakfast is ready!'],
    ['lunch', 'We’re having borscht for lunch.'],
    ['dinner', 'Dinner was delicious.'],
    ['borscht, beetroot soup', 'Mum’s making borscht.', 'Ukraine’s best-loved dish. You eat it with *смета́на*, soured cream.'],

    ['egg', 'I have an egg for breakfast.'],
    ['butter', 'Bread and butter, please.'],
    ['salt', 'Where’s the salt?', 'It’s feminine, though it doesn’t end in *-а* or *-я*.'],
    ['onion, onions', 'I don’t like onions.', 'Like *карто́пля*, it’s singular even when you mean several.'],
    ['filled dumpling', 'Potato dumplings are my favourite food.', 'You nearly always order them in the plural: *варе́ники*.'],

    ['eat', 'What are you eating?'],
    ['cook, prepare', 'Dad’s cooking today.'],
    ['cut', 'I’m cutting the bread.'],
    ['wash', 'Who’s washing the dishes?'],
    ['table', 'The table is big, there’s plenty of room.'],

    ['spoon', 'Could I have a spoon, please?'],
    ['glass', 'A glass of water, please.'],
    ['there isn’t, there aren’t', 'There’s no milk.', 'The opposite of *є*. ‘I don’t have’ is *у ме́не нема́є*.'],
    ['hungry', 'I’m very hungry!', 'Don’t mix it up with *холо́дний*, ‘cold’.'],
    ['cold', 'The soup is already cold.'],

    ['Enjoy your meal!', 'Here’s your borscht. Enjoy your meal!', 'In Ukraine you say it at almost every meal.'],
    ['I don’t eat meat.', 'Sorry, I don’t eat meat.'],
    ['Can I have a little more?', 'It’s so tasty! Can I have a little more?'],
    ['Cheers! (a toast)', 'To friends! Cheers!', 'Literally: ‘Let us be!’ The answer is *Гей!*'],

    ['Appetite comes with eating.', 'Not hungry? Appetite comes with eating.', 'Literally: ‘Appetite comes during the meal.’'],

    ['Yum!', 'Did you make this? Yum!'],
    ['scoff, nosh', 'What are we going to scoff?', 'Only among close friends.'],
  ],
  grammar: {
    title: 'The genitive: there’s no, without, a glass of',
    body: [
      'The genitive is the case you’ll use most. It comes after *нема́є*, *без*, *бага́то*, *до*, *від* and *бі́ля*. It also does the job of ‘of’, with no extra word: *скля́нка води́* – ‘a glass of water’.',
      'Feminine: *-а* becomes *-и*, *-я* becomes *-і*. *Ка́ва – без ка́ви*, *цибу́ля – без цибу́лі*.',
      'Neuter: *-о* becomes *-а*. *Молоко́ – нема́є молока́*, *м’я́со – без м’я́са*.',
      'Masculine: *-а* for people and many objects, *-у* for substances and ideas. *Брат – бра́та*, *цу́кор – цу́кру*, *час – ча́су*.',
      'In a negative sentence, the thing you don’t eat or don’t have often goes into the genitive: *Я не їм м’я́са.* It’s a little like ‘some’ turning into ‘any’ in English.',
      '*Ї́сти* is irregular: *їм, їси́, їсть, їмо́, їсте́, їдя́ть*.',
    ],
  },
  gaps: [
    'There’s no milk.',
    'Tea without sugar.',
    'A glass of water, please.',
    'Borscht without meat.',
    'Salad without onion.',
    'I don’t have a brother.',
    'We don’t have time.',
    'I don’t eat fish.',
    'They’re already eating.',
    'I’m making dinner today.',
  ],
  conversation: [
    'Sit down! Are you hungry?',
    'You’re Ana. Say you’re very hungry.',
    'We’ve got borscht with meat today.',
    'Say you don’t eat meat.',
    'Never mind! There are potato dumplings.',
    'Say that’s great and you like potatoes.',
    'Here you are, enjoy!',
    'Ask if you can have a little more.',
    'Of course! What will you have to drink?',
    'Ask for a glass of water, please.',
  ],
}
