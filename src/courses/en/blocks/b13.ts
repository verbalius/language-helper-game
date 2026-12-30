import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(13)

export const b13: Block = {
  id: 13,
  level: 3,
  title: 'Чи ви коли-небудь…?',
  words: [
    word('trip', 'noun', 'trip', 'поїздка', 'How was your trip to Scotland?', 'Як пройшла ваша поїздка до Шотландії?', { alts: ['journey'], note: '*Travel* – подорожі взагалі, *trip* – одна конкретна поїздка.' }),
    word('abroad', 'adv', 'abroad', 'за кордоном, за кордон', 'My sister lives abroad.', 'Моя сестра живе за кордоном.', { note: 'Без прийменника: *go abroad*.' }),
    word('culture', 'noun', 'culture', 'культура', 'I love learning about other cultures.', 'Я люблю дізнаватися про інші культури.'),
    word('experience', 'noun', 'experience', 'досвід; враження', 'It was a wonderful experience.', 'Це був чудовий досвід.'),
    word('adventure', 'noun', 'adventure', 'пригода (захоплива)', 'Life with him is an adventure.', 'Життя з ним – суцільна пригода.'),

    word('mountain', 'noun', 'mountain', 'гора', 'There’s snow on the mountain.', 'На горі лежить сніг.'),
    word('climb', 'verb', 'climb', 'підніматися, лізти вгору', 'We climbed to the top.', 'Ми піднялися на вершину.', { note: 'Кінцеве *b* не вимовляється.' }),
    word('island', 'noun', 'island', 'острів', 'Britain is a big island.', 'Британія – великий острів.', { note: '*S* не вимовляється.' }),
    word('swim', 'verb', 'swim', 'плавати', 'I learnt to swim when I was five.', 'Я навчився плавати в п’ять років.', { note: '*Swim – swam – swum*.' }),
    word('fly', 'verb', 'fly', 'літати, летіти', 'We’re flying to Italy tomorrow.', 'Завтра ми летимо до Італії.', { note: '*Fly – flew – flown*.' }),

    word('food', 'noun', 'food', 'їжа', 'The food here is really good.', 'Тут справді смачна їжа.'),
    word('try', 'verb', 'try', 'пробувати, намагатися', 'Try this cheese, it’s great.', 'Скуштуйте цей сир, він чудовий.'),
    word('strange', 'adj', 'strange', 'дивний', 'I heard a strange noise.', 'Я почув дивний звук.', { alts: ['weird', 'odd'] }),
    word('famous', 'adj', 'famous', 'відомий, знаменитий', 'This bridge is famous.', 'Цей міст знаменитий.', { alts: ['well-known'] }),
    word('visit', 'verb', 'visit', 'відвідувати', 'We visited three museums in one day.', 'За один день ми відвідали три музеї.'),

    word('break', 'verb', 'break', 'ламати, розбивати', 'Be careful, don’t break it!', 'Обережно, не розбийте!', { note: '*Break – broke – broken*. *Break your leg* – «зламати ногу».' }),
    word('just', 'adv', 'just', 'щойно', 'I’ve just seen your brother.', 'Я щойно бачив вашого брата.', { note: 'Буває й «просто, лише»: *It’s just water.*' }),
    word('already', 'adv', 'already', 'вже (у ствердженні)', 'I’ve already paid.', 'Я вже заплатив.'),
    word('yet', 'adv', 'yet', 'ще (не); вже (у питанні)', 'Are you ready yet?', 'Ви вже готові?', { note: 'Стоїть у кінці: *Not yet* – «ще ні».' }),
    word('ever', 'adv', 'ever', 'коли-небудь', 'Do you ever cook?', 'Ви коли-небудь готуєте?'),
  ],
  phrases: [
    phrase('ever-been', 'Have you ever been to London?', 'Ви коли-небудь бували в Лондоні?', 'Your English is great! Have you ever been to London?', 'У вас чудова англійська! Ви коли-небудь бували в Лондоні?'),
    phrase('never-heard', 'I’ve never heard of it.', 'Уперше про таке чую.', 'Haggis? I’ve never heard of it.', 'Хагіс? Уперше про таке чую.', { alts: ['I’ve never heard about it', 'I’ve never heard of that'] }),
    phrase('was-it-like', 'What was it like?', 'Ну і як воно було?', 'You swam in the sea in winter? What was it like?', 'Ви плавали в морі взимку? Ну і як воно було?', { alts: ['How was it'] }),
    phrase('worth-it', 'It was worth it.', 'Воно було того варте.', 'The tickets were expensive, but it was worth it.', 'Квитки були дорогі, але воно було того варте.'),
  ],
  saying: saying('bitten', 'Once bitten, twice shy.', 'Хто обпікся на молоці, той і на воду дмухає.', 'I’m not lending him money again. Once bitten, twice shy.', 'Я більше не позичатиму йому грошей. Хто обпікся на молоці, той і на воду дмухає.', { note: 'Дослівно: «Раз укушений, двічі боязкий».' }),
  slang: [
    slang('buzzing', 'friendly', 'buzzing', 'у захваті, на піднесенні', 'We’re flying to Italy tomorrow. I’m buzzing!', 'Завтра летимо до Італії. Я в захваті!', { note: 'Дослівно «дзижчати», як бджола.' }),
    slang('grim', 'friendly', 'grim', 'жахливий, гидкий', 'The food on the plane was grim.', 'Їжа в літаку була жахлива.'),
  ],
  grammar: {
    title: 'Досвід: present perfect',
    tense: 'perfect',
    verbs: ['try', 'fly'],
    body: [
      '*Have / has* + третя форма дієслова: *I have tried, she has flown*. У розмові скорочуємо: *I’ve tried, she’s flown*.',
      'Так говорять про досвід, коли байдуже, коли саме це було: *I’ve been to Scotland.* – «Я бував у Шотландії».',
      'Якщо час названо (*yesterday, last year, in May*), потрібен past simple: *I went to Scotland last year.* В українській минулий час той самий, в англійській – різний.',
      '*Ever* ставлять у питаннях. З *never* друге заперечення зайве: *I’ve never tried it.*',
      '*Just* і *already* стоять перед третьою формою, *yet* – у кінці: *I’ve already eaten. I haven’t eaten yet.*',
      '*She’s been to Paris* – з’їздила й повернулася. *She’s gone to Paris* – поїхала й досі там.',
    ],
    gaps: [
      gap(1, 'Have you ever ___ fish and chips?', 'tried', 'Ви коли-небудь куштували рибу з картоплею?', 'try'),
      gap(2, 'I’ve never ___ in the sea.', 'swum', 'Я ніколи не плавав у морі.', 'swim'),
      gap(3, 'She ___ visited three countries.', 'has', 'Вона відвідала три країни.', 'have'),
      gap(4, 'We ___ to Spain last year.', 'went', 'Торік ми їздили до Іспанії.', 'go'),
      gap(5, 'He’s just ___ a cup.', 'broken', 'Він щойно розбив чашку.', 'break'),
      gap(6, 'I haven’t finished ___.', 'yet', 'Я ще не закінчив.'),
      gap(7, 'I’ve ___ been abroad.', 'never', 'Я ніколи не був за кордоном.'),
      gap(8, 'They aren’t here, they’ve ___ home.', 'gone', 'Їх тут немає, вони пішли додому.', 'go'),
      gap(9, 'Have you ___ your keys?', 'lost', 'Ви загубили ключі?', 'lose'),
      gap(10, 'I ___ this film yesterday.', 'saw', 'Я бачив цей фільм учора.', 'see'),
      gap(11, 'She hasn’t ___ me yet.', 'called', 'Вона мені ще не телефонувала.', 'call'),
      gap(12, 'Have you ever ___ to an island?', 'been', 'Ви коли-небудь бували на острові?', 'be'),
    ],
  },
  conversation: [
    them('I’ve just come back from Scotland. Have you ever been?', 'Я щойно повернулася з Шотландії. Ти там бував?'),
    write('Скажіть, що ніколи там не були.', 'No, I’ve never been there', 'No, I’ve never been', 'I’ve never been there', 'No, never', 'No, I haven’t', 'No, I’ve never been to Scotland', 'I’ve never been to Scotland', 'No, I haven’t been there'),
    them('You must go! We climbed a mountain in the rain.', 'Обов’язково поїдь! Ми піднялися на гору під дощем.'),
    pick('Здивуйтеся і спитайте, як воно було.', 'In the rain? What was it like?', 'In the rain? How it was like?', 'In the rain? What has it like?'),
    them('Cold and wet, but beautiful. And we tried haggis!', 'Холодно й мокро, але гарно. А ще ми куштували хагіс!'),
    pick('Скажіть, що ніколи про таке не чули.', 'I’ve never heard of it.', 'I’ve never hear of it.', 'I haven’t never heard of it.'),
    them('It’s a famous Scottish dish. Strange, but good.', 'Це відома шотландська страва. Дивна, але смачна.'),
    write('Спитайте, чи зробили вони якісь фото.', 'Did you take any photos?', 'Have you taken any photos?', 'Did you take photos?', 'Did you take some photos?', 'Did you take any pictures?', 'Have you got any photos?', 'Do you have any photos?'),
    them('Hundreds! But I’ve broken my phone.', 'Сотні! Але я розбила телефон.'),
    pick('Поспівчувайте і спитайте, коли це сталося.', 'Oh no! When did you break it?', 'Oh no! When have you broken it?', 'Oh no! When you broke it?'),
  ],
}
