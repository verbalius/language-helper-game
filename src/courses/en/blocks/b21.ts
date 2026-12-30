import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(21)

export const b21: Block = {
  id: 21,
  level: 5,
  title: 'У новинах',
  words: [
    word('news', 'noun', 'news', 'новини', 'The news is never good.', 'Новини ніколи не бувають добрими.', { note: 'Попри *-s*, це однина: *the news is*. Одна новина – *a piece of news*.' }),
    word('government', 'noun', 'government', 'уряд', 'The government has changed its mind.', 'Уряд передумав.'),
    word('election', 'noun', 'election', 'вибори', 'Who won the election?', 'Хто переміг на виборах?', { note: 'Одні вибори – однина: *an election*.' }),
    word('vote', 'verb', 'vote', 'голосувати', 'I always vote, even in the rain.', 'Я завжди голосую, навіть у дощ.', { note: '*Vote for* – «голосувати за», *vote against* – «проти».' }),
    word('citizen', 'noun', 'citizen', 'громадянин, громадянка', 'She became a British citizen last year.', 'Торік вона стала громадянкою Британії.'),

    word('law', 'noun', 'law', 'закон', 'It’s against the law.', 'Це заборонено законом.'),
    word('crime', 'noun', 'crime', 'злочин; злочинність', 'There’s not much crime here.', 'Злочинів тут небагато.'),
    word('public', 'adj', 'public', 'громадський, публічний', 'Public transport is free today.', 'Громадський транспорт сьогодні безкоштовний.', { note: 'А от *public school* в Англії – це дорога приватна школа.' }),
    word('fair', 'adj', 'fair', 'справедливий', 'That’s not fair!', 'Це несправедливо!'),
    word('report', 'verb', 'report', 'повідомляти (в новинах, поліції)', 'Have you reported it to the police?', 'Ви повідомили про це поліцію?'),

    word('strike', 'noun', 'strike', 'страйк', 'The train drivers are on strike.', 'Машиністи поїздів страйкують.'),
    word('protest', 'verb', 'protest', 'протестувати', 'They’re protesting against the new law.', 'Вони протестують проти нового закону.', { note: 'У дієслові наголос на *-test*, в іменнику *a protest* – на *pro-*.' }),
    word('support', 'verb', 'support', 'підтримувати', 'Most people support the nurses.', 'Більшість людей підтримує медсестер.', { note: 'І про спорт: *Who do you support?* – «За кого ти вболіваєш?»' }),
    word('refuse', 'verb', 'refuse', 'відмовлятися', 'He refused to answer the question.', 'Він відмовився відповідати на запитання.'),
    word('freedom', 'noun', 'freedom', 'свобода', 'They fought for our freedom.', 'Вони боролися за нашу свободу.'),

    word('poverty', 'noun', 'poverty', 'бідність', 'Many families live in poverty.', 'Багато родин живе в бідності.'),
    word('war', 'noun', 'war', 'війна', 'When will the war end?', 'Коли закінчиться війна?'),
    word('claim', 'verb', 'claim', 'стверджувати (без доказів)', 'He claims he was at home.', 'Він стверджує, що був удома.', { note: 'Той, хто каже *claims*, натякає: це ще не доведено.' }),
    word('according-to', 'other', 'according to', 'за словами, згідно з', 'According to the radio, it’ll snow.', 'По радіо сказали, що буде сніг.', { note: 'Лише про інших. Про себе кажуть *in my opinion*.' }),
    word('nearly', 'adv', 'nearly', 'майже', 'Nearly half the country voted.', 'Проголосувала майже половина країни.', { alts: ['almost'] }),
  ],
  phrases: [
    phrase('heard', 'Have you heard the news?', 'Чув новину?', 'Have you heard the news? They’re closing the library!', 'Чув новину? Бібліотеку закривають!', { alts: ['Did you hear the news'] }),
    phrase('going-on', 'What’s going on?', 'Що відбувається?', 'There are police everywhere. What’s going on?', 'Скрізь поліція. Що відбувається?', { alts: ['What is going on', 'What’s happening', 'What is happening'] }),
    phrase('all-over', 'It’s all over the news.', 'Про це говорять в усіх новинах.', 'How do you not know? It’s all over the news.', 'Як це ти не знаєш? Про це говорять в усіх новинах.', { alts: ['It is all over the news'] }),
    phrase('believe', 'I can’t believe it!', 'Не можу повірити!', 'We won the election? I can’t believe it!', 'Ми перемогли на виборах? Не можу повірити!', { alts: ['I don’t believe it'] }),
  ],
  saying: saying('smoke', 'There’s no smoke without fire.', 'Диму без вогню не буває.', 'He says it’s all lies, but there’s no smoke without fire.', 'Він каже, що це все брехня, але диму без вогню не буває.', { note: 'Дослівно так само, як українською.' }),
  slang: [
    slang('gobsmacked', 'friendly', 'gobsmacked', 'приголомшений, у шоці', 'I was gobsmacked when they won.', 'Я отетерів, коли вони виграли.', { note: '*Gob* – грубувате «рот», *smack* – «ляснути»: ніби вас ляснули по губах.' }),
    slang('rubbish', 'friendly', 'rubbish', 'дурниці, маячня', 'Don’t read that. It’s absolute rubbish!', 'Не читай цього. Це повна маячня!', { note: 'Буквально – «сміття». Також «паршивий»: *a rubbish film*, *I’m rubbish at maths*.' }),
  ],
  grammar: {
    title: 'Непряма мова: «він сказав, що…»',
    body: [
      'Українською в переказі час не змінюється: «Вона сказала, що втомилася». В англійській після *said* він відступає на крок назад.',
      'Теперішній стає минулим: *I’m tired.* – *She said she was tired.* Минулий і перфект – *had* + третя форма: *He said he had seen it.*',
      '*Will* стає *would*, *can* – *could*: *We’ll help.* – *They said they would help.*',
      '*Say* – просто «сказати», *tell* – сказати комусь, і цей хтось обов’язковий: *He said it was late. He told me it was late.*',
      'У запитаннях порядок слів звичайний, а «чи» – це *if*: *She asked where I lived. He asked if I was ready.*',
      'Прохання й накази – *tell* або *ask* + особа + *to*: *She told me to wait.*',
    ],
    gaps: [
      gap(1, 'She said she ___ tired.', 'was', 'Вона сказала, що втомлена.', 'be'),
      gap(2, 'He ___ me that the bank was closed.', 'told', 'Він сказав мені, що банк зачинено.', 'say / tell'),
      gap(3, 'They ___ that the strike was over.', 'said', 'Вони сказали, що страйк закінчився.', 'say / tell'),
      gap(4, 'The government said it ___ help everyone.', 'would', 'Уряд сказав, що допоможе всім.', 'will'),
      gap(5, 'He said he ___ speak three languages.', 'could', 'Він сказав, що вміє говорити трьома мовами.', 'can'),
      gap(6, 'She asked me where I ___.', 'lived', 'Вона спитала мене, де я живу.', 'live'),
      gap(7, 'I asked her ___ she was ready.', 'if', 'Я спитав її, чи вона готова.', undefined, ['whether']),
      gap(8, 'He said he ___ already voted.', 'had', 'Він сказав, що вже проголосував.', 'have'),
      gap(9, 'The doctor told me ___ stay at home.', 'to', 'Лікар сказав мені залишатися вдома.'),
      gap(10, 'They said they ___ know the answer.', 'didn’t', 'Вони сказали, що не знають відповіді.', 'not do', ['did not']),
      gap(11, 'He ___ me if I supported the strike.', 'asked', 'Він спитав мене, чи я підтримую страйк.', 'ask'),
      gap(12, 'She said the trains ___ running, so I walked.', 'weren’t', 'Вона сказала, що поїзди не ходять, тож я пішов пішки.', 'not be', ['were not']),
    ],
  },
  conversation: [
    them('Have you heard the news? There’s going to be a train strike.', 'Чув новину? Буде страйк на залізниці.'),
    pick('Здивуйтеся й спитайте, хто це сказав.', 'Really? Who told you that?', 'Really? Who said you that?', 'Really? Who did told you that?'),
    them('It’s all over the news. They said it would start on Monday.', 'Про це говорять в усіх новинах. Сказали, що почнеться в понеділок.'),
    write('Спитайте, скільки він триватиме.', 'How long will it last?', 'And how long will it last?', 'How long is it going to last?', 'And how long is it going to last?', 'How long will the strike last?', 'How long is the strike going to last?', 'Did they say how long it would last?', 'Did they say how long it will last?', 'How long will it be?', 'How long will it go on?'),
    them('Nearly a week, according to the radio.', 'По радіо сказали, що майже тиждень.'),
    write('Скажіть, що підтримуєте машиністів.', 'I support the drivers', 'I support the train drivers', 'Well, I support the drivers', 'Well, I support the train drivers', 'I support them', 'I support the strike', 'I do support the drivers'),
    them('Me too, but is it fair to passengers?', 'Я теж, але чи це справедливо щодо пасажирів?'),
    pick('Перекажіть їхні слова: у них не було вибору.', 'They said they had no choice.', 'They told they had no choice.', 'They said me they had no choice.'),
    them('Maybe. And what about the government?', 'Можливо. А що уряд?'),
    pick('Скажіть, що він відмовився платити більше.', 'It refused to pay them more.', 'It refused pay them more.', 'It refused to paying them more.'),
  ],
}
