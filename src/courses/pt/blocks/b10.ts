import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(10)

export const b10: Block = {
  id: 10,
  level: 2,
  title: 'Погода й море',
  words: [
    word('chuva', 'noun', 'a chuva', 'дощ', 'Não gosto de andar à chuva.', 'Я не люблю ходити під дощем.'),
    word('vento', 'noun', 'o vento', 'вітер', 'Hoje está muito vento.', 'Сьогодні сильний вітер.'),
    word('levantar-se', 'verb', 'levantar-se', 'вставати', 'Levanto-me às sete.', 'Я встаю о сьомій.'),
    word('gelado', 'adj', 'gelado', 'крижаний', 'A água está gelada!', 'Вода крижана!', { alts: ['gelada'], note: 'А *um gelado* – це морозиво.' }),
    word('embora', 'adv', 'embora', 'геть, додому (ir-se embora – піти)', 'Vou-me embora, já é tarde.', 'Я йду, вже пізно.'),

    word('onda', 'noun', 'a onda', 'хвиля', 'As ondas hoje estão grandes.', 'Сьогодні великі хвилі.'),
    word('areia', 'noun', 'a areia', 'пісок', 'Tenho areia nos sapatos.', 'У мене пісок у взутті.'),
    word('nadar', 'verb', 'nadar', 'плавати', 'Sabes nadar?', 'Ти вмієш плавати?'),
    word('fundo', 'adj', 'fundo', 'глибокий', 'Aqui o mar é fundo.', 'Тут море глибоке.', { alts: ['funda'] }),
    word('sentar-se', 'verb', 'sentar-se', 'сідати', 'Sentámo-nos na areia.', 'Ми сіли на пісок.', { note: 'Перед *-nos* зникає *-s*: *sentamos + nos = sentamo-nos*.' }),

    word('toalha', 'noun', 'a toalha', 'рушник', 'Esqueci a toalha no carro.', 'Я забув рушник у машині.'),
    word('molhar-se', 'verb', 'molhar-se', 'намокати', 'Molhei-me todo.', 'Я весь змок.'),
    word('molhado', 'adj', 'molhado', 'мокрий', 'O teu cabelo está molhado.', 'У тебе мокре волосся.', { alts: ['molhada'] }),
    word('nevoeiro', 'noun', 'o nevoeiro', 'туман', 'De manhã há sempre nevoeiro.', 'Уранці завжди туман.'),
    word('de-vez', 'adv', 'de vez em quando', 'час від часу', 'De vez em quando chove no verão.', 'Час від часу влітку йде дощ.', { alts: ['às vezes'] }),

    word('mare', 'noun', 'a maré', 'приплив або відплив', 'A maré está baixa.', 'Зараз відплив.', { note: '*Maré alta* – приплив, *maré baixa* – відплив.' }),
    word('vestir-se', 'verb', 'vestir-se', 'одягатися', 'Visto-me em cinco minutos.', 'Я одягаюся за п’ять хвилин.'),
    word('deitar-se', 'verb', 'deitar-se', 'лягати', 'A que horas te deitas?', 'О котрій ти лягаєш?'),
    word('calmo', 'adj', 'calmo', 'спокійний', 'O mar está calmo.', 'Море спокійне.', { alts: ['calma'] }),
    word('cada-vez', 'adv', 'cada vez mais', 'дедалі більше', 'Está cada vez mais calor.', 'Стає дедалі спекотніше.'),
  ],
  phrases: [
    phrase('rachar', 'Está um frio de rachar!', 'Собачий холод!', 'Fecha a janela, está um frio de rachar!', 'Зачини вікно, собачий холод!'),
    phrase('chover', 'Vai chover.', 'Буде дощ.', 'Leva o guarda-chuva, vai chover.', 'Візьми парасолю, буде дощ.'),
    phrase('mergulho', 'Vou dar um mergulho.', 'Піду скупаюся.', 'Está calor, vou dar um mergulho.', 'Спекотно, піду скупаюся.'),
    phrase('tempo', 'Que tempo esquisito!', 'Яка дивна погода!', 'Sol e chuva ao mesmo tempo. Que tempo esquisito!', 'Сонце й дощ водночас. Яка дивна погода!', { alts: ['Que tempo estranho'] }),
  ],
  saying: saying('bonanca', 'Depois da tempestade vem a bonança.', 'Після бурі завжди настає затишшя.', 'Tem calma, isto passa. Depois da tempestade vem a bonança.', 'Спокійно, це мине. Після бурі завжди настає затишшя.'),
  slang: [
    slang('ta-se', 'friendly', 'Tá-se bem!', 'Усе нормально! Кайф!', 'Sol, praia, uma cerveja… Tá-se bem!', 'Сонце, пляж, пиво… Кайф!', { note: 'Скорочене *está-se bem*. Лише усно й у чаті.', alts: ['Está-se bem'] }),
    slang('morrinhar', 'friendly', 'morrinhar', 'мрячити, накрапати', 'Está a morrinhar outra vez.', 'Знову мрячить.', { local: { standard: 'chuviscar' }, alts: ['chuviscar'] }),
  ],
  grammar: {
    title: 'Зворотні дієслова',
    verbs: ['levantar', 'vestir', 'sentir'],
    tense: 'present',
    body: [
      'Українське «-ся» завжди однакове, а португальське змінюється за особою: *levanto-me, levantas-te, levanta-se, levantamo-nos, levantam-se*.',
      'У звичайному реченні частка стоїть після дієслова через дефіс: *Levanto-me cedo.*',
      'Вона стрибає наперед після заперечення, питального слова та слів *já, ainda, também, sempre, que*: *Não me levanto cedo. A que horas te levantas?*',
      'У формі *nós* зникає *-s*: *sentamo-nos*, а не «sentamos-nos».',
      'Не всі «-ся» збігаються: *chamo-me Ana* – «мене звати», *rir* – «сміятися» (можна й без частки).',
    ],
    gaps: [
      gap(1, 'Eu levanto-___ às sete.', 'me', 'Я встаю о сьомій.'),
      gap(2, 'Tu deitas-___ tarde.', 'te', 'Ти лягаєш пізно.'),
      gap(3, 'O Rui ___-se em cinco minutos.', 'veste', 'Руй одягається за п’ять хвилин.', 'vestir'),
      gap(4, 'Nós ___-nos na areia.', 'sentamo', 'Ми сідаємо на пісок.', 'sentar', ['sentámo']),
      gap(5, 'Eles sentem-___ bem aqui.', 'se', 'Вони добре тут почуваються.'),
      gap(6, 'Eu não ___ levanto cedo ao domingo.', 'me', 'У неділю я не встаю рано.'),
      gap(7, 'A que horas ___ deitas?', 'te', 'О котрій ти лягаєш?'),
      gap(8, 'Ontem eu ___-me todo.', 'molhei', 'Учора я весь змок.', 'molhar'),
      gap(9, 'Hoje eu ___-me cansado.', 'sinto', 'Сьогодні я почуваюся втомленим.', 'sentir'),
      gap(10, 'Vocês ___-se cedo?', 'levantam', 'Ви рано встаєте?', 'levantar'),
      gap(11, 'Ela também ___ aleijou.', 'se', 'Вона теж забилася.'),
      gap(12, 'Nós já ___ vamos embora.', 'nos', 'Ми вже йдемо.'),
    ],
  },
  conversation: [
    them('Bom dia! Levantaste-te cedo hoje!', 'Доброго ранку! Ти сьогодні рано встав!'),
    pick('Скажіть, що завжди рано встаєте.', 'Levanto-me sempre cedo.', 'Levanta-se sempre cedo.', 'Me levanto sempre cedo.'),
    them('Vamos à praia? Mas olha o nevoeiro…', 'Їдемо на пляж? Але глянь, який туман…'),
    write('Спитайте: буде дощ?', 'Vai chover?', 'Achas que vai chover?', 'Hoje vai chover?', 'E vai chover?'),
    them('Não, o nevoeiro levanta à tarde. Como está o mar?', 'Ні, після обіду туман розійдеться. А море яке?'),
    pick('Скажіть, що спокійне, але вода крижана.', 'Está calmo, mas a água está gelada.', 'É calma, mas a água é funda.', 'Está calmo, mas a água está gelado.'),
    them('Eu vou dar um mergulho na mesma! E tu?', 'Я все одно піду скупаюся! А ти?'),
    write('Скажіть: я сідаю на пісок.', 'Sento-me na areia', 'Eu sento-me na areia', 'Vou sentar-me na areia', 'Eu vou sentar-me na areia', 'Não, sento-me na areia', 'Fico sentado na areia', 'Fico sentada na areia'),
    them('Então guardas a minha toalha?', 'То постережеш мій рушник?'),
    pick('Погодьтеся й скажіть, що все чудово.', 'Guardo, claro. Tá-se bem!', 'Guardas, claro. Tá-se mal!', 'Guardo-me, claro. Vai-te embora!'),
  ],
}
