import type { BlockPack } from '../../../../content/native.ts'

export const b21: BlockPack = {
  title: 'Football and hobbies',
  items: [
    ['game, match', 'What time is the match?'],
    ['team', 'Our team plays better.'],
    ['win; earn', 'We won two–one!'],
    ['better; best', 'It was the best match of the year.'],
    ['so, as', 'It’s not as easy as it looks.', '*Tão* goes before an adjective or adverb; with a verb or noun, use *tanto*.'],

    ['goal', 'He scored a goal in the last minute.', 'Only in sport. A goal in life is *um objetivo*.'],
    ['play (a game or sport)', 'I play football on Sundays.', '*Jogar à bola* is having a kickabout. For instruments, ‘play’ is *tocar*.'],
    ['fan, supporter', 'The fans sang for the whole match.'],
    ['strong', 'They’re stronger than us.'],
    ['against', 'We’re playing against the league leaders.'],

    ['referee', 'It was the referee’s fault!'],
    ['draw (a match)', 'We drew nil–nil.'],
    ['unfair', 'The result was unfair.'],
    ['defeat', 'It was the worst defeat of the season.'],
    ['less', 'I’m training less this year.'],

    ['training session', 'Today’s training was tough.'],
    ['train, practise', 'We train three times a week.'],
    ['run', 'I run by the river in the morning.'],
    ['support', 'I’ve supported this team since I was a kid.', 'With *desde*, Portuguese uses the present, because it’s still true: *Apoio… desde miúdo*.'],
    ['favourite', 'Who’s your favourite player?'],

    ['Who won?', 'I didn’t see the match. Who won?'],
    ['What was the score?', 'Is the match over? What was the score?'],
    ['Which team do you support? (to a friend)', 'And you, which team do you support?', 'Sooner or later, everyone will ask you this. One way out: *Não ligo a futebol* – ‘I’m not into football’.'],
    ['What do you do in your free time? (to a friend)', 'Apart from working, what do you do in your free time?'],

    ['Grasp all, lose all.', 'He tried to score on his own and missed. Grasp all, lose all.', 'Literally: ‘Who wants everything loses everything’.'],

    ['thrash, run rings round', 'We thrashed them: five–nil!', 'Literally: ‘give a ball’, the kind with dancing.'],
    ['make a howler (goalkeeper)', 'The goalkeeper made a howler!', 'Literally ‘give a chicken’: he lets in an easy shot.'],
  ],
  grammar: {
    title: 'Comparing things',
    body: [
      'There’s no ending like ‘-er’: ‘taller’ is ‘more tall’. ‘More than’ is *mais … do que*, ‘less than’ is *menos … do que*: *Ele é mais alto do que eu.* In conversation it’s often just *que*.',
      '‘As … as’ is *tão … como*: *Sou tão rápido como tu.* With a noun, ‘as much/many … as’ is *tanto(s) … como*: *Tenho tantos livros como tu.*',
      'Special forms: *bom → melhor, mau → pior, grande → maior*. But in Portugal ‘smaller’ is *mais pequeno*.',
      'For ‘the best’, ‘the tallest’, add the article: *o melhor jogador da equipa*. Where English says ‘in’, Portuguese says *de*: *o mais alto da turma* – ‘the tallest in the class’.',
      'For ‘really, really’, there’s *-íssimo*: *lindíssimo, caríssimo*, and the irregular *ótimo*.',
    ],
  },
  gaps: [
    'He’s taller than me.',
    'I’m as fast as you.',
    'This match was better than the other one.',
    'They played worse today than yesterday.',
    'Your stadium is bigger than ours.',
    'She runs faster than me.',
    'It’s not as expensive as I thought.',
    'I have as many friends as you.',
    'You’re the best player in the team.',
    'We won fewer matches this year than last year.',
    'João is the tallest of all.',
    'It was the worst defeat ever.',
  ],
  hints: { 1: '‘more’', 9: 'de + article', 10: '‘fewer’' },
  conversation: [
    'Did you see the match yesterday?',
    'Say you didn’t, and ask who won.',
    'We drew! A goal in the last minute… against us!',
    'Sympathise: how unfair! Your team is stronger.',
    'It was the referee’s fault. And you, do you play football?',
    'Say no, you prefer running.',
    'Running? That’s as boring as watching yesterday’s draw!',
    'Disagree: it’s better than football!',
    'What a cheek! Come and watch the next match with me.',
    'Agree: this time we’ll win!',
  ],
}
