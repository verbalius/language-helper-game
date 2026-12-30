import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(14)

export const b14: Block = {
  id: 14,
  level: 3,
  title: 'Ввічливі прохання',
  words: [
    word('favor', 'noun', 'o favor', 'послуга, ласка', 'Podias fazer-me um favor?', 'Ти міг би зробити мені послугу?'),
    word('duvida', 'noun', 'a dúvida', 'сумнів; запитання', 'Tenho uma dúvida.', 'У мене є запитання.'),
    word('explicar', 'verb', 'explicar', 'пояснювати', 'Podia explicar outra vez?', 'Могли б ви пояснити ще раз?'),
    word('possivel', 'adj', 'possível', 'можливий', 'Era possível mudar a hora?', 'Чи можна було б змінити час?'),
    word('se-calhar', 'adv', 'se calhar', 'може, мабуть', 'Se calhar, é melhor esperar.', 'Мабуть, краще зачекати.', { note: 'Дуже поширене в розмові. Дієслово після нього звичайне: *se calhar vou*.' }),

    word('ajuda', 'noun', 'a ajuda', 'допомога', 'Obrigado pela ajuda.', 'Дякую за допомогу.'),
    word('pedido', 'noun', 'o pedido', 'прохання; замовлення', 'Tenho um pedido a fazer.', 'У мене є прохання.'),
    word('repetir', 'verb', 'repetir', 'повторювати', 'Podia repetir, se faz favor?', 'Могли б ви повторити, будь ласка?'),
    word('disponivel', 'adj', 'disponível', 'вільний, доступний', 'O doutor está disponível?', 'Лікар вільний?'),
    word('ja-agora', 'adv', 'já agora', 'до речі, раз уже так', 'Já agora, sabe as horas?', 'До речі, не знаєте, котра година?'),

    word('recado', 'noun', 'o recado', 'повідомлення (передати)', 'Quer deixar recado?', 'Бажаєте щось передати?'),
    word('agradecer', 'verb', 'agradecer', 'дякувати', 'Queria agradecer a sua ajuda.', 'Я хотів би подякувати за вашу допомогу.'),
    word('esperar', 'verb', 'esperar', 'чекати; сподіватися', 'Podia esperar um minuto?', 'Могли б ви зачекати хвилину?'),
    word('educado', 'adj', 'educado', 'вихований, чемний', 'O rapaz é muito educado.', 'Хлопець дуже чемний.', { alts: ['educada'] }),
    word('em-vez', 'other', 'em vez de', 'замість', 'Queria chá em vez de café.', 'Я хотів би чай замість кави.'),

    word('autorizacao', 'noun', 'a autorização', 'дозвіл', 'Tem autorização para entrar?', 'У вас є дозвіл увійти?'),
    word('chamada', 'noun', 'a chamada', 'дзвінок (телефонний)', 'Perdi a sua chamada.', 'Я пропустив ваш дзвінок.', { alts: ['o telefonema'] }),
    word('baixar', 'verb', 'baixar', 'знижувати; робити тихіше', 'Podias baixar a música?', 'Ти міг би зробити музику тихіше?'),
    word('desculpar', 'verb', 'desculpar', 'вибачати', 'Desculpe, foi sem querer.', 'Перепрошую, я ненавмисно.'),
    word('urgente', 'adj', 'urgente', 'терміновий', 'É um assunto urgente.', 'Це термінова справа.'),
  ],
  phrases: [
    phrase('importa', 'Importa-se de repetir?', 'Ви не проти повторити?', 'Não ouvi bem. Importa-se de repetir?', 'Я погано почув. Ви не проти повторити?'),
    phrase('tu', 'Podemos tratar-nos por tu?', 'Можна перейти на «ти»?', 'Somos colegas. Podemos tratar-nos por tu?', 'Ми ж колеги. Можна перейти на «ти»?'),
    phrase('licenca', 'Com licença!', 'Дозвольте! (пройти, увійти)', 'Com licença! Posso passar?', 'Дозвольте! Можна пройти?'),
    phrase('incomodar', 'Desculpe incomodar.', 'Перепрошую, що турбую.', 'Desculpe incomodar, tem um minuto?', 'Перепрошую, що турбую, маєте хвилинку?'),
  ],
  saying: saying('mama', 'Quem não chora não mama.', 'Дитина не плаче – мати не чує.', 'Pede um aumento ao chefe! Quem não chora não mama.', 'Попроси в начальника підвищення! Дитина не плаче – мати не чує.'),
  slang: [
    slang('na-boa', 'friendly', 'Na boa!', 'Без проблем! Легко!', '– Podias levar-me a casa? – Na boa!', '– Міг би підвезти мене додому? – Без проблем!'),
    slang('cravar', 'friendly', 'cravar', 'стріляти, клянчити', 'O Rui está sempre a cravar cigarros.', 'Руй постійно стріляє цигарки.'),
  ],
  grammar: {
    title: 'Ввічливість: queria, podia та «ви»',
    tense: 'imperfect',
    verbs: ['querer', 'poder', 'gostar'],
    body: [
      'Минулий незавершений робить прохання м’яким: *Queria um café* – «Мені б каву». *Podia ajudar-me?* – «Могли б ви мені допомогти?»',
      'Пряме *Quero…* чи *Preciso que…* у крамниці звучить різко.',
      'До незнайомих і старших звертаються у третій особі, частіше без займенника: *Podia repetir? Sabe as horas?*',
      '*Você* у Португалії може здатися холодним або й грубим. Краще *o senhor, a senhora* або ім’я: *A dona Rosa podia…?*',
      'До друзів і ровесників – *tu*: *Podias ajudar-me?* До кількох людей – *vocês*: *Podiam ajudar-me?*',
    ],
    gaps: [
      gap(1, 'Bom dia, eu ___ um bilhete.', 'queria', 'Добрий день, мені б один квиток.', 'querer'),
      gap(2, 'O senhor ___ ajudar-me?', 'podia', 'Могли б ви мені допомогти?', 'poder'),
      gap(3, 'Rita, tu ___ fechar a janela?', 'podias', 'Ріто, ти могла б зачинити вікно?', 'poder'),
      gap(4, 'Nós ___ uma mesa para quatro.', 'queríamos', 'Нам би столик на чотирьох.', 'querer'),
      gap(5, 'A senhora ___ as horas?', 'sabe', 'Ви не знаєте, котра година?', 'saber'),
      gap(6, 'Eu ___ de falar com o diretor.', 'gostava', 'Я хотів би поговорити з директором.', 'gostar'),
      gap(7, 'Vocês ___ falar mais baixo?', 'podiam', 'Ви могли б говорити тихіше?', 'poder'),
      gap(8, 'A dona Rosa ___ um café?', 'quer', 'Пані Розо, бажаєте кави? (просте запитання)', 'querer', ['queria']),
      gap(9, 'Pedro, tu ___ um favor?', 'fazias-me', 'Педру, ти зробив би мені послугу?', 'fazer + me'),
      gap(10, 'O senhor ___-se de esperar?', 'importa', 'Ви не проти зачекати?', 'importar', ['importava']),
      gap(11, 'Era ___ mudar a consulta?', 'possível', 'Чи можна було б перенести прийом?', '«можливо»'),
      gap(12, 'Eles ___ falar consigo.', 'queriam', 'Вони хотіли б поговорити з вами.', 'querer'),
    ],
  },
  conversation: [
    them('Clínica São João, bom dia.', 'Клініка Сан-Жуан, добрий день.'),
    pick('Скажіть, що хотіли б поговорити з лікаркою.', 'Bom dia. Queria falar com a doutora, se faz favor.', 'Bom dia. Quero-te falar com a doutora, já.', 'Bom dia. Querias falar com a doutora, se faz favor.'),
    them('A doutora não está disponível. É urgente?', 'Лікарка зараз зайнята. Це терміново?'),
    write('Скажіть: ні, але в мене є запитання.', 'Não, mas tenho uma dúvida', 'Não é urgente, mas tenho uma dúvida', 'Não é, mas tenho uma dúvida', 'Não, mas tenho uma pergunta', 'Não é urgente, mas tenho uma pergunta', 'Não é, mas tenho uma pergunta'),
    them('Pode ligar às três. Ou quer deixar recado?', 'Можете зателефонувати о третій. Чи бажаєте щось передати?'),
    write('Попросіть повторити.', 'Podia repetir?', 'Podia repetir, se faz favor?', 'Podia repetir, por favor?', 'Importa-se de repetir?', 'Desculpe, podia repetir?', 'Pode repetir?', 'Pode repetir, se faz favor?', 'Pode repetir, por favor?', 'Desculpe, pode repetir?', 'Desculpe, importa-se de repetir?'),
    them('Claro. A doutora atende chamadas às três.', 'Звісно. Лікарка відповідає на дзвінки о третій.'),
    pick('Спитайте, чи можна перенести прийом замість дзвінка.', 'Era possível mudar a consulta em vez de ligar?', 'Foi possível mudar a consulta em vez de ligar?', 'Era educado mudar a consulta em vez de ligar?'),
    them('Se calhar é melhor. Quinta às dez, pode ser?', 'Мабуть, так краще. Четвер о десятій підійде?'),
    pick('Погодьтеся й подякуйте за допомогу.', 'Pode ser. Agradeço muito a sua ajuda.', 'Podes ser. Agradece muito a tua ajuda.', 'Pode ser. Agradecia muito o seu recado.'),
  ],
}
