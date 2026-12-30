import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(3)

export const b03: Block = {
  id: 3,
  level: 1,
  title: 'На роботі',
  words: [
    word('chefe', 'noun', 'o chefe', 'начальник', 'O chefe está de férias.', 'Начальник у відпустці.', { alts: ['a chefe'] }),
    word('reuniao', 'noun', 'a reunião', 'нарада, зустріч', 'A reunião é às dez.', 'Нарада о десятій.'),
    word('ter', 'verb', 'ter', 'мати', 'Tenho uma pergunta.', 'У мене є запитання.'),
    word('ocupado', 'adj', 'ocupado', 'зайнятий', 'Agora estou ocupada.', 'Зараз я зайнята.', { alts: ['ocupada'] }),
    word('ja', 'adv', 'já', 'вже; зараз', 'Já são seis horas!', 'Уже шоста!'),

    word('colega', 'noun', 'o colega', 'колега', 'O meu colega fala inglês.', 'Мій колега говорить англійською.', { alts: ['a colega'], note: 'Для жінки те саме слово: *a colega*.' }),
    word('horario', 'noun', 'o horário', 'графік, розклад', 'Tens um bom horário?', 'У тебе зручний графік?'),
    word('fazer', 'verb', 'fazer', 'робити', 'O que fazes ao sábado?', 'Що ти робиш у суботу?'),
    word('cansado', 'adj', 'cansado', 'втомлений', 'Estou mesmo cansado.', 'Я справді втомлений.', { alts: ['cansada'] }),
    word('quase', 'adv', 'quase', 'майже', 'Está quase pronto.', 'Майже готово.'),

    word('folga', 'noun', 'a folga', 'вихідний (від роботи)', 'Amanhã estou de folga.', 'Завтра в мене вихідний.'),
    word('acabar', 'verb', 'acabar', 'закінчувати(ся)', 'O trabalho acaba às cinco.', 'Робота закінчується о п’ятій.', { alts: ['terminar'] }),
    word('poder', 'verb', 'poder', 'могти', 'Podes falar agora?', 'Можеш зараз говорити?'),
    word('atrasado', 'adj', 'atrasado', 'той, що запізнюється', 'Desculpe, estou atrasado.', 'Перепрошую, я запізнююся.', { alts: ['atrasada'] }),
    word('logo', 'adv', 'logo', 'пізніше сьогодні; одразу', 'Falamos logo!', 'Поговоримо пізніше!', { note: '*Até logo!* – «до зустрічі (сьогодні)».' }),

    word('ordenado', 'noun', 'o ordenado', 'зарплата', 'O ordenado chega no fim do mês.', 'Зарплата приходить наприкінці місяця.', { alts: ['o salário'] }),
    word('empresa', 'noun', 'a empresa', 'компанія, підприємство', 'A empresa tem vinte pessoas.', 'У компанії двадцять людей.'),
    word('marcar', 'verb', 'marcar', 'призначати, записувати(ся)', 'Marcamos a reunião para sexta?', 'Призначимо нараду на п’ятницю?'),
    word('atrasar-se', 'verb', 'atrasar-se', 'запізнюватися', 'O Rui atrasa-se sempre.', 'Руй завжди запізнюється.'),
    word('livre', 'adj', 'livre', 'вільний', 'Estás livre à tarde?', 'Ти вільний після обіду?'),
  ],
  phrases: [
    phrase('com-licenca', 'Tem um minuto?', 'Маєте хвилинку?', 'Chefe, tem um minuto?', 'Шефе, маєте хвилинку?', { alts: ['Tem um minutinho'] }),
    phrase('trato', 'Eu trato disso.', 'Я цим займуся.', 'Não faz mal, eu trato disso.', 'Нічого страшного, я цим займуся.'),
    phrase('bom-trabalho', 'Bom trabalho!', 'Гарної роботи!', 'Vou almoçar. Bom trabalho!', 'Я йду обідати. Гарної роботи!'),
    phrase('ate-amanha', 'Por hoje é tudo.', 'На сьогодні все.', 'Por hoje é tudo, até amanhã!', 'На сьогодні все, до завтра!'),
  ],
  saying: saying('gosto', 'Quem corre por gosto não cansa.', 'Коли робиш залюбки, то не втомлюєшся.', 'Ela trabalha doze horas, mas quem corre por gosto não cansa.', 'Вона працює дванадцять годин, але коли робиш залюбки, то не втомлюєшся.', { note: 'Дослівно: «Хто біжить із задоволенням, той не втомлюється».' }),
  slang: [
    slang('bazar', 'friendly', 'bazar', 'звалювати, йти геть', 'São seis horas, vou bazar!', 'Шоста година, я звалюю!'),
    slang('tintas', 'rude', 'estar-se nas tintas', 'чхати (на щось)', 'O Rui está-se nas tintas para o horário.', 'Рую чхати на графік.'),
  ],
  grammar: {
    title: 'Теперішній час: ter, ir, fazer, poder',
    tense: 'present',
    verbs: ['ter', 'ir', 'fazer', 'poder'],
    body: [
      'Ці чотири дієслова трапляються чи не в кожній розмові, а їхні форми треба просто запам’ятати.',
      '*Ter* – «мати», але також вік і відчуття: *Tenho trinta anos. Tenho fome. Tenho frio.*',
      '*Ter de* + дієслово означає «мусити»: *Tenho de trabalhar.* У розмові почуєте й *ter que*.',
      '*Ir* з іншим дієсловом – найпростіший спосіб сказати про майбутнє: *Vou falar com o chefe.*',
      '*Fazer* вживають і про погоду: *Faz frio.* – «Холодно». *Poder* – «могти» і «мати дозвіл»: *Posso entrar?*',
    ],
    gaps: [
      gap(1, 'Eu ___ uma reunião às nove.', 'tenho', 'У мене нарада о дев’ятій.', 'ter'),
      gap(2, 'Tu ___ de carro para o trabalho?', 'vais', 'Ти їздиш на роботу машиною?', 'ir'),
      gap(3, 'O chefe não ___ falar agora.', 'pode', 'Начальник зараз не може говорити.', 'poder'),
      gap(4, 'Nós ___ uma pausa às onze.', 'fazemos', 'Ми робимо перерву об одинадцятій.', 'fazer'),
      gap(5, 'Eles ___ dois filhos.', 'têm', 'У них двоє дітей.', 'ter'),
      gap(6, 'Eu ___ falar com a Ana.', 'vou', 'Я поговорю з Аною.', 'ir'),
      gap(7, 'O que é que tu ___ ao domingo?', 'fazes', 'Що ти робиш у неділю?', 'fazer'),
      gap(8, 'Eu não ___ ficar mais tempo.', 'posso', 'Я не можу залишитися довше.', 'poder'),
      gap(9, 'Nós ___ de acabar isto hoje.', 'temos', 'Ми мусимо закінчити це сьогодні.', 'ter'),
      gap(10, 'As colegas ___ almoçar juntas.', 'vão', 'Колеги йдуть обідати разом.', 'ir'),
      gap(11, 'Eu ___ sempre a mesma coisa.', 'faço', 'Я завжди роблю те саме.', 'fazer'),
      gap(12, 'Vocês ___ ajudar?', 'podem', 'Можете допомогти?', 'poder'),
    ],
  },
  conversation: [
    them('Bom dia! Tens um minuto?', 'Добрий ранок! Маєш хвилинку?'),
    pick('Скажіть, що так, ви вільні.', 'Tenho, estou livre.', 'Tens, estás livre.', 'Tem, é livre.'),
    them('O chefe está de folga e a reunião é às dez!', 'У начальника вихідний, а нарада о десятій!'),
    write('Скажіть: я цим займуся.', 'Eu trato disso', 'Não faz mal, eu trato disso', 'Trato disso', 'Trato eu disso'),
    them('Obrigada! E o Rui, já chegou?', 'Дякую! А Руй уже прийшов?'),
    pick('Скажіть, що він завжди запізнюється.', 'Ainda não. Ele atrasa-se sempre.', 'Ainda não. Ele atrasas-te sempre.', 'Ainda não. Ele atrasado sempre.'),
    them('Pois… Podes acabar isto hoje?', 'Авжеж… Можеш закінчити це сьогодні?'),
    write('Скажіть: можу, вже майже готово.', 'Posso, está quase pronto', 'Posso, já está quase pronto', 'Sim, posso, está quase pronto', 'Posso, está quase'),
    them('Boa! E amanhã, o que fazes?', 'Чудово! А що робиш завтра?'),
    pick('Скажіть, що завтра у вас вихідний.', 'Amanhã estou de folga!', 'Amanhã sou de folga!', 'Amanhã tenho de folga!'),
  ],
}
