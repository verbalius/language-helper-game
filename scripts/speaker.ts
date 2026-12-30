/**
 * Lines whose wording tells whether a woman or a man is speaking ("obrigada", "я читала").
 * They never go to the other voice. Ukrainian ones are written without stress marks.
 */
export const SPEAKER: Record<'pt' | 'uk' | 'en', { woman: string[]; man: string[] }> = {
  en: { woman: [], man: [] },
  pt: {
    woman: [
      'Bem-vindo! Eu sou a Rosa. Gosta do prédio?', 'Isso mesmo. Muito obrigada pela ajuda!', 'Agora estou ocupada.', 'Obrigada! E o Rui, já chegou?',
      'Obrigada! Fiz bacalhau no forno.', 'Obrigada pelas flores!', 'Obrigada pelo jantar!',
    ],
    man: [
      '– Muito obrigado! – Sempre que precisar.', 'Eu sou ucraniano.', 'Estou mesmo cansado.', 'Desculpe, estou atrasado.', '– Precisa de ajuda? – Não, obrigado, estou só a ver.',
      'Não, obrigado, estou só a ver', 'Gosto de viajar sozinho.', 'Ainda estou um pouco fraco.', 'Atenção, sou alérgico a este medicamento.', 'Fui ao ginásio e estou todo partido.',
      'Obrigado, doutora. Já me sinto melhor!', 'Hoje eu sinto-me cansado.', 'Eu era muito teimoso.', 'Quando eu era pequeno…', 'Quando eu era pequeno, morava aqui.', 'Obrigado pelo convite!',
      'Vou ser sincero contigo.', 'Obrigado pelo convite', 'Quando eu era pequeno, tinha medo do escuro.', 'Obrigado pela ajuda.', 'Não gosto de estar sozinho.', 'Obrigado. Gosto muito de ti.',
      'Acho que estou perdido', 'Muito obrigado. E é gratuito?', 'Quis marcar sozinho e falhou. Quem tudo quer tudo perde.', 'Se perco este emprego, estou fodido.', 'Eu quero ser médico.',
      'Estava cansado, por isso fiquei em casa.', 'Obrigado, já estou satisfeito.', 'Obrigado pela companhia!', 'Quando era pequeno, não gostava de peixe.',
    ],
  },
  uk: {
    woman: [
      'Я бачила твого брата.', 'Я думала про тебе.', 'Я вже читала це.', 'Вчора я була вдома.', 'Я читала, а потім дивилася фільм.', 'Так, я дуже голодна!', 'Я вже здорова.', 'Я зробила! Хочеш?',
      'Я буду працювати, але ввечері вільна.', 'Я загубила картку.', 'Я забула пароль.', 'Я ще не вирішила.', 'Я хотіла б чай, будь ласка.', 'Я дуже щаслива.', 'Мама хоче, щоб я повернулася.', 'Я виросла в селі.',
    ],
    man: [
      'Я заблукав.', 'Допоможіть, будь ласка! Я заблукав.', 'Вчора я був удома.', 'Увечері я читав.', 'Я спав дві години. – Жесть!', 'Я дуже голодний!', 'Дідусь мене не бачив.', 'Я працював учителем.',
      'Сьогодні я зовсім ніякий.', 'Я говорив із добрим лікарем.', 'Я був там місяць.', 'Він вищий, ніж я.', 'Я зробив торт!', 'Я вже приготував вечерю. Сідайте!', 'Я довго читав цю книжку, але не прочитав.',
      'Я прийшов, щоб допомогти.', 'Я отримав твоє повідомлення.', 'Алло, я вас слухаю. – Добрий день, це Андрій.', 'Я ніколи не був у Києві.', 'Якби я знав, я б сказав.', 'На твоєму місці я б пішов.',
      'Чого ти чекаєш? На твоєму місці я б пішов.', 'На твоєму місці я б погодився.', 'Я загубив паспорт. Що мені робити?', 'Якби я був багатий, я б купив дім.', 'На твоєму місці я б пішов до лікаря.',
      'Я не прийшов, бо був хворий.', 'Я не згоден.', 'Вибач, але я не згоден.', 'Я не згоден', 'Місто, де я народився, маленьке.', 'Я радий за тебе!', 'Нова робота? Я радий за тебе!',
      'Мама хоче, щоб я повернувся додому.', 'Я подзвонив, щоб сказати «дякую».', 'Я вивчив українську!', 'Чуєте? Я вивчив українську!', 'Я вивчив українську. – Та ну!', 'Я народився в Португалії і виріс біля моря.',
    ],
  },
}
export const plain = (text: string) => text.replaceAll('\u0301', '')
