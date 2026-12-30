import type { BlockPack } from '../../../../content/native.ts'

export const b22: BlockPack = {
  title: 'News and society',
  items: [
    ['state', 'The state helps schools.', 'It’s the country as an institution. The country as a place is *краї́на*.'],
    ['government', 'The government has decided to change the law.'],
    ['law', 'It’s a new law.'],
    ['war', 'The war has changed their lives.', 'It touches almost every family. Listen more than you ask.'],
    ['peace', 'We all want peace.'],

    ['world', 'She’s travelled all over the world.'],
    ['people, nation', 'It’s a folk song.', 'It’s ‘a people’. People in general are *лю́ди*.'],
    ['society', 'Society is changing.'],
    ['life', 'That’s life.'],
    ['right (to something)', 'You have the right to know.'],

    ['freedom', 'Freedom is important to everyone.'],
    ['newspaper', 'Grandad reads the newspaper every day.'],
    ['happen', 'What’s happened?'],
    ['report, inform', 'The papers report on it every day.'],
    ['help (once)', 'The neighbours helped us.'],

    ['defend, protect', 'They’re defending their country.'],
    ['which, who, that', 'The man who lives here is a doctor.', 'It’s also ‘what kind of’ and, in exclamations, ‘what a’.'],
    ['last, latest', 'Have you heard the latest news?'],
    ['free', 'We’re free people.', 'Not for things that cost nothing: that’s *безкошто́вно*.'],
    ['shared, in common', 'We have a lot in common.'],

    ['What’s new?', 'Hi! What’s new? – Oh, nothing.'],
    ['Have you heard what’s happened? (to a male friend)', 'Have you heard what’s happened? – No, tell me!', 'To a woman, say *Ти чу́ла?*'],
    ['No way! That can’t be!', 'They’ve got married. – No way!'],
    ['Glory to Ukraine!', 'Glory to Ukraine! – Glory to the heroes!', 'A patriotic greeting. The answer is *Геро́ям сла́ва!*'],

    ['The truth hurts.', 'Don’t be angry with him. The truth hurts.', 'Literally: ‘The truth pricks your eyes.’'],

    ['fake, fake news', 'It’s fake, don’t believe it!'],
    ['hype', 'There’s a lot of hype around it.'],
  ],
  grammar: {
    title: 'The man who…, the book that…',
    body: [
      '*Яки́й* asks ‘which’ and also links sentences, like ‘who’, ‘which’ and ‘that’: *Кни́жка, яка́ лежи́ть на столі́, моя́.* It’s the same word for people and things.',
      'The gender and number come from the word before it: *чолові́к, яки́й… жі́нка, яка́… мі́сто, яке́… лю́ди, які́…*',
      'The case comes from its role in the second part: *Кни́жка, яку́ я чита́ю* (I’m reading it: accusative). *Друг, з яки́м я живу́* (I live with him: instrumental). English can drop it, as in ‘the book I’m reading’; Ukrainian can’t.',
      'For ‘what’ in the sense of ‘the thing that’, use *те, що*: *Я зроби́в те, що міг.* – ‘I did what I could.’',
      'For a place, use *де*: *мі́сто, де я народи́вся* – ‘the city where I was born’.',
      'This part of the sentence always has a comma before and after it.',
    ],
    tables: [{ title: 'Who, which, that', rows: [['masculine', 'яки́й'], ['feminine', 'яка́'], ['neuter', 'яке́'], ['plural', 'які́'], ['feminine, accusative', 'яку́'], ['male person, accusative', 'яко́го'], ['with whom (masculine)', 'з яки́м'], ['with whom (feminine)', 'з яко́ю']] }],
  },
  gaps: [
    'The man who lives here is my friend.',
    'The woman who helped us is a doctor.',
    'The book that I’m reading is very interesting.',
    'The people who work here are very kind.',
    'The city where I was born is small.',
    'The friend that I live with is a chef.',
    'That’s all that I know.',
    'The window that looks out on the park is open.',
    'What happened yesterday?',
    'Our friends helped us with the documents.',
  ],
  hints: { 5: 'where', 7: 'that' },
  conversation: [
    'Hi! What’s new?',
    'Ask if they’ve heard the latest news. (to a friend)',
    'No, what’s happened?',
    'Say there’s a new law that helps families.',
    'No way! Where did you read that?',
    'Say it was in the newspaper that your grandad reads.',
    'And it isn’t fake?',
    'Say no, it’s true.',
    'That’s wonderful news! Will you send me the link?',
    'Say yes.',
  ],
}
