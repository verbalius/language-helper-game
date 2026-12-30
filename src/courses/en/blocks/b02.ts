import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(2)

export const b02: Block = {
  id: 2,
  level: 1,
  title: 'У кав’ярні',
  words: [
    word('tea', 'noun', 'tea', 'чай', 'A tea with milk, please.', 'Чай з молоком, будь ласка.'),
    word('coffee', 'noun', 'coffee', 'кава', 'I don’t drink coffee.', 'Я не п’ю кави.'),
    word('milk', 'noun', 'milk', 'молоко', 'There’s no milk.', 'Молока немає.'),
    word('sugar', 'noun', 'sugar', 'цукор', 'One sugar, please.', 'Одну ложечку цукру, будь ласка.', { note: 'До чаю цукор рахують ложечками: *one sugar*, *two sugars*.' }),
    word('drink', 'verb', 'drink', 'пити', 'Do you drink tea?', 'Ви п’єте чай?'),

    word('water', 'noun', 'water', 'вода', 'A glass of water, please.', 'Склянку води, будь ласка.'),
    word('cup', 'noun', 'cup', 'чашка', 'This is my favourite cup.', 'Це моя улюблена чашка.'),
    word('hot', 'adj', 'hot', 'гарячий', 'Careful, the tea is hot!', 'Обережно, чай гарячий!'),
    word('cold', 'adj', 'cold', 'холодний', 'My coffee is cold.', 'Моя кава холодна.'),
    word('thirsty', 'adj', 'thirsty', 'спраглий (хоче пити)', 'I’m thirsty. Is there any water?', 'Я хочу пити. Вода є?'),

    word('bread', 'noun', 'bread', 'хліб', 'This bread is really good.', 'Цей хліб справді смачний.'),
    word('sandwich', 'noun', 'sandwich', 'сендвіч', 'A cheese sandwich, please.', 'Сендвіч із сиром, будь ласка.'),
    word('cake', 'noun', 'cake', 'торт, тістечко', 'Do you want some cake?', 'Хочеш торта?'),
    word('eat', 'verb', 'eat', 'їсти', 'I don’t eat meat.', 'Я не їм м’яса.'),
    word('hungry', 'adj', 'hungry', 'голодний', 'Are you hungry?', 'Ви голодні?', { note: 'Не сплутайте з *angry* – «сердитий».' }),

    word('like', 'verb', 'like', 'подобатися, любити', 'I like this café.', 'Мені подобається ця кав’ярня.', { note: 'Дослівно «я люблю»: *I like*, хоч українською «мені подобається».' }),
    word('want', 'verb', 'want', 'хотіти', 'I want a big cake!', 'Я хочу великий торт!', { note: 'Коли щось замовляєте, *I want* звучить різко. Краще *Can I have…?*' }),
    word('order', 'verb', 'order', 'замовляти', 'Are you ready to order?', 'Ви готові замовляти?'),
    word('bill', 'noun', 'bill', 'рахунок (до сплати)', 'The bill is on the table.', 'Рахунок на столі.'),
    word('also', 'adv', 'also', 'також, теж', 'I like tea. I also like coffee.', 'Я люблю чай. Каву теж люблю.', { alts: ['too', 'as well'], note: '*Also* стоїть перед дієсловом, а *too* – у кінці: *I like coffee too.*' }),
  ],
  phrases: [
    phrase('can-i-have', 'Can I have a coffee, please?', 'Можна мені каву, будь ласка?', 'Hello! Can I have a coffee, please?', 'Добрий день! Можна мені каву, будь ласка?', { alts: ['Could I have a coffee, please', 'Can I get a coffee, please', 'Can I have a coffee', 'Can I have coffee, please'], note: 'Слово *please* британці додають майже до кожного прохання.' }),
    phrase('the-bill', 'Can we have the bill, please?', 'Можна нам рахунок, будь ласка?', 'Excuse me! Can we have the bill, please?', 'Перепрошую! Можна нам рахунок, будь ласка?', { alts: ['Could we have the bill, please', 'Can we get the bill, please', 'Can we have the bill'] }),
    phrase('anything-else', 'Anything else?', 'Щось іще?', 'One tea. Anything else?', 'Один чай. Щось іще?'),
    phrase('here-you-are', 'Here you are.', 'Ось, прошу. (коли щось подають)', 'Two teas. Here you are.', 'Два чаї. Ось, прошу.', { alts: ['Here you go', 'There you go', 'There you are'] }),
  ],
  saying: saying('cake', 'You can’t have your cake and eat it.', 'На двох стільцях не всидиш.', 'Stay or go? You can’t have your cake and eat it.', 'Лишаєшся чи йдеш? На двох стільцях не всидиш.', { alts: ['You can’t have your cake and eat it too'], note: 'Дослівно: «Не можна і мати торт, і з’їсти його».' }),
  slang: [
    slang('cuppa', 'friendly', 'cuppa', 'чашечка чаю', 'Do you want a cuppa?', 'Хочеш чайку?', { note: 'Від *cup of tea*. У Британії це відповідь на будь-яку проблему.' }),
    slang('peckish', 'friendly', 'peckish', 'трохи зголоднілий', 'I’m a bit peckish.', 'Я б щось перекусив.'),
  ],
  grammar: {
    title: 'Артиклі a, an, the та множина',
    body: [
      'В українській артиклів немає. В англійській перед одним предметом, який можна порахувати, завжди щось стоїть: *a cup*, *the cup*, *my cup*.',
      '*A* – «якийсь, один»: *I want a sandwich.* Перед голосним звуком – *an*: *an apple*, *an old cup*.',
      '*The* – «саме той», коли обом зрозуміло, про що мова: *The sandwich is cold.* – «Сендвіч холодний» (той, що переді мною).',
      'Про речовини й про щось загалом кажуть без артикля: *I like tea. I don’t eat bread.* А порції рахують: *a coffee*, *two teas*.',
      'Для множини додайте *-s*, а після *s*, *x*, *ch*, *sh* – *-es*: *cups*, *sandwiches*. *City* стає *cities*.',
      'Кілька слів змінюються по-своєму: *man – men*, *woman – women*, *child – children*. А *people* – уже множина.',
    ],
    gaps: [
      gap(1, 'London is ___ big city.', 'a', 'Лондон – велике місто.'),
      gap(2, 'It’s ___ old cup.', 'an', 'Це стара чашка.'),
      gap(3, 'Can we have ___ bill, please?', 'the', 'Можна нам рахунок, будь ласка?'),
      gap(4, 'There are two ___ on the table.', 'cups', 'На столі дві чашки.', 'cup'),
      gap(5, 'Three ___, please.', 'sandwiches', 'Три сендвічі, будь ласка.', 'sandwich'),
      gap(6, 'Two ___ with milk, please.', 'coffees', 'Дві кави з молоком, будь ласка.', 'coffee'),
      gap(7, 'The ___ are hungry.', 'children', 'Діти голодні.', 'child'),
      gap(8, 'Those two ___ are my friends.', 'women', 'Ті дві жінки – мої подруги.', 'woman'),
      gap(9, 'There’s a café here. ___ café is very small.', 'The', 'Тут є кав’ярня. Кав’ярня дуже маленька.', undefined, ['This']),
      gap(10, 'The people here ___ nice.', 'are', 'Люди тут приємні.', 'be'),
      gap(11, 'Those ___ are from London.', 'men', 'Ті чоловіки з Лондона.', 'man'),
      gap(12, 'We live in different ___.', 'cities', 'Ми живемо в різних містах.', 'city'),
    ],
  },
  conversation: [
    them('Hello! What can I get you?', 'Добрий день! Що вам принести?'),
    write('Попросіть чай з молоком.', 'Can I have a tea with milk, please?', 'Could I have a tea with milk, please', 'A tea with milk, please', 'Tea with milk, please', 'Can I have tea with milk, please', 'Can I get a tea with milk, please', 'I’d like a tea with milk, please', 'I would like a tea with milk, please', 'Can I have a cup of tea with milk, please', 'A cup of tea with milk, please', 'Can I have a tea with milk'),
    them('Of course. Sugar?', 'Звісно. З цукром?'),
    pick('Відмовтеся й скажіть, що не любите цукру.', 'No, thank you. I don’t like sugar.', 'No, thank you. I not like sugar.', 'No, thank you. I like not sugar.'),
    them('Are you hungry? The cakes are really good today.', 'Ви голодні? Тістечка сьогодні справді смачні.'),
    pick('Скажіть, що голодні, і попросіть тістечко.', 'Yes, I’m hungry! A cake, please.', 'Yes, I’m thirsty! A cake, please.', 'Yes, I’m hungry! An cake, please.'),
    them('Here you are. Anything else?', 'Ось, прошу. Щось іще?'),
    write('Попросіть іще склянку води.', 'Can I also have a glass of water, please?', 'Could I also have a glass of water, please', 'Can I have a glass of water, please', 'Could I have a glass of water, please', 'Can I have a glass of water too, please', 'A glass of water, please', 'And a glass of water, please', 'Yes, a glass of water, please', 'Yes, can I have a glass of water, please', 'Can I also have a glass of water'),
    them('Here’s your water.', 'Ось ваша вода.'),
    write('Подякуйте й попросіть рахунок.', 'Thank you! Can I have the bill, please?', 'Thanks! Can I have the bill, please', 'Thank you! Could I have the bill, please', 'Thanks! Could I have the bill, please', 'Thank you! Can we have the bill, please', 'Thanks! Can we have the bill, please', 'Thank you! The bill, please', 'Thanks! The bill, please', 'Thank you! Can I have the bill', 'Thanks! Can I have the bill'),
  ],
}
