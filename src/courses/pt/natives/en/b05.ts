import type { BlockPack } from '../../../../content/native.ts'

export const b05: BlockPack = {
  title: 'Home and repairs',
  items: [
    ['tap', 'The tap is dripping.'],
    ['broken, out of order (of machines)', 'The fridge is broken.'],
    ['fix, repair; get hold of', 'Do you know how to fix this?'],
    ['pipe', 'The pipe has burst.'],
    ['inside', 'The keys are inside the drawer.', '‘Inside something’ is *dentro de*: *dentro da gaveta*.'],

    ['tool', 'Have you got any tools at home?'],
    ['hammer', 'Could you lend me the hammer?'],
    ['wall', 'We’re painting the wall.'],
    ['hang, hang up', 'Where shall I hang the picture?'],
    ['break, smash', 'Careful, you’re going to break the glass!', 'It also means ‘depart’: *o comboio parte às seis*.'],

    ['light bulb', 'The bulb has gone.', 'A lamp is *um candeeiro*.'],
    ['switch on; phone', 'Can you switch the light on?', '*Ligar a* is to phone someone: *Ligo à Ana logo.*'],
    ['switch off', 'Will you switch the telly off?'],
    ['dirty', 'The floor is dirty.'],
    ['clean (not dirty)', 'The kitchen is clean now.'],

    ['clean, wipe (do the cleaning)', 'On Saturdays we clean the house.'],
    ['coat hanger', 'Put your coat on a hanger.'],
    ['spoilt, gone off', 'The milk has gone off.'],
    ['out, outside', 'We’re eating out tonight.'],
    ['while', 'I’ll cook while you clean.'],

    ['Can you give me a hand? (to a friend)', 'This is heavy. Can you give me a hand?', 'Literally ‘a little hand’, which makes the request softer.'],
    ['I’m no good at this.', 'Ring the plumber, I’m no good at this.', '*Ter jeito para* is to have a knack for something.'],
    ['What’s going on?', 'What a racket! What’s going on?'],
    ['All done!', 'Just one more screw… All done!'],

    ['It’s no use shutting the stable door after the horse has bolted.', 'Now you want to fix the pipe? It’s no use shutting the stable door after the horse has bolted.', 'Literally: ‘House robbed, bars on the door.’'],

    ['be in a real mess, be done for', 'With no hot water, we’re in a real mess.'],
    ['manage, find a way', 'Don’t worry, I’ll manage.', 'A very Portuguese talent: getting out of trouble with whatever is to hand.'],
  ],
  grammar: {
    title: 'What’s happening now: estar a + infinitive',
    body: [
      'For something going on right now, Portuguese uses *estar a* + infinitive where English has ‘be’ + ‘-ing’: *Estou a cozinhar.* – ‘I’m cooking.’',
      'Only *estar* changes; the second verb stays as it is: *estou a ler, estás a ler, estão a ler*.',
      'The contrast is the same as in English: *Cozinho bem* – ‘I cook well’ (in general), *Estou a cozinhar* – ‘I’m cooking’ (now).',
      'But not for plans. ‘I’m working tomorrow’ is *Amanhã trabalho* or *Amanhã vou trabalhar*.',
      '*Andar a* + infinitive works in the same way for something you’ve been doing lately: *Ando a pintar a casa.*',
      'The form ending in *-ndo*, instead of *a* + infinitive, is Brazilian. You’ll be understood, but hardly anyone says it here.',
    ],
  },
  gaps: [
    'I’m fixing the tap.',
    'What are you doing?',
    'They’re painting the living room.',
    'The machine is making a lot of noise.',
    'We’re cleaning the kitchen.',
    'Are you listening to the music?',
    'Rui is hanging the picture.',
    'The neighbour is phoning.',
    'We’re just leaving home now.',
    'I’m reading a book about Portugal at the moment.',
    'Are you all watching television?',
    'I can’t talk, I’m driving.',
  ],
  conversation: [
    'What a racket! What’s going on?',
    'Say you’re fixing the tap.',
    'On your own? Have you got any tools?',
    'Say you have, but the hammer is in the drawer.',
    'Here it is. And the light? The bulb won’t come on.',
    'Say the bulb has gone.',
    'I’ll go and get another one. Do you need anything else?',
    'Ask your friend to give you a hand.',
    'Of course! I’ll clean the floor while you finish that.',
    'Say it’s all done, and suggest eating out.',
  ],
}
