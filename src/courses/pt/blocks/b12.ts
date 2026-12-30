import { maker, pick, them, write } from '../../../content/make.ts'
import type { Block } from '../../../content/types.ts'

const { word, phrase, saying, slang, gap } = maker(12)

export const b12: Block = {
  id: 12,
  level: 3,
  title: 'Друзі',
  words: [
    word('amizade', 'noun', 'a amizade', 'дружба', 'A nossa amizade é antiga.', 'Наша дружба давня.'),
    word('convite', 'noun', 'o convite', 'запрошення', 'Obrigado pelo convite!', 'Дякую за запрошення!'),
    word('convidar', 'verb', 'convidar', 'запрошувати', 'Convidei toda a gente.', 'Я запросив усіх.'),
    word('sincero', 'adj', 'sincero', 'щирий', 'Vou ser sincero contigo.', 'Буду з тобою щирим.', { alts: ['sincera'] }),
    word('juntos', 'adv', 'juntos', 'разом', 'Estudávamos juntos.', 'Ми вчилися разом.', { alts: ['juntas'] }),

    word('aniversario', 'noun', 'o aniversário', 'день народження; річниця', 'Hoje é o aniversário da Inês.', 'Сьогодні в Інеш день народження.', { alts: ['os anos'], note: 'У розмові частіше чути *fazer anos*: *A Inês faz anos hoje.*' }),
    word('prenda', 'noun', 'a prenda', 'подарунок', 'Comprei uma prenda para ti.', 'Я купив тобі подарунок.', { alts: ['o presente'] }),
    word('combinar', 'verb', 'combinar', 'домовлятися', 'Combinámos às nove no café.', 'Ми домовилися на дев’яту в кафе.'),
    word('timido', 'adj', 'tímido', 'сором’язливий', 'Ele era muito tímido.', 'Він був дуже сором’язливий.', { alts: ['tímida'] }),
    word('por-acaso', 'adv', 'por acaso', 'випадково; до речі', 'Encontrei-a por acaso.', 'Я зустрів її випадково.'),

    word('segredo', 'noun', 'o segredo', 'таємниця', 'Sabes guardar um segredo?', 'Умієш берегти таємницю?'),
    word('confiar', 'verb', 'confiar', 'довіряти', 'Confio em ti.', 'Я тобі довіряю.', { note: 'З прийменником *em*: *confiar em alguém*.', alts: ['confiar em'] }),
    word('rir', 'verb', 'rir', 'сміятися', 'Rimos a noite toda.', 'Ми сміялися весь вечір.', { alts: ['rir-se'] }),
    word('maluco', 'adj', 'maluco', 'божевільний, схибнутий', 'Estás maluco?', 'Ти здурів?', { alts: ['maluca', 'doido'] }),
    word('entretanto', 'adv', 'entretanto', 'тим часом', 'Entretanto, eu ponho a mesa.', 'Тим часом я накрию на стіл.'),

    word('confianca', 'noun', 'a confiança', 'довіра; близькі стосунки', 'É um amigo de confiança.', 'Це надійний друг.'),
    word('mentira', 'noun', 'a mentira', 'брехня', 'Isso é mentira!', 'Це брехня!'),
    word('mentir', 'verb', 'mentir', 'брехати', 'Tu nunca mentias.', 'Ти ніколи не брехав.'),
    word('apresentar', 'verb', 'apresentar', 'знайомити, представляти', 'Vou apresentar-te os meus amigos.', 'Я познайомлю тебе зі своїми друзями.'),
    word('preguicoso', 'adj', 'preguiçoso', 'лінивий', 'O gato é preguiçoso.', 'Кіт лінивий.', { alts: ['preguiçosa'] }),
  ],
  phrases: [
    phrase('conta', 'Conta comigo!', 'Розраховуй на мене!', '– Preciso de ajuda no sábado. – Conta comigo!', '– Мені потрібна допомога в суботу. – Розраховуй на мене!'),
    phrase('feito', 'O que é feito de ti?', 'Як ти, куди пропав?', 'Há meses que não te via! O que é feito de ti?', 'Місяцями тебе не бачив! Куди ти пропав?'),
    phrase('parabens', 'Muitos parabéns!', 'Щиро вітаю!', 'Fazes trinta anos? Muitos parabéns!', 'Тобі тридцять? Щиро вітаю!', { alts: ['Parabéns'] }),
    phrase('combinado', 'Está combinado!', 'Домовилися!', 'Às oito em tua casa? Está combinado!', 'О восьмій у тебе? Домовилися!', { alts: ['Combinado'] }),
  ],
  saying: saying('andas', 'Diz-me com quem andas, dir-te-ei quem és.', 'Скажи мені, хто твій друг, і я скажу, хто ти.', 'Cuidado com esse grupo. Diz-me com quem andas, dir-te-ei quem és.', 'Обережно з тією компанією. Скажи мені, хто твій друг, і я скажу, хто ти.'),
  slang: [
    slang('malta', 'friendly', 'a malta', 'народ, компанія', 'A malta já está no bar.', 'Народ уже в барі.', { note: 'Також звертання: *Olá, malta!* – «Привіт, народ!» Дієслово в однині: *a malta está*.' }),
    slang('gajo', 'rude', 'o gajo', 'тип, чувак', 'Quem é aquele gajo?', 'Хто той тип?', { note: 'Між друзями звичайне слово, але незнайомцю в очі так не кажіть. Про жінку *gaja* звучить грубіше.' }),
  ],
  grammar: {
    title: 'Минулий незавершений: ser, ter, vir, pôr',
    tense: 'imperfect',
    verbs: ['ser', 'ter', 'vir', 'pôr', 'ir'],
    body: [
      'Гарна новина: неправильних дієслів у цьому часі лише чотири – *ser, ter, vir, pôr*.',
      '*Era, tinha, vinha, punha.* Решта, зокрема *ir (ia), ver (via), fazer (fazia)*, змінюються за правилом.',
      '*Era* – опис: *Era tímido. Era verão.* *Tinha* – вік, речі, відчуття: *Tinha vinte anos.*',
      'У формі *nós* з’являється наголос: *éramos, tínhamos, vínhamos, púnhamos*.',
      '*Há* («є») у минулому – *havia*: *Havia muita gente na festa.* Навіть із множиною – однина.',
    ],
    gaps: [
      gap(1, 'Nós ___ muito amigos.', 'éramos', 'Ми були великими друзями.', 'ser'),
      gap(2, 'Eu ___ vinte anos.', 'tinha', 'Мені було двадцять років.', 'ter'),
      gap(3, 'O Pedro ___ sempre a minha casa.', 'vinha', 'Педру завжди приходив до мене.', 'vir'),
      gap(4, 'A Ana ___ música e nós dançávamos.', 'punha', 'Ана вмикала музику, і ми танцювали.', 'pôr'),
      gap(5, 'Tu ___ tímida?', 'eras', 'Ти була сором’язлива?', 'ser'),
      gap(6, 'Eles não ___ dinheiro.', 'tinham', 'У них не було грошей.', 'ter'),
      gap(7, 'Nós ___ juntos para a escola.', 'íamos', 'Ми разом ходили до школи.', 'ir'),
      gap(8, '___ muita gente no café.', 'Havia', 'У кафе було багато людей.', 'haver'),
      gap(9, 'Nós ___ um segredo.', 'tínhamos', 'У нас була таємниця.', 'ter'),
      gap(10, 'O que é que vocês ___ ao sábado?', 'faziam', 'Що ви робили в суботу?', 'fazer'),
      gap(11, '___ três da manhã quando saímos.', 'Eram', 'Була третя ночі, коли ми вийшли.', 'ser'),
      gap(12, 'Tu ___ connosco à praia.', 'vinhas', 'Ти їздив з нами на пляж.', 'vir', ['ias']),
    ],
  },
  conversation: [
    them('Não acredito! O que é feito de ti?', 'Не вірю своїм очам! Куди ти пропав?'),
    pick('Скажіть, що випадково опинилися тут.', 'Olá! Estou aqui por acaso.', 'Olá! Sou aqui por acaso.', 'Olá! Estava aqui amanhã.'),
    them('Lembras-te da nossa escola? Eras tão tímido!', 'Пам’ятаєш нашу школу? Ти був такий сором’язливий!'),
    write('Скажіть: а ти був лінивий!', 'E tu eras preguiçoso', 'E tu eras preguiçosa', 'E tu eras muito preguiçoso', 'E tu eras muito preguiçosa', 'Tu eras preguiçoso', 'Tu eras preguiçosa', 'E tu eras um preguiçoso'),
    them('É verdade! Íamos sempre juntos, tu e eu.', 'Правда! Ми завжди ходили разом, ти і я.'),
    pick('Скажіть, що ви багато сміялися.', 'Pois era! Ríamos tanto!', 'Pois era! Mentíamos tanto!', 'Pois era! Riam tanto!'),
    them('No sábado faço anos. Estás convidado!', 'У суботу в мене день народження. Я тебе запрошую!'),
    write('Подякуйте за запрошення.', 'Obrigado pelo convite', 'Obrigada pelo convite', 'Muito obrigado pelo convite', 'Muito obrigada pelo convite', 'Parabéns! Obrigado pelo convite', 'Parabéns! Obrigada pelo convite'),
    them('Às nove em minha casa. Vem a malta toda!', 'О дев’ятій у мене. Прийде весь народ!'),
    pick('Погодьтеся й скажіть, що принесете подарунок.', 'Combinado! Eu levo uma prenda.', 'Combinado! Eu levo uma mentira.', 'Combinado! Eu levava uma prenda ontem.'),
  ],
}
