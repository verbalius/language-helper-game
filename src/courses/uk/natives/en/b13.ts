import type { BlockPack } from '../../../../content/native.ts'

export const b13: BlockPack = {
  title: 'The new home',
  items: [
    ['kitchen', 'The kitchen is small, but bright.'],
    ['bathroom, bath', 'Where’s the bathroom?', 'If it’s the toilet you need, ask *Де туале́т?* In many flats it’s a separate room.'],
    ['door', 'Close the door, please.', 'It’s always plural in Ukrainian: *две́рі відчи́нені*, ‘the door is open’.'],
    ['window', 'The window looks out on the park.'],
    ['key', 'I can’t find the key.'],

    ['bed', 'The bed is very comfortable.'],
    ['chair', 'We need another chair.'],
    ['wardrobe, cupboard', 'The clothes are in the wardrobe.'],
    ['fridge', 'The milk is in the fridge.'],
    ['floor, storey', 'We live on the second floor.', 'Ukrainians count from the ground floor, which is *пе́рший по́верх*, ‘the first’. So *тре́тій по́верх* is the British second floor.'],

    ['rent', 'How much is the rent?'],
    ['light; electricity', 'The electricity’s been off for an hour.'],
    ['be (located)', 'Where is the flat?'],
    ['open', 'Don’t open the window, it’s cold.', 'Only for doors, windows and the like. For a book, use *відкрива́ти*.'],
    ['close, shut', 'They close the shop at nine.'],

    ['stand', 'The lamp is on the table.', 'Where English says ‘is’, Ukrainian often says that things ‘stand’, ‘lie’ (*лежа́ти*) or ‘hang’ (*висі́ти*).'],
    ['lie, be lying', 'The cat is lying on the bed.'],
    ['under', 'The key is under the door.'],
    ['by, near', 'The table is by the window.'],
    ['comfortable, handy', 'This is a very comfortable chair.'],

    ['Is the flat still available to rent?', 'Good afternoon! Is the flat still available to rent?'],
    ['Can I have a look?', 'It’s an interesting flat. Can I have a look?'],
    ['Happy new home!', 'These flowers are for you. Happy new home!', 'You say it when you visit someone who’s just moved in. *Новосі́лля* is also the housewarming party.'],
    ['Our heating isn’t working.', 'Good morning! Our heating isn’t working.'],

    ['It’s no skin off my nose.', 'Don’t say ‘it’s no skin off my nose’, help!', 'Literally: ‘My house is at the edge of the village.’ It’s used to criticise people who don’t want to get involved.'],

    ['place, pad', 'Everyone back to my place!', 'Literally: ‘village house’.'],
    ['junk', 'Throw that junk out!'],
  ],
  grammar: {
    title: 'Where to, where and where from',
    body: [
      'Three questions, three answers: *куди́?* (where to), *де?* (where) and *зві́дки?* (where from). English can say ‘where’ for all three; Ukrainian can’t.',
      'Where to: *у* or *на* with the accusative, or *до* with the genitive. *Я йду на ку́хню.* – ‘I’m going to the kitchen.’',
      'Where: *у* or *на* with the locative. *Я на ку́хні.* – ‘I’m in the kitchen.’',
      'Where from: *з* or *від* with the genitive. *З* is for places, *від* mostly for people: *Я йду з ку́хні.* *Лист від ма́ми.*',
      '*Бі́ля* and *навпро́ти* take the genitive: *бі́ля вікна́*. *Під*, *над*, *за* and *пе́ред* take the instrumental when nothing is moving: *під столо́м*.',
      'In *стіл*, the *і* becomes *о* as soon as there’s an ending: *на столі́*. *Холоди́льник* becomes *у холоди́льнику*.',
    ],
  },
  gaps: [
    'Mum’s in the kitchen.',
    'I’m going to the kitchen.',
    'The table is by the window.',
    'The cat is sitting under the table.',
    'The key is on the table.',
    'I’ve just got back from work.',
    'This is a letter from my sister.',
    'The book is lying on the bed.',
    'They’re standing by the door.',
    'The clothes are in the wardrobe.',
  ],
  conversation: [
    'Ask if the flat is still available to rent.',
    'Yes, it is. Two rooms, a kitchen and a bathroom.',
    'Ask where it is.',
    'By the park, on the second floor.',
    'Ask how much the rent is.',
    'Ten thousand a month.',
    'Ask if the fridge works.',
    'Yes, everything’s new.',
    'Ask if you can have a look.',
    'Of course, come tomorrow.',
  ],
}
