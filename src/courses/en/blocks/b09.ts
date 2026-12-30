import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(9)

export const b09: Block = {
  id: 9,
  level: 2,
  title: 'У лікаря',
  words: [
    word('head', 'noun', 'head', 'голова', 'My head hurts.', 'У мене болить голова.', { note: 'Головний біль – *headache*: *I’ve got a headache.*' }),
    word('back', 'noun', 'back', 'спина', 'I hurt my back yesterday.', 'Учора я пошкодив спину.'),
    word('stomach', 'noun', 'stomach', 'живіт, шлунок', 'He’s got a stomach ache.', 'У нього болить живіт.', { alts: ['tummy'] }),
    word('throat', 'noun', 'throat', 'горло', 'I’ve got a sore throat.', 'У мене болить горло.'),
    word('tooth', 'noun', 'tooth', 'зуб', 'Which tooth is it?', 'Який саме зуб?', { note: 'Множина: *teeth*.' }),

    word('pain', 'noun', 'pain', 'біль', 'I’ve got a pain in my back.', 'У мене біль у спині.'),
    word('hurt', 'verb', 'hurt', 'боліти', 'Does it hurt here?', 'Тут болить?'),
    word('cough', 'noun', 'cough', 'кашель', 'That’s a nasty cough.', 'Недобрий у вас кашель.', { note: 'Читається «коф».' }),
    word('temperature', 'noun', 'temperature', 'температура', 'She’s got a temperature.', 'У неї температура.'),
    word('feel', 'verb', 'feel', 'почуватися', 'How do you feel today?', 'Як ви сьогодні почуваєтеся?'),

    word('chemist', 'noun', 'chemist', 'аптека; аптекар', 'Is there a chemist near here?', 'Тут поблизу є аптека?', { alts: ['pharmacy', 'chemist’s', 'pharmacist'] }),
    word('medicine', 'noun', 'medicine', 'ліки', 'Take this medicine twice a day.', 'Приймайте ці ліки двічі на день.', { alts: ['medication'], note: 'Ліки англійською «беруть»: *take medicine*.' }),
    word('appointment', 'noun', 'appointment', 'запис (до лікаря)', 'I’ve got an appointment at ten.', 'Я записаний на десяту.', { note: 'Лише про ділову зустріч чи прийом. Із друзями просто *meet*.' }),
    word('breathe', 'verb', 'breathe', 'дихати', 'I can’t breathe through my nose.', 'Я не можу дихати носом.'),
    word('serious', 'adj', 'serious', 'серйозний', 'It’s nothing serious.', 'Нічого серйозного.'),

    word('health', 'noun', 'health', 'здоров’я', 'Walking is good for your health.', 'Ходити пішки корисно для здоров’я.'),
    word('rest', 'verb', 'rest', 'відпочивати', 'You should rest today.', 'Сьогодні вам варто відпочити.'),
    word('ill', 'adj', 'ill', 'хворий', 'Tom is ill, so he’s at home.', 'Том хворий, тому він удома.', { alts: ['sick', 'unwell'] }),
    word('better', 'adj', 'better', 'кращий; краще', 'I’m much better now.', 'Мені вже значно краще.'),
    word('allergic', 'adj', 'allergic', 'який має алергію', 'I’m allergic to milk.', 'У мене алергія на молоко.'),
  ],
  phrases: [
    phrase('matter', 'What’s the matter?', 'Що з вами?', 'You’re very quiet. What’s the matter?', 'Ви такі мовчазні. Що з вами?', { alts: ['What is the matter', 'What’s wrong', 'What is wrong', 'What’s the matter with you', 'What is the matter with you'] }),
    phrase('not-well', 'I don’t feel well.', 'Мені недобре.', 'Can I sit down? I don’t feel well.', 'Можна сісти? Мені недобре.', { alts: ['I’m not feeling well', 'I don’t feel very well', 'I’m not feeling very well', 'I feel ill', 'I feel unwell'] }),
    phrase('make-appointment', 'I’d like to make an appointment.', 'Я хотів би записатися на прийом.', 'Hello, I’d like to make an appointment.', 'Добрий день, я хотів би записатися на прийом.', { alts: ['I would like to make an appointment', 'I’d like to book an appointment', 'I would like to book an appointment'] }),
    phrase('get-well', 'Get well soon!', 'Одужуйте!', 'I heard you’re ill. Get well soon!', 'Чув, що ви хворієте. Одужуйте!', { alts: ['Get better soon'] }),
  ],
  saying: saying('prevention', 'Prevention is better than cure.', 'Береженого Бог береже.', 'Wash your hands! Prevention is better than cure.', 'Мийте руки! Береженого Бог береже.', { note: 'Дослівно: «Запобігти краще, ніж лікувати».' }),
  slang: [
    slang('poorly', 'friendly', 'poorly', 'слабий, нездужає', 'My little boy is poorly.', 'Мій малий нездужає.', { note: 'М’яке домашнє слово, часто про дітей.' }),
    slang('lurgy', 'friendly', 'lurgy', 'якась зараза (хвороба)', 'Don’t come near me, I’ve got the lurgy!', 'Не підходь до мене, я підчепив якусь заразу!', { note: 'Жартома про застуду чи грип, завжди з *the*.' }),
  ],
  grammar: {
    title: 'Should, must, have to',
    body: [
      '*Should* – це порада: *You should rest.* – «Вам варто відпочити».',
      '*Must* – сильна вимога: *You must see a doctor.* – «Ви мусите піти до лікаря».',
      '*Have to* – «доводиться, треба», бо такі обставини: *I have to work today.* З *he, she, it* – *has to*, у минулому – *had to*.',
      'Після *should* і *must* дієслово йде без *to* і не змінюється: *he should go*, *she must wait*.',
      'Обережно із запереченням: *You mustn’t eat this* – «це їсти не можна», а *You don’t have to eat this* – «це їсти не обов’язково».',
      'Запитують так: *Should I stay at home? Do I have to wait?*',
    ],
    gaps: [
      gap(1, 'You look tired. You ___ rest more.', 'should', 'У вас утомлений вигляд. Вам варто більше відпочивати.', undefined, ['ought to']),
      gap(2, 'She ___ to take this medicine every day.', 'has', 'Їй треба приймати ці ліки щодня.', 'have'),
      gap(3, 'You ___ have to pay.', 'don’t', 'Платити не обов’язково.', undefined, ['do not']),
      gap(4, 'You ___ drive now. It’s dangerous!', 'mustn’t', 'Вам зараз не можна сідати за кермо. Це небезпечно!', 'not must', ['must not']),
      gap(5, 'He should ___ in bed.', 'stay', 'Йому варто лежати в ліжку.', 'stay'),
      gap(6, 'Do I ___ to wait?', 'have', 'Мені треба чекати?', 'have'),
      gap(7, '___ I take this medicine?', 'Should', 'Чи варто мені приймати ці ліки?'),
      gap(8, 'He ___ have to work today.', 'doesn’t', 'Йому сьогодні не треба працювати.', undefined, ['does not']),
      gap(9, 'Yesterday we ___ to wait for an hour.', 'had', 'Учора нам довелося чекати годину.', 'have'),
      gap(10, 'She must ___ a doctor today.', 'see', 'Вона мусить сьогодні піти до лікаря.', 'see'),
      gap(11, 'You ___ drink so much coffee.', 'shouldn’t', 'Вам не варто пити стільки кави.', undefined, ['should not']),
      gap(12, 'It’s serious. You ___ go to the doctor now!', 'must', 'Це серйозно. Ви мусите негайно піти до лікаря!', undefined, ['have to']),
    ],
  },
  conversation: [
    them('Good morning. What’s the matter?', 'Доброго ранку. Що вас турбує?'),
    write('Скажіть, що у вас болить горло.', 'I’ve got a sore throat', 'I have a sore throat', 'My throat hurts', 'My throat is sore', 'Good morning. I’ve got a sore throat', 'Good morning. I have a sore throat', 'Good morning. My throat hurts'),
    them('I see. Have you got a temperature?', 'Зрозуміло. Температура є?'),
    pick('Скажіть: так, і ще кашель.', 'Yes, and I’ve also got a cough.', 'Yes, and I’m also a cough.', 'Yes, and I also has got a cough.'),
    them('Breathe in, please. Does it hurt?', 'Вдихніть, будь ласка. Болить?'),
    write('Скажіть, що ні, не болить.', 'No, it doesn’t hurt', 'No, it doesn’t', 'It doesn’t hurt'),
    them('Good. It’s nothing serious, but you should rest.', 'Добре. Нічого серйозного, але вам варто відпочити.'),
    pick('Спитайте, чи треба приймати ліки.', 'Do I have to take any medicine?', 'Do I must take any medicine?', 'Do I have take any medicine?'),
    them('Yes, twice a day. Are you allergic to anything?', 'Так, двічі на день. На щось маєте алергію?'),
    write('Скажіть, що ні, і подякуйте.', 'No, I’m not. Thank you!', 'No, I’m not. Thanks', 'No. Thank you', 'No. Thanks', 'No, nothing. Thank you', 'No, nothing. Thanks', 'No, I’m not. Thank you, doctor', 'No. Thank you, doctor', 'No, I’m not allergic to anything. Thank you', 'No, I’m not allergic to anything. Thanks'),
  ],
}
