import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(16)

export const b16: Block = {
  id: 16,
  level: 4,
  title: 'Що буде далі?',
  words: [
    word('future', 'noun', 'future', 'майбутнє', 'Nobody knows the future.', 'Майбутнього не знає ніхто.'),
    word('goal', 'noun', 'goal', 'мета, ціль; гол', 'My goal is to speak English well.', 'Моя мета – добре говорити англійською.', { alts: ['aim'] }),
    word('become', 'verb', 'become', 'ставати (кимось, якимось)', 'She wants to become a doctor.', 'Вона хоче стати лікаркою.', { note: '*Become – became – become*.' }),
    word('success', 'noun', 'success', 'успіх', 'The party was a great success.', 'Вечірка мала великий успіх.'),
    word('improve', 'verb', 'improve', 'покращувати(ся)', 'Your English is improving!', 'Ваша англійська стає кращою!'),

    word('decision', 'noun', 'decision', 'рішення', 'It was a difficult decision.', 'Це було важке рішення.', { note: '«Ухвалити рішення» – *make a decision*.' }),
    word('choose', 'verb', 'choose', 'вибирати', 'Choose a cake, I’ll pay.', 'Вибирайте тістечко, я заплачу.', { alts: ['pick'], note: '*Choose – chose – chosen*.' }),
    word('chance', 'noun', 'chance', 'шанс, нагода', 'Give him one more chance.', 'Дайте йому ще один шанс.', { alts: ['opportunity'] }),
    word('possible', 'adj', 'possible', 'можливий', 'Is it possible to pay by card?', 'Можна заплатити карткою?'),
    word('certain', 'adj', 'certain', 'упевнений; безсумнівний', 'Are you certain it’s his car?', 'Ви певні, що це його машина?', { alts: ['sure'] }),

    word('promise', 'noun', 'promise', 'обіцянка', 'He always keeps his promises.', 'Він завжди дотримує обіцянок.', { note: '«Дотримати обіцянки» – *keep a promise*, «порушити» – *break a promise*.' }),
    word('agree', 'verb', 'agree', 'погоджуватися', 'I agree with you.', 'Я з вами згоден.', { note: 'Це дієслово, тому *I agree*, а не *I am agree*.' }),
    word('save', 'verb', 'save', 'заощаджувати; рятувати', 'We’re saving money for a house.', 'Ми відкладаємо гроші на будинок.'),
    word('ready', 'adj', 'ready', 'готовий', 'Dinner is ready!', 'Вечеря готова!'),
    word('instead', 'adv', 'instead', 'натомість, замість цього', 'There’s no coffee. Have tea instead.', 'Кави немає. Випийте натомість чаю.', { note: '«Замість чогось» – *instead of*: *tea instead of coffee*.' }),

    word('happen', 'verb', 'happen', 'траплятися, відбуватися', 'What happened to your phone?', 'Що сталося з вашим телефоном?'),
    word('soon', 'adv', 'soon', 'скоро, незабаром', 'I’ll be home soon.', 'Я скоро буду вдома.'),
    word('probably', 'adv', 'probably', 'мабуть, імовірно', 'He’s probably at work.', 'Він, мабуть, на роботі.'),
    word('until', 'other', 'until', 'до (якогось часу), доки', 'The shop is open until nine.', 'Крамниця відчинена до дев’ятої.', { alts: ['till'], note: '*Until* – доки щось триває, *by* – до крайнього строку: *Finish it by Friday.*' }),
    word('unless', 'other', 'unless', 'якщо не, хіба що', 'I won’t go unless you come too.', 'Я не піду, якщо ви не підете теж.'),
  ],
  phrases: [
    phrase('let-know', 'I’ll let you know.', 'Я дам вам знати.', 'I’m not sure about Friday. I’ll let you know.', 'Щодо п’ятниці я не певен. Я дам вам знати.'),
    phrase('see', 'We’ll see.', 'Побачимо.', 'Will it work? We’ll see.', 'Чи вийде? Побачимо.', { alts: ['We will see', 'Let’s see'] }),
    phrase('up-to-you', 'It’s up to you.', 'Вирішувати вам.', 'Tea or coffee? It’s up to you.', 'Чай чи кава? Вирішувати вам.', { alts: ['It is up to you', 'That’s up to you'] }),
    phrase('think-about', 'I’ll think about it.', 'Я подумаю.', 'Thanks for the offer. I’ll think about it.', 'Дякую за пропозицію. Я подумаю.', { note: 'Часто це ввічливе «ні».' }),
  ],
  saying: saying('chickens', 'Don’t count your chickens before they hatch.', 'Курчат восени лічать.', 'You haven’t got the job yet. Don’t count your chickens before they hatch.', 'Тебе ще не взяли на роботу. Курчат восени лічать.', { note: 'Дослівно: «Не лічи курчат, доки не вилупилися».' }),
  slang: [
    slang('sorted', 'friendly', 'sorted', 'усе владнано, готово', 'I’ve got the tickets, so we’re sorted.', 'Квитки я купив, тож усе владнано.', { note: 'Часто кажуть і саме слово: *Sorted!*' }),
    slang('bonkers', 'friendly', 'bonkers', 'божевільний, схиблений', 'Swimming in January? You’re bonkers!', 'Купатися в січні? Та ти здурів!'),
  ],
  grammar: {
    title: 'Will та перший умовний',
    tense: 'future',
    verbs: ['choose', 'become'],
    body: [
      '*Will* + дієслово, однаково для всіх осіб: *I will choose, she will choose*. Скорочено *’ll*, заперечення – *won’t*.',
      '*Will* – прогноз, обіцянка або рішення, ухвалене просто зараз: *I’ll help you.* Якщо план уже був, кажіть *I’m going to*.',
      'Умова: *If it rains, we’ll stay at home.* Після *if* – теперішній час, хоч українською обидві частини в майбутньому.',
      'Так само після *when, until, unless, before*: *Wait until she comes. I’ll call when I get home.*',
      '*Unless* уже містить «не»: *I won’t go unless you come.* – «Я не піду, якщо ти не підеш».',
      '*Probably* стоїть після *will*, але перед *won’t*: *She’ll probably come. She probably won’t come.*',
    ],
    gaps: [
      gap(1, 'If it ___, we’ll stay at home.', 'rains', 'Якщо піде дощ, ми залишимося вдома.', 'rain'),
      gap(2, 'I promise I ___ forget.', 'won’t', 'Обіцяю, що не забуду.', 'will + not', ['will not']),
      gap(3, 'We’ll wait until she ___.', 'comes', 'Ми почекаємо, доки вона прийде.', 'come'),
      gap(4, 'I think she ___ a great doctor.', 'will become', 'Думаю, вона стане чудовою лікаркою.', 'become'),
      gap(5, 'What will you do if they ___ agree?', 'don’t', 'Що ви робитимете, якщо вони не погодяться?', 'do + not', ['do not']),
      gap(6, 'You won’t save money ___ you stop eating out.', 'unless', 'Ви не заощадите грошей, якщо не перестанете їсти в ресторанах.'),
      gap(7, 'I’ll call you when I ___ home.', 'get', 'Я зателефоную вам, коли доберуся додому.', 'get'),
      gap(8, 'Don’t worry, everything ___ fine.', 'will be', 'Не хвилюйтеся, усе буде добре.', 'be'),
      gap(9, 'If she ___ hard, she’ll get the job.', 'works', 'Якщо вона старатиметься, то отримає цю роботу.', 'work'),
      gap(10, 'If you practise, your English ___.', 'will improve', 'Якщо практикуватиметеся, ваша англійська покращиться.', 'improve'),
      gap(11, 'He won’t come if you ___ invite him.', 'don’t', 'Він не прийде, якщо ви його не запросите.', 'do + not', ['do not']),
      gap(12, 'What ___ if we miss the train?', 'will happen', 'Що буде, якщо ми спізнимося на поїзд?', 'happen', ['happens']),
    ],
  },
  conversation: [
    them('I’ve made a decision. I’m going to leave my job!', 'Я ухвалила рішення. Я йду з роботи!'),
    pick('Здивуйтеся і спитайте, що він робитиме натомість.', 'Really? What will you do instead?', 'Really? What you will do instead?', 'Really? What will you doing instead?'),
    them('I’ll open a café by the sea.', 'Відкрию кав’ярню біля моря.'),
    write('Спитайте, що буде, якщо нічого не вийде.', 'What will happen if it doesn’t work?', 'What will happen if it doesn’t work out?', 'And what will happen if it doesn’t work?', 'What if it doesn’t work?', 'What if it doesn’t work out?', 'And what if it doesn’t work?', 'And what if it doesn’t work out?', 'What will you do if it doesn’t work?', 'What will you do if it doesn’t work out?'),
    them('It’ll probably be hard, but I’ve saved some money.', 'Мабуть, буде важко, але я трохи заощадила.'),
    pick('Підтримайте його: якщо кава буде добра, люди прийдуть.', 'If the coffee is good, people will come.', 'If the coffee will be good, people come.', 'If the coffee is good, people came.'),
    them('Exactly! Will you visit me?', 'Отож! А ти до мене приїдеш?'),
    write('Пообіцяйте, що приїдете.', 'I promise I’ll come', 'I’ll come, I promise', 'Yes, I promise', 'Of course, I promise', 'Yes, I’ll come, I promise', 'I promise I’ll visit you', 'Yes, I promise I’ll come', 'I promise', 'I’ll visit you, I promise', 'I promise to come', 'I will, I promise', 'I promise I will', 'Yes, I will, I promise', 'I promise to visit you'),
    them('And will you help me in the kitchen?', 'А на кухні мені допоможеш?'),
    pick('Пожартуйте: ні, хіба що він вам заплатить.', 'Not unless you pay me!', 'Not unless you don’t pay me!', 'Not unless you will pay me!'),
  ],
}
