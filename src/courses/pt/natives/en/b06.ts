import type { BlockPack } from '../../../../content/native.ts'

export const b06: BlockPack = {
  title: 'Yesterday',
  items: [
    ['yesterday', 'I worked until late yesterday.'],
    ['arrive, get (somewhere)', 'I got home at eight.', 'It takes *a*: *chegar a casa*.'],
    ['dinner', 'Dinner is ready.'],
    ['chat, talk', 'We chatted for hours.'],
    ['fun, funny', 'Your friend is great fun.'],

    ['evening; night', 'I stayed at home last night.', 'It starts when it gets dark, so *boa noite* is both ‘good evening’ and ‘good night’.'],
    ['wake up', 'I woke up at six in the morning.'],
    ['message', 'Did you get my message?'],
    ['find; run into', 'I ran into Pedro in the street.'],
    ['last', 'You ate the last cake!'],

    ['weekend', 'I spent the weekend at home.'],
    ['go for a walk', 'On Sundays we go for a walk by the sea.'],
    ['lunch', 'I paid for everyone’s lunch.'],
    ['film', 'The film finished at midnight.'],
    ['boring; annoyed', 'The meeting is always boring.', 'With *ser* it’s ‘boring’, with *estar* it’s ‘bored’ or ‘annoyed’.'],

    ['dance', 'I danced all night.'],
    ['stroll, outing; pavement', 'Did you enjoy the outing?'],
    ['rest', 'Did you have a rest on Sunday?'],
    ['odd, strange', 'This coffee has an odd taste.', 'A false friend: it doesn’t mean ‘exquisite’.'],
    ['late (in the day)', 'It’s late, let’s go home.', '*A tarde* is the afternoon. If you’re late for something, you’re *atrasado*.'],

    ['How did it go?', 'And the interview, how did it go?', 'From *correr*, ‘to run’.'],
    ['It went well.', 'It went well, now I can relax.'],
    ['Long time no see!', 'Look, it’s Marta! Long time no see!'],
    ['You don’t say! (to a friend)', '‘I ran into your boss at the beach.’ ‘You don’t say!’', 'Literally ‘Don’t tell me!’'],

    ['It’s all water under the bridge.', 'I don’t think about it any more. It’s all water under the bridge.', 'Literally: ‘Water that has gone by doesn’t turn mills.’'],

    ['brilliant, awesome', 'The party was brilliant!', 'Literally ‘highly’, but in conversation it’s pure enthusiasm.'],
    ['a bore, a drag', 'What a bore of a film!', 'Literally ‘a drought’.'],
  ],
  grammar: {
    title: 'The completed past: regular verbs',
    body: [
      'This tense is for what happened and is over: *Ontem trabalhei. Comi tudo.* – ‘I worked yesterday. I ate everything.’',
      'It also covers most of what English says with ‘have’: *Já comi.* – ‘I’ve already eaten.’',
      'There is no ‘did’. The ending does the work, and it shows the person too: *Falaste com ela? Não falei.*',
      'With *-ar* verbs, the *nós* form has an accent: *falámos* – ‘we spoke’, *falamos* – ‘we speak’. They sound very similar, so the context helps.',
      'With *-er* and *-ir* verbs, the *nós* form is the same in both tenses: *comemos, abrimos*. A word like *ontem* tells you which it is.',
      'Before *-ei* the spelling changes to keep the sound: *cheguei*, *fiquei*, *dancei*.',
    ],
  },
  gaps: [
    'I talked to my mum yesterday.',
    'Did you get my message?',
    'The film finished at eleven.',
    'We chatted until late yesterday.',
    'They ate the whole cake.',
    'I got to work late.',
    'Did you open the window?',
    'Rita drank a beer.',
    'We left home early yesterday.',
    'Did you all enjoy the walk?',
    'I danced all night.',
    'Rui broke the glass.',
  ],
  conversation: [
    'Look who it is! Long time no see!',
    'Say hello, and ask how the weekend went.',
    'Really well! I ran into Marta and we danced all night.',
    'Be surprised: ‘You don’t say!’ (to a friend)',
    'Seriously! And you, what did you do yesterday?',
    'Say you woke up late and had a rest.',
    'And in the evening? Did you stay in?',
    'Say you talked to your mum.',
    'And have you seen the new film?',
    'Say you have, and it was a real bore.',
  ],
}
