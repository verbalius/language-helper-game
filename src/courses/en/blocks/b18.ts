import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(18)

export const b18: Block = {
  id: 18,
  level: 4,
  title: 'Документи й гроші',
  words: [
    word('form', 'noun', 'form', 'бланк, анкета', 'This form is four pages long!', 'У цій анкеті чотири сторінки!'),
    word('fill-in', 'verb', 'fill in', 'заповнювати', 'Just fill in the first page.', 'Заповніть лише першу сторінку.', { alts: ['fill out'] }),
    word('sign', 'verb', 'sign', 'підписувати', 'Read it before you sign it.', 'Прочитайте, перш ніж підписувати.'),
    word('signature', 'noun', 'signature', 'підпис', 'Is this your signature?', 'Це ваш підпис?'),
    word('address', 'noun', 'address', 'адреса', 'What’s your new address?', 'Яка у вас нова адреса?', { note: 'Пишеться з двома *d*.' }),

    word('passport', 'noun', 'passport', 'паспорт', 'My passport runs out in May.', 'Термін дії мого паспорта закінчується в травні.'),
    word('proof', 'noun', 'proof', 'доказ, підтвердження', 'Have you got proof of address?', 'У вас є підтвердження адреси?', { alts: ['evidence'], note: '*Proof of address* – це зазвичай рахунок за світло чи лист із банку на ваше ім’я.' }),
    word('prove', 'verb', 'prove', 'доводити (що це правда)', 'Can you prove it’s yours?', 'Ви можете довести, що це ваше?'),
    word('official', 'adj', 'official', 'офіційний', 'I got an official letter today.', 'Сьогодні мені прийшов офіційний лист.'),
    word('valid', 'adj', 'valid', 'дійсний, чинний', 'Your ticket isn’t valid today.', 'Ваш квиток сьогодні недійсний.'),

    word('account', 'noun', 'account', 'рахунок (у банку)', 'There’s nothing in my account.', 'На моєму рахунку нічого немає.', { note: 'А рахунок, який треба оплатити, – *bill*.', alts: ['bank account'] }),
    word('loan', 'noun', 'loan', 'позика, кредит', 'We got a loan for the car.', 'Ми взяли кредит на машину.'),
    word('borrow', 'verb', 'borrow', 'позичати (в когось)', 'Can I borrow your pen?', 'Можна позичити вашу ручку?', { note: 'Українською і взяти, і дати – «позичити». В англійській: *borrow* – берете ви, *lend* – даєте ви.' }),
    word('lend', 'verb', 'lend', 'позичати (комусь)', 'Could you lend me ten pounds?', 'Можеш позичити мені десять фунтів?'),
    word('owe', 'verb', 'owe', 'бути винним (гроші)', 'How much do I owe you?', 'Скільки я вам винен?'),

    word('council', 'noun', 'council', 'міська рада, місцева влада', 'The council looks after the parks.', 'За парками доглядає міська рада.', { note: '*Council tax* – місцевий податок, який платять мешканці кожного помешкання.' }),
    word('tax', 'noun', 'tax', 'податок', 'Is that price before tax?', 'Ця ціна без податку?'),
    word('deadline', 'noun', 'deadline', 'крайній термін', 'The deadline is this Friday.', 'Крайній термін – ця п’ятниця.'),
    word('legal', 'adj', 'legal', 'законний', 'Is it legal to park here?', 'Паркуватися тут законно?', { note: 'Також «юридичний»: *legal advice* – «юридична консультація».' }),
    word('necessary', 'adj', 'necessary', 'необхідний', 'Call me if necessary.', 'Телефонуйте мені, якщо буде потрібно.', { note: 'Одна *c*, дві *s*.' }),
  ],
  phrases: [
    phrase('bother', 'Sorry to bother you.', 'Вибачте, що турбую.', 'Sorry to bother you. Is this the right queue?', 'Вибачте, що турбую. Це та черга?', { alts: ['I’m sorry to bother you'] }),
    phrase('spell', 'Could you spell that, please?', 'Скажіть, будь ласка, по літерах.', 'I didn’t catch your name. Could you spell that, please?', 'Я не розчув вашого імені. Скажіть, будь ласка, по літерах.', { alts: ['Can you spell that, please'] }),
    phrase('afraid-not', 'I’m afraid not.', 'На жаль, ні.', 'Can I pay by card? – I’m afraid not.', 'Можна заплатити карткою? – На жаль, ні.', { note: 'Страх тут ні до чого: *I’m afraid* пом’якшує погану новину.' }),
    phrase('where-sign', 'Where do I sign?', 'Де підписати?', 'It all looks fine. Where do I sign?', 'Усе ніби гаразд. Де підписати?', { alts: ['Where should I sign', 'Where do I need to sign'] }),
  ],
  saying: saying('pennies', 'Look after the pennies and the pounds will look after themselves.', 'Копійка гривню береже.', 'I make my own lunch every day. Look after the pennies and the pounds will look after themselves.', 'Я щодня беру обід із дому. Копійка гривню береже.', { note: 'Дослівно: «Подбай про пенси, а фунти подбають про себе самі».' }),
  slang: [
    slang('faff', 'friendly', 'faff', 'морока, метушня', 'Changing banks is such a faff.', 'Міняти банк – така морока.', { note: 'Є й дієслово: *Stop faffing about!* – «Годі вовтузитися!»' }),
    slang('tenner', 'friendly', 'tenner', 'десятка (десять фунтів)', 'Can you lend me a tenner?', 'Позичиш мені десятку?', { note: 'П’ять фунтів – *a fiver*. А фунт – *a quid*, і в множині теж *quid*: *twenty quid*.' }),
  ],
  grammar: {
    title: 'Ввічливі й непрямі запитання',
    body: [
      '*Could you…?* – ввічливе прохання: *Could you help me?* Про дозвіл питають *Could I…?*, а ще офіційніше – *May I…?*',
      'Пряме запитання незнайомій людині може звучати різко. Його ховають усередину іншого: *Do you know…? Could you tell me…?*',
      'Усередині порядок слів, як у звичайному реченні: *Where is the bank?*, але *Do you know where the bank is?*',
      '*Do, does, did* зникають, і дієслово знову має закінчення: *When does it open?*, але *Do you know when it opens?*',
      'Якщо питального слова немає, ставлять *if* – наше «чи»: *Do you know if it’s open?*',
      'Після *Would you mind…?* іде форма на *-ing*: *Would you mind waiting?* Згода тут – *Not at all*, тобто «зовсім не проти».',
    ],
    gaps: [
      gap(1, '___ you help me with this form, please?', 'Could', 'Чи не могли б ви допомогти мені з цим бланком?', 'can', ['Can', 'Would', 'Will']),
      gap(2, 'Do you know ___ the bank is open today?', 'if', 'Ви не знаєте, чи банк сьогодні працює?', undefined, ['whether']),
      gap(3, 'Could you tell me where the lift ___?', 'is', 'Підкажіть, будь ласка, де ліфт?', 'be'),
      gap(4, '___ I see your passport, please?', 'May', 'Можна ваш паспорт, будь ласка?', undefined, ['Could', 'Can']),
      gap(5, 'Do you know what time the bank ___?', 'closes', 'Ви не знаєте, о котрій зачиняється банк?', 'close'),
      gap(6, 'Would you mind ___ here?', 'signing', 'Чи не могли б ви тут підписати?', 'sign'),
      gap(7, 'Do you know how much it ___?', 'costs', 'Ви не знаєте, скільки це коштує?', 'cost'),
      gap(8, 'Do you mind if I ___ your pen?', 'borrow', 'Ви не проти, якщо я позичу вашу ручку?'),
      gap(9, 'I’d like to know when the deadline ___.', 'is', 'Я хотів би знати, коли крайній термін.', 'be'),
      gap(10, 'Could I ___ to the manager, please?', 'speak', 'Можна поговорити з менеджером?', 'speak', ['talk']),
      gap(11, 'Do you know where he ___?', 'lives', 'Ви не знаєте, де він живе?', 'live'),
      gap(12, 'Could you tell me ___ I should sign?', 'where', 'Підкажіть, будь ласка, де мені підписати?'),
    ],
  },
  conversation: [
    them('Good morning! How can I help?', 'Доброго ранку! Чим можу допомогти?'),
    write('Скажіть, що хочете відкрити рахунок.', 'I’d like to open an account, please', 'I would like to open an account, please', 'I’d like to open an account', 'I would like to open an account', 'I want to open an account', 'I’d like to open a bank account', 'I would like to open a bank account', 'Could I open an account, please', 'Can I open an account, please', 'Good morning! I’d like to open an account', 'Good morning! I would like to open an account'),
    them('Of course. Could I see your passport?', 'Звісно. Можна ваш паспорт?'),
    pick('Дайте паспорт і спитайте, чи потрібно ще щось.', 'Here it is. Do you know if I need anything else?', 'Here it is. Do you know if do I need anything else?', 'Here it is. Do you know I need if anything else?'),
    them('Yes, we also need proof of address.', 'Так, нам ще потрібне підтвердження адреси.'),
    pick('Спитайте, чи вистачить листа з міської ради.', 'Is a letter from the council enough?', 'Does a letter from the council enough?', 'Is a letter from the council owe?'),
    them('That’s fine. Now, could you fill in this form?', 'Цілком. А тепер заповніть, будь ласка, цей бланк.'),
    write('Попросіть позичити вам ручку.', 'Could I borrow a pen, please?', 'Could I borrow a pen?', 'Can I borrow a pen, please?', 'Can I borrow a pen?', 'May I borrow a pen, please?', 'May I borrow a pen?', 'Could I borrow your pen, please?', 'Could I borrow your pen?', 'Can I borrow your pen, please?', 'Can I borrow your pen?', 'Could you lend me a pen, please?', 'Could you lend me a pen?', 'Can you lend me a pen, please?', 'Do you mind if I borrow a pen?', 'Do you mind if I borrow your pen?'),
    them('Here you are. And I need your signature here.', 'Прошу. І ще ваш підпис ось тут.'),
    pick('Ввічливо спитайте, коли прийде картка.', 'Could you tell me when the card will arrive?', 'Could you tell me when will arrive the card?', 'Could you tell me when the card will arriving?'),
  ],
}
