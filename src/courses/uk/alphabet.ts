import type { Letter, LetterLesson } from '../../content/course.ts'

const l = (letter: string, sound: string, word: string, meaning: string): Letter => ({ letter, sound, word, meaning })

export const LESSONS: LetterLesson[] = [
  {
    title: 'Letras amigas',
    intro: 'Parecem-se com as nossas e soam quase da mesma forma. Atenção: em ucraniano as vogais nunca se comem, leem-se sempre todas.',
    letters: [
      l('А а', 'a de «pá»', 'а́втор', 'autor'), l('К к', 'c de «casa»', 'кака́о', 'cacau'), l('М м', 'm de «mãe»', 'ма́ма', 'mãe'),
      l('О о', 'o de «avó»', 'о́ко', 'olho'), l('Т т', 't de «tu»', 'та́то', 'pai'), l('Е е', 'e de «pé»', 'метр', 'metro'), l('І і', 'i de «ilha»', 'кіт', 'gato'),
    ],
  },
  {
    title: 'Falsas amigas',
    intro: 'Já as conhece, mas aqui soam de outra maneira. São as que mais enganam: *Н* é um «n» e *Р* é um «r».',
    letters: [
      l('В в', 'v de «vaca»', 'вода́', 'água'), l('Н н', 'n de «não»', 'ніс', 'nariz'), l('Р р', 'r de «caro»', 'рука́', 'mão, braço'),
      l('С с', 's de «sol»', 'сік', 'sumo'), l('У у', 'u de «uva»', 'у́хо', 'orelha'), l('Х х', 'como o r forte de «rio»', 'хліб', 'pão'),
      l('И и', 'entre o i e o ê, sem equivalente', 'ми', 'nós'),
    ],
  },
  {
    title: 'Letras novas',
    intro: 'O desenho é novo, os sons não. Só *Г* é diferente: um sopro com voz, como o «h» inglês.',
    letters: [
      l('Б б', 'b de «bola»', 'брат', 'irmão'), l('Г г', 'h inglês de «house», com voz', 'гора́', 'montanha'), l('Д д', 'd de «dia»', 'дім', 'casa'),
      l('З з', 'z de «zebra»', 'зуб', 'dente'), l('Л л', 'l de «sal»', 'ла́мпа', 'candeeiro'), l('П п', 'p de «pai»', 'парк', 'parque'), l('Ф ф', 'f de «faca»', 'фо́то', 'fotografia'),
    ],
  },
  {
    title: 'Sons de ch, j e companhia',
    intro: 'Quatro destes sons já existem em português. Os outros são dois sons colados.',
    letters: [
      l('Ґ ґ', 'g de «gato»', 'ґу́дзик', 'botão'), l('Ж ж', 'j de «já»', 'жі́нка', 'mulher'), l('Ш ш', 'ch de «chuva»', 'шко́ла', 'escola'),
      l('Ч ч', 'tch de «tchau»', 'чай', 'chá'), l('Щ щ', 'ch + tch', 'борщ', 'sopa de beterraba'), l('Ц ц', 'ts de «pizza»', 'цу́кор', 'açúcar'), l('Й й', 'i de «pai»', 'чай', 'chá'),
    ],
  },
  {
    title: 'Vogais com i e sinal mole',
    intro: 'Estas vogais trazem um «i» à frente. O sinal *ь* não tem som: amolece a consoante anterior, por isso *нь* soa a «nh» e *ль* quase a «lh». O apóstrofo (*’*) faz o contrário: separa a consoante do «i», como em *ім’я́*.',
    letters: [
      l('Є є', 'ié de «quieta»', 'є́вро', 'euro'), l('Ї ї', 'ii', 'ї́жа', 'comida'), l('Ю ю', 'iu de «ciúme»', 'юна́к', 'rapaz'),
      l('Я я', 'iá de «diálogo»', 'я́блуко', 'maçã'), l('Ь ь', 'sem som: нь = nh', 'день', 'dia'),
    ],
  },
]
