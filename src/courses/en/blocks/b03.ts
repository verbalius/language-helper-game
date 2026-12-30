import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(3)

export const b03: Block = {
  id: 3,
  level: 1,
  title: 'У крамниці',
  words: [
    word('shop', 'noun', 'shop', 'магазин, крамниця', 'There’s a shop near here.', 'Тут поруч є магазин.'),
    word('open', 'adj', 'open', 'відчинений', 'Is the café open?', 'Кав’ярня відчинена?'),
    word('queue', 'noun', 'queue', 'черга', 'There’s a long queue.', 'Там довга черга.', { note: 'Читається «к’ю», решта літер мовчить. Лізти без черги – страшна нечемність.' }),
    word('buy', 'verb', 'buy', 'купувати', 'I buy bread here.', 'Я купую тут хліб.'),
    word('sell', 'verb', 'sell', 'продавати', 'Do you sell cakes?', 'Ви продаєте торти?'),

    word('price', 'noun', 'price', 'ціна', 'That’s a good price.', 'Це добра ціна.'),
    word('cost', 'verb', 'cost', 'коштувати', 'How much does this cost?', 'Скільки це коштує?'),
    word('cheap', 'adj', 'cheap', 'дешевий', 'The sandwiches here are cheap.', 'Сендвічі тут дешеві.'),
    word('expensive', 'adj', 'expensive', 'дорогий (про ціну)', 'It’s too expensive.', 'Це задорого.'),
    word('pay', 'verb', 'pay', 'платити', 'Where do I pay?', 'Де тут платити?', { note: 'Платять *for* щось: *I pay for the coffee.*' }),

    word('money', 'noun', 'money', 'гроші', 'I don’t have any money.', 'У мене немає грошей.', { note: 'В англійській це однина: *The money is here.*' }),
    word('card', 'noun', 'card', 'картка', 'Do you take cards?', 'Ви приймаєте картки?'),
    word('change', 'noun', 'change', 'решта (гроші)', 'Here’s your change.', 'Ось ваша решта.'),
    word('need', 'verb', 'need', 'потребувати', 'I need a new phone.', 'Мені потрібен новий телефон.', { note: 'Українською «мені потрібно», а англійською «я потребую»: *I need*.' }),
    word('bag', 'noun', 'bag', 'сумка, пакет', 'Do you need a bag?', 'Вам потрібен пакет?'),

    word('clothes', 'noun', 'clothes', 'одяг', 'I like your clothes.', 'Мені подобається твій одяг.', { note: 'Завжди множина: *My clothes are new.*' }),
    word('shoes', 'noun', 'shoes', 'взуття, черевики', 'These shoes are nice, but expensive.', 'Ці черевики гарні, але дорогі.'),
    word('size', 'noun', 'size', 'розмір', 'What size are you?', 'Який у вас розмір?'),
    word('big', 'adj', 'big', 'великий', 'This bag is too big for me.', 'Ця сумка для мене завелика.', { alts: ['large'] }),
    word('small', 'adj', 'small', 'маленький', 'It’s a small shop.', 'Це маленький магазин.', { alts: ['little'] }),
  ],
  phrases: [
    phrase('how-much', 'How much is it?', 'Скільки це коштує?', 'I like this bag. How much is it?', 'Мені подобається ця сумка. Скільки вона коштує?', { alts: ['How much is this', 'How much is that', 'How much does it cost', 'How much does this cost'] }),
    phrase('just-looking', 'I’m just looking, thanks.', 'Дякую, я просто дивлюся.', '– Do you need any help? – I’m just looking, thanks.', '– Вам допомогти? – Дякую, я просто дивлюся.', { alts: ['I’m just looking, thank you', 'Thanks, I’m just looking', 'Thank you, I’m just looking'] }),
    phrase('try-on', 'Can I try this on?', 'Можна це приміряти?', 'It’s nice. Can I try this on?', 'Гарне. Можна це приміряти?', { alts: ['Can I try it on', 'Could I try this on', 'Could I try it on'] }),
    phrase('by-card', 'Can I pay by card?', 'Можна заплатити карткою?', 'Can I pay by card, please?', 'Можна заплатити карткою?', { alts: ['Could I pay by card', 'Can I pay with a card', 'Can I pay with card', 'Can I pay with my card'] }),
  ],
  saying: saying('trees', 'Money doesn’t grow on trees.', 'Гроші з неба не падають.', 'New shoes again? Money doesn’t grow on trees!', 'Знову нові черевики? Гроші з неба не падають!', { note: 'Дослівно: «Гроші не ростуть на деревах».' }),
  slang: [
    slang('quid', 'friendly', 'quid', 'фунт (гроші)', 'It’s only ten quid.', 'Це лише десять фунтів.', { note: 'Множина така сама, без *-s*: *one quid*, *fifty quid*.' }),
    slang('skint', 'friendly', 'skint', 'без копійки, на мілині', 'I can’t go, I’m skint.', 'Я не піду, я на мілині.'),
  ],
  grammar: {
    title: 'Present simple: do і does',
    tense: 'present',
    verbs: ['buy', 'pay'],
    body: [
      '*Present simple* – це про звички й факти: *I buy bread here.* Для *I, you, we, they* дієслово не змінюється.',
      'Після *he, she, it* додайте *-s*: *she buys*, *it costs*. Після *s, x, ch, sh, o* – *-es*: *he goes*. А *have* стає *has*.',
      'Заперечують за допомогою *don’t*, а з *he, she, it* – *doesn’t*: *I don’t need a bag. He doesn’t need a bag.*',
      'Запитання починають із *do* або *does*. Це схоже на наше «чи»: *Do you sell shoes?* – «Чи продаєте ви взуття?»',
      'Якщо вже є *does*, дієслово стоїть без *-s*: *Does she need a bag?*',
      'З *be* слово *do* не потрібне: *Is it cheap? It isn’t cheap.*',
    ],
    gaps: [
      gap(1, 'This bag ___ twenty pounds.', 'costs', 'Ця сумка коштує двадцять фунтів.', 'cost'),
      gap(2, 'Kate ___ her clothes here.', 'buys', 'Кейт купує тут одяг.', 'buy'),
      gap(3, '___ you sell shoes?', 'Do', 'Ви продаєте взуття?', 'do'),
      gap(4, 'Tom always ___ by card.', 'pays', 'Том завжди платить карткою.', 'pay'),
      gap(5, '___ she need a new card?', 'Does', 'Їй потрібна нова картка?', 'do'),
      gap(6, 'I ___ need a bag.', 'don’t', 'Мені не потрібен пакет.', undefined, ['do not']),
      gap(7, 'He ___ like big shops.', 'doesn’t', 'Він не любить великих магазинів.', undefined, ['does not']),
      gap(8, 'How much ___ it cost?', 'does', 'Скільки це коштує?', 'do'),
      gap(9, 'They ___ new shoes.', 'need', 'Їм потрібні нові черевики.', 'need'),
      gap(10, 'We ___ take cards.', 'don’t', 'Ми не приймаємо карток.', undefined, ['do not']),
      gap(11, 'Does this shop ___ clothes?', 'sell', 'У цьому магазині продають одяг?', 'sell'),
      gap(12, 'Where ___ I pay?', 'do', 'Де мені платити?', 'do'),
    ],
  },
  conversation: [
    them('Hello! Do you need any help?', 'Добрий день! Вам допомогти?'),
    write('Подякуйте й скажіть, що просто дивитеся.', 'I’m just looking, thanks', 'I’m just looking, thank you', 'No, thanks, I’m just looking', 'No, thank you, I’m just looking', 'Thanks, I’m just looking', 'Thank you, I’m just looking', 'Just looking, thanks', 'Just looking, thank you'),
    them('No problem. We have some new shoes today.', 'Без проблем. У нас сьогодні нове взуття.'),
    pick('Спитайте, скільки коштують ці черевики.', 'How much do these shoes cost?', 'How much does these shoes cost?', 'How much these shoes cost?'),
    them('They’re forty pounds.', 'Сорок фунтів.'),
    pick('Скажіть, що ціна вам подобається, але черевики замалі.', 'I like the price, but they’re too small.', 'I likes the price, but they’re too small.', 'I like the price, but they too small.'),
    them('What size do you need?', 'Який розмір вам потрібен?'),
    write('Скажіть, що вам потрібен восьмий розмір.', 'I need a size eight', 'I need size eight', 'A size eight, please', 'Size eight, please', 'Size eight', 'I’m a size eight', 'I need a size 8', 'I need size 8', 'A size 8, please', 'Size 8, please', 'Size 8', 'I’m a size 8'),
    them('Here you are. Anything else?', 'Ось, прошу. Щось іще?'),
    write('Скажіть, що ні, і спитайте, чи можна заплатити карткою.', 'No, thanks. Can I pay by card?', 'No, thank you. Can I pay by card', 'No. Can I pay by card', 'No, that’s all. Can I pay by card', 'No, that is all. Can I pay by card', 'No, thanks. Could I pay by card', 'No, thank you. Could I pay by card', 'No, thanks. Can I pay with a card', 'No, thank you. Can I pay with a card', 'No. Can I pay with a card', 'No, thanks. Can I pay with card', 'No, thank you. Can I pay with card', 'No. Can I pay with card'),
  ],
}
