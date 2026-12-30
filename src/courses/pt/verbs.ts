import { conditionalFrom, futureFrom, subjunctiveA, subjunctiveE, type Verb } from './conjugate.ts'

const reg = (inf: string, meaning: string): Verb => ({ inf, meaning, irregular: {} })

/** Regular to the ear, but the last consonant is respelled before some endings: *ficar, fiquei*. */
function respelled(inf: string, meaning: string): Verb {
  const stem = inf.slice(0, -2)
  const swap = (from: RegExp, to: string) => stem.replace(from, to)
  if (inf.endsWith('ar')) {
    const s = /ç$/.test(stem) ? swap(/ç$/, 'c') : /g$/.test(stem) ? `${stem}u` : swap(/c$/, 'qu')
    return { inf, meaning, irregular: { preterite: [`${s}ei`, `${stem}aste`, `${stem}ou`, `${stem}ámos`, `${stem}aram`], presentSubjunctive: subjunctiveE(s) } }
  }
  const s = /g$/.test(stem) ? swap(/g$/, 'j') : swap(/c$/, 'ç')
  return changesInI(inf, meaning, `${s}o`, s)
}

/** Only the *eu* form of the present and the subjunctive differ: *durmo, durma*. */
function changesInI(inf: string, meaning: string, eu: string, subjunctiveStem: string): Verb {
  const stem = inf.slice(0, -2)
  const rest = inf.endsWith('ir') ? ['es', 'e', 'imos', 'em'] : ['es', 'e', 'emos', 'em']
  const [tu, ele, nos, eles] = rest.map(e => stem + e) as [string, string, string, string]
  return { inf, meaning, irregular: { present: [eu, tu, ele, nos, eles], presentSubjunctive: subjunctiveA(subjunctiveStem) } }
}

