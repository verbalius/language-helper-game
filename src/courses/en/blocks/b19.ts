import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(19)

export const b19: Block = {
  id: 19,
  level: 4,
  title: 'На кухні',
  words: [
    word('recipe', 'noun', 'recipe', 'рецепт (страви)', 'It’s my grandmother’s recipe.', 'Це бабусин рецепт.', { note: 'Рецепт від лікаря – *prescription*.' }),
    word('meal', 'noun', 'meal', 'прийом їжі; обід чи вечеря', 'We always have one meal together.', 'Ми завжди хоча б раз на день їмо разом.', { note: 'Це будь-який прийом їжі: *breakfast*, *lunch* чи *dinner*.' }),
    word('flour', 'noun', 'flour', 'борошно', 'There’s flour all over the floor!', 'Уся підлога в борошні!', { note: 'Звучить так само, як *flower* – «квітка».' }),
    word('onion', 'noun', 'onion', 'цибуля', 'Onions always make me cry.', 'Від цибулі я завжди плачу.'),
    word('add', 'verb', 'add', 'додавати', 'Now add the milk slowly.', 'Тепер повільно додайте молоко.'),

    word('oven', 'noun', 'oven', 'духовка', 'The cake is still in the oven.', 'Торт іще в духовці.'),
    word('pan', 'noun', 'pan', 'каструля; сковорода', 'Careful, the pan is hot!', 'Обережно, сковорода гаряча!', { alts: ['saucepan', 'frying pan', 'pot'], note: 'Точніше: *saucepan* – «каструля», *frying pan* – «сковорода».' }),
    word('boil', 'verb', 'boil', 'варити (у воді); кипіти', 'Boil the eggs for six minutes.', 'Варіть яйця шість хвилин.'),
    word('fry', 'verb', 'fry', 'смажити', 'Fry the onion first.', 'Спершу посмажте цибулю.'),
    word('bake', 'verb', 'bake', 'пекти', 'My neighbour bakes her own bread.', 'Моя сусідка сама пече хліб.'),

    word('knife', 'noun', 'knife', 'ніж', 'This knife doesn’t cut anything.', 'Цей ніж нічого не ріже.', { note: 'Перша *k* не читається. Множина – *knives*.' }),
    word('spoon', 'noun', 'spoon', 'ложка', 'I need a clean spoon.', 'Мені потрібна чиста ложка.'),
    word('plate', 'noun', 'plate', 'тарілка', 'Put the plates on the table.', 'Постав тарілки на стіл.'),
    word('chop', 'verb', 'chop', 'дрібно різати', 'Chop the onion, please.', 'Наріж цибулю, будь ласка.'),
    word('mix', 'verb', 'mix', 'змішувати', 'Mix the eggs and the flour.', 'Змішайте яйця з борошном.'),

    word('taste', 'verb', 'taste', 'куштувати; мати смак', 'Taste this! Does it need salt?', 'Скуштуй! Тут треба солі?', { note: '*It tastes good* – «це смачно». А *It tastes of garlic* – «відчувається часник».' }),
    word('fresh', 'adj', 'fresh', 'свіжий', 'The bread is fresh this morning.', 'Хліб свіжий, сьогоднішній.'),
    word('raw', 'adj', 'raw', 'сирий', 'This chicken is still raw!', 'Ця курка ще сира!'),
    word('spicy', 'adj', 'spicy', 'гострий (про їжу)', 'Is this soup very spicy?', 'Цей суп дуже гострий?', { alts: ['hot'], note: 'Гострий ніж – *sharp*.' }),
    word('delicious', 'adj', 'delicious', 'дуже смачний', 'That was delicious, thank you!', 'Було дуже смачно, дякую!', { note: 'Не кажуть *very delicious*: слово й так уже означає «дуже».' }),
  ],
  phrases: [
    phrase('help-yourself', 'Help yourself!', 'Пригощайся!', 'There’s plenty of cake. Help yourself!', 'Торта багато. Пригощайся!', { note: 'До кількох людей – *Help yourselves!*' }),
    phrase('hand', 'Can I give you a hand?', 'Тобі допомогти?', 'You look busy. Can I give you a hand?', 'Бачу, в тебе багато роботи. Тобі допомогти?', { alts: ['Shall I give you a hand', 'Could I give you a hand', 'Can I help you'] }),
    phrase('smells', 'It smells amazing!', 'Пахне неймовірно!', 'What are you cooking? It smells amazing!', 'Що ти готуєш? Пахне неймовірно!', { alts: ['That smells amazing'] }),
    phrase('full', 'I’m full, thanks.', 'Дякую, я наївся.', 'More potatoes? – I’m full, thanks.', 'Ще картоплі? – Дякую, я наївся.', { alts: ['I’m full, thank you', 'Thanks, I’m full', 'Thank you, I’m full'] }),
  ],
  saying: saying('cooks', 'Too many cooks spoil the broth.', 'У семи няньок дитя без ока.', 'Everyone out of the kitchen! Too many cooks spoil the broth.', 'Усі геть із кухні! У семи няньок дитя без ока.', { note: 'Дослівно: «Забагато кухарів псують бульйон». Часто кажуть лише початок: *Too many cooks…*' }),
  slang: [
    slang('grub', 'friendly', 'grub', 'їжа, харч', 'The pub does really good grub.', 'У цьому пабі справді добра їжа.', { note: '*Grub’s up!* – «Гайда їсти!» На півночі та в Шотландії кажуть *scran*.' }),
    slang('bung', 'friendly', 'bung', 'запхати, засунути (кудись)', 'Just bung it in the oven.', 'Просто запхай це в духовку.'),
  ],
  grammar: {
    title: 'Скільки? Some, any, much, many',
    body: [
      '*Some* – «трохи, кілька» у ствердженнях: *We’ve got some eggs.* У запитаннях і запереченнях – *any*: *Have we got any milk? There isn’t any milk.*',
      'Коли пропонують або просять, у запитанні теж *some*: *Would you like some tea? Could I have some water?*',
      'Наше «багато» ділиться надвоє: *many* – про те, що можна порахувати (*many eggs*), *much* – про те, що не можна (*much sugar*).',
      'У ствердженнях замість них зазвичай кажуть *a lot of*: *We’ve got a lot of eggs, a lot of sugar.*',
      '«Трохи» теж двоє: *a few* – «кілька» (*a few onions*), *a little* – «трошки» (*a little salt*). Без *a* це вже «мало»: *very little time*.',
      'В англійській не рахують *bread, money, advice, news*: вони не мають множини, і *a* перед ними не ставлять.',
    ],
    gaps: [
      gap(1, 'We’ve got ___ flour, so let’s make a cake.', 'some', 'У нас є борошно, тож спечімо торт.', 'some / any'),
      gap(2, 'There aren’t ___ onions left.', 'any', 'Цибулі не залишилося.', 'some / any'),
      gap(3, 'How ___ sugar do you want?', 'much', 'Скільки вам цукру?', 'much / many'),
      gap(4, 'How ___ eggs are there?', 'many', 'Скільки там яєць?', 'much / many'),
      gap(5, 'Would you like ___ more soup?', 'some', 'Хочете ще супу?', 'some / any', ['any']),
      gap(6, 'Just a ___ milk, please.', 'little', 'Лише трошки молока, будь ласка.', 'little / few'),
      gap(7, 'I know a ___ easy recipes.', 'few', 'Я знаю кілька простих рецептів.', 'little / few'),
      gap(8, 'Have we got ___ bread at home?', 'any', 'У нас удома є хліб?', 'some / any', ['some']),
      gap(9, 'Don’t add too ___ salt.', 'much', 'Не додавай забагато солі.', 'much / many'),
      gap(10, 'We’ve got very ___ time before dinner.', 'little', 'До вечері в нас дуже мало часу.', 'little / few'),
      gap(11, 'There are too ___ plates on the table.', 'many', 'На столі забагато тарілок.', 'much / many'),
      gap(12, 'There ___ any coffee, sorry.', 'isn’t', 'Вибачте, кави немає.', 'not be', ['is not']),
    ],
  },
  conversation: [
    them('Right, let’s make a cake! What do we need?', 'Ну що, печемо торт! Що нам треба?'),
    write('Скажіть, що потрібне борошно й кілька яєць.', 'We need some flour and a few eggs', 'We need flour and a few eggs', 'We need some flour and some eggs', 'We need flour and some eggs', 'We need a few eggs and some flour', 'We need some eggs and some flour', 'Some flour and a few eggs', 'Flour and a few eggs', 'Some flour and some eggs'),
    them('We’ve got eggs, but I can’t see any flour.', 'Яйця є, а борошна щось не бачу.'),
    pick('Спитайте, чи немає його в шафі.', 'Is there any in the cupboard?', 'Are there many in the cupboard?', 'Is there a few in the cupboard?'),
    them('Oh yes, here it is! Now what?', 'О, так, ось воно! Що далі?'),
    write('Попросіть змішати борошно з яйцями.', 'Could you mix the flour and the eggs, please?', 'Mix the flour and the eggs', 'Mix the flour and the eggs, please', 'Mix the flour with the eggs', 'Mix the flour with the eggs, please', 'Mix the eggs and the flour', 'Mix the eggs and the flour, please', 'Now mix the flour and the eggs', 'Now mix the flour with the eggs', 'Could you mix the flour and the eggs?', 'Could you mix the flour with the eggs?', 'Could you mix the flour with the eggs, please?', 'Can you mix the flour and the eggs?', 'Can you mix the flour and the eggs, please?', 'Can you mix the flour with the eggs?', 'Can you mix the flour with the eggs, please?', 'Mix the flour and eggs', 'Could you mix the flour and eggs, please?'),
    them('Done! Shall I add the sugar?', 'Готово! Додати цукор?'),
    pick('Погодьтеся, але попросіть не додавати забагато.', 'Yes, but don’t add too much.', 'Yes, but don’t add too many.', 'Yes, but don’t add too few.'),
    them('It looks delicious! Can I taste it now?', 'Який апетитний! Можна вже скуштувати?'),
    write('Скажіть: ще ні, він іще сирий.', 'Not yet, it’s still raw', 'Not yet, it is still raw', 'No, it’s still raw', 'No, it is still raw', 'Not yet! It’s still raw', 'Wait, it’s still raw', 'Not yet, the cake is still raw', 'Not yet, the cake’s still raw'),
  ],
}
