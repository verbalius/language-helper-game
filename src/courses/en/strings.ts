import { S as UKRAINIAN, type Strings } from '../pt/strings.ts'
import { S as PORTUGUESE } from '../uk/strings.ts'

const callRepeat = 'Sorry, could you say that again?'

export const STRINGS: Record<'uk' | 'pt', Strings> = {
  uk: {
    ...UKRAINIAN,
    callRepeat,
    ask: { ...UKRAINIAN.ask, type: 'Напишіть англійською', say: 'Скажіть уголос англійською' },
    mistake: { ...UKRAINIAN.mistake, otherArticle: 'Артикль не той.' },
    soundDeviceMissing: 'У цьому браузері надійного британського голосу немає.',
    tenses: { present: 'Present Simple', continuous: 'Present Continuous', past: 'Past Simple', pastContinuous: 'Past Continuous', future: 'Future Simple', perfect: 'Present Perfect', pastPerfect: 'Past Perfect', conditional: 'Умовний спосіб (would)' },
    resetConfirm: 'Стерти весь прогрес курсу англійської? Скасувати це не можна. Копії у файлі та в Google Drive залишаться.',
    voiceCredit: 'Голоси озвучує Pokka (Apache 2.0). Жіночий голос: CSTR VCTK Corpus (Christophe Veaux, Junichi Yamagishi, Kirsten MacDonald, University of Edinburgh, CC BY 4.0). Чоловічий голос: Stuart Bell (CC0).',
  },
  pt: {
    ...PORTUGUESE,
    callRepeat,
    ask: { ...PORTUGUESE.ask, type: 'Escreva em inglês', say: 'Diga em voz alta em inglês' },
    mistake: { ...PORTUGUESE.mistake, otherArticle: 'O artigo não é esse.' },
    soundDeviceMissing: 'Este navegador não tem uma voz britânica fiável.',
    levels: ['Vida diária', 'O que aconteceu', 'Como era antes', 'Planos e conselhos', 'Opiniões'],
    tenses: { present: 'Present Simple', continuous: 'Present Continuous', past: 'Past Simple', pastContinuous: 'Past Continuous', future: 'Future Simple', perfect: 'Present Perfect', pastPerfect: 'Past Perfect', conditional: 'Condicional (would)' },
    resetConfirm: 'Apagar todo o progresso do curso de inglês? Não é possível desfazer. As cópias em ficheiro e no Google Drive ficam.',
    voiceCredit: 'As vozes são artificiais, faladas pelo Pokka (Apache 2.0). Voz de mulher: CSTR VCTK Corpus (Christophe Veaux, Junichi Yamagishi, Kirsten MacDonald, University of Edinburgh, CC BY 4.0). Voz de homem: Stuart Bell (CC0).',
  },
}
