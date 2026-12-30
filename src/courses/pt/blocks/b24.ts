import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(24)

export const b24: Block = {
  id: 24,
  level: 5,
  title: 'Згода й суперечка',
  words: [
    word('razao', 'noun', 'a razão', 'рація; причина', 'Tens razão.', 'Ти маєш рацію.'),
    word('culpa', 'noun', 'a culpa', 'вина', 'A culpa não é minha.', 'Це не моя вина.'),
    word('discordar', 'verb', 'discordar', 'не погоджуватися', 'Discordo completamente.', 'Я цілковито не згоден.', { alts: ['discordar de'] }),
    word('obvio', 'adj', 'óbvio', 'очевидний', 'É óbvio que ele mentiu.', 'Очевидно, що він збрехав.', { alts: ['óbvia'] }),
    word('portanto', 'other', 'portanto', 'отже, тому', 'Não há pão, portanto vou à loja.', 'Хліба немає, тож я йду до крамниці.', { alts: ['por isso', 'logo'] }),

    word('argumento', 'noun', 'o argumento', 'аргумент', 'Esse argumento não me convence.', 'Цей аргумент мене не переконує.'),
    word('convencer', 'verb', 'convencer', 'переконувати', 'Convenceste-me!', 'Ти мене переконав!'),
    word('admitir', 'verb', 'admitir', 'визнавати', 'Admite que erraste!', 'Визнай, що помилився!'),
    word('absurdo', 'adj', 'absurdo', 'безглуздий', 'Isso é absurdo!', 'Це безглуздя!', { alts: ['absurda'] }),
    word('no-entanto', 'other', 'no entanto', 'однак, проте', 'É caro; no entanto, vale a pena.', 'Це дорого, однак воно того варте.', { alts: ['contudo', 'porém'] }),

    word('discussao', 'noun', 'a discussão', 'суперечка', 'Tivemos uma discussão feia.', 'Ми сильно посварилися.'),
    word('acordo', 'noun', 'o acordo', 'згода, угода', 'Chegámos a um acordo.', 'Ми дійшли згоди.', { note: '*Estar de acordo* – «бути згодним».' }),
    word('defender', 'verb', 'defender', 'захищати, відстоювати', 'Ela defende sempre o irmão.', 'Вона завжди захищає брата.'),
    word('insistir', 'verb', 'insistir', 'наполягати', 'Se insistes, eu vou.', 'Якщо ти наполягаєш, я піду.'),
    word('justo', 'adj', 'justo', 'справедливий; тісний', 'Não é justo!', 'Це несправедливо!', { alts: ['justa'] }),

    word('ponto', 'noun', 'o ponto de vista', 'точка зору', 'Percebo o teu ponto de vista.', 'Я розумію твою точку зору.'),
    word('exemplo', 'noun', 'o exemplo', 'приклад', 'Dá-me um exemplo.', 'Наведи мені приклад.'),
    word('interromper', 'verb', 'interromper', 'перебивати', 'Não me interrompas!', 'Не перебивай мене!'),
    word('parecido', 'adj', 'parecido', 'схожий', 'As nossas ideias são parecidas.', 'Наші ідеї схожі.', { alts: ['parecida'] }),
    word('alem-disso', 'adv', 'além disso', 'до того ж, крім того', 'É tarde e, além disso, chove.', 'Пізно, та й до того ж дощ.'),
  ],
  phrases: [
    phrase('toda', 'Tens toda a razão.', 'Ти цілковито маєш рацію.', 'Desculpa, tens toda a razão.', 'Вибач, ти цілковито маєш рацію.'),
    phrase('acabar', 'Deixa-me acabar!', 'Дай договорити!', 'Espera, deixa-me acabar!', 'Зачекай, дай договорити!'),
    phrase('ficamos', 'Em que é que ficamos?', 'То на чому зійдемося?', 'Então, vamos ou não? Em que é que ficamos?', 'То йдемо чи ні? На чому зійдемося?', { alts: ['Em que ficamos'] }),
    phrase('lado', 'Por um lado… por outro…', 'З одного боку… з іншого…', 'Por um lado é perto, por outro é caro.', 'З одного боку, це близько, з іншого – дорого.'),
  ],
  saying: saying('cabeca', 'Cada cabeça, sua sentença.', 'Скільки голів, стільки й думок.', 'Uns querem praia, outros montanha. Cada cabeça, sua sentença.', 'Одні хочуть на пляж, інші в гори. Скільки голів, стільки й думок.'),
  slang: [
    slang('treta', 'friendly', 'a treta', 'маячня, дурниці', 'Isso é treta!', 'Це маячня!', { note: 'Множина *tretas*: *Deixa-te de tretas!* – «Годі молоти дурниці!»' }),
    slang('caralho', 'vulgar', 'Caralho!', 'Бляха! (дуже грубо)', 'Caralho, que susto!', 'Бляха, як я злякався!', { note: 'Одна з найгрубіших лайок, але в невимушеній розмові друзів її чути часто. При незнайомцях, старших і на роботі не кажіть.' }),
  ],
  grammar: {
    title: 'Слова-зв’язки',
    verbs: [],
    body: [
      'Причина: *porque* (бо), *como* (оскільки, на початку речення). Наслідок: *por isso, portanto* (тому).',
      'Протиставлення: *mas* (але), *no entanto* (однак), *apesar de* + іменник чи інфінітив (попри).',
      '*Embora* («хоча») вимагає суб’юнктива: *Embora seja caro, vou comprar.* А *apesar de* – інфінітива: *Apesar de ser caro, vou comprar.*',
      'Додавання: *além disso* (до того ж), *também* (також), *nem… nem…* (ні… ні…).',
      'Мета: *para* + інфінітив або *para que* + суб’юнктив, якщо діє хтось інший: *Explico para que percebas.*',
    ],
    gaps: [
      gap(1, 'Não fui ___ estava doente.', 'porque', 'Я не пішов, бо був хворий.', '«бо»', ['pois']),
      gap(2, 'Estava cansado, por ___ fiquei em casa.', 'isso', 'Я був утомлений, тому залишився вдома.', '«тому»'),
      gap(3, '___ seja caro, vale a pena.', 'Embora', 'Хоча це дорого, воно того варте.', '«хоча»'),
      gap(4, 'Apesar ___ chuva, saímos.', 'da', 'Попри дощ, ми вийшли.', 'de + артикль'),
      gap(5, 'É tarde e, ___ disso, está frio.', 'além', 'Пізно, та й до того ж холодно.'),
      gap(6, 'Não quero ___ chá nem café.', 'nem', 'Я не хочу ні чаю, ні кави.', '«ні»'),
      gap(7, 'Embora ele ___ dinheiro, não gasta.', 'tenha', 'Хоча в нього є гроші, він не витрачає.', 'ter'),
      gap(8, 'Apesar de ___ longe, vou sempre.', 'ser', 'Хоч це й далеко, я завжди їжджу.', 'ser', ['ficar']),
      gap(9, 'Falo devagar para que tu ___.', 'percebas', 'Я говорю повільно, щоб ти зрозумів.', 'perceber', ['entendas']),
      gap(10, '___ não tinha chave, esperei à porta.', 'Como', 'Оскільки в мене не було ключа, я чекав під дверима.', '«оскільки»'),
      gap(11, 'Ele é teimoso; no ___, é boa pessoa.', 'entanto', 'Він упертий, однак добра людина.', '«однак»'),
      gap(12, 'Despacha-te, ___ chegamos tarde.', 'senão', 'Поквапся, бо інакше запізнимося.', '«бо інакше»'),
    ],
  },
  conversation: [
    them('Admite: a culpa da discussão foi tua!', 'Визнай: у сварці винен ти!'),
    write('Скажіть, що не згодні: вина не ваша.', 'Discordo, a culpa não é minha', 'Discordo, a culpa não foi minha', 'Não concordo, a culpa não é minha', 'Não concordo, a culpa não foi minha', 'Discordo. A culpa não é só minha', 'A culpa não é minha', 'A culpa não foi minha', 'Não, a culpa não foi minha', 'Não, a culpa não é minha'),
    them('Mas tu chegaste atrasado e ainda…', 'Але ти запізнився, та ще й…'),
    pick('Попросіть дати договорити й не перебивати.', 'Deixa-me acabar! Não me interrompas.', 'Deixa-me acabar! Não me interrompe.', 'Deixo-te acabar! Não te interrompas.'),
    them('Está bem, fala. Qual é o teu ponto de vista?', 'Гаразд, говори. Яка твоя точка зору?'),
    pick('Скажіть: хоч ви й запізнилися, ви попередили.', 'Embora estivesse atrasado, avisei-te.', 'Embora estou atrasado, avisei-te.', 'Apesar estava atrasado, avisei-te.'),
    them('É verdade, avisaste. No entanto, fiquei uma hora à chuva!', 'Правда, попередив. Однак я годину простояла під дощем!'),
    write('Визнайте: ти цілковито маєш рацію. Вибач!', 'Tens toda a razão, desculpa', 'Desculpa, tens toda a razão', 'Tens toda a razão. Desculpa-me', 'Tens razão, desculpa', 'Desculpa, tens razão', 'Desculpa-me, tens toda a razão'),
    them('Pronto, esquece. Em que é que ficamos?', 'Гаразд, забудь. То на чому зійдемося?'),
    pick('Запропонуйте: вечеряємо, а плачу я.', 'Vamos jantar e, além disso, pago eu!', 'Vamos jantar e, embora, pago eu!', 'Vamos jantar e, portanto, paga tu ontem!'),
  ],
}
