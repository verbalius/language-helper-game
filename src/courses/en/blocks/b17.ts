import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(17)

export const b17: Block = {
  id: 17,
  level: 4,
  title: 'У пошуках роботи',
  words: [
    word('cv', 'noun', 'CV', 'резюме', 'Send us your CV by email.', 'Надішліть нам своє резюме електронною поштою.', { note: 'Читається «сі-ві». Американське *résumé* у Британії майже не вживають.' }),
    word('application', 'noun', 'application', 'заява, заявка', 'We received two hundred applications.', 'Ми отримали двісті заявок.'),
    word('apply', 'verb', 'apply', 'подавати заявку', 'I’ve applied for ten jobs.', 'Я подав заявки на десять вакансій.', { note: 'На посаду – *apply for*, до компанії – *apply to*.' }),
    word('interview', 'noun', 'interview', 'співбесіда; інтерв’ю', 'I’ve got an interview tomorrow.', 'У мене завтра співбесіда.'),
    word('employer', 'noun', 'employer', 'роботодавець', 'My last employer was very fair.', 'Мій останній роботодавець був дуже справедливий.', { note: 'Не сплутайте: *employee* – це працівник.' }),

    word('skill', 'noun', 'skill', 'навичка, уміння', 'Cooking is a useful skill.', 'Уміння готувати – корисна навичка.'),
    word('degree', 'noun', 'degree', 'вища освіта, диплом', 'She has a degree in history.', 'Вона має диплом історика.', { note: '*Degree* – ще й градус: *twenty degrees*.' }),
    word('training', 'noun', 'training', 'навчання, підготовка', 'The company offers free training.', 'Компанія пропонує безкоштовне навчання.'),
    word('reliable', 'adj', 'reliable', 'надійний', 'He’s never late, he’s very reliable.', 'Він ніколи не запізнюється, він дуже надійний.'),
    word('manage', 'verb', 'manage', 'керувати; справлятися', 'She manages a team of ten.', 'Вона керує командою з десяти людей.', { note: '*I managed to do it* – «Мені вдалося це зробити».' }),

    word('salary', 'noun', 'salary', 'зарплата', 'The salary is good, but the hours are long.', 'Зарплата добра, але робочий день довгий.', { alts: ['pay', 'wage', 'wages'] }),
    word('earn', 'verb', 'earn', 'заробляти', 'How much does a nurse earn?', 'Скільки заробляє медсестра?'),
    word('full-time', 'adj', 'full-time', 'на повний робочий день', 'I’m looking for a full-time job.', 'Я шукаю роботу на повний робочий день.', { note: 'На неповний – *part-time*.' }),
    word('shift', 'noun', 'shift', 'зміна (робоча)', 'I’m on the night shift this week.', 'Цього тижня я працюю в нічну зміну.'),
    word('available', 'adj', 'available', 'вільний, доступний', 'Are you available on Monday?', 'Ви вільні в понеділок?', { alts: ['free'] }),

    word('career', 'noun', 'career', 'кар’єра', 'He started his career in a bank.', 'Він почав кар’єру в банку.'),
    word('hire', 'verb', 'hire', 'наймати', 'They hired two new cooks.', 'Вони найняли двох нових кухарів.', { alts: ['employ', 'recruit'], note: 'Також «брати напрокат»: *hire a car*.' }),
    word('quit', 'verb', 'quit', 'звільнятися; кидати', 'I quit my job last week.', 'Минулого тижня я звільнився.', { alts: ['resign'], note: 'Минулий час такий самий: *quit*.' }),
    word('since', 'other', 'since', 'з, відколи (від якогось моменту)', 'I’ve lived here since May.', 'Я живу тут із травня.'),
    word('recently', 'adv', 'recently', 'нещодавно, останнім часом', 'Have you seen Tom recently?', 'Ви бачили Тома останнім часом?', { alts: ['lately'] }),
  ],
  phrases: [
    phrase('for-a-living', 'What do you do for a living?', 'Ким ви працюєте?', 'Nice to meet you! What do you do for a living?', 'Приємно познайомитися! Ким ви працюєте?', { alts: ['What do you do', 'What’s your job'] }),
    phrase('looking', 'I’m looking for a job.', 'Я шукаю роботу.', 'I’ve just moved here and I’m looking for a job.', 'Я щойно переїхав сюди й шукаю роботу.', { alts: ['I’m looking for work'] }),
    phrase('start', 'When can you start?', 'Коли ви можете почати?', 'We like your CV. When can you start?', 'Нам подобається ваше резюме. Коли ви можете почати?'),
    phrase('in-touch', 'We’ll be in touch.', 'Ми з вами зв’яжемося.', 'Thank you for coming. We’ll be in touch.', 'Дякуємо, що прийшли. Ми з вами зв’яжемося.', { note: 'Після співбесіди це ще не «так».' }),
  ],
  saying: saying('rome', 'Rome wasn’t built in a day.', 'Не відразу Київ будувався.', 'Your career has just started. Rome wasn’t built in a day.', 'Ваша кар’єра щойно почалася. Не відразу Київ будувався.', { note: 'Дослівно: «Рим збудували не за один день».' }),
  slang: [
    slang('graft', 'friendly', 'graft', 'тяжка праця', 'Building houses is hard graft.', 'Будувати будинки – тяжка праця.', { note: 'Є й дієслово: *She’s been grafting all week.*' }),
    slang('sack', 'friendly', 'get the sack', 'вилетіти з роботи', 'He got the sack for sleeping at work.', 'Він вилетів з роботи, бо спав на робочому місці.', { alts: ['get sacked', 'be sacked'], note: 'Дослівно: «отримати мішок».' }),
  ],
  grammar: {
    title: 'Present perfect continuous, for і since',
    body: [
      '*Have / has been* + *-ing* – дія почалася раніше й досі триває: *I’ve been working here for two years.* Українською тут теперішній час: «Я працюю тут два роки».',
      '*For* – як довго: *for three months*. *Since* – відколи: *since May, since I was ten*.',
      'Типова помилка: *I work here since May*. Правильно: *I’ve been working here since May*.',
      'Спитати «Як довго?» допоможе *How long*: *How long have you been learning English?*',
      '*Know, be, have* («мати») зазвичай не вживають з *-ing*: *I’ve known her for years*, а не *I’ve been knowing her*.',
      'Так пояснюють і видимий наслідок: *I’m tired. I’ve been cleaning all day.*',
    ],
    gaps: [
      gap(1, 'I’ve been ___ here for five years.', 'working', 'Я працюю тут п’ять років.', 'work'),
      gap(2, 'She has been a teacher ___ 2015.', 'since', 'Вона вчителює з 2015 року.'),
      gap(3, 'We’ve been waiting ___ two hours.', 'for', 'Ми чекаємо вже дві години.'),
      gap(4, 'How long have you ___ learning English?', 'been', 'Як довго ви вивчаєте англійську?', 'be'),
      gap(5, 'He ___ been looking for a job since May.', 'has', 'Він шукає роботу з травня.', 'have'),
      gap(6, 'I’ve ___ her for ten years.', 'known', 'Я знаю її десять років.', 'know'),
      gap(7, 'They’ve been ___ in London since January.', 'living', 'Вони живуть у Лондоні з січня.', 'live'),
      gap(8, 'It’s been raining ___ this morning.', 'since', 'Дощ іде від самого ранку.'),
      gap(9, 'I’m tired. I’ve been ___ all day.', 'driving', 'Я втомився. Я цілий день за кермом.', 'drive'),
      gap(10, 'She’s had the same boss ___ years.', 'for', 'У неї вже багато років той самий начальник.'),
      gap(11, 'What ___ you been doing recently?', 'have', 'Що ви робили останнім часом?', 'have'),
      gap(12, 'He’s been managing the shop ___ he was twenty.', 'since', 'Він керує крамницею, відколи йому виповнилося двадцять.'),
    ],
  },
  conversation: [
    them('Good morning. Why did you apply for this job?', 'Доброго ранку. Чому ви подали заявку на цю посаду?'),
    pick('Скажіть, що маєте потрібні навички й любите працювати з людьми.', 'I’ve got the right skills and I enjoy working with people.', 'I’ve got the right skills and I enjoy to work with people.', 'I’ve got the right skills and I’m enjoy working with people.'),
    them('How long have you been working in shops?', 'Як довго ви працюєте в крамницях?'),
    write('Скажіть, що три роки.', 'For three years', 'Three years', 'I’ve been working in shops for three years', 'I’ve worked in shops for three years', 'I’ve been working in a shop for three years', 'For about three years'),
    them('And are you working at the moment?', 'А зараз ви працюєте?'),
    pick('Скажіть, що ні: ви звільнилися в травні й відтоді навчаєтеся.', 'No, I quit in May and I’ve been studying since then.', 'No, I quit in May and I’m studying since then.', 'No, I quit in May and I’ve been studying for then.'),
    them('The job is full-time, with some evening shifts.', 'Робота на повний день, іноді вечірні зміни.'),
    write('Скажіть, що це не проблема.', 'That’s not a problem', 'That isn’t a problem', 'That is not a problem', 'It’s not a problem', 'It isn’t a problem', 'It is not a problem', 'That’s no problem', 'That is no problem', 'No problem', 'That’s not a problem for me', 'That isn’t a problem for me', 'That’s fine', 'That is fine'),
    them('Great. Have you got any questions?', 'Чудово. Маєте якісь запитання?'),
    pick('Спитайте, яка зарплата.', 'Yes. What’s the salary?', 'Yes. How much the salary is?', 'Yes. What does the salary?'),
  ],
}
