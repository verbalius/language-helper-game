import type { Native } from '../content/native.ts'

export type Words = {
  speak: string
  learn: string
  back: string
  restore: string
  notBackup: string
  donate: string
  names: Record<Native, string>
  drive: string
  driveText: string
  driveOpen: string
  driveBusy: string
  driveProblem: { none: string; popup: string; newer: string; failed: string }
  privacy: string
  goBack: string
  install: string
  installWhy: string
  installCarries: string
  installApart: string
  installButton: string
  learnedBefore: string
  installIos: string[]
  installAndroid: string[]
  installFrom: string
  installNow: string
  installed: string
  installSkip: string
  /** Three short screens shown once, after the languages are chosen. */
  intro: { title: string; lead: string; points: [name: string, text: string][] }[]
  introOpen: string
  introNext: string
  introDone: string
  introSkip: string
}

/** The first question comes before any choice of language, so it is in the browser's. The rest is in the learner's. */
export const WORDS: Record<Native, Words> = {
  uk: {
    speak: 'Яка ваша рідна мова?', learn: 'Яку мову хочете вивчати?', back: 'Змінити мову навчання',
    restore: 'Відновити з резервної копії', notBackup: 'Це не копія прогресу, або вона з новішої версії.', donate: 'Подарувати голос',
    names: { uk: 'Українська', pt: 'Португальська', en: 'Англійська' },
    drive: 'Відновити з Google Drive', driveText: 'Якщо ви вже зберігали прогрес у Google Drive, увійдіть у той самий обліковий запис. Гра бачить лише власні файли.',
    driveOpen: 'Увійти в Google', driveBusy: 'Шукаємо ваш прогрес…',
    driveProblem: { none: 'У цьому обліковому записі немає збереженого прогресу.', popup: 'Браузер заблокував вікно Google. Дозвольте спливні вікна й спробуйте ще раз.', newer: 'Цей прогрес із новішої версії гри. Оновіть сторінку й спробуйте ще раз.', failed: 'Не вдалося отримати прогрес. Перевірте інтернет і спробуйте ще раз.' },
    privacy: 'Приватність', goBack: 'Назад',
    install: 'Додайте гру на головний екран', installWhy: 'Так вона відкриватиметься, як звичайний застосунок, і працюватиме без інтернету.',
    installCarries: 'Ваш прогрес перейде разом із грою.',
    installApart: 'Гра на головному екрані й гра в браузері зберігають прогрес окремо. Тому надалі відкривайте лише ту, що на головному екрані.',
    installButton: 'Додати на головний екран',
    learnedBefore: 'Уже вчилися в Safari? Відкрийте гру там, зайдіть у «Налаштування» й натисніть «Додати на головний екран»: прогрес перейде разом із нею. Або відновіть його тут, нижче.',
    installIos: ['Натисніть «Поділитися» (квадрат зі стрілкою вгору). Якщо кнопки не видно, спершу натисніть «•••» або значок меню біля адреси.', 'Натисніть «Більше» або прокрутіть список і виберіть «На екран “Початок”».', 'Натисніть «Додати» й відкрийте гру з головного екрана.'],
    installAndroid: ['Відкрийте меню браузера (три крапки).', 'Виберіть «Додати на головний екран» або «Установити».', 'Відкрийте гру з головного екрана.'],
    installFrom: 'Відкрили посилання в Telegram чи іншому застосунку? Спершу відкрийте цю сторінку у своєму браузері.',
    installNow: 'Установити', installed: 'Готово. Тепер відкрийте гру з головного екрана.', installSkip: 'Продовжити в браузері',
    introOpen: 'Як влаштована гра', introNext: 'Далі', introDone: 'Зрозуміло', introSkip: 'Пропустити',
    intro: [
      { title: 'Як влаштована гра', lead: 'Попереду 25 блоків: від найпростішого до вільної розмови. У кожному чотири кроки.', points: [
        ['Слова.', '20 слів, найпотрібніших для теми.'],
        ['Граматика.', 'Коротке пояснення й вправи.'],
        ['Фрази.', 'Те, що справді кажуть люди: звороти, приказки, сленг.'],
        ['Розмова.', 'Ви відповідаєте співрозмовнику. Впоралися – відкривається наступний блок.'],
      ] },
      { title: 'Як учитися, щоб запам’яталося', lead: 'Вистачить 10–15 хвилин на день.', points: [
        ['Щодня потроху.', 'Це дає більше, ніж дві години раз на тиждень.'],
        ['Спершу повторення.', 'Гра повертає слова саме тоді, коли ви от-от їх забудете.'],
        ['Кажіть уголос.', 'Навіть наодинці: так легше заговорити з людьми.'],
        ['Не бійтеся помилок.', 'Гра пояснить, що не так, і запитає ще раз наприкінці.'],
      ] },
      { title: 'Що варто знати', lead: 'Кілька зручностей.', points: [
        ['Слухайте.', 'Натисніть на текст зі значком гучномовця, і його прочитають уголос.'],
        ['Пропускайте знайоме.', 'Знаєте слово – так і скажіть. Знаєте тему – переходьте одразу до розмови.'],
        ['Зупиняйтеся будь-коли.', 'Блок продовжиться з того самого місця.'],
        ['Тренуйтеся окремо.', 'На головній є телефонні дзвінки з поганим зв’язком і тренажер дієслів.'],
        ['Підлаштуйте під себе.', 'У налаштуваннях є кількість нових слів на день, клавіатура й нагадування.'],
      ] },
    ],
  },
  pt: {
    speak: 'Qual é a sua língua materna?', learn: 'Que língua quer aprender?', back: 'Mudar a língua a aprender',
    restore: 'Restaurar cópia de segurança', notBackup: 'Não é uma cópia do progresso, ou é de uma versão mais recente.', donate: 'Doar a sua voz',
    names: { uk: 'Ucraniano', pt: 'Português', en: 'Inglês' },
    drive: 'Restaurar do Google Drive', driveText: 'Se já guardou o progresso no Google Drive, entre com a mesma conta. O jogo só vê os seus próprios ficheiros.',
    driveOpen: 'Entrar no Google', driveBusy: 'À procura do seu progresso…',
    driveProblem: { none: 'Não há progresso guardado nesta conta.', popup: 'O navegador bloqueou a janela do Google. Autorize as janelas pop-up e tente outra vez.', newer: 'Este progresso é de uma versão mais recente do jogo. Atualize a página e tente outra vez.', failed: 'Não foi possível obter o progresso. Verifique a ligação à Internet e tente outra vez.' },
    privacy: 'Privacidade', goBack: 'Voltar',
    install: 'Ponha o jogo no ecrã principal', installWhy: 'Assim abre como qualquer aplicação e funciona sem Internet.',
    installCarries: 'O seu progresso vai juntamente com o jogo.',
    installApart: 'O jogo no ecrã principal e o do navegador guardam o progresso em separado. A partir de agora, abra só o do ecrã principal.',
    installButton: 'Pôr no ecrã principal',
    learnedBefore: 'Já aprendeu no Safari? Abra lá o jogo, vá às «Definições» e toque em «Pôr no ecrã principal»: o progresso vai com ele. Ou restaure-o aqui em baixo.',
    installIos: ['Toque em «Partilhar» (o quadrado com uma seta para cima). Se não o vir, toque primeiro em «•••» ou no ícone do menu junto ao endereço.', 'Toque em «Ver mais» ou desça na lista e escolha «Adicionar ao ecrã principal».', 'Toque em «Adicionar» e abra o jogo a partir do ecrã principal.'],
    installAndroid: ['Abra o menu do navegador (os três pontos).', 'Escolha «Adicionar ao ecrã principal» ou «Instalar».', 'Abra o jogo a partir do ecrã principal.'],
    installFrom: 'Abriu a ligação no WhatsApp ou noutra aplicação? Abra primeiro esta página no seu navegador.',
    installNow: 'Instalar', installed: 'Já está. Agora abra o jogo a partir do ecrã principal.', installSkip: 'Continuar no navegador',
    introOpen: 'Como funciona o jogo', introNext: 'Seguinte', introDone: 'Entendido', introSkip: 'Saltar',
    intro: [
      { title: 'Como funciona o jogo', lead: 'Tem pela frente 25 blocos, do mais simples até à conversa à vontade. Cada um tem quatro passos.', points: [
        ['Palavras.', 'As 20 mais úteis para o tema.'],
        ['Gramática.', 'Uma explicação curta e exercícios.'],
        ['Frases.', 'O que as pessoas dizem mesmo: expressões, provérbios e calão.'],
        ['Conversa.', 'Responde a outra pessoa. Se correr bem, abre-se o bloco seguinte.'],
      ] },
      { title: 'Como aprender para não esquecer', lead: 'Bastam 10 a 15 minutos por dia.', points: [
        ['Um pouco todos os dias.', 'Rende mais do que duas horas uma vez por semana.'],
        ['Primeiro as revisões.', 'O jogo traz de volta as palavras quando está quase a esquecê-las.'],
        ['Diga em voz alta.', 'Mesmo a sós: depois custa menos falar com as pessoas.'],
        ['Não tenha medo de errar.', 'O jogo explica o erro e volta a perguntar no fim.'],
      ] },
      { title: 'Vale a pena saber', lead: 'Algumas ajudas.', points: [
        ['Ouça.', 'Toque num texto com o símbolo do altifalante para o ouvir.'],
        ['Salte o que já sabe.', 'Se conhece a palavra, diga-o. Se conhece o tema, vá logo à conversa.'],
        ['Pare quando quiser.', 'O bloco continua no mesmo sítio.'],
        ['Treine à parte.', 'No início há chamadas telefónicas com má ligação e um treino de verbos.'],
        ['Ajuste a seu gosto.', 'Nas definições estão as palavras novas por dia, o teclado e o lembrete.'],
      ] },
    ],
  },
  en: {
    speak: 'What’s your native language?', learn: 'What language do you want to learn?', back: 'Change the language to learn',
    restore: 'Restore from backup', notBackup: 'This isn’t a copy of your progress, or it’s from a newer version.', donate: 'Donate a Portuguese or Ukrainian voice',
    names: { uk: 'Ukrainian', pt: 'Portuguese', en: 'English' },
    drive: 'Restore from Google Drive', driveText: 'If you’ve saved your progress in Google Drive before, sign in with the same account. The game sees only its own files.',
    driveOpen: 'Sign in to Google', driveBusy: 'Looking for your progress…',
    driveProblem: { none: 'There’s no saved progress in this account.', popup: 'The browser blocked the Google window. Allow pop-ups and try again.', newer: 'This progress is from a newer version of the game. Refresh the page and try again.', failed: 'Couldn’t get your progress. Check your connection and try again.' },
    privacy: 'Privacy', goBack: 'Back',
    install: 'Add the game to your home screen', installWhy: 'It’ll open like any other app and work without the internet.',
    installCarries: 'Your progress will come along with the game.',
    installApart: 'The game on your home screen and the one in the browser save progress separately, so from now on open only the one on your home screen.',
    installButton: 'Add to home screen',
    learnedBefore: 'Already been learning in Safari? Open the game there, go to Settings and tap “Add to home screen”: your progress will come with it. Or restore it below.',
    installIos: ['Tap Share (the square with an arrow pointing up). If you can’t see it, tap ••• or the menu icon next to the address first.', 'Tap “View More” or scroll down, then choose “Add to Home Screen”.', 'Tap “Add”, then open the game from your home screen.'],
    installAndroid: ['Open the browser menu (three dots).', 'Choose “Add to Home screen” or “Install”.', 'Open the game from your home screen.'],
    installFrom: 'Opened the link inside another app, such as Telegram? Open this page in your browser first.',
    installNow: 'Install', installed: 'Done. Now open the game from your home screen.', installSkip: 'Continue in the browser',
    introOpen: 'How the game works', introNext: 'Next', introDone: 'Got it', introSkip: 'Skip',
    intro: [
      { title: 'How the game works', lead: 'There are 25 blocks ahead, from the very basics to relaxed conversation. Each has four steps.', points: [
        ['Words.', 'The 20 most useful ones for the topic.'],
        ['Grammar.', 'A short explanation and some practice.'],
        ['Phrases.', 'What people really say: expressions, sayings and slang.'],
        ['Conversation.', 'You reply to someone. Do well, and the next block opens.'],
      ] },
      { title: 'How to make it stick', lead: '10–15 minutes a day is enough.', points: [
        ['A little every day.', 'It does more than two hours once a week.'],
        ['Reviews first.', 'The game brings words back just as you’re about to forget them.'],
        ['Say it aloud.', 'Even on your own: talking to people will come more easily.'],
        ['Don’t fear mistakes.', 'The game explains what went wrong and asks again at the end.'],
      ] },
      { title: 'Good to know', lead: 'A few things that help.', points: [
        ['Listen.', 'Tap any text with a speaker icon to hear it.'],
        ['Skip what you know.', 'If you know a word, say so. If you know the topic, go straight to the conversation.'],
        ['Stop any time.', 'The block picks up exactly where you left it.'],
        ['Practise separately.', 'The start page has phone calls on a bad line and a verb trainer.'],
        ['Make it yours.', 'The settings have new words per day, the keyboard and a reminder.'],
      ] },
    ],
  },
}
