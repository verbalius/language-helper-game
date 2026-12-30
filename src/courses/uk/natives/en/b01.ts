import type { BlockPack } from '../../../../content/native.ts'

export const b01: BlockPack = {
  title: 'At the café',
  items: [
    ['coffee', 'This is my coffee.', 'Ukrainian has no articles: *ка́ва* is ‘coffee’, ‘a coffee’ and ‘the coffee’.'],
    ['tea', 'The tea is very hot.'],
    ['water', 'Here’s your water.'],
    ['bread', 'This is good bread.'],
    ['this is, it’s', 'Is this tea or coffee?', 'In the present, ‘is’ is simply left out: *Це ка́ва* is literally ‘this coffee’.'],

    ['yes', 'Yes, this is my tea.'],
    ['no', 'No, this isn’t my coffee.', '*Ні* answers a question, like ‘no’; *не* is ‘not’ and goes before the word it denies.'],
    ['good', 'Good afternoon!', '*До́брий день* is literally ‘good day’. It’s the normal polite hello for most of the day.'],
    ['very', 'It’s very tasty!'],
    ['milk', 'The milk is cold.'],

    ['drink', 'I drink coffee in the morning.'],
    ['with', 'A coffee with milk, please.', 'After *з* the next word changes its ending: *молоко́*, but *з молоко́м*. For now, learn the whole expression.'],
    ['without', 'Tea without sugar.'],
    ['sugar', 'Where’s the sugar?'],
    ['juice', 'The juice is very cold.'],

    ['hot', 'Hot borscht is delicious.'],
    ['tasty, delicious', 'What delicious bread!'],
    ['small cake, pastry', 'This cake is delicious.'],
    ['another, more; still', 'Another coffee, please.'],
    ['bill', 'Can I have the bill?'],

    ['Please. / You’re welcome.', 'A coffee, please.', 'You say it when you ask for something, when you hand something over (‘here you are’) and in reply to *дя́кую*.'],
    ['Thank you!', 'Thank you, it’s delicious!'],
    ['Can I have a coffee with milk?', 'Good afternoon! Can I have a coffee with milk?', '*Мо́жна* means ‘it’s possible’ or ‘may I’. It’s the easiest way to ask for something politely.'],
    ['How much do I owe you?', 'Thank you! How much do I owe you?'],

    ['Bread is the staff of life.', 'Don’t throw it away! Bread is the staff of life.', 'Literally: ‘Bread is the head of everything.’ In Ukraine, bread is treated with great respect.'],

    ['Cool!', 'You’re here already? Cool!', 'You’ll also hear *кла́сно*.'],
    ['Let’s! Go on, then!', 'Another coffee? – Go on, then!', 'It’s also a way to say goodbye on the phone: *Ну, дава́й!*'],
  ],
  grammar: {
    title: 'Masculine, feminine and neuter',
    body: [
      'There’s no ‘a’ or ‘the’ and, in the present, no ‘am’, ‘is’ or ‘are’: *Це чай.* – ‘This is tea.’ *Я Марі́я.* – ‘I’m Maria.’',
      'Unlike in English, every noun has a gender, and the last letter usually shows it. A consonant means masculine: *чай*, *хліб*. *-а* or *-я* means feminine: *ка́ва*. *-о* or *-е* means neuter: *молоко́*.',
      '‘My’ changes to match the thing you own: *мій чай*, *моя́ ка́ва*, *моє́ молоко́*. ‘Your’, to a friend, works the same way: *твій*, *твоя́*, *твоє́*.',
      'So do adjectives: *смачни́й хліб*, *смачна́ ка́ва*, *смачне́ молоко́*.',
      'To say ‘not’, put *не* in front: *Це не чай.* – ‘This isn’t tea.’',
      'Things aren’t all ‘it’. The pronoun follows the gender: bread is *він*, water is *вона́* and milk is *воно́*.',
    ],
    tables: [
      { title: 'Masculine: чай', rows: [['my', 'мій'], ['your', 'твій'], ['tasty', 'смачни́й'], ['he, it', 'він']] },
      { title: 'Feminine: ка́ва', rows: [['my', 'моя́'], ['your', 'твоя́'], ['tasty', 'смачна́'], ['she, it', 'вона́']] },
      { title: 'Neuter: молоко́', rows: [['my', 'моє́'], ['your', 'твоє́'], ['tasty', 'смачне́'], ['it', 'воно́']] },
    ],
  },
  gaps: [
    'This is my tea.',
    'This is my coffee.',
    'This is my milk.',
    'Where’s your juice?',
    'Where’s your water?',
    'This coffee is delicious.',
    'This cake is delicious.',
    'The water is hot.',
    'This isn’t coffee, it’s tea.',
    'Where’s the bread? – Here it is.',
    'Where’s the coffee? – Here it is.',
  ],
  hints: { 1: 'my', 2: 'my', 3: 'my', 4: 'your (to a friend)', 5: 'your (to a friend)', 9: 'not', 10: 'it', 11: 'it' },
  conversation: [
    'Good afternoon!',
    'Say hello and ask for a coffee, please.',
    'With milk?',
    'Say yes, with milk and without sugar.',
    'Here’s your coffee. A cake as well?',
    'Say no, thank you.',
    'So, is it good?',
    'Say yes, the coffee is delicious.',
    'Thank you! Anything else?',
    'Ask how much you owe.',
  ],
}
