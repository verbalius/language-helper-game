import type { BlockPack } from '../../../../content/native.ts'

export const b13: BlockPack = {
  title: 'Stories and gossip',
  items: [
    ['story; history', 'What’s this story, then?', 'The example is what you say when something sounds suspicious.'],
    ['happen', 'What happened?'],
    ['boyfriend', 'She’s got a new boyfriend.', 'A girlfriend is *a namorada*.'],
    ['curious', 'It made me curious.'],
    ['suddenly', 'Suddenly, the light went out.'],

    ['wedding; marriage', 'The wedding was in May.'],
    ['go out together (as a couple)', 'They were going out in secret.'],
    ['single, unmarried', 'My cousin is still single.'],
    ['find out, discover', 'Mum found out everything.'],
    ['in the end; it turns out', 'It turned out to be a lie.', 'Not ‘finally’ in a list, which is *por fim*. *Afinal* says that things aren’t as you thought.'],

    ['rumour', 'It’s only a rumour.'],
    ['fright, scare', 'I got such a fright!', 'You ‘catch’ a fright: *apanhar um susto*. Here *cá* just adds force.'],
    ['shout, scream', 'Who screamed?'],
    ['run away, escape', 'The dog ran away last night.'],
    ['furious', 'Dad was furious.', '*Ficar* + adjective is to become or get: *ficou furioso*.'],

    ['shame, embarrassment', 'How embarrassing!'],
    ['mother-in-law', 'My mother-in-law is coming to dinner.'],
    ['guess', 'Guess who I ran into!'],
    ['pregnant', 'Her sister is pregnant.'],
    ['apparently', 'Apparently, nobody knew.'],

    ['You’ll never believe it! (to a friend)', 'You’ll never believe who I saw yesterday!', 'Literally ‘You can’t even imagine!’'],
    ['This stays between us.', 'I’ll tell you, but this stays between us.'],
    ['Are you serious? (to a friend)', 'They’re getting married? Are you serious?'],
    ['And then what happened?', 'She ran away? And then what happened?'],

    ['A tale never loses in the telling.', 'Now they’re saying there were ten burglars! A tale never loses in the telling.', 'Literally: ‘Whoever tells a tale adds a stitch.’ Everyone who passes a story on adds something.'],

    ['nosy parker, gossip', 'The neighbour is such a nosy parker!', 'The verb is *cuscar* – ‘to snoop’.'],
    ['grass, snitch', 'Who was the snitch who told the boss?'],
  ],
  grammar: {
    title: 'Falei or falava? Two past tenses',
    body: [
      'The ongoing past paints the background, the completed past moves the story on: *Chovia* (background) *e, de repente, a luz apagou-se* (event).',
      'An action that gets interrupted is in the ongoing past, and what interrupts it is in the completed past: *Eu dormia quando tocaste à porta.*',
      'A clue from English: ‘was doing’ and ‘used to do’ are *fazia*, ‘did’ is often *fiz*. But the simple past can be either: ‘I worked yesterday’ is *Ontem trabalhei*, ‘I worked every day’ is *Trabalhava todos os dias*.',
      'A habit is in the ongoing past: *Todos os dias íamos ao café.* A single time is in the completed past: *Ontem fomos ao café.*',
      'In conversation people often say *estava a dormir* – ‘I was sleeping’ – instead of *dormia*.',
    ],
  },
  gaps: [
    'I was sleeping when you arrived.',
    'It was raining when we left home.',
    'She used to talk to me every day.',
    'Suddenly, somebody screamed.',
    'They had a romantic dinner yesterday.',
    'When I was little, I was afraid of the dark.',
    'We were having dinner and the phone rang.',
    'In the old days they used to go out in secret.',
    'Rita got married last year.',
    'The man was tall and had a beard.',
    'He saw the police and ran away.',
    'While I was cooking, he was watching television.',
  ],
  conversation: [
    'You’ll never believe what happened yesterday!',
    'Say: tell me! You’re curious. (to a friend)',
    'I was in the café and, suddenly, in came Rita with her new boyfriend.',
    'Be surprised: wasn’t she single?',
    'Apparently, they were already going out in secret!',
    'Ask how her mother found out.',
    'The neighbour told her. She was furious!',
    'Ask what happened next.',
    'They shouted, they cried… and in the end there’s going to be a wedding! But this stays between us.',
    'Say of course, you can keep a secret.',
  ],
}
