import type { BlockPack } from '../../../../content/native.ts'

export const b15: BlockPack = {
  title: 'Feelings',
  items: [
    ['longing, missing someone or something', 'It’s hard to explain what missing someone feels like.', 'Usually plural: *ter saudades de* – ‘to miss’.'],
    ['fear', 'Are you afraid of dogs?', 'In Portuguese you ‘have’ fear: *ter medo de* – ‘to be afraid of’.'],
    ['sad', 'Why are you sad?'],
    ['worry, be worried', 'My mum worries a lot.'],
    ['alone, on your own', 'I don’t like being on my own.'],

    ['joy', 'What a joy to see you!'],
    ['hug (noun)', 'Give me a hug!', '*Um abraço* is also a friendly way to end a letter or message.'],
    ['hug (verb)', 'He hugged me tight.'],
    ['love', 'I love you.', 'Much stronger than ‘love’ in English, which we use for pizza too. To family and friends, people more often say *gosto muito de ti*.'],
    ['at least', 'At least you told the truth.'],

    ['anger, rage', 'It makes me so angry!'],
    ['get angry, fall out', 'He got angry with me.'],
    ['nervous', 'I get nervous before exams.'],
    ['calm down', 'She’s calmed down now.'],
    ['despite, in spite of', 'Despite everything, we’re friends.'],

    ['courage', 'I didn’t have the courage to tell him.'],
    ['sadness', 'I felt a great sadness.'],
    ['proud', 'I’m proud of you.'],
    ['hate', 'I hate getting up early.'],
    ['disappointed', 'I was disappointed in you.', 'It looks like ‘disillusioned’, but it’s the everyday word for feeling let down.'],

    ['I miss you.', 'When are you coming back? I miss you.', 'Literally: ‘I have longings of you’.'],
    ['You mean a lot to me.', 'You’re my best friend. You mean a lot to me.', 'Literally ‘I like you a lot’, but warmer than that: it’s what people say to family, friends and partners.'],
    ['Don’t worry! (to a friend)', 'Don’t worry, I’ll take care of everything.'],
    ['It’ll pass.', 'You’re sad now, but it’ll pass.'],

    ['Out of sight, out of mind.', 'She moved abroad and it was all over. Out of sight, out of mind.', 'Literally: ‘Far from sight, far from the heart’.'],

    ['lose it, flip', 'The boss flipped when he saw the bill.'],
    ['Oh, shit!', 'I’ve lost my keys. Oh, shit!', 'A common swear word. With older people, strangers or at work, say *Que chatice!* instead.'],
  ],
  grammar: {
    title: 'Where to put me, te, o and lhe',
    body: [
      'In a plain sentence the pronoun follows the verb, as in English, but with a hyphen: *Ele ama-me. Vi-o ontem. Dei-lhe um abraço.*',
      'It jumps in front of the verb after *não, nunca, já, ainda, também, só*, after *que* and after question words: *Não me ama. Acho que o vi. Quem te disse?*',
      'English ‘her’ and ‘him’ do two jobs; Portuguese splits them. *O, a, os, as* are the person or thing you see, know or lose: *Vi-a* – ‘I saw her’. *Lhe, lhes* mean ‘to him, to her, to them’: *Disse-lhe* – ‘I told her’, that is, ‘said to her’.',
      'After *-r, -s, -z* that consonant drops and the pronoun becomes *lo, la*: *vou vê-lo* (ver + o). After *-m* or *-ão* it becomes *no, na*: *comeram-no*.',
      'In Brazil you’ll hear *me ama*, but in Portugal a sentence never starts with one of these pronouns.',
    ],
  },
  gaps: [
    'She loves me.',
    'I didn’t see you yesterday, João.',
    'Pedro’s over there. Can you see him?',
    'I ran into Ana and gave her a hug.',
    'Who told you that, Rita?',
    'The cake? I’ve already eaten it.',
    'I’m going to help you, my friends.',
    'The keys? I’ve lost them.',
    'They never ring me.',
    'The film? I’m going to see it today.',
    'I think she hates us.',
    'My grandparents rang and I told them everything.',
  ],
  hints: { 1: '‘me’', 2: '‘you’', 3: '‘him’', 4: '‘to her’', 5: '‘to you’', 6: '‘it’', 7: '‘you’, several people', 8: '‘them’', 9: '‘to me’', 10: '‘it’', 11: '‘us’', 12: '‘to them’' },
  conversation: [
    'Why the long face? Are you sad?',
    'Say you miss your family.',
    'I understand. How long is it since you saw them?',
    'Say you haven’t seen them for a year.',
    'It must be hard being on your own.',
    'Say that at least you ring them every day.',
    'And your mum, does she worry?',
    'Say yes, but she’s proud of you.',
    'She’s right to be! Come here, give me a hug.',
    'Say thank you, and that your friend means a lot to you.',
  ],
}
