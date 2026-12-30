import type { BlockPack } from '../../../../content/native.ts'

export const b19: BlockPack = {
  title: 'Phone and internet',
  items: [
    ['phone', 'My phone’s run out of battery.'],
    ['call', 'Did you hear the phone ring?', 'It’s also the ring of a doorbell or a school bell.'],
    ['message', 'I got your message.'],
    ['internet', 'Is there internet here?'],
    ['network, signal', 'There’s no signal.'],

    ['password', 'What’s the wi-fi password?'],
    ['screen', 'The screen is broken.'],
    ['photo', 'Send me the photo!'],
    ['link', 'Here’s the link to the flat.'],
    ['piece of news', 'I have some good news!', 'Unlike ‘news’, it can be counted: *одна́ новина́*. ‘The news’ is the plural, *нови́ни*.'],

    ['phone, ring', 'I ring my mum every day.', 'It takes the dative, as if you were ringing ‘to’ someone. You’ll also hear *телефонува́ти*.'],
    ['answer', 'Why aren’t you answering?'],
    ['send', 'I’ll send you the address.'],
    ['switch on', 'Don’t switch the TV on.'],
    ['switch off', 'I switch my phone off at night.'],

    ['forget', 'I’ve forgotten the password.'],
    ['hear', 'I can’t hear you very well.', '*Чу́ти* is to hear; *слу́хати* is to listen.'],
    ['one’s own', 'Everyone loves their own city.'],
    ['something', 'Did you say something?'],
    ['nothing; never mind', 'I can’t hear anything.', 'With *нічо́го, ніхто́, ніко́ли*, the verb needs *не* as well.'],

    ['Hello, how can I help? (formal)', 'Hello, how can I help? – Good morning, it’s Andrii.', 'Literally: ‘Hello, I’m listening to you.’ *Алло́* is only for the phone.'],
    ['I’ll call you back. (to a friend)', 'Sorry, I’m at work. I’ll call you back.'],
    ['I can’t hear you very well. (formal)', 'Hello? I can’t hear you very well. Could you say that again, please?', 'Literally: ‘You can be heard badly.’ You say it when the line is bad.'],
    ['Send me the number. (to a friend)', 'Send me the number and I’ll ring.', 'Literally ‘drop me the number’: it’s informal.'],

    ['What’s said can’t be unsaid.', 'Think first, then write. What’s said can’t be unsaid.', 'Literally: ‘A word isn’t a sparrow: once it flies out, you won’t catch it.’'],

    ['be glued to; freeze (computer)', 'He’s glued to his phone.'],
    ['blank, ignore', 'Why are you blanking me?'],
  ],
  grammar: {
    title: 'One’s own, the ending -sia and double negatives',
    body: [
      '*Свій* means ‘the subject’s own’. It does the job of ‘my’, ‘your’, ‘his’ and all the rest: *Я люблю́ свою́ робо́ту, ти лю́биш свою́ робо́ту.*',
      'It clears up something English leaves open: *Він ба́чить свого́ бра́та* (his own brother) and *Він ба́чить його́ бра́та* (some other man’s).',
      'The ending *-ся* is a bit like ‘-self’, but it’s part of the verb and often has no equivalent in English: *я диви́вся, вона́ поверну́лася*.',
      'It often says that something happened by itself: *Екра́н розби́вся.* – ‘The screen broke.’',
      'In English, two negatives are a mistake. In Ukrainian you need them all: *Ніхто́ нічо́го не сказа́в.* – ‘Nobody said anything.’',
      'For ‘some-’, add *-сь* to a question word: *хтось, щось, десь, коли́сь* – someone, something, somewhere, some time.',
    ],
  },
  gaps: [
    'I love my job.',
    'Have you found your phone?',
    'Nobody’s answering.',
    'I can’t hear anything!',
    'Did someone ring? – Yes, your mum.',
    'The screen broke.',
    'I ring my mum every day.',
    'Can you hear me all right?',
    'Maria has already come back home.',
    'I’ve never been to Kyiv.',
  ],
  hints: { 3: 'not', 4: 'nothing', 5: 'someone', 10: 'never' },
  conversation: [
    'Hello, how can I help?',
    'Say hello and that it’s Ana.',
    'Who? I can’t hear you very well!',
    'Ask if they can hear you well now. (formal)',
    'Yes, that’s better. What’s happened?',
    'You’re Ana. Say you’ve forgotten the password.',
    'Never mind! I’ll send you a new one.',
    'Ask them to send it in a message. (formal)',
    'OK, in a minute.',
    'Say thank you.',
  ],
}
