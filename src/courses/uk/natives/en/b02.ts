import type { BlockPack } from '../../../../content/native.ts'

export const b02: BlockPack = {
  title: 'Meeting people',
  items: [
    ['I', 'I’m from Portugal.', 'It only takes a capital letter at the start of a sentence.'],
    ['you (to a friend)', 'Do you live here?'],
    ['you (polite, or several people)', 'Do you understand?', '*Ви* is for several people, or for one person you’re being polite to. Use *ти* with friends, family and children. The verb with *ви* is always plural.'],
    ['who', 'Who’s this?'],
    ['how', 'How are things?'],

    ['first name', 'What a beautiful name!', 'It ends in *-я*, but it’s neuter: *моє́ ім’я́*.'],
    ['friend (male)', 'This is my friend Andrii.'],
    ['friend (female)', 'My friend lives in Kyiv.'],
    ['person', 'He’s a good person.', 'As in English, the plural is a different word: *лю́ди*, ‘people’.'],
    ['language', 'The Ukrainian language is very beautiful.'],

    ['know', 'I don’t know.'],
    ['understand', 'I understand almost everything.'],
    ['live', 'We live in Porto.'],
    ['learn, study', 'I’m learning Ukrainian.'],
    ['call (by a name)', 'What’s your name?', 'Literally: ‘How do they call you?’'],

    ['where', 'Where do you live?'],
    ['where from', 'Where are you from?'],
    ['here', 'I live here.'],
    ['a little', 'I understand a little.'],
    ['beautiful, lovely', 'What a lovely day!'],

    ['My name is Ana.', 'Hi! My name is Ana.', 'Literally: ‘They call me Ana.’'],
    ['Pleased to meet you.', 'I’m Petro. – Pleased to meet you.'],
    ['Please speak more slowly. (formal)', 'Sorry, I don’t understand. Please speak more slowly.'],
    ['Goodbye!', 'Thank you, goodbye!', 'You can say it to anyone. Friends say *бува́й* or *па-па́*.'],

    ['A friend in need is a friend indeed.', 'He helped me. A friend in need is a friend indeed.', 'Literally: ‘Friends are known in trouble.’'],

    ['Hi, how are you doing?', 'Hi, how are you doing? – Fine!'],
    ['OK. / Not bad.', 'How are things? – Not bad.', 'Short for *норма́льно*. You’ll see it a lot in messages.'],
  ],
  grammar: {
    title: 'The present: verbs in -aty and -ity',
    body: [
      'The basic form of a verb ends in *-ти*. In English only ‘he knows’ is different; in Ukrainian every person has its own ending. Take *-ти* off *зна́ти* and add them: *зна́ю, зна́єш, зна́є, зна́ємо, зна́єте, зна́ють*.',
      'You normally say the pronoun, as in English: *Я зна́ю.* It’s only dropped when it’s clear who you mean.',
      '*Жи́ти* changes in the present: *живу́, живе́ш, живе́*. So does *зва́ти*: *звуть* is ‘they call’.',
      'There’s only one present: *я вивча́ю* is both ‘I learn’ and ‘I’m learning’.',
      'There’s no ‘do’ in questions. Just raise your voice at the end: *Ти розумі́єш?* You can also put *чи* at the beginning: *Чи ти розумі́єш?*',
    ],
  },
  gaps: [
    'I don’t know.',
    'Do you understand me?',
    'Do you understand Ukrainian?',
    'He lives in Porto.',
    'I live here.',
    'We’re learning the language.',
    'They know everything.',
    'My name is Maria.',
    'Where do you live?',
    'We don’t understand you.',
  ],
  conversation: [
    'Hi! What’s your name?',
    'Say hi and that your name is Ana.',
    'Pleased to meet you, I’m Oleh. Where are you from?',
    'Say you’re from Portugal.',
    'Cool! Do you understand Ukrainian?',
    'Say you understand a little.',
    'And where do you live?',
    'Say you live here, in Porto.',
    'Great! Well, goodbye!',
    'Say goodbye.',
  ],
}
