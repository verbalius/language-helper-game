import type { BlockPack } from '../../../../content/native.ts'

export const b08: BlockPack = {
  title: 'At work',
  items: [
    ['work, job', 'I have a new job.'],
    ['office', 'Our office is in the centre.'],
    ['colleague', 'My colleague is from Lviv.', 'It ends in *-а*, but it can be a man or a woman: *мій коле́га*, *моя́ коле́га*.'],
    ['manager', 'The manager is in the office today.', 'A woman is *керівни́ця*.'],
    ['salary, pay', 'The pay isn’t great, but the work is interesting.'],

    ['teacher', 'My sister is a teacher.', 'A woman is *вчи́телька*.'],
    ['doctor', 'He works as a doctor.', 'A woman is *лі́карка*.'],
    ['driver', 'The driver is already waiting.'],
    ['letter, email', 'I’m writing an email to a colleague.', 'It also means ‘leaf’.'],
    ['computer', 'The computer isn’t working.'],

    ['work (verb)', 'I work from home.', 'As in English, machines ‘work’ too.'],
    ['write', 'What are you writing?'],
    ['start', 'We start at nine.'],
    ['finish', 'I finish at six.'],
    ['help', 'My colleagues help me.', 'The person you help goes into the dative: *мені́*, ‘to me’.'],

    ['new', 'This is our new colleague.'],
    ['interesting', 'What an interesting job!'],
    ['hard, heavy', 'It was a hard day.'],
    ['always', 'He always helps.'],
    ['often', 'I often work from home.'],

    ['What do you do for a living? (formal)', 'What do you do for a living? – I’m a teacher.', 'Literally: ‘As whom do you work?’'],
    ['I have a meeting at ten.', 'I can’t, I have a meeting at ten.'],
    ['Help me, please. (formal)', 'I don’t understand. Help me, please.'],
    ['Have a nice day!', 'Thank you for your help. Have a nice day!'],

    ['The hardest part is getting started.', 'There’s a lot of work, but the hardest part is getting started.', 'Literally: ‘The eyes are afraid, but the hands get on with it.’'],

    ['boss, gaffer', 'The boss is in a good mood today.'],
    ['mad rush', 'It’s a mad rush at work.'],
  ],
  grammar: {
    title: 'The instrumental: with whom, with what, as what',
    body: [
      'The instrumental says who you do something with, or what you do it with. You already know it from *ка́ва з молоко́м*.',
      'Masculine and neuter: *-ом* or *-ем*. *Брат – з бра́том*, *лі́кар – з лі́карем*.',
      'Feminine: *-ою* or *-ею*. *Сестра́ – із сестро́ю*, *карто́пля – з карто́плею*.',
      'English says ‘with’ both for company and for tools. Ukrainian has no *з* for a tool, the ending is enough: *Я пишу́ ру́чкою.* – ‘I write with a pen.’',
      'Jobs also go into the instrumental after *працюва́ти* and, in the past and future, after *бу́ти*: *Він працю́є лі́карем. Він був лі́карем.*',
      '‘At’ a time is *о* or *об*: *о дев’я́тій*, *об одина́дцятій*.',
    ],
    tables: [{ title: 'With whom?', rows: [['with me', 'зі мно́ю'], ['with you (to a friend)', 'з тобо́ю'], ['with him', 'з ним'], ['with her', 'з не́ю'], ['with us', 'з на́ми'], ['with you (polite or plural)', 'з ва́ми'], ['with them', 'з ни́ми']] }],
  },
  gaps: [
    'I work as a doctor.',
    'She works as a teacher.',
    'I live with my brother.',
    'Tea with sugar.',
    'The children are talking to their mum.',
    'He talked to me.',
    'Can I come with you?',
    'We work in an office.',
    'I’m writing a letter.',
    'What are you writing?',
  ],
  conversation: [
    'Good morning! Are you our new colleague?',
    'Say yes, and that you’re pleased to meet them.',
    'And what did you do for a living in Portugal?',
    'Say you worked as a teacher.',
    'Interesting! Here’s your computer.',
    'Say the computer isn’t working.',
    'Oh! I’ll help you. We start at nine.',
    'Ask: and when do we finish?',
    'At six. Have a nice day!',
    'Say thank you and wish them the same. (formal)',
  ],
}
