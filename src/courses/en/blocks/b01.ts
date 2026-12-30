import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(1)

export const b01: Block = {
  id: 1,
  level: 1,
  title: 'Знайомство',
  words: [
    word('name', 'noun', 'name', 'ім’я', 'My name is Emma.', 'Мене звати Емма.'),
    word('friend', 'noun', 'friend', 'друг, подруга', 'Tom is my friend.', 'Том – мій друг.'),
    word('new', 'adj', 'new', 'новий', 'This is my new friend, Ben.', 'Це мій новий друг Бен.'),
    word('happy', 'adj', 'happy', 'щасливий', 'I’m so happy today!', 'Я сьогодні така щаслива!'),
    word('be', 'verb', 'be', 'бути', 'It’s nice to be here.', 'Приємно тут бути.', { note: 'Форми цього дієслова зовсім не схожі на нього самого: *am*, *are*, *is*.' }),

    word('people', 'noun', 'people', 'люди', 'The people here are lovely.', 'Люди тут чудові.', { note: 'Це множина: *people are*. Одна людина – *person*.' }),
    word('man', 'noun', 'man', 'чоловік', 'Who is that man?', 'Хто той чоловік?', { note: 'Множина: *men*.' }),
    word('woman', 'noun', 'woman', 'жінка', 'That woman is my teacher.', 'Та жінка – моя вчителька.', { note: 'Множина: *women*, читається «вімін».' }),
    word('child', 'noun', 'child', 'дитина', 'She’s only a child.', 'Вона ще дитина.', { alts: ['kid'], note: 'Множина: *children*.' }),
    word('here', 'adv', 'here', 'тут', 'Tom isn’t here.', 'Тома тут немає.'),

    word('country', 'noun', 'country', 'країна', 'Ukraine is a big country.', 'Україна – велика країна.'),
    word('city', 'noun', 'city', 'велике місто', 'London is a very big city.', 'Лондон – дуже велике місто.', { note: 'Менше місто – *town*.' }),
    word('live', 'verb', 'live', 'жити', 'I live in Kyiv.', 'Я живу в Києві.'),
    word('neighbour', 'noun', 'neighbour', 'сусід, сусідка', 'Our neighbours are nice.', 'Наші сусіди приємні.'),
    word('tired', 'adj', 'tired', 'втомлений', 'I’m a bit tired.', 'Я трохи втомився.'),

    word('language', 'noun', 'language', 'мова', 'English is a beautiful language.', 'Англійська – гарна мова.'),
    word('speak', 'verb', 'speak', 'говорити, розмовляти', 'Do you speak English?', 'Ви розмовляєте англійською?', { alts: ['talk'] }),
    word('understand', 'verb', 'understand', 'розуміти', 'Sorry, I don’t understand.', 'Перепрошую, я не розумію.'),
    word('know', 'verb', 'know', 'знати', 'I don’t know her name.', 'Я не знаю, як її звати.', { note: 'Перша *k* не читається.' }),
    word('really', 'adv', 'really', 'справді', 'Are you really from London?', 'Ви справді з Лондона?'),
  ],
  phrases: [
    phrase('nice-to-meet', 'Nice to meet you!', 'Приємно познайомитися!', 'Hi, I’m Kate. Nice to meet you!', 'Привіт, я Кейт. Приємно познайомитися!', { alts: ['Pleased to meet you', 'It’s nice to meet you', 'It is nice to meet you'] }),
    phrase('where-from', 'Where are you from?', 'Звідки ви?', '– Where are you from? – Ukraine.', '– Звідки ви? – З України.'),
    phrase('how-are-you', 'How are you?', 'Як справи?', 'Hi, Ben! How are you?', 'Привіт, Бене! Як справи?', { alts: ['How are things', 'How’s it going', 'How is it going'], note: 'Це радше привітання. Досить відповісти *Fine, thanks!*' }),
    phrase('say-again', 'Could you say that again?', 'Можете повторити?', 'Sorry, could you say that again?', 'Перепрошую, можете повторити?', { alts: ['Can you say that again', 'Could you repeat that', 'Can you repeat that'] }),
  ],
  saying: saying('small-world', 'It’s a small world.', 'Світ тісний.', 'You know my sister? It’s a small world!', 'Ви знаєте мою сестру? Світ тісний!', { alts: ['It is a small world', 'Small world'], note: 'Дослівно: «Це маленький світ».' }),
  slang: [
    slang('mate', 'friendly', 'mate', 'друже, приятель', 'Hi, mate! How are you?', 'Привіт, друже! Як справи?', { note: 'Так звертаються навіть до незнайомих, найчастіше чоловіки.' }),
    slang('bloke', 'friendly', 'bloke', 'чолов’яга, мужик', 'Your neighbour is a nice bloke.', 'Твій сусід – класний мужик.'),
  ],
  grammar: {
    title: 'Дієслово to be: am, are, is',
    tense: 'present',
    verbs: ['be', 'live'],
    body: [
      'Українською кажемо «я втомлений» без дієслова. В англійській без дієслова речення не буває: *I am tired.*',
      'Форм три: *I am*, *he / she / it is*, *you / we / they are*. *You* – це і «ти», і «ви», завжди з *are*.',
      'У розмові форми скорочують: *I’m*, *you’re*, *she’s*, *we’re*, *they’re*.',
      'Щоб заперечити, додайте *not*: *I’m not tired. He isn’t here. They aren’t happy.*',
      'У запитанні дієслово виходить наперед: *You are new. – Are you new?*',
      '*He* і *she* – це про людей. Про речі, міста й країни кажуть *it*: *I like London. It’s a big city.*',
    ],
    gaps: [
      gap(1, 'I ___ from Ukraine.', 'am', 'Я з України.', 'be'),
      gap(2, 'She ___ my neighbour.', 'is', 'Вона моя сусідка.', 'be'),
      gap(3, 'We ___ friends.', 'are', 'Ми друзі.', 'be'),
      gap(4, '___ you tired?', 'Are', 'Ви втомилися?', 'be'),
      gap(5, 'Tom and Kate ___ here.', 'are', 'Том і Кейт тут.', 'be'),
      gap(6, 'This is Emma. ___ is my friend.', 'She', 'Це Емма. Вона моя подруга.'),
      gap(7, 'I know that man. ___ is my neighbour.', 'He', 'Я знаю того чоловіка. Він мій сусід.'),
      gap(8, 'London ___ a big city.', 'is', 'Лондон – велике місто.', 'be'),
      gap(9, 'I’m ___ tired.', 'not', 'Я не втомився.'),
      gap(10, 'Where ___ you from?', 'are', 'Звідки ви?', 'be'),
      gap(11, 'I live in Lisbon. ___ is a beautiful city.', 'It', 'Я живу в Лісабоні. Це гарне місто.'),
      gap(12, 'They ___ here.', 'aren’t', 'Їх тут немає.', 'not be', ['are not']),
    ],
  },
  conversation: [
    them('Hi! Are you new here?', 'Вітаю! Ви тут нещодавно?'),
    write('Скажіть: так, ви новий сусід (нова сусідка).', 'Yes, I’m your new neighbour', 'Yes, I’m the new neighbour', 'Yes, I’m a new neighbour', 'I’m your new neighbour', 'I’m the new neighbour', 'Yes, I am. I’m your new neighbour', 'Yes, I’m new here. I’m your new neighbour'),
    them('Nice to meet you! I’m Kate.', 'Приємно познайомитися! Я Кейт.'),
    pick('Скажіть, що вам теж приємно, і спитайте, як справи.', 'Nice to meet you too! How are you?', 'Nice to meet you too! How is you?', 'Nice to meet you too! How you are?'),
    them('I’m fine, thanks! Are you from London?', 'Усе добре, дякую! Ви з Лондона?'),
    write('Скажіть, що ні, ви не з Лондона.', 'No, I’m not from London', 'I’m not from London', 'No, I’m not'),
    them('You speak really good English!', 'Ви справді гарно розмовляєте англійською!'),
    pick('Подякуйте й скажіть, що розумієте не все.', 'Thank you! But I don’t understand everything.', 'Thank you! But I not understand everything.', 'Thank you! But I’m not understand everything.'),
    them('Don’t worry! That man is my friend Ben. Do you know him?', 'Не страшно! Той чоловік – мій друг Бен. Ви його знаєте?'),
    write('Скажіть, що ні, ви його не знаєте.', 'No, I don’t know him', 'I don’t know him', 'No, I don’t', 'No, I don’t know Ben'),
  ],
}
