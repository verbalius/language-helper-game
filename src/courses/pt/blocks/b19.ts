import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(19)

export const b19: Block = {
  id: 19,
  level: 4,
  title: 'Установи й папери',
  words: [
    word('senha', 'noun', 'a senha', 'талончик (у чергу); пароль', 'Tirei a senha número vinte.', 'Я взяв талончик номер двадцять.', { note: 'Пароль на сайті частіше називають *palavra-passe*.' }),
    word('fila', 'noun', 'a fila', 'черга', 'Está uma fila enorme!', 'Величезна черга!', { alts: ['a bicha'] }),
    word('preencher', 'verb', 'preencher', 'заповнювати', 'Preencha este impresso, por favor.', 'Заповніть цей бланк, будь ласка.'),
    word('obrigatorio', 'adj', 'obrigatório', 'обов’язковий', 'Este campo é obrigatório.', 'Це поле обов’язкове.', { alts: ['obrigatória'] }),
    word('abaixo', 'adv', 'abaixo', 'нижче', 'Assine abaixo.', 'Підпишіть нижче.'),

    word('impresso', 'noun', 'o impresso', 'бланк', 'Onde está o impresso?', 'Де бланк?', { alts: ['o formulário'] }),
    word('morada', 'noun', 'a morada', 'адреса (де живете)', 'Qual é a sua morada?', 'Яка ваша адреса?'),
    word('assinar', 'verb', 'assinar', 'підписувати', 'Não assine sem ler.', 'Не підписуйте, не прочитавши.'),
    word('valido', 'adj', 'válido', 'чинний, дійсний', 'O visto é válido até maio.', 'Віза дійсна до травня.', { alts: ['válida'] }),
    word('pessoalmente', 'adv', 'pessoalmente', 'особисто', 'Tem de vir pessoalmente.', 'Ви маєте прийти особисто.'),

    word('prazo', 'noun', 'o prazo', 'термін, дедлайн', 'O prazo acaba na sexta.', 'Термін спливає в п’ятницю.'),
    word('renovar', 'verb', 'renovar', 'поновлювати', 'Preciso de renovar o passaporte.', 'Мені треба поновити паспорт.'),
    word('entregar', 'verb', 'entregar', 'здавати, вручати', 'Entregue os documentos ali.', 'Здайте документи там.'),
    word('necessario', 'adj', 'necessário', 'потрібний', 'Não é necessário pagar.', 'Платити не потрібно.', { alts: ['necessária', 'preciso'] }),
    word('em-anexo', 'adv', 'em anexo', 'у вкладенні', 'Envio o documento em anexo.', 'Надсилаю документ у вкладенні.'),

    word('assinatura', 'noun', 'a assinatura', 'підпис; підписка', 'Falta a sua assinatura.', 'Бракує вашого підпису.'),
    word('comprovativo', 'noun', 'o comprovativo', 'підтвердження (документ)', 'Trouxe o comprovativo de morada?', 'Ви принесли підтвердження адреси?'),
    word('enviar', 'verb', 'enviar', 'надсилати', 'Envie tudo por e-mail.', 'Надішліть усе електронною поштою.'),
    word('faltar', 'verb', 'faltar', 'бракувати', 'Faltam dois documentos.', 'Бракує двох документів.', { note: 'Узгоджується з тим, чого бракує: *falta um, faltam dois*.' }),
    word('gratuito', 'adj', 'gratuito', 'безкоштовний', 'O serviço é gratuito.', 'Послуга безкоштовна.', { alts: ['gratuita', 'grátis'] }),
  ],
  phrases: [
    phrase('falta', 'Falta algum documento?', 'Бракує якогось документа?', 'Está tudo certo ou falta algum documento?', 'Усе гаразд чи бракує якогось документа?'),
    phrase('demora', 'Quanto tempo demora?', 'Скільки це триватиме?', 'E o cartão novo, quanto tempo demora?', 'А нова картка – скільки чекати?', { alts: ['Quanto tempo é que demora'] }),
    phrase('assino', 'Onde é que assino?', 'Де підписати?', 'Já preenchi tudo. Onde é que assino?', 'Я все заповнив. Де підписати?', { alts: ['Onde assino'] }),
    phrase('vez', 'É a sua vez.', 'Ваша черга.', 'Senha vinte? É a sua vez.', 'Талончик двадцять? Ваша черга.'),
  ],
  saying: saying('pressa', 'A pressa é inimiga da perfeição.', 'Поспішиш – людей насмішиш.', 'Leia tudo com calma. A pressa é inimiga da perfeição.', 'Читайте все спокійно. Поспішиш – людей насмішиш.', { note: 'Дослівно: «Поспіх – ворог досконалості».' }),
  slang: [
    slang('chatice', 'friendly', 'Que chatice!', 'От морока!', 'Falta um papel outra vez? Que chatice!', 'Знову бракує папірця? От морока!', { note: 'Чемна заміна грубшим словам. Можна й при старших.' }),
    slang('cunha', 'friendly', 'meter uma cunha', 'допомогти по знайомству, по блату', 'O primo dele meteu uma cunha.', 'Його двоюрідний брат посприяв по блату.', { note: '*A cunha* – «клин», тобто «блат».' }),
  ],
  grammar: {
    title: 'Наказовий спосіб: «ви» та заборони',
    tense: 'presentSubjunctive',
    verbs: ['falar', 'preencher', 'abrir', 'trazer', 'ir'],
    body: [
      'Щоб чемно попросити незнайомця, голосна міняється на протилежну: *-ar → -e* (*Assine!*), *-er/-ir → -a* (*Preencha! Abra!*).',
      'Візьміть форму *eu* й замініть *-o*: *trago → Traga!*, *venho → Venha!*, *faço → Faça!*',
      'Особливі: *Vá! Seja! Esteja! Dê!*',
      'Заборона для *tu* – та сама форма плюс *-s*: *Não assines! Não vás! Não digas nada!* Порівняйте: *Assina! Vai! Diz!*',
      'Після *não* займенник стоїть попереду: *Sente-se*, але *Não se sente aí.*',
    ],
    gaps: [
      gap(1, '___ aqui, se faz favor.', 'Assine', 'Підпишіть тут, будь ласка.', 'assinar'),
      gap(2, '___ este impresso.', 'Preencha', 'Заповніть цей бланк.', 'preencher'),
      gap(3, 'Não te ___, Rita!', 'esqueças', 'Не забудь, Ріто!', 'esquecer'),
      gap(4, '___ os documentos amanhã.', 'Traga', 'Принесіть документи завтра.', 'trazer'),
      gap(5, 'Não ___ isso a ninguém, João.', 'digas', 'Нікому цього не кажи, Жуане.', 'dizer'),
      gap(6, '___ ao balcão dois.', 'Vá', 'Підійдіть до віконця два.', 'ir'),
      gap(7, '___-se, por favor.', 'Sente', 'Сідайте, будь ласка.', 'sentar'),
      gap(8, 'Pedro, não ___ na fila errada.', 'fiques', 'Педру, не стій не в тій черзі.', 'ficar'),
      gap(9, '___ a porta, se faz favor.', 'Abra', 'Відчиніть двері, будь ласка.', 'abrir'),
      gap(10, 'Não ___ medo, Ana.', 'tenhas', 'Не бійся, Ано.', 'ter'),
      gap(11, '___ uma fotocópia, por favor.', 'Faça', 'Зробіть копію, будь ласка.', 'fazer'),
      gap(12, 'Senhores, ___ pela porta da esquerda.', 'entrem', 'Панове, заходьте у ліві двері.', 'entrar'),
    ],
  },
  conversation: [
    them('Senha vinte! Bom dia, diga.', 'Талончик двадцять! Добрий день, слухаю.'),
    write('Скажіть, що вам треба поновити посвідчення (= документ).', 'Preciso de renovar o documento', 'Queria renovar o documento', 'Bom dia, queria renovar o documento', 'Bom dia, preciso de renovar o documento', 'Preciso de renovar um documento', 'Queria renovar um documento', 'Bom dia, queria renovar um documento', 'Bom dia, preciso de renovar um documento', 'Preciso de renovar o meu documento', 'Queria renovar o meu documento'),
    them('Preencha este impresso e assine abaixo.', 'Заповніть цей бланк і підпишіть унизу.'),
    pick('Скажіть, що все заповнили, і спитайте, чи чогось не бракує.', 'Já preenchi tudo. Falta algum documento?', 'Já preencha tudo. Faltam algum documento?', 'Já preencheste tudo. Falto algum documento?'),
    them('Falta o comprovativo de morada.', 'Бракує підтвердження адреси.'),
    pick('Спитайте, чи можна надіслати його поштою.', 'Posso enviá-lo por e-mail?', 'Posso envie-o por e-mail?', 'Posso assiná-lo por gratuito?'),
    them('Pode, mas não deixe passar o prazo: é sexta-feira.', 'Можна, але не пропустіть термін: це п’ятниця.'),
    write('Спитайте, скільки часу це займе.', 'Quanto tempo demora?', 'E quanto tempo demora?', 'Quanto tempo é que demora?', 'E quanto tempo é que demora?', 'Está bem. Quanto tempo demora?', 'Quanto demora?'),
    them('Duas semanas. Depois venha cá pessoalmente.', 'Два тижні. Потім приходьте особисто.'),
    pick('Подякуйте й спитайте, чи це безкоштовно.', 'Muito obrigado. E é gratuito?', 'Muito obrigado. E é estreito?', 'Muito obrigado. E está grávida?'),
  ],
}
