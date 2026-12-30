import type { LetterLesson, Letters } from '../../content/course.ts'
import type { LessonPack } from '../../content/native.ts'
import { lessonsIn } from '../../content/native.ts'
import { LETTER_STRINGS as UKRAINIAN } from '../pt/letters.ts'
import { LETTER_STRINGS as PORTUGUESE } from '../uk/strings.ts'

const l = (letter: string, sound: string, word: string, reading: string, meaning: string) => ({ letter, sound, word, reading, meaning })

/** Spellings that mislead those who already know the Latin letters. */
const UK: LetterLesson[] = [
  {
    title: 'Приголосні, яких у нас немає',
    intro: 'Для *th* кінчик язика торкається верхніх зубів. *W* – це дуже коротке «у», а не «в». Британське *r* м’яке, язик не дрижить.',
    letters: [
      l('th-', 'між «с» і «ф», язик між зубами', 'three', 'сфрі', 'три'),
      l('-th-', 'між «з» і «в», язик між зубами', 'mother', 'ма́зве', 'мати'),
      l('w', 'коротке «у»', 'water', 'уо́те', 'вода'),
      l('ng', '«н» у ніс, без «ґ»', 'morning', 'мо́нін(г)', 'ранок'),
      l('h', 'легкий видих, м’якше за «х»', 'house', 'ха́ус', 'будинок'),
      l('r', 'м’яке «р», язик не дрижить', 'river', 'рі́ве', 'річка'),
    ],
  },
  {
    title: 'Німа e та довгі голосні',
    intro: 'Літера *e* в кінці слова не читається, зате голосна перед нею звучить так, як називається в абетці.',
    letters: [
      l('a…e', '«ей»', 'name', 'нейм', 'ім’я'),
      l('i…e', '«ай»', 'time', 'тайм', 'час'),
      l('o…e', '«оу»', 'home', 'хо́ум', 'дім'),
      l('ee', 'довге «і»', 'week', 'уі́ік', 'тиждень'),
      l('oo', 'довге «у»', 'food', 'фууд', 'їжа'),
      l('ir', 'довгий звук між «е» та «о»', 'bird', 'бе́ед', 'птах'),
    ],
  },
  {
    title: 'Німі літери',
    intro: 'Частина літер лише пишеться. А *r* британці вимовляють тільки перед голосною.',
    letters: [
      l('kn-', '«н», *k* мовчить', 'knife', 'найф', 'ніж'),
      l('wr-', '«р», *w* мовчить', 'write', 'райт', 'писати'),
      l('-igh', '«ай», *gh* мовчить', 'night', 'найт', 'ніч'),
      l('-lk', '«к», *l* мовчить', 'walk', 'уо́ок', 'іти пішки'),
      l('-er', 'слабке «е», без «р»', 'sister', 'сі́сте', 'сестра'),
      l('ar', 'довге «а», без «р»', 'car', 'каа', 'машина'),
    ],
  },
  {
    title: 'Дві літери, один звук',
    intro: 'Ці сполучення майже завжди читаються однаково.',
    letters: [
      l('sh', '«ш», трохи м’якше', 'shop', 'шоп', 'магазин'),
      l('ch', '«ч»', 'cheap', 'чіп', 'дешевий'),
      l('ph', '«ф»', 'phone', 'фо́ун', 'телефон'),
      l('-tion', '«шн»', 'station', 'сте́йшн', 'станція'),
      l('qu', '«ку»', 'question', 'куе́счн', 'запитання'),
      l('-dge', '«дж»', 'bridge', 'брідж', 'міст'),
    ],
  },
  {
    title: 'Пишуться схоже, звучать по-різному',
    intro: 'Такі слова доведеться просто запам’ятати на слух. Навіть британці через них помиляються.',
    letters: [
      l('-ea', 'довге «і»', 'tea', 'ті', 'чай'),
      l('-ead', '«ед»', 'bread', 'бред', 'хліб'),
      l('-ough', 'довге «о» перед *t*', 'bought', 'боот', 'купив'),
      l('-ugh', '«ф»', 'laugh', 'лааф', 'сміятися'),
      l('-ow', '«оу»', 'snow', 'сно́у', 'сніг'),
      l('-own', '«аун»', 'town', 'та́ун', 'місто'),
    ],
  },
]
const PT: LessonPack[] = [
  {
    title: 'Consoantes que não temos',
    intro: 'Para o *th*, a ponta da língua toca nos dentes de cima. O *h* ouve-se sempre, como um sopro. O *r* é macio e nunca vibra.',
    letters: [
      ['entre o «s» e o «f», com a língua nos dentes', 'três', 'sfrii'], ['entre o «z» e o «v», com a língua nos dentes', 'mãe', 'mâzâ'], ['um «u» muito curto', 'água', 'uótâ'],
      ['«n» pelo nariz, sem «g»', 'manhã', 'mónin(g)'], ['um sopro, nunca mudo', 'casa', 'háus'], ['«r» macio, sem vibrar', 'rio', 'rivâ'],
    ],
  },
  {
    title: 'O e mudo e as vogais longas',
    intro: 'O *e* no fim da palavra não se lê, mas faz a vogal anterior soar como o nome dela no alfabeto.',
    letters: [['«ei»', 'nome', 'neim'], ['«ai»', 'tempo, horas', 'taim'], ['«ou», com o u bem claro', 'lar, casa', 'hôum'], ['«i» longo', 'semana', 'uiik'], ['«u» longo', 'comida', 'fuud'], ['som longo entre o «e» e o «ô»', 'pássaro', 'bââd']],
  },
  {
    title: 'Letras mudas',
    intro: 'Há letras que só se escrevem. E os britânicos só leem o *r* antes de uma vogal.',
    letters: [['«n», o *k* é mudo', 'faca', 'naif'], ['«r», o *w* é mudo', 'escrever', 'rait'], ['«ai», o *gh* é mudo', 'noite', 'nait'], ['«k», o *l* é mudo', 'andar a pé', 'uóók'], ['«â» fraco, sem «r»', 'irmã', 'sístâ'], ['«a» longo, sem «r»', 'carro', 'caa']],
  },
  {
    title: 'Duas letras, um som',
    intro: 'Estas combinações leem-se quase sempre da mesma forma. Atenção ao *ch*: é «tch», não «ch».',
    letters: [['«ch» de «chuva»', 'loja', 'chóp'], ['«tch» de «tchau»', 'barato', 'tchiip'], ['«f»', 'telefone', 'fôun'], ['«chan», com o a quase mudo', 'estação', 'stêichan'], ['«ku»', 'pergunta', 'kuéstchan'], ['«dj»', 'ponte', 'bridj']],
  },
  {
    title: 'Escrita parecida, som diferente',
    intro: 'Estas palavras têm de se aprender de ouvido. Até os britânicos se enganam.',
    letters: [['«i» longo', 'chá', 'tii'], ['«éd»', 'pão', 'bréd'], ['«ó» longo antes do *t*', 'comprou', 'bóót'], ['«f»', 'rir', 'laaf'], ['«ou»', 'neve', 'snôu'], ['«aun»', 'cidade', 'taun']],
  },
]

export const LETTERS: Record<'uk' | 'pt', Letters> = {
  uk: {
    lessons: UK,
    optional: true,
    strings: { ...UKRAINIAN, canRead: 'Чи вмієте ви читати англійською?', canReadHelp: 'Наприклад, як звучать *th*, *knife* і *bought*. Якщо ні, почнемо з п’яти коротких уроків. До них можна повернутися будь-коли.' },
  },
  pt: {
    lessons: lessonsIn(UK, PT),
    optional: true,
    strings: {
      ...PORTUGUESE, alphabet: 'Letras e sons', start: 'Começar pelas letras e sons', lesson: (n, of) => `Continuar as letras: lição ${n} de ${of}`, askSound: 'Como se lê isto?',
      canRead: 'Já sabe ler em inglês?', canReadHelp: 'Por exemplo, como soam *th*, *knife* e *bought*. Se não, começamos com cinco lições curtas. Pode voltar a elas quando quiser.',
    },
  },
}
