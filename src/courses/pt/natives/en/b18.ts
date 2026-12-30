import type { BlockPack } from '../../../../content/native.ts'

export const b18: BlockPack = {
  title: 'Finding the way',
  items: [
    ['corner (of a street)', 'The chemist’s is on the corner.'],
    ['turn', 'Turn at the second street.'],
    ['on the right, to the right', 'The bank is on the right.'],
    ['on the left, to the left', 'Then turn left.'],
    ['lost', 'I think we’re lost.'],

    ['roundabout', 'At the roundabout, take the third exit.'],
    ['traffic lights', 'Stop at the traffic lights!', 'One set of lights is singular in Portuguese: *o semáforo*.'],
    ['follow, carry on', 'Follow this street to the end.'],
    ['straight on', 'It’s straight on.', 'Here *sempre* isn’t ‘always’ but ‘all the way’.'],
    ['next, following', 'Go into the next street.'],

    ['bridge', 'The bridge is very old.'],
    ['cross', 'Cross the bridge on foot.'],
    ['go up', 'Go up these steps.'],
    ['go down', 'Go down to the river.'],
    ['steep', 'The street is very steep.'],

    ['pedestrian crossing', 'Cross at the pedestrian crossing.'],
    ['crossroads, junction', 'Be careful at the crossroads!'],
    ['map', 'According to the map, it’s here.', 'Masculine, although it ends in *-a*: *o mapa*.'],
    ['park (a car)', 'There’s nowhere to park.'],
    ['narrow', 'The streets in the centre are narrow.'],

    ['Can you show me the way? (formal)', 'Excuse me, can you show me the way to the beach?'],
    ['It’s a five-minute walk.', 'You don’t need a car, it’s a five-minute walk.', '*Fica* is the usual verb for where a place is.'],
    ['You can’t miss it.', 'It’s straight on, you can’t miss it.', 'Literally: ‘There’s nothing to get wrong’.'],
    ['Am I going the right way?', 'Am I going the right way for the station?'],

    ['Slow and steady wins the race.', 'Don’t rush so much. Slow and steady wins the race.', 'Literally: ‘Slowly, you go far’.'],

    ['in the middle of nowhere', 'He lives in the middle of nowhere.', 'People also say *no cu de Judas* – literally ‘up Judas’s arse’ – but that’s ruder.'],
    ['leg it, scarper', 'The police are coming, let’s leg it!', '*Sola* is the sole of a shoe.'],
  ],
  grammar: {
    title: 'Telling a friend what to do: tu',
    body: [
      'To give a friend directions, take the ‘he/she’ form of the present: *ele vira → Vira!*, *ele segue → Segue!*, *ele abre → Abre!*',
      'The only one to learn separately is *sê* (from *ser*): *Sê simpático!* The rest, such as *diz, faz, traz, vai, vem, põe, tem*, follow the rule.',
      'The pronoun comes after the verb, as in ‘tell me’, but with a hyphen: *Diz-me! Senta-te! Ajuda-me!*',
      '*Vá lá!* – ‘Come on!’, and *Anda cá!* – ‘Come here!’ (more common than *Vem cá!*).',
      'To sound softer, add *se faz favor* or *lá*: *Diz lá!* – ‘Go on, tell me!’',
    ],
  },
  gaps: [
    'Turn right at the corner. (to a friend)',
    'Carry straight on. (to a friend)',
    'Cross the street at the pedestrian crossing. (to a friend)',
    'Go up the steps to the top. (to a friend)',
    'Tell me where you are.',
    'Watch out for the cars! (to a friend)',
    'Bring your coat, it’s cold. (to a friend)',
    'Be patient with him. (to a friend)',
    'Sit here next to me.',
    'Put the suitcase in the car. (to a friend)',
    'Go down to the river. (to a friend)',
    'Do your sister a favour.',
  ],
  conversation: [
    'Hello? Where are you?',
    'Say you think you’re lost.',
    'Tell me what you can see around you.',
    'Say you can see a bridge and some traffic lights.',
    'Great! Don’t cross the bridge. Turn left at the lights.',
    'Check: left, and then?',
    'Then go up the street to the roundabout. It’s a bit steep!',
    'Ask if it’s far on foot.',
    'Five minutes. The restaurant is on the corner, you can’t miss it.',
    'Ask your friend to wait for you and order a small beer.',
  ],
}
