import type { BlockPack } from '../../../../content/native.ts'

export const b04: BlockPack = {
  title: 'At the shops',
  items: [
    ['shop', 'The shop is already open.'],
    ['market', 'This market is very old.'],
    ['money', 'Where’s my money?', 'It’s always plural in Ukrainian: *мої́ гро́ші*, literally ‘my moneys’.'],
    ['price', 'What’s the price?'],
    ['purchase, buy', 'It’s a good buy.'],

    ['apple', 'The apples are delicious.'],
    ['potato, potatoes', 'How much are the potatoes?', 'It’s singular, even for a whole sackful.'],
    ['meat', 'I don’t like meat.'],
    ['fish', 'Is this fish fresh?'],
    ['cheese', 'Some cheese, please.', 'It’s also the word for curd cheese, which goes into lots of Ukrainian sweet dishes.'],

    ['buy', 'I buy bread every day.'],
    ['cost', 'It costs a hundred hryvnias.', 'Ukraine’s currency is the *гри́вня*, ‘hryvnia’.'],
    ['look for', 'What are you looking for?', 'There’s no word for ‘for’: *шука́ти ка́ртку* is ‘to look for a card’.'],
    ['have', 'I have a card.', 'It means the same as *у ме́не є*.'],
    ['want', 'What do you want?'],

    ['how much, how many', 'How much is this?'],
    ['a lot, many, much', 'There are a lot of people here.', '*Бага́то* is about quantity; *ду́же*, ‘very’, is about degree: *ду́же до́брий*.'],
    ['expensive', 'Cheese is expensive today.'],
    ['cheap', 'This is a cheap shop.'],
    ['fresh', 'Is the bread fresh?'],

    ['How much does this cost?', 'Excuse me, how much does this cost?'],
    ['A kilo of apples, please.', 'Good afternoon! A kilo of apples, please.', '*Да́йте* is literally ‘give’. With *будь ла́ска* it’s perfectly polite in a shop.'],
    ['Can I pay by card?', 'A hundred hryvnias. – Can I pay by card?'],
    ['That’s all, thank you.', 'Anything else? – That’s all, thank you.'],

    ['Don’t buy a pig in a poke.', 'Have a look first! Don’t buy a pig in a poke.', 'Literally: ‘Don’t buy a cat in a sack.’'],

    ['dosh, cash', 'I’ve got no dosh at all.', 'Literally: ‘grannies’. Only for use among friends.'],
    ['freebie', 'Ooh, a freebie! I love freebies.'],
  ],
  grammar: {
    title: 'The accusative: what I buy, what I see',
    body: [
      'English shows who does what by word order. Ukrainian shows it by the ending of the word, and each of these roles is called a ‘case’. The accusative is the case for the thing you buy, see or want. English has a trace of this in ‘he’ and ‘him’.',
      'Feminine nouns in *-а* and *-я* always change: *-а* becomes *-у*, *-я* becomes *-ю*. *Це ка́ва.* – *Я п’ю ка́ву.*',
      'Masculine and neuter nouns for things stay the same: *Я купу́ю хліб і молоко́.*',
      'Masculine nouns for people and animals add *-а* or *-я*: *брат* – *Я люблю́ бра́та.*',
      'Verbs in *-ува́ти* lose *-ва-* in the present: *купува́ти – купу́ю, купу́єш*.',
      'After 2, 3 and 4 you use the plural: *дві гри́вні*. From 5 on there’s a special form: *п’ять гри́вень*.',
    ],
    tables: [{ title: 'Numbers', rows: [['1, 2, 3', 'оди́н, два, три'], ['4, 5, 6', 'чоти́ри, п’ять, шість'], ['7, 8, 9', 'сім, ві́сім, де́в’ять'], ['10', 'де́сять'], ['20, 50', 'два́дцять, п’ятдеся́т'], ['100, 1000', 'сто, ти́сяча']] }],
  },
  gaps: [
    'I drink coffee.',
    'We’re buying potatoes.',
    'I like fish.',
    'He’s looking for his brother.',
    'Some bread, please.',
    'I’m buying cheese.',
    'How much does the meat cost?',
    'I want tea.',
    'What do you want?',
    'I know your sister.',
  ],
  conversation: [
    'Good afternoon! What would you like?',
    'Ask for a kilo of apples, please.',
    'Here you are, they’re very fresh. Anything else?',
    'Ask how much the cheese costs.',
    'A hundred and fifty hryvnias.',
    'Say it’s expensive and that’s all.',
    'All right. That’s forty hryvnias, please.',
    'Ask if you can pay by card.',
    'Yes, of course.',
    'Say thank you and goodbye.',
  ],
}