export const VERBS: Verb[] = [
  {
    inf: 'ser', meaning: 'бути (ким, яким)', imperativeTu: 'sê',
    irregular: {
      present: ['sou', 'és', 'é', 'somos', 'são'],
      preterite: ['fui', 'foste', 'foi', 'fomos', 'foram'],
      imperfect: ['era', 'eras', 'era', 'éramos', 'eram'],
      presentSubjunctive: subjunctiveA('sej'),
    },
  },
  {
    inf: 'estar', meaning: 'бути (де, в якому стані)',
    irregular: {
      present: ['estou', 'estás', 'está', 'estamos', 'estão'],
      preterite: ['estive', 'estiveste', 'esteve', 'estivemos', 'estiveram'],
      presentSubjunctive: subjunctiveA('estej'),
    },
  },
  respelled('ficar', 'залишатися; ставати; розташовуватися'),
  {
    inf: 'ter', meaning: 'мати',
    irregular: {
      present: ['tenho', 'tens', 'tem', 'temos', 'têm'],
      preterite: ['tive', 'tiveste', 'teve', 'tivemos', 'tiveram'],
      imperfect: ['tinha', 'tinhas', 'tinha', 'tínhamos', 'tinham'],
      presentSubjunctive: subjunctiveA('tenh'),
    },
  },
  {
    inf: 'ir', meaning: 'йти, їхати',
    irregular: {
      present: ['vou', 'vais', 'vai', 'vamos', 'vão'],
      preterite: ['fui', 'foste', 'foi', 'fomos', 'foram'],
      presentSubjunctive: ['vá', 'vás', 'vá', 'vamos', 'vão'],
    },
  },
  {
    inf: 'vir', meaning: 'приходити, приїжджати',
    irregular: {
      present: ['venho', 'vens', 'vem', 'vimos', 'vêm'],
      preterite: ['vim', 'vieste', 'veio', 'viemos', 'vieram'],
      imperfect: ['vinha', 'vinhas', 'vinha', 'vínhamos', 'vinham'],
      presentSubjunctive: subjunctiveA('venh'),
    },
  },
  {
    inf: 'fazer', meaning: 'робити',
    irregular: {
      present: ['faço', 'fazes', 'faz', 'fazemos', 'fazem'],
      preterite: ['fiz', 'fizeste', 'fez', 'fizemos', 'fizeram'],
      future: futureFrom('far'), conditional: conditionalFrom('far'),
      presentSubjunctive: subjunctiveA('faç'),
    },
  },
  {
    inf: 'dizer', meaning: 'казати',
    irregular: {
      present: ['digo', 'dizes', 'diz', 'dizemos', 'dizem'],
      preterite: ['disse', 'disseste', 'disse', 'dissemos', 'disseram'],
      future: futureFrom('dir'), conditional: conditionalFrom('dir'),
      presentSubjunctive: subjunctiveA('dig'),
    },
  },
  {
    inf: 'trazer', meaning: 'приносити, привозити',
    irregular: {
      present: ['trago', 'trazes', 'traz', 'trazemos', 'trazem'],
      preterite: ['trouxe', 'trouxeste', 'trouxe', 'trouxemos', 'trouxeram'],
      future: futureFrom('trar'), conditional: conditionalFrom('trar'),
      presentSubjunctive: subjunctiveA('trag'),
    },
  },
  {
    inf: 'pôr', meaning: 'класти, ставити',
    irregular: {
      present: ['ponho', 'pões', 'põe', 'pomos', 'põem'],
      preterite: ['pus', 'puseste', 'pôs', 'pusemos', 'puseram'],
      imperfect: ['punha', 'punhas', 'punha', 'púnhamos', 'punham'],
      future: futureFrom('por'), conditional: conditionalFrom('por'),
      presentSubjunctive: subjunctiveA('ponh'),
    },
  },
  {
    inf: 'poder', meaning: 'могти',
    irregular: {
      present: ['posso', 'podes', 'pode', 'podemos', 'podem'],
      preterite: ['pude', 'pudeste', 'pôde', 'pudemos', 'puderam'],
      presentSubjunctive: subjunctiveA('poss'),
    },
  },
  {
    inf: 'querer', meaning: 'хотіти',
    irregular: {
      present: ['quero', 'queres', 'quer', 'queremos', 'querem'],
      preterite: ['quis', 'quiseste', 'quis', 'quisemos', 'quiseram'],
      presentSubjunctive: subjunctiveA('queir'),
    },
  },
  {
    inf: 'saber', meaning: 'знати, вміти',
    irregular: {
      present: ['sei', 'sabes', 'sabe', 'sabemos', 'sabem'],
      preterite: ['soube', 'soubeste', 'soube', 'soubemos', 'souberam'],
      presentSubjunctive: subjunctiveA('saib'),
    },
  },
  {
    inf: 'ver', meaning: 'бачити, дивитися',
    irregular: {
      present: ['vejo', 'vês', 'vê', 'vemos', 'veem'],
      preterite: ['vi', 'viste', 'viu', 'vimos', 'viram'],
      presentSubjunctive: subjunctiveA('vej'),
    },
  },
  {
    inf: 'dar', meaning: 'давати',
    irregular: {
      present: ['dou', 'dás', 'dá', 'damos', 'dão'],
      preterite: ['dei', 'deste', 'deu', 'demos', 'deram'],
      presentSubjunctive: ['dê', 'dês', 'dê', 'demos', 'deem'],
    },
  },
  respelled('pagar', 'платити'),
  reg('tomar', 'пити, їсти; приймати'),
  reg('beber', 'пити'),
  reg('provar', 'куштувати; приміряти'),
  reg('gostar', 'любити, подобатися'),
  reg('dividir', 'ділити'),
  reg('falar', 'говорити'),
  reg('comer', 'їсти'),
  reg('abrir', 'відчиняти, відкривати'),

  // Blocks 2–5
  respelled('conhecer', 'знати, бути знайомим'),
  reg('morar', 'мешкати'),
  reg('ajudar', 'допомагати'),
  reg('mudar', 'змінювати; переїжджати'),
  reg('emprestar', 'позичати (комусь)'),
  reg('acabar', 'закінчувати'),
  respelled('marcar', 'призначати; забивати (гол)'),
  reg('atrasar', 'затримувати; atrasar-se: запізнюватися'),
  reg('gastar', 'витрачати'),
  reg('experimentar', 'приміряти, пробувати'),
  changesInI('pedir', 'просити, замовляти', 'peço', 'peç'),
  changesInI('ouvir', 'слухати, чути', 'ouço', 'ouç'),
  {
    inf: 'ler', meaning: 'читати',
    irregular: { present: ['leio', 'lês', 'lê', 'lemos', 'leem'], presentSubjunctive: subjunctiveA('lei') },
  },
  {
    inf: 'sair', meaning: 'виходити',
    irregular: {
      present: ['saio', 'sais', 'sai', 'saímos', 'saem'],
      preterite: ['saí', 'saíste', 'saiu', 'saímos', 'saíram'],
      imperfect: ['saía', 'saías', 'saía', 'saíamos', 'saíam'],
      presentSubjunctive: subjunctiveA('sai'),
    },
  },
  changesInI('conseguir', 'могти, спромогтися', 'consigo', 'consig'),
  respelled('trocar', 'міняти, обмінювати'),
  reg('arranjar', 'лагодити; діставати'),
  reg('limpar', 'прибирати, чистити'),
  reg('pendurar', 'вішати'),
  reg('partir', 'розбивати; вирушати'),
  respelled('ligar', 'вмикати; телефонувати'),
  respelled('desligar', 'вимикати'),

  // Blocks 6–10
  reg('acordar', 'прокидатися; будити'),
  respelled('chegar', 'прибувати, приходити'),
  reg('encontrar', 'знаходити; зустрічати'),
  reg('conversar', 'розмовляти'),
  {
    inf: 'passear', meaning: 'гуляти',
    irregular: {
      present: ['passeio', 'passeias', 'passeia', 'passeamos', 'passeiam'],
      presentSubjunctive: ['passeie', 'passeies', 'passeie', 'passeemos', 'passeiem'],
    },
  },
  respelled('dançar', 'танцювати'),
  reg('descansar', 'відпочивати'),
  respelled('alugar', 'орендувати'),
  changesInI('perder', 'губити; програвати; запізнитися (на транспорт)', 'perco', 'perc'),
  reg('viajar', 'подорожувати'),
  { inf: 'conduzir', meaning: 'водити (авто)', irregular: { present: ['conduzo', 'conduzes', 'conduz', 'conduzimos', 'conduzem'] } },
  reg('apanhar', 'ловити; сідати (на транспорт)'),
  reg('voltar', 'повертатися'),
  reg('cortar', 'різати'),
  reg('ferver', 'кипіти; кип’ятити'),
  reg('mexer', 'помішувати; рухати, чіпати'),
  reg('juntar', 'додавати; збирати разом'),
  reg('cozinhar', 'готувати їжу'),
  reg('assar', 'запікати, смажити на вогні'),
  changesInI('tossir', 'кашляти', 'tusso', 'tuss'),
  changesInI('sentir', 'відчувати', 'sinto', 'sint'),
  reg('melhorar', 'одужувати, покращувати'),
  reg('aleijar', 'травмувати; aleijar-se: забитися'),
  {
    inf: 'cair', meaning: 'падати',
    irregular: {
      present: ['caio', 'cais', 'cai', 'caímos', 'caem'],
      preterite: ['caí', 'caíste', 'caiu', 'caímos', 'caíram'],
      imperfect: ['caía', 'caías', 'caía', 'caíamos', 'caíam'],
      presentSubjunctive: subjunctiveA('cai'),
    },
  },
  reg('respirar', 'дихати'),
  reg('levantar', 'піднімати; levantar-se: вставати'),
  reg('sentar', 'садити; sentar-se: сідати'),
  reg('molhar', 'мочити; molhar-se: намокати'),
  reg('deitar', 'класти; лити; deitar-se: лягати'),
  changesInI('vestir', 'одягати; vestir-se: одягатися', 'visto', 'vist'),
  reg('nadar', 'плавати'),

  // Blocks 11–15
  respelled('brincar', 'гратися; жартувати'),
  respelled('crescer', 'рости'),
  reg('lembrar', 'нагадувати; lembrar-se: пам’ятати'),
  respelled('esquecer', 'забувати'),
  reg('contar', 'розповідати; рахувати'),
  reg('chorar', 'плакати'),
  reg('convidar', 'запрошувати'),
  reg('combinar', 'домовлятися'),
  reg('confiar', 'довіряти'),
  {
    inf: 'rir', meaning: 'сміятися',
    irregular: {
      present: ['rio', 'ris', 'ri', 'rimos', 'riem'],
      presentSubjunctive: ['ria', 'rias', 'ria', 'riamos', 'riam'],
    },
  },
  changesInI('mentir', 'брехати', 'minto', 'mint'),
  reg('apresentar', 'знайомити, представляти'),
  respelled('acontecer', 'траплятися'),
  reg('namorar', 'зустрічатися (про пару)'),
  reg('gritar', 'кричати'),
  reg('adivinhar', 'вгадувати'),
  {
    inf: 'fugir', meaning: 'тікати',
    irregular: { present: ['fujo', 'foges', 'foge', 'fugimos', 'fogem'], presentSubjunctive: subjunctiveA('fuj') },
  },
  changesInI('descobrir', 'дізнаватися, відкривати', 'descubro', 'descubr'),
  respelled('agradecer', 'дякувати'),
  reg('esperar', 'чекати; сподіватися'),
  changesInI('repetir', 'повторювати', 'repito', 'repit'),
  respelled('explicar', 'пояснювати'),
  reg('desculpar', 'вибачати'),
  reg('baixar', 'знижувати, опускати; робити тихіше'),
  reg('amar', 'кохати, любити'),
  reg('preocupar', 'турбувати; preocupar-se: хвилюватися'),
  respelled('zangar', 'сердити; zangar-se: сердитися'),
  respelled('abraçar', 'обіймати'),
  reg('acalmar', 'заспокоювати; acalmar-se: заспокоюватися'),
  {
    inf: 'odiar', meaning: 'ненавидіти',
    irregular: {
      present: ['odeio', 'odeias', 'odeia', 'odiamos', 'odeiam'],
      presentSubjunctive: ['odeie', 'odeies', 'odeie', 'odiemos', 'odeiem'],
    },
  },

  // Blocks 16–20
  reg('reservar', 'бронювати'),
  reg('aproveitar', 'користатися нагодою'),
  reg('adiar', 'відкладати, переносити'),
  respelled('desmarcar', 'скасовувати (зустріч)'),
  reg('decidir', 'вирішувати'),
  respelled('aparecer', 'з’являтися'),
  reg('celebrar', 'святкувати'),
  reg('cantar', 'співати'),
  respelled('tocar', 'грати (на інструменті); торкатися; дзвонити'),
  reg('enfeitar', 'прикрашати'),
  reg('durar', 'тривати'),
  reg('desfilar', 'йти ходою'),
  reg('virar', 'повертати'),
  changesInI('seguir', 'іти далі, слідувати', 'sigo', 'sig'),
  reg('atravessar', 'переходити (через)'),
  { inf: 'subir', meaning: 'підніматися', irregular: { present: ['subo', 'sobes', 'sobe', 'subimos', 'sobem'] } },
  respelled('descer', 'спускатися'),
  reg('estacionar', 'паркуватися'),
  reg('preencher', 'заповнювати'),
  reg('assinar', 'підписувати'),
  respelled('entregar', 'здавати, вручати'),
  reg('renovar', 'поновлювати'),
  reg('enviar', 'надсилати'),
  reg('faltar', 'бракувати; бути відсутнім'),
  reg('aconselhar', 'радити'),
  reg('evitar', 'уникати'),
  reg('dever', 'мати (зробити); бути винним'),
  reg('escolher', 'вибирати'),
  reg('tentar', 'намагатися'),
  reg('desistir', 'здаватися, відмовлятися'),

  // Blocks 21–25
  reg('ganhar', 'вигравати; заробляти'),
  respelled('jogar', 'грати (у гру)'),
  reg('treinar', 'тренуватися'),
  reg('empatar', 'зіграти внічию'),
  reg('correr', 'бігати; минати, проходити'),
  reg('apoiar', 'підтримувати'),
  reg('achar', 'вважати, думати; знаходити'),
  reg('concordar', 'погоджуватися'),
  reg('discutir', 'сперечатися; обговорювати'),
  reg('votar', 'голосувати'),
  {
    inf: 'proibir', meaning: 'забороняти',
    irregular: {
      present: ['proíbo', 'proíbes', 'proíbe', 'proibimos', 'proíbem'],
      presentSubjunctive: ['proíba', 'proíbas', 'proíba', 'proibamos', 'proíbam'],
    },
  },
  respelled('criticar', 'критикувати'),
  reg('acreditar', 'вірити'),
  reg('duvidar', 'сумніватися'),
  reg('sonhar', 'мріяти; бачити уві сні'),
  reg('desejar', 'бажати'),
  {
    inf: 'crer', meaning: 'вірити, гадати',
    irregular: { present: ['creio', 'crês', 'crê', 'cremos', 'creem'], presentSubjunctive: subjunctiveA('crei') },
  },
  reg('admitir', 'визнавати; допускати'),
  reg('discordar', 'не погоджуватися'),
  respelled('convencer', 'переконувати'),
  reg('defender', 'захищати, відстоювати'),
  reg('insistir', 'наполягати'),
  reg('interromper', 'перебивати'),
  reg('brindar', 'виголошувати тост'),
  changesInI('servir', 'подавати, наливати; годитися', 'sirvo', 'sirv'),
  reg('aguentar', 'витримувати'),
  changesInI('despedir', 'звільняти; despedir-se: прощатися', 'despeço', 'despeç'),
  reg('exagerar', 'перебільшувати, перегинати'),
  reg('partilhar', 'ділитися'),
]
