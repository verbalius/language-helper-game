import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(8)

export const b08: Block = {
  id: 8,
  level: 2,
  title: 'Їжа та кухня',
  words: [
    word('receita', 'noun', 'a receita', 'рецепт (кулінарний і від лікаря)', 'A receita é da minha avó.', 'Це рецепт моєї бабусі.'),
    word('cebola', 'noun', 'a cebola', 'цибуля', 'Corta a cebola, se faz favor.', 'Поріж цибулю, будь ласка.'),
    word('cortar', 'verb', 'cortar', 'різати', 'Cortei o dedo na cozinha.', 'Я порізав палець на кухні.'),
    word('cozinhar', 'verb', 'cozinhar', 'готувати їжу', 'Quem cozinhou hoje?', 'Хто сьогодні готував?'),
    word('saboroso', 'adj', 'saboroso', 'смачний', 'O arroz ficou saboroso.', 'Рис вийшов смачний.', { alts: ['saborosa'] }),

    word('alho', 'noun', 'o alho', 'часник', 'Pus alho a mais.', 'Я поклав забагато часнику.'),
    word('panela', 'noun', 'a panela', 'каструля', 'A panela está ao lume.', 'Каструля на вогні.', { alts: ['o tacho'] }),
    word('ferver', 'verb', 'ferver', 'кипіти; кип’ятити', 'A água já ferveu.', 'Вода вже закипіла.'),
    word('salgado', 'adj', 'salgado', 'солоний', 'A sopa está salgada demais.', 'Суп пересолений.', { alts: ['salgada'] }),
    word('devagar', 'adv', 'devagar', 'повільно', 'O arroz coze devagar.', 'Рис вариться повільно.'),

    word('frigideira', 'noun', 'a frigideira', 'пательня, сковорідка', 'Onde puseste a frigideira?', 'Куди ти поставив сковорідку?', { alts: ['a sertã'] }),
    word('mexer', 'verb', 'mexer', 'помішувати; чіпати', 'Mexe a sopa enquanto eu corto o pão.', 'Помішуй суп, поки я ріжу хліб.'),
    word('juntar', 'verb', 'juntar', 'додавати; збирати разом', 'Depois juntei o alho.', 'Потім я додав часник.'),
    word('picante', 'adj', 'picante', 'гострий (на смак)', 'Não gosto de comida picante.', 'Я не люблю гострої їжі.'),
    word('bastante', 'adv', 'bastante', 'доволі, досить', 'O peixe é bastante caro.', 'Риба доволі дорога.'),

    word('forno', 'noun', 'o forno', 'духовка, піч', 'O bacalhau está no forno.', 'Тріска в духовці.'),
    word('malga', 'noun', 'a malga', 'миска, піала', 'Queres uma malga de sopa?', 'Хочеш миску супу?', { alts: ['a tigela'], local: { standard: 'a tigela' } }),
    word('assar', 'verb', 'assar', 'запікати, смажити на вогні', 'No verão assamos sardinhas.', 'Улітку ми смажимо сардини на вогні.'),
    word('cru', 'adj', 'cru', 'сирий', 'A carne ainda está crua.', 'М’ясо ще сире.', { alts: ['crua'] }),
    word('sem', 'other', 'sem', 'без', 'Quero um hambúrguer sem cebola.', 'Я хочу бургер без цибулі.'),
  ],
  phrases: [
    phrase('apetite', 'Bom apetite!', 'Смачного!', 'Já está na mesa. Bom apetite!', 'Уже на столі. Смачного!'),
    phrase('cheirinho', 'Que cheirinho bom!', 'Як смачно пахне!', 'Que cheirinho bom! O que é o jantar?', 'Як смачно пахне! Що на вечерю?'),
    phrase('bocadinho', 'Só um bocadinho.', 'Тільки трішечки.', '– Queres mais? – Só um bocadinho.', '– Хочеш іще? – Тільки трішечки.'),
    phrase('nossa', 'À nossa!', 'Будьмо! (тост)', 'Já têm todos vinho? À nossa!', 'Вино вже в усіх є? Будьмо!', { note: 'Повністю: *à nossa saúde* – «за наше здоров’я».', alts: ['Saúde'] }),
  ],
  saying: saying('fome', 'A fome é o melhor tempero.', 'Голод – найкраща приправа.', 'Comi a sopa toda, mesmo fria. A fome é o melhor tempero.', 'Я з’їв увесь суп, навіть холодний. Голод – найкраща приправа.'),
  slang: [
    slang('larica', 'friendly', 'a larica', 'голод, «жор»', 'Estou com uma larica!', 'Я такий голодний!'),
    slang('enfardar', 'friendly', 'enfardar', 'наминати, жерти', 'Eles enfardaram a francesinha em cinco minutos.', 'Вони вм’яли франсезінью за п’ять хвилин.'),
  ],
  grammar: {
    title: 'Минулий завершений: fazer, dizer, trazer, pôr',
    tense: 'preterite',
    verbs: ['fazer', 'dizer', 'trazer', 'pôr'],
    body: [
      'Ці дієслова змінюють корінь: *fazer → fiz*, *dizer → disse*, *trazer → trouxe*, *pôr → pus*.',
      'У формах *eu* та *ele* немає звичних закінчень: *eu fiz, ele fez*; *eu pus, ele pôs*. А в *disse* та *trouxe* вони збігаються: *eu disse, ele disse*.',
      'Решта форм будується від того самого кореня: *fizeste, fizemos, fizeram*; *trouxeste, trouxemos, trouxeram*.',
      'У *trouxe* літера *x* читається як «с», а кінцеве *-e* майже не чути.',
      '*Pôr* – це не лише «класти», а й «додавати, накривати»: *pus sal*, *pus a mesa*.',
    ],
    gaps: [
      gap(1, 'Ontem eu ___ o jantar.', 'fiz', 'Учора я приготував вечерю.', 'fazer'),
      gap(2, 'O que é que ela ___?', 'disse', 'Що вона сказала?', 'dizer'),
      gap(3, 'Tu ___ o vinho?', 'trouxeste', 'Ти приніс вино?', 'trazer'),
      gap(4, 'Eu ___ a panela ao lume.', 'pus', 'Я поставив каструлю на вогонь.', 'pôr'),
      gap(5, 'O Rui ___ uma sopa saborosa.', 'fez', 'Руй зварив смачний суп.', 'fazer'),
      gap(6, 'Nós ___ a mesa.', 'pusemos', 'Ми накрили на стіл.', 'pôr'),
      gap(7, 'Eles ___ pão fresco.', 'trouxeram', 'Вони принесли свіжого хліба.', 'trazer'),
      gap(8, 'Eu já te ___ que não gosto de alho.', 'disse', 'Я вже тобі казав, що не люблю часнику.', 'dizer'),
      gap(9, 'Quem ___ tanto sal na comida?', 'pôs', 'Хто поклав стільки солі в їжу?', 'pôr'),
      gap(10, 'O que é que vocês ___ ontem?', 'fizeram', 'Що ви робили вчора?', 'fazer'),
      gap(11, 'A avó ___ um bolo para todos.', 'trouxe', 'Бабуся принесла пиріг для всіх.', 'trazer', ['fez']),
      gap(12, 'Eles ___ que a comida estava fria.', 'disseram', 'Вони сказали, що їжа холодна.', 'dizer'),
    ],
  },
  conversation: [
    them('Entra, entra! O jantar está quase pronto.', 'Заходь, заходь! Вечеря майже готова.'),
    pick('Скажіть, що смачно пахне, і що ви принесли вино.', 'Que cheirinho bom! Trouxe um vinho.', 'Que cheirinho bom! Trago ontem um vinho.', 'Que cheirinho bom! Trouxeste um vinho.'),
    them('Obrigada! Fiz bacalhau no forno.', 'Дякую! Я приготувала тріску в духовці.'),
    write('Спитайте: чий це рецепт – бабусин? (= рецепт від твоєї бабусі?)', 'A receita é da tua avó?', 'É uma receita da tua avó?', 'É receita da tua avó?', 'É a receita da tua avó?', 'A receita é da avó?'),
    them('É! Mas pus alho a mais. Queres provar?', 'Так! Але я поклала забагато часнику. Хочеш скуштувати?'),
    pick('Скажіть, що трішки, і похваліть.', 'Só um bocadinho. Está saboroso!', 'Só um bocadinho. Está cru!', 'Só um bocadinho. Sou saboroso!'),
    them('Não está salgado demais?', 'Не пересолено?'),
    write('Скажіть: ні, дуже добре.', 'Não, está muito bom', 'Não, está ótimo', 'Não, está bom', 'Não, está muito saboroso', 'Está muito bom', 'Está ótimo', 'Não, está muito bem', 'Não, muito bom'),
    them('Que bom! Já puseste os copos na mesa?', 'Чудово! Ти вже поставив келихи на стіл?'),
    pick('Скажіть, що поставили, і виголосіть тост.', 'Já pus. À nossa!', 'Já pôs. À nossa!', 'Já puseste. Bom apetite!'),
  ],
}
