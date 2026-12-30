import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(4)

export const b04: Block = {
  id: 4,
  level: 1,
  title: 'Дім і родина',
  words: [
    word('mother', 'noun', 'mother', 'мама, матір', 'My mother is from Lviv.', 'Моя мама зі Львова.', { alts: ['mum'], note: 'Удома кажуть *mum*.' }),
    word('father', 'noun', 'father', 'тато, батько', 'His father is a doctor.', 'Його тато – лікар.', { alts: ['dad'], note: 'Удома кажуть *dad*.' }),
    word('brother', 'noun', 'brother', 'брат', 'I’ve got two brothers.', 'У мене два брати.'),
    word('sister', 'noun', 'sister', 'сестра', 'Is that your sister?', 'То твоя сестра?'),
    word('have', 'verb', 'have', 'мати (щось)', 'We have a big family.', 'У нас велика родина.', { alts: ['have got'] }),

    word('husband', 'noun', 'husband', 'чоловік (у шлюбі)', 'Her husband cooks every day.', 'Її чоловік щодня готує.'),
    word('wife', 'noun', 'wife', 'дружина', 'My wife is from London.', 'Моя дружина з Лондона.'),
    word('house', 'noun', 'house', 'будинок', 'They’ve got a house by the sea.', 'У них є будинок біля моря.', { note: '*House* – це споруда, а *home* – дім, де ви живете: *I’m at home.*' }),
    word('garden', 'noun', 'garden', 'сад (біля дому)', 'The children are in the garden.', 'Діти в саду.', { note: 'Так називають і звичайне подвір’я з травою за будинком.' }),
    word('quiet', 'adj', 'quiet', 'тихий', 'It’s very quiet here.', 'Тут дуже тихо.'),

    word('flat', 'noun', 'flat', 'квартира', 'Our flat is small but nice.', 'Наша квартира маленька, але гарна.'),
    word('room', 'noun', 'room', 'кімната', 'This room is cold.', 'Ця кімната холодна.'),
    word('bedroom', 'noun', 'bedroom', 'спальня', 'The flat has got two bedrooms.', 'У квартирі дві спальні.', { note: 'Розмір житла в Британії рахують спальнями, а не кімнатами.' }),
    word('key', 'noun', 'key', 'ключ', 'Where are my keys?', 'Де мої ключі?'),
    word('sleep', 'verb', 'sleep', 'спати', 'I don’t sleep well.', 'Я погано сплю.'),

    word('kitchen', 'noun', 'kitchen', 'кухня', 'Mum is in the kitchen.', 'Мама на кухні.'),
    word('bathroom', 'noun', 'bathroom', 'ванна кімната', 'The bathroom is upstairs.', 'Ванна кімната нагорі.'),
    word('cook', 'verb', 'cook', 'готувати (їжу)', 'Who cooks at home?', 'Хто у вас удома готує?'),
    word('clean', 'verb', 'clean', 'прибирати, чистити', 'I clean the flat on Saturdays.', 'Щосуботи я прибираю у квартирі.'),
    word('old', 'adj', 'old', 'старий', 'It’s a very old house.', 'Це дуже старий будинок.'),
  ],
  phrases: [
    phrase('come-in', 'Come in!', 'Заходьте!', 'Hi, Kate! Come in!', 'Привіт, Кейт! Заходь!', { alts: ['Do come in'] }),
    phrase('at-home', 'Make yourself at home!', 'Почувайтеся як удома!', 'Sit down and make yourself at home!', 'Сідайте й почувайтеся як удома!', { alts: ['Make yourselves at home'] }),
    phrase('how-old', 'How old are you?', 'Скільки вам років?', '– How old are you? – I’m thirty.', '– Скільки вам років? – Тридцять.', { note: 'Про вік кажуть із *be*: *I’m thirty*, дослівно «я є тридцять».' }),
    phrase('children', 'Have you got any children?', 'У вас є діти?', '– Have you got any children? – Yes, two.', '– У вас є діти? – Так, двоє.', { alts: ['Do you have any children', 'Have you got children', 'Do you have children', 'Have you got any kids', 'Do you have any kids', 'Have you got kids', 'Do you have kids'] }),
  ],
  saying: saying('no-place', 'There’s no place like home.', 'Усюди добре, а вдома найкраще.', 'I’m so happy to be back. There’s no place like home!', 'Я такий радий повернутися. Усюди добре, а вдома найкраще!', { alts: ['There is no place like home'], note: 'Дослівно: «Немає місця, подібного до дому».' }),
  slang: [
    slang('loo', 'friendly', 'loo', 'туалет', 'Where’s the loo, please?', 'А де тут туалет?', { alts: ['toilet'], note: 'Просте домашнє слово, цілком пристойне. Так кажуть і в гостях, і в пабі.' }),
    slang('telly', 'friendly', 'telly', 'телик', 'What’s on telly tonight?', 'Що сьогодні ввечері по телику?', { alts: ['TV'] }),
  ],
  grammar: {
    title: 'Have got; my, your; ’s',
    tables: [{ title: 'Чий?', rows: [['I', 'my'], ['you', 'your'], ['he', 'his'], ['she', 'her'], ['it', 'its'], ['we', 'our'], ['they', 'their']] }],
    body: [
      '«У мене є» – це *I’ve got*, дослівно «я маю»: *I’ve got a sister.* З *he, she, it* – *has got*: *She’s got a brother.*',
      'У запитанні *have* виходить наперед, а щоб заперечити, додайте *not*: *Have you got a key? I haven’t got a key.*',
      'Можна сказати й просто *have*: *I have a sister. Do you have a key?* Та в британській розмові *have got* звучить частіше.',
      '*My, your, his, her, our, their* не змінюються: *my brother*, *my sister*, *my keys*.',
      'Слова «свій» немає, треба сказати, чий саме: *Tom loves his wife.* – «Том любить свою дружину».',
      'Власник стоїть попереду, з *’s*: *Tom’s flat* – «квартира Тома», *my sister’s room* – «кімната моєї сестри».',
    ],
    gaps: [
      gap(1, 'I’ve ___ two sisters.', 'got', 'У мене дві сестри.'),
      gap(2, 'She ___ got a big kitchen.', 'has', 'У неї велика кухня.', 'have'),
      gap(3, '___ you got a garden?', 'Have', 'У вас є сад?', 'have'),
      gap(4, 'We ___ got a key.', 'haven’t', 'У нас немає ключа.', 'not have', ['have not']),
      gap(5, 'This is my brother. ___ name is Ben.', 'His', 'Це мій брат. Його звати Бен.'),
      gap(6, 'My sister loves ___ husband.', 'her', 'Моя сестра любить свого чоловіка.'),
      gap(7, 'They love ___ old house.', 'their', 'Вони люблять свій старий будинок.'),
      gap(8, 'We like it here. ___ flat is very quiet.', 'Our', 'Нам тут подобається. Наша квартира дуже тиха.'),
      gap(9, 'This is ___ room.', 'Tom’s', 'Це кімната Тома.', 'Tom'),
      gap(10, 'My ___ name is Anna.', 'mother’s', 'Мою маму звати Анна.', 'mother'),
      gap(11, 'He ___ got a brother.', 'hasn’t', 'У нього немає брата.', 'not have', ['has not']),
      gap(12, 'Is this ___ key?', 'your', 'Це ваш ключ?'),
    ],
  },
  conversation: [
    them('Hi! Come in and make yourself at home!', 'Привіт! Заходьте й почувайтеся як удома!'),
    write('Подякуйте й скажіть, що квартира дуже гарна.', 'Thank you! Your flat is very nice', 'Thanks! Your flat is very nice', 'Thank you! Your flat is really nice', 'Thanks! Your flat is really nice', 'Thank you! Your flat is lovely', 'Thanks! Your flat is lovely', 'Thank you! Your flat is beautiful', 'Thanks! Your flat is beautiful', 'Thank you! Your flat is very beautiful', 'Thanks! Your flat is very beautiful', 'Thank you! The flat is very nice', 'Thanks! The flat is very nice', 'Thank you! You’ve got a very nice flat', 'Thanks! You’ve got a very nice flat', 'Thank you! You have a very nice flat', 'Thank you! What a nice flat', 'Thanks! What a nice flat', 'Thank you! What a lovely flat', 'Thanks! What a lovely flat'),
    them('It’s old, but it’s quiet. And this is the kitchen.', 'Вона стара, зате тиха. А це кухня.'),
    pick('Похваліть кухню й спитайте, хто готує.', 'It’s lovely! Who cooks?', 'It’s lovely! Who cook?', 'It’s lovely! Who does cooks?'),
    them('My husband. He cooks every day!', 'Мій чоловік. Він готує щодня!'),
    pick('Скажіть, що ваш брат теж готує, а ви – ні.', 'My brother cooks too, but I don’t.', 'My brother cook too, but I don’t.', 'My brother cooks too, but I not.'),
    them('Have you got a big family?', 'У вас велика родина?'),
    write('Скажіть, що у вас брат і дві сестри.', 'I’ve got a brother and two sisters', 'Yes, I’ve got a brother and two sisters', 'I have a brother and two sisters', 'Yes, I have a brother and two sisters', 'I’ve got one brother and two sisters', 'Yes, I’ve got one brother and two sisters', 'I have one brother and two sisters', 'Yes, I have one brother and two sisters'),
    them('How nice! Do you want a cup of tea?', 'Як гарно! Хочете чашку чаю?'),
    write('Погодьтеся й спитайте, де туалет.', 'Yes, please! Where’s the loo?', 'Yes, please! Where is the loo', 'Yes, please! Where’s the toilet', 'Yes, please! Where is the toilet', 'Yes, please! Where’s the bathroom', 'Yes, please! Where is the bathroom', 'Yes, please! And where’s the loo', 'Yes, please! And where is the loo', 'Yes, please! And where’s the toilet', 'Yes, please! And where is the toilet', 'Yes, thank you! Where’s the loo', 'Yes, thank you! Where is the loo', 'Yes, thank you! Where’s the toilet', 'Yes, thank you! Where is the toilet'),
  ],
}
