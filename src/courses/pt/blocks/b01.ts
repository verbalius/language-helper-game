import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(1)

export const b01: Block = {
  id: 1,
  level: 1,
  title: 'У кав’ярні',
  words: [
    word('esplanada', 'noun', 'a esplanada', 'літня тераса (кафе)', 'A esplanada fica cheia ao domingo.', 'У неділю на терасі повно людей.'),
    word('conta', 'noun', 'a conta', 'рахунок', 'A conta, se faz favor.', 'Рахунок, будь ласка.'),
    word('tomar', 'verb', 'tomar', 'пити, їсти (каву, сніданок)', 'Tomo sempre café depois do almoço.', 'Після обіду я завжди п’ю каву.', { note: 'Про каву й сніданок португальці кажуть саме *tomar*, а не *beber* чи *comer*.' }),
    word('pagar', 'verb', 'pagar', 'платити', 'Hoje pago eu.', 'Сьогодні плачу я.'),
    word('ainda', 'adv', 'ainda', 'ще, досі', 'O café ainda está quente.', 'Кава ще гаряча.'),

    word('galao', 'noun', 'o galão', 'кава з молоком у високій склянці', 'Tomo um galão e uma torrada.', 'Я візьму ґалау й тост із маслом.'),
    word('tosta', 'noun', 'a tosta mista', 'гарячий сендвіч із шинкою та сиром', 'A tosta mista daqui é enorme.', 'Тутешній сендвіч із шинкою та сиром величезний.'),
    word('provar', 'verb', 'provar', 'куштувати', 'Provas o meu bolo?', 'Скуштуєш мій пиріг?'),
    word('quente', 'adj', 'quente', 'гарячий', 'O leite está muito quente.', 'Молоко дуже гаряче.'),
    word('so', 'adv', 'só', 'лише, тільки', 'Bebo só um copo.', 'Я вип’ю лише одну склянку.', { alts: ['apenas', 'somente'] }),

    word('fino', 'noun', 'o fino', 'келих розливного пива (0,2 л)', 'Dois finos e uns tremoços, se faz favor.', 'Два маленькі пива й люпин, будь ласка.', { alts: ['a imperial'], local: { standard: 'a imperial' } }),
    word('copo', 'noun', 'o copo', 'склянка, келих', 'O copo está vazio.', 'Склянка порожня.'),
    word('beber', 'verb', 'beber', 'пити', 'Os meus amigos não bebem vinho.', 'Мої друзі не п’ють вина.'),
    word('dividir', 'verb', 'dividir', 'ділити (порівну)', 'Dividimos a conta?', 'Поділимо рахунок?'),
    word('fresco', 'adj', 'fresco', 'прохолодний, свіжий', 'Um sumo fresco sabe bem no verão.', 'Улітку прохолодний сік смакує.', { alts: ['fresca'] }),

    word('pequeno-almoco', 'noun', 'o pequeno-almoço', 'сніданок', 'Ao sábado tomamos o pequeno-almoço fora.', 'У суботу ми снідаємо не вдома.'),
    word('troco', 'noun', 'o troco', 'решта (гроші)', 'Aqui está o troco.', 'Ось ваша решта.'),
    word('gostar', 'verb', 'gostar', 'любити, подобатися', 'Gosto muito deste café.', 'Мені дуже подобається ця кав’ярня.', { note: 'Після *gostar* завжди йде *de*: *gosto de bolos*.', alts: ['gostar de'] }),
    word('cheio', 'adj', 'cheio', 'повний', 'O café está cheio de gente.', 'У кав’ярні повно людей.', { alts: ['cheia'] }),
    word('mesmo', 'adv', 'mesmo', 'справді, дуже (підсилення)', 'Este bolo é mesmo bom!', 'Цей пиріг справді смачний!'),
  ],
  phrases: [
    phrase('queria', 'Queria um café.', 'Мені, будь ласка, каву. (ввічливе замовлення)', 'Bom dia! Queria um café e um pastel de nata.', 'Добрий день! Мені, будь ласка, каву й паштел-де-ната.', { note: 'Дослівно «я хотів би». *Quero um café* звучить різкувато.', alts: ['Queria um café, se faz favor', 'Queria um café, por favor'] }),
    phrase('levar', 'É para levar.', 'Це з собою.', '– É para comer aqui? – Não, é para levar.', '– Їстимете тут? – Ні, це з собою.'),
    phrase('cartao', 'Posso pagar com cartão?', 'Можна заплатити карткою?', 'Posso pagar com cartão ou só com dinheiro?', 'Можна заплатити карткою чи лише готівкою?', { alts: ['Posso pagar com o cartão'] }),
    phrase('pago-eu', 'Pago eu desta vez.', 'Цього разу плачу я.', 'Guarda a carteira, pago eu desta vez.', 'Сховай гаманець, цього разу плачу я.', { alts: ['Desta vez pago eu'] }),
  ],
  saying: saying('petisca', 'Quem não arrisca não petisca.', 'Хто не ризикує, той не п’є шампанського.', 'Fala com ela! Quem não arrisca não petisca.', 'Поговори з нею! Хто не ризикує, той не п’є шампанського.', { note: 'Дослівно: «Хто не ризикує, той не ласує». *Petiscar* означає їсти потроху смачні закуски.' }),
  slang: [
    slang('fixe', 'friendly', 'fixe', 'класний, крутий', 'Este sítio é muito fixe.', 'Це місце дуже класне.', { note: 'Читається «фіш». Однаково для чоловічого й жіночого роду.' }),
    slang('bora', 'friendly', 'Bora!', 'Ходімо! Погнали!', 'Bora tomar um café?', 'Гайда на каву?', { note: 'Скорочення від *embora*. Лише серед друзів.' }),
  ],
  grammar: {
    title: 'Теперішній час: правильні дієслова',
    tense: 'present',
    verbs: ['tomar', 'beber', 'dividir'],
    body: [
      'Дієслова діляться на три групи за закінченням: *-ar*, *-er*, *-ir*. Відкиньте його й додайте закінчення особи.',
      'Займенник зазвичай не потрібен, бо особу видно із закінчення, як і в українській: *tomo* – «п’ю», *tomas* – «п’єш».',
      'Форма третьої особи працює і для *ele / ela*, і для ввічливого звертання: *O senhor paga com cartão?*',
      'Замість *nós* у розмові часто кажуть *a gente*. Тоді дієслово стоїть у третій особі однини: *A gente toma um café.*',
      'Теперішній час часто означає найближче майбутнє: *Hoje pago eu.* – «Сьогодні заплачу я».',
    ],
    gaps: [
      gap(1, 'Eu ___ café sem açúcar.', 'tomo', 'Я п’ю каву без цукру.', 'tomar', ['bebo']),
      gap(2, 'Tu ___ muita água?', 'bebes', 'Ти п’єш багато води?', 'beber'),
      gap(3, 'A Ana ___ sempre com cartão.', 'paga', 'Ана завжди платить карткою.', 'pagar'),
      gap(4, 'Nós ___ a conta.', 'dividimos', 'Ми ділимо рахунок.', 'dividir'),
      gap(5, 'Eles não ___ de galão.', 'gostam', 'Вони не люблять ґалау.', 'gostar'),
      gap(6, 'Tu ___ de bolos?', 'gostas', 'Ти любиш тістечка?', 'gostar'),
      gap(7, 'O senhor ___ mais um fino?', 'bebe', 'Ви (до чоловіка) вип’єте ще одне пиво?', 'beber', ['toma']),
      gap(8, 'Nós ___ o pequeno-almoço na esplanada.', 'tomamos', 'Ми снідаємо на терасі.', 'tomar'),
      gap(9, 'Eu ___ a tosta contigo.', 'divido', 'Я поділюся з тобою сендвічем.', 'dividir'),
      gap(10, 'A gente ___ um bocadinho de tudo.', 'prova', 'Ми куштуємо всього потроху.', 'provar'),
      gap(11, 'Os meus pais ___ o almoço.', 'pagam', 'Мої батьки платять за обід.', 'pagar'),
      gap(12, 'Nós ___ só um copo.', 'bebemos', 'Ми вип’ємо лише по келиху.', 'beber', ['tomamos']),
    ],
  },
  conversation: [
    them('Olá! Bebemos um fino na esplanada?', 'Привіт! Вип’ємо пива на терасі?'),
    pick('Погодьтеся: гайда, вам подобається ця тераса.', 'Bora! Gosto desta esplanada.', 'Bora! Gosta desta esplanada.', 'Bora! Gosto esta esplanada.'),
    them('Hoje não está cheia. Tomas o pequeno-almoço aqui?', 'Сьогодні тут не людно. Ти тут снідаєш?'),
    write('Скажіть: так, я снідаю тут.', 'Sim, tomo o pequeno-almoço aqui', 'Tomo o pequeno-almoço aqui', 'Sim, tomo aqui o pequeno-almoço', 'Sim, tomo'),
    them('A tosta mista é mesmo boa. Provas?', 'Тут справді смачний сендвіч. Скуштуєш?'),
    pick('Скажіть, що скуштуєте, і запропонуйте поділити.', 'Provo! Dividimos a tosta?', 'Prova! Dividem a tosta?', 'Provas! Divido a tosta?'),
    them('Boa tarde! O que tomam?', 'Добрий день! Що будете?'),
    write('Замовте два маленькі пива, будь ласка.', 'Dois finos, se faz favor', 'Dois finos, por favor', 'Queria dois finos, se faz favor', 'Queria dois finos, por favor', 'Queríamos dois finos, se faz favor', 'Duas imperiais, se faz favor', 'Duas imperiais, por favor'),
    them('São três euros. É tudo?', 'Три євро. Це все?'),
    pick('Скажіть, що цього разу платите ви, і спитайте про картку.', 'Pago eu desta vez. Posso pagar com cartão?', 'Pagas eu desta vez. Posso pagar com cartão?', 'Pago eu desta vez. Posso pago com cartão?'),
  ],
}
