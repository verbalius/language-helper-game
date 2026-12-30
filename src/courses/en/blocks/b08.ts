import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(8)

export const b08: Block = {
  id: 8,
  level: 2,
  title: 'Що ви робили вчора?',
  words: [
    word('yesterday', 'adv', 'yesterday', 'учора', 'It was cold yesterday.', 'Учора було холодно.'),
    word('party', 'noun', 'party', 'вечірка', 'The party starts at eight.', 'Вечірка починається о восьмій.'),
    word('meet', 'verb', 'meet', 'зустрічати; знайомитися', 'I met my wife in London.', 'Я познайомився з дружиною в Лондоні.'),
    word('great', 'adj', 'great', 'чудовий', 'That’s a great idea!', 'Це чудова думка!', { alts: ['wonderful', 'brilliant', 'fantastic', 'excellent', 'amazing'] }),
    word('together', 'adv', 'together', 'разом', 'We went home together.', 'Ми пішли додому разом.'),

    word('film', 'noun', 'film', 'фільм', 'It was a good film.', 'Це був добрий фільм.'),
    word('see', 'verb', 'see', 'бачити', 'I saw your brother yesterday.', 'Учора я бачила твого брата.', { note: 'Про фільм у кіно теж кажуть *see*: *I saw a film.*' }),
    word('think', 'verb', 'think', 'думати', 'I thought it was Sunday.', 'Я думав, що сьогодні неділя.'),
    word('boring', 'adj', 'boring', 'нудний', 'The book was so boring!', 'Книжка була така нудна!'),
    word('funny', 'adj', 'funny', 'смішний, кумедний', 'He’s a very funny man.', 'Він дуже кумедний чоловік.'),

    word('restaurant', 'noun', 'restaurant', 'ресторан', 'We had dinner in a restaurant.', 'Ми повечеряли в ресторані.'),
    word('photo', 'noun', 'photo', 'фотографія', 'I took lots of photos.', 'Я зробив багато фотографій.', { alts: ['picture'], note: 'Фото «беруть»: *take a photo*.' }),
    word('beach', 'noun', 'beach', 'пляж', 'They went to the beach.', 'Вони пішли на пляж.', { note: 'Тягніть довге «і»: з коротким виходить груба лайка.' }),
    word('ago', 'adv', 'ago', 'тому (про час)', 'We met two years ago.', 'Ми познайомилися два роки тому.'),
    word('tell', 'verb', 'tell', 'розповідати, казати (комусь)', 'She told me everything.', 'Вона мені все розповіла.', { note: 'Після *tell* одразу кажуть кому: *tell me*, *tell Tom*.' }),

    word('night', 'noun', 'night', 'ніч', 'It was a cold night.', 'Ніч була холодна.', { note: '*Last night* – це і «минулої ночі», і «вчора ввечері».' }),
    word('lose', 'verb', 'lose', 'губити, втрачати', 'I lost my keys.', 'Я загубив ключі.'),
    word('find', 'verb', 'find', 'знаходити', 'Did you find your phone?', 'Ти знайшла свій телефон?'),
    word('forget', 'verb', 'forget', 'забувати', 'Sorry, I forgot your name.', 'Вибачте, я забув, як вас звати.'),
    word('bring', 'verb', 'bring', 'приносити', 'Ben brought a cake.', 'Бен приніс торт.'),
  ],
  phrases: [
    phrase('weekend', 'How was your weekend?', 'Як минули вихідні?', 'Morning, Kate! How was your weekend?', 'Доброго ранку, Кейт! Як минули вихідні?', { note: 'Класичне запитання понеділка на роботі.' }),
    phrase('guess-what', 'Guess what!', 'Уявляєш!', 'Guess what! I met your boss.', 'Уявляєш! Я познайомився з твоїм шефом.', { note: 'Дослівно «Вгадай що!» Так починають новину.' }),
    phrase('great-time', 'I had a great time.', 'Я чудово провів час.', 'Thank you for the party. I had a great time.', 'Дякую за вечірку. Я чудово провів час.', { alts: ['I had a lovely time', 'I had a wonderful time', 'I had a really good time'] }),
    phrase('dont-remember', 'I don’t remember.', 'Я не пам’ятаю.', 'What did he say? I don’t remember.', 'Що він сказав? Я не пам’ятаю.', { alts: ['I can’t remember'] }),
  ],
  saying: saying('out-of-sight', 'Out of sight, out of mind.', 'Геть з очей – геть із серця.', 'He left and forgot us. Out of sight, out of mind.', 'Він поїхав і забув про нас. Геть з очей – геть із серця.', { note: 'Дослівно: «Поза полем зору – поза думками».' }),
  slang: [
    slang('boozer', 'friendly', 'boozer', 'паб, пивничка', 'We met at the boozer.', 'Ми зустрілися в пабі.', { alts: ['pub'], note: 'Так кажуть і про людину, яка любить випити.' }),
    slang('legless', 'friendly', 'legless', 'п’яний як чіп', 'Ben was legless last night.', 'Бен учора ввечері був п’яний як чіп.', { note: 'Дослівно «безногий»: ноги вже не тримають.' }),
  ],
  grammar: {
    title: 'Past simple: неправильні дієслова',
    tense: 'past',
    verbs: ['go', 'see'],
    body: [
      'Найуживаніші дієслова не мають *-ed*. Їхню минулу форму треба запам’ятати: *go – went*, *see – saw*, *have – had*.',
      'Легше вчити групами: *bring – brought*, *think – thought*, *buy – bought*; *tell – told*, *sell – sold*.',
      'Форма одна для всіх осіб: *I went*, *she went*, *they went*.',
      'Після *did* і *didn’t* – початкова форма: *Did you see Tom? I didn’t see him.*',
      'Коли це було, скажуть *yesterday*, *last week* або *ago*. *Ago* стоїть у кінці, як і наше «тому»: *two days ago*.',
      '*Was* і *were* обходяться без *did*: *Was it funny? It wasn’t boring.*',
    ],
    gaps: [
      gap(1, 'Yesterday we ___ to the beach.', 'went', 'Учора ми ходили на пляж.', 'go'),
      gap(2, 'I ___ a great film last night.', 'saw', 'Учора ввечері я бачив чудовий фільм.', 'see'),
      gap(3, 'She ___ her phone yesterday.', 'lost', 'Учора вона загубила телефон.', 'lose'),
      gap(4, 'Did you ___ a good time?', 'have', 'Ви добре провели час?', 'have'),
      gap(5, 'He ___ us a funny story.', 'told', 'Він розповів нам смішну історію.', 'tell'),
      gap(6, 'They ___ at a party a year ago.', 'met', 'Вони познайомилися на вечірці рік тому.', 'meet'),
      gap(7, 'Sorry, I ___ to call you yesterday.', 'forgot', 'Вибач, учора я забула тобі зателефонувати.', 'forget'),
      gap(8, 'We ___ a nice restaurant last week.', 'found', 'Минулого тижня ми знайшли гарний ресторан.', 'find'),
      gap(9, 'Kate ___ a cake to the party.', 'brought', 'Кейт принесла на вечірку торт.', 'bring'),
      gap(10, 'I didn’t ___ your photo.', 'see', 'Я не бачила твоєї фотографії.', 'see'),
      gap(11, 'We bought this house three years ___.', 'ago', 'Ми купили цей будинок три роки тому.'),
      gap(12, 'I ___ the film was boring.', 'thought', 'Я подумав, що фільм нудний.', 'think'),
    ],
  },
  conversation: [
    them('Hi! What did you do yesterday?', 'Привіт! Що ви робили вчора?'),
    write('Скажіть, що ходили на вечірку.', 'I went to a party', 'I went to a party yesterday', 'Yesterday I went to a party', 'I was at a party', 'We went to a party'),
    them('Nice! Was it good?', 'Гарно! Вам сподобалося?'),
    pick('Скажіть: так, ви чудово провели час.', 'Yes, I had a great time!', 'Yes, I haved a great time!', 'Yes, I did had a great time!'),
    them('Who did you meet there?', 'З ким ви там познайомилися?'),
    pick('Скажіть, що з Беном і що він дуже кумедний.', 'I met Ben. He’s very funny.', 'I meeted Ben. He’s very funny.', 'I met Ben. He’s very boring.'),
    them('Oh, I know Ben! Did you take any photos?', 'О, я знаю Бена! А ви фотографували?'),
    write('Скажіть: ні, ви забули телефон.', 'No, I forgot my phone', 'I forgot my phone', 'No, I didn’t. I forgot my phone', 'No, I left my phone at home', 'No, I didn’t. I left my phone at home'),
    them('Never mind, I’ve got a photo of Ben. Look!', 'Нічого, у мене є фото Бена. Дивіться!'),
    write('Скажіть, що це чудове фото.', 'That’s a great photo', 'That is a great photo', 'It’s a great photo', 'It is a great photo', 'This is a great photo', 'What a great photo', 'Great photo', 'That’s a great picture', 'That is a great picture', 'It’s a great picture', 'It is a great picture', 'What a great picture', 'That’s a lovely photo', 'That is a lovely photo', 'What a lovely photo'),
  ],
}
