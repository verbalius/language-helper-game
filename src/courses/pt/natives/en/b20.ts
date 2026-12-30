import type { BlockPack } from '../../../../content/native.ts'

export const b20: BlockPack = {
  title: 'Advice',
  items: [
    ['piece of advice', 'I need some advice from you.', 'Unlike ‘advice’, it can be counted: *um conselho, dois conselhos*.'],
    ['should; owe', 'You should talk to her.', '*Devias* is gentle advice, *deves* is stronger. And *devo dez euros* means ‘I owe ten euros’.'],
    ['problem', 'The problem is the money.', 'Masculine, although it ends in *-a*: *o problema*.'],
    ['easy', 'It’s not going to be easy.'],
    ['or else, otherwise', 'Hurry up, or else you’ll miss the train.'],

    ['solution', 'There’s always a solution.'],
    ['try', 'Try again!', 'For trying food or clothes, use *provar* or *experimentar*.'],
    ['choose', 'I’d choose the blue one.'],
    ['difficult', 'It’s a difficult decision.'],
    ['above all, especially', 'Get some rest, especially at the weekend.'],

    ['choice', 'It was a good choice.'],
    ['mistake', 'We all make mistakes.', 'With *erro* the verb is *cometer*, like ‘commit’ in English.'],
    ['avoid', 'I’d avoid that street at night.'],
    ['advise', 'What do you advise me to do?'],
    ['useful', 'This book is very useful.'],

    ['risk', 'I wouldn’t take that risk.', 'In Portuguese you run a risk: *correr um risco*.'],
    ['experience', 'I’m speaking from experience.'],
    ['give up', 'Don’t give up now!'],
    ['safe; sure', 'It would be safer to wait.', 'As a noun, *o seguro* is insurance.'],
    ['little by little, gradually', 'Little by little, everything works out.'],

    ['If I were you, I’d wait. (to a friend)', 'Don’t buy it yet. If I were you, I’d wait.', 'Literally ‘In your place’. In conversation *esperava* often replaces *esperaria*.'],
    ['It’s worth it!', 'It’s expensive, but it’s worth it!'],
    ['Think it over carefully. (to a friend)', 'It’s a lot of money. Think it over carefully.'],
    ['You’ve got nothing to lose. (to a friend)', 'Ask him! You’ve got nothing to lose.'],

    ['Forewarned is forearmed.', 'Don’t trust him. Forewarned is forearmed.', 'Literally: ‘Whoever warns you is your friend’. It’s said after a piece of advice, to show you mean well.'],

    ['have a nerve, have the cheek', 'He asked me for money again? What a nerve!', '*Lata* is literally a tin. Also on its own: *Que lata!* – ‘What a cheek!’'],
    ['not give a toss', 'He doesn’t give a toss about your advice.'],
  ],
  grammar: {
    title: 'The conditional: ‘I would’',
    body: [
      'English needs a separate word, ‘would’; Portuguese puts it in the ending: *falaria* – ‘I would talk’, *seria* – ‘it would be’.',
      'Add *-ia, -ias, -ia, -íamos, -iam* to the infinitive. The exceptions are the same as in the future: *faria, diria, traria*.',
      'It’s most often used for advice: *Eu falaria com o médico.* – ‘I’d talk to the doctor’.',
      'In everyday speech the ongoing past usually takes its place: *Eu falava com o médico.* Learn to understand both.',
      'For advice to a friend, use *devias* + infinitive: *Devias descansar.* – ‘You should rest’.',
    ],
  },
  gaps: [
    'I’d talk to the doctor.',
    'It would be better to wait.',
    'You should rest more.',
    'What would you do in my place?',
    'We’d choose a different house.',
    'I’d never say that.',
    'They’d be happier in the countryside.',
    'I’d like to live near the sea.',
    'With more time, we’d go to Italy.',
    'Rita would definitely bring the wine.',
    'Would you avoid that risk?',
    'Could you all help us?',
  ],
  conversation: [
    'I need some advice. I’ve been offered a job in Porto.',
    'Congratulate your friend and ask what the problem is.',
    'It’s a long way away, and I’m afraid of making a mistake.',
    'Say it’s a difficult choice.',
    'What would you do in my place?',
    'Say you’d try: there’s nothing to lose.',
    'And what if I don’t like it?',
    'Say there’s always a solution.',
    'You’re right. But do I have to decide now?',
    'Tell your friend to think it over carefully, but not to wait too long.',
  ],
}
