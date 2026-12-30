import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(22)

export const b22: Block = {
  id: 22,
  level: 5,
  title: 'Новини та думки',
  words: [
    word('noticia', 'noun', 'a notícia', 'новина', 'Ouviste a notícia?', 'Чув новину?'),
    word('achar', 'verb', 'achar', 'вважати, думати', 'Acho que tens razão.', 'Думаю, ти маєш рацію.', { note: 'Після *acho que* – звичайний час, а після *não acho que* – суб’юнктив.' }),
    word('verdadeiro', 'adj', 'verdadeiro', 'правдивий, справжній', 'A história é verdadeira.', 'Історія правдива.', { alts: ['verdadeira'] }),
    word('governo', 'noun', 'o governo', 'уряд', 'O governo falou ontem.', 'Учора виступив уряд.'),
    word('infelizmente', 'adv', 'infelizmente', 'на жаль', 'Infelizmente, não há dinheiro.', 'На жаль, грошей немає.'),

    word('jornal', 'noun', 'o jornal', 'газета', 'Ainda lês o jornal?', 'Ти ще читаєш газету?'),
    word('greve', 'noun', 'a greve', 'страйк', 'Amanhã há greve dos comboios.', 'Завтра страйк залізничників.'),
    word('concordar', 'verb', 'concordar', 'погоджуватися', 'Concordo contigo.', 'Я з тобою згоден.', { alts: ['concordar com'] }),
    word('preocupante', 'adj', 'preocupante', 'тривожний', 'A situação é preocupante.', 'Ситуація тривожна.'),
    word('segundo', 'other', 'segundo', 'згідно з, за словами', 'Segundo o jornal, vai chover.', 'Як пише газета, буде дощ.', { note: 'Також «другий» і «секунда».' }),

    word('aumento', 'noun', 'o aumento', 'підвищення, зростання', 'Pedi um aumento ao chefe.', 'Я попросив у начальника підвищення.'),
    word('habitacao', 'noun', 'a habitação', 'житло', 'A habitação está caríssima.', 'Житло страшенно дороге.'),
    word('discutir', 'verb', 'discutir', 'сперечатися; обговорювати', 'Não quero discutir política.', 'Я не хочу говорити про політику.'),
    word('publico', 'adj', 'público', 'громадський, державний', 'O hospital público fica ali.', 'Державна лікарня он там.', { alts: ['pública'] }),
    word('atualmente', 'adv', 'atualmente', 'нині, зараз', 'Atualmente vivo em Portugal.', 'Нині я живу в Португалії.', { note: 'Фальшивий друг: це не «актуально» й не англійське *actually*.' }),

    word('votar', 'verb', 'votar', 'голосувати', 'É importante que todos votem.', 'Важливо, щоб усі голосували.'),
    word('proibir', 'verb', 'proibir', 'забороняти', 'Vão proibir os carros no centro.', 'У центрі заборонять машини.'),
    word('criticar', 'verb', 'criticar', 'критикувати', 'É fácil criticar.', 'Критикувати легко.'),
    word('imposto', 'noun', 'o imposto', 'податок', 'Os impostos aumentaram outra vez.', 'Податки знову зросли.'),
    word('corrupto', 'adj', 'corrupto', 'корумпований', 'Dizem que ele é corrupto.', 'Кажуть, він корумпований.', { alts: ['corrupta'] }),
  ],
  phrases: [
    phrase('achas', 'O que achas disto?', 'Що ти про це думаєш?', 'Lê esta notícia. O que achas disto?', 'Прочитай цю новину. Що ти про це думаєш?', { alts: ['O que é que achas disto'] }),
    phrase('opiniao', 'Na minha opinião…', 'На мою думку…', 'Na minha opinião, isto é um erro.', 'На мою думку, це помилка.'),
    phrase('depende', 'Depende.', 'Залежить від обставин.', '– É bom viver aqui? – Depende.', '– Тут добре жити? – Залежить від обставин.'),
    phrase('ideia', 'Não faço ideia.', 'Гадки не маю.', '– Quem vai ganhar as eleições? – Não faço ideia.', '– Хто переможе на виборах? – Гадки не маю.'),
  ],
  saying: saying('fumo', 'Não há fumo sem fogo.', 'Диму без вогню не буває.', 'Dizem que o banco tem problemas. Não há fumo sem fogo.', 'Кажуть, у банку проблеми. Диму без вогню не буває.'),
  slang: [
    slang('tanga', 'friendly', 'a tanga', 'брехня, локшина', 'Isso é tudo tanga!', 'Це все локшина на вуха!', { note: '*Estar a dar tanga* – «вішати локшину», «підколювати».' }),
    slang('tacho', 'friendly', 'arranjar um tacho', 'влаштуватися на тепле місце', 'O primo do ministro arranjou um tacho.', 'Двоюрідний брат міністра влаштувався на тепле місце.', { note: 'Дослівно «дістати каструлю».' }),
  ],
  grammar: {
    title: 'Суб’юнктив: як його утворити',
    tense: 'presentSubjunctive',
    verbs: ['falar', 'comer', 'ter', 'fazer', 'ser', 'ir'],
    body: [
      'Суб’юнктив – це «щоб»-форма: про оцінку, бажання чи сумнів, а не про факт. *É importante que votes.* – «Важливо, щоб ти проголосував».',
      'Візьміть *eu* теперішнього часу, відкиньте *-o* й поміняйте голосну: *falo → fale, como → coma, tenho → tenha, faço → faça*.',
      'Ви вже знаєте ці форми з наказового способу: *Fale! Não digas!*',
      'Сім винятків: *ser → seja, estar → esteja, ir → vá, dar → dê, saber → saiba, querer → queira, haver → haja*.',
      'Він потрібен після оцінок із *que*: *é importante que, é preciso que, é pena que, é bom que, é melhor que*.',
    ],
    gaps: [
      gap(1, 'É importante que tu ___ a verdade.', 'digas', 'Важливо, щоб ти казав правду.', 'dizer'),
      gap(2, 'É preciso que nós ___ com ele.', 'falemos', 'Треба, щоб ми з ним поговорили.', 'falar'),
      gap(3, 'É pena que eles não ___ dinheiro.', 'tenham', 'Шкода, що в них немає грошей.', 'ter'),
      gap(4, 'É bom que o jornal ___ independente.', 'seja', 'Добре, що газета незалежна.', 'ser'),
      gap(5, 'É melhor que eu ___ agora.', 'vá', 'Краще мені піти зараз.', 'ir'),
      gap(6, 'É possível que ___ greve amanhã.', 'haja', 'Можливо, завтра буде страйк.', 'haver'),
      gap(7, 'É importante que vocês ___ isto.', 'saibam', 'Важливо, щоб ви це знали.', 'saber'),
      gap(8, 'É preciso que o governo ___ alguma coisa.', 'faça', 'Треба, щоб уряд щось зробив.', 'fazer'),
      gap(9, 'É pena que tu não ___ vir.', 'possas', 'Шкода, що ти не можеш прийти.', 'poder'),
      gap(10, 'É bom que nós ___ juntos.', 'estejamos', 'Добре, що ми разом.', 'estar'),
      gap(11, 'É normal que ela ___ ficar em casa.', 'queira', 'Нормально, що вона хоче лишитися вдома.', 'querer'),
      gap(12, 'É melhor que tu ___ mais fruta.', 'comas', 'Краще, щоб ти їв більше фруктів.', 'comer'),
    ],
  },
  conversation: [
    them('Ouviste a notícia? Amanhã há outra greve!', 'Чув новину? Завтра знову страйк!'),
    write('Скажіть, що на жаль, чули.', 'Infelizmente, ouvi', 'Ouvi, infelizmente', 'Sim, infelizmente', 'Infelizmente, sim', 'Infelizmente ouvi', 'Sim, ouvi, infelizmente', 'Já ouvi, infelizmente'),
    them('Segundo o jornal, querem um aumento. O que achas disto?', 'Як пише газета, вони хочуть підвищення. Що ти про це думаєш?'),
    pick('Скажіть: важливо, щоб уряд їх вислухав.', 'É importante que o governo os ouça.', 'É importante que o governo os ouve.', 'É importante que o governo os ouvir.'),
    them('Mas as pessoas precisam dos comboios para trabalhar!', 'Але ж людям потрібні поїзди, щоб дістатися на роботу!'),
    pick('Погодьтеся: проте треба й добре заробляти.', 'Concordo, mas é preciso que ganhem bem.', 'Concordo, mas é preciso que ganham bem.', 'Proíbo, mas é preciso que ganhem bem.'),
    them('E a habitação? Isso é que é preocupante.', 'А житло? Ось що тривожить.'),
    write('Погодьтеся: житло дуже дороге.', 'Concordo, a habitação está muito cara', 'Pois é, a habitação está muito cara', 'Sim, a habitação está muito cara', 'A habitação está muito cara', 'A habitação é muito cara', 'Concordo, a habitação é muito cara', 'Sim, a habitação é muito cara', 'Pois é, está muito cara', 'Sim, está muito cara', 'Concordo, está muito cara', 'A habitação está caríssima'),
    them('Os políticos dizem que vão baixar os preços…', 'Політики обіцяють знизити ціни…'),
    pick('Скажіть, що це все локшина.', 'Isso é tudo tanga!', 'Isso é tudo imposto!', 'Isso seja tudo tanga!'),
  ],
}
