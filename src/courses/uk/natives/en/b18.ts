import type { BlockPack } from '../../../../content/native.ts'

export const b18: BlockPack = {
  title: 'Documents and services',
  items: [
    ['document', 'Show me your documents, please.', 'When someone asks for your *докуме́нти*, they usually mean your ID.'],
    ['signature', 'We need your signature here.'],
    ['bank', 'The bank is open until five.'],
    ['card', 'I’ve lost my card.'],
    ['post office, post', 'The post office is round the corner.'],

    ['parcel', 'Your parcel is already at the post office.'],
    ['queue', 'Who’s last in the queue?', 'When you arrive, you ask *Хто оста́нній?* and go after that person. People don’t always stand in a line.'],
    ['application, written request', 'Write an application.'],
    ['address', 'What’s your address?'],
    ['number', 'Write down my number.'],

    ['surname', 'What’s your surname?'],
    ['fill in', 'Please fill in this form.'],
    ['sign', 'Where do I sign?'],
    ['receive, collect', 'I want to collect a parcel.'],
    ['pay', 'Where can I pay here?'],

    ['must, have to', 'I have to go.'],
    ['you can, it’s allowed', 'Can you smoke here?', 'There’s no word for ‘you’: it’s about what’s allowed for anyone.'],
    ['you can’t, it’s not allowed', 'You can’t smoke here.'],
    ['needed, necessary', 'I need your help.'],
    ['free (of charge)', 'It’s free for children.', 'Only for things you don’t pay for. A free person or seat is *ві́льний*.'],

    ['Who’s last (in the queue)?', 'Good morning! Who’s last? – I am.'],
    ['Write it down, please. (formal)', 'I don’t understand. Write it down, please.'],
    ['What documents do I need?', 'Excuse me, what documents do I need?'],
    ['When will it be ready?', 'Thank you. And when will it be ready?'],

    ['Measure twice, cut once.', 'Don’t rush to sign! Measure twice, cut once.', 'Literally: ‘Measure seven times, cut once.’ Ukrainians are more careful still.'],

    ['by pulling strings', 'He got the job by pulling strings.'],
    ['do someone’s head in', 'Stop doing my head in!', 'Literally: ‘to carry someone’s brain out’.'],
  ],
  grammar: {
    title: 'Can, must and need',
    body: [
      'The words *мо́жна, не мо́жна, тре́ба* never change. The basic form of the verb follows: *Тут мо́жна сиді́ти.* – ‘You can sit here.’',
      'If you say who it’s about, that person goes into the dative: *Мені́ тре́ба йти.* – *Вам не мо́жна встава́ти.* It’s as if you said ‘to me it’s necessary’.',
      '*Му́сити* is stronger and has endings for each person: *му́шу, му́сиш, му́сить*. *Я му́шу працюва́ти.* – ‘I really have to work.’',
      '*Пови́нен* is also ‘must’ or ‘should’, but it changes with the gender: *він пови́нен, вона́ пови́нна, вони́ пови́нні*.',
      'To need a thing, use *потрі́бний*, which agrees with the thing: *Мені́ потрі́бен па́спорт, потрі́бна ру́чка, потрі́бні докуме́нти.*',
      'For the past and the future, add *було́* and *бу́де*: *Тре́ба було́ спита́ти.* – ‘I should have asked.’',
    ],
  },
  gaps: [
    'You can’t smoke here.',
    'I need to sign the document.',
    'I have to go, sorry.',
    'You must rest!',
    'I need your address.',
    'Do you need these documents?',
    'She should come tomorrow.',
    'You need to wait an hour.',
    'I’m paying by card.',
    'Yesterday we had to wait two hours.',
  ],
  hints: { 1: 'allowed', 2: 'it’s necessary' },
  conversation: [
    'Good morning, how can I help?',
    'Say you want to collect a parcel.',
    'Your ID, please.',
    'Hand over your passport.',
    'Thank you. Fill in this form.',
    'Ask where you should sign.',
    'Just here, at the bottom.',
    'Ask if you need to pay.',
    'No, it’s free. Here’s your parcel.',
    'Say thank you and wish them a nice day.',
  ],
}
