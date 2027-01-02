export type LocaleId = 'ru' | 'en' | 'uk' | 'zh';

export const LOCALE_LIST: { id: LocaleId; nativeName: string; shortCode: string }[] = [
  { id: 'ru', nativeName: 'Русский', shortCode: 'RU' },
  { id: 'en', nativeName: 'English', shortCode: 'EN' },
  { id: 'uk', nativeName: 'Українська', shortCode: 'UK' },
  { id: 'zh', nativeName: '中文', shortCode: '中文' },
];

export interface ArchCardTranslation {
  title: string;
  subtitle: string;
  backText: string;
}

export interface SiteTranslation {
  meta: {
    htmlLang: 'ru' | 'en' | 'uk' | 'zh-Hans';
    title: string;
    description: string;
  };
  nav: {
    ariaNav: string;
    brandAria: string;
    features: string;
    smartClose: string;
    security: string;
    faq: string;
    github: string;
    download: string;
    downloadAria: string;
    language: string;
    languageAria: string;
    languageMenuAria: string;
  };
  hero: {
    titleLine1: string;
    titleLine2: string;
    lead: string;
    downloadCta: string;
    exploreCta: string;
    githubCta: string;
    stageAria: string;
    menuFile: string;
    menuEdit: string;
    menuWindow: string;
    statusMinimized: string;
    statusAutoplay: string;
    statusPaused: string;
    pauseAria: string;
    playAria: string;
    replayAria: string;
    dockFlowAria: string;
    notesName: string;
    windowMinimized: string;
    windowOpen: string;
  };
  design: {
    headingBefore1: string;
    headingStrong1: string;
    headingMid: string;
    headingStrong2: string;
    headingAfter2: string;
    nativeTitle: string;
    nativeWinAria: string;
    nativeToggles: readonly [string, string, string];
    hapticAria: string;
    hapticStrong: string;
    hapticAfter: string;
    hapticIdle: string;
    hapticTriggered: string;
    modePrefix: string;
    modeGenie: string;
    modeInstant: string;
    genieCaptionStrong: string;
    genieCaptionAfter: string;
    modeGroupAria: string;
    toggleMinimizeAria: string;
  };
  smartClose: {
    headingBefore1: string;
    headingStrong1: string;
    headingBefore2: string;
    headingStrong2: string;
    regularTag: string;
    backgroundTag: string;
    closeWinAria: string;
    closeWinTitle: string;
    safariWinTitle: string;
    reopenBtn: string;
    statusOpen: string;
    statusBackground: string;
    statusQuit: string;
    excTitle: string;
    excDesc: string;
    excBadgeOn: string;
    excBadgeOff: string;
    excToggleAria: string;
    apps: {
      telegram: { name: string; subtitle: string };
      discord: { name: string; subtitle: string };
      spotify: { name: string; subtitle: string };
      music: { name: string; subtitle: string };
    };
  };
  architecture: {
    headingS1: string;
    headingMid1: string;
    headingS2: string;
    headingLine2: string;
    headingS3: string;
    headingAfter3: string;
    prevAria: string;
    nextAria: string;
    moreBtn: string;
    closeBtn: string;
    moreAria: string;
    closeAria: string;
    copyBtn: string;
    copiedBtn: string;
    copyAria: string;
    cards: Record<
      'zero-cpu' | 'security' | 'local-only' | 'signed-ota' | 'session-safe' | 'native-swift' | 'open-source',
      ArchCardTranslation
    >;
  };
  controls: {
    headingBefore: string;
    headingStrong: string;
    headingLine2: string;
    midclickTitle: string;
    midclickDesc: string;
    midclickInitialToast: string;
    midclickSelectedPrefix: string;
    notesName: string;
    actions: Record<'newWindow' | 'quitApp' | 'hideApp', { title: string; desc: string }>;
    langsTitle: string;
    langsDesc: string;
    langTabsAria: string;
    otaTitle: string;
    otaSubtitle: string;
    popoverTitle: string;
    popoverDesc: string;
    popover: {
      tabs: readonly [string, string, string];
      row1: string;
      row2: string;
      row3: string;
      exclStatus: string;
      sysAxLabel: string;
      sysAxState: string;
      sysLangLabel: string;
      sysUpdLabel: string;
    };
  };
  faq: {
    titleLine1: string;
    titleStrong: string;
    installSteps: readonly { num: string; title: string; text: string }[];
    downloadDmg: string;
    github: string;
    items: readonly { q: string; a: string }[];
  };
  footer: {
    downloadCta: string;
    reportBug: string;
  };
}

export const TRANSLATIONS: Record<LocaleId, SiteTranslation> = {
  ru: {
    meta: {
      htmlLang: 'ru',
      title: 'DockFlow — Умный Dock и управление окнами для macOS',
      description:
        'Нативная macOS-утилита: сворачивание окон кликом по Dock с эффектом Джинна, умное завершение приложений при закрытии последнего окна и защита фоновых программ.',
    },
    nav: {
      ariaNav: 'Навигация по секциям',
      brandAria: 'DockFlow — наверх',
      features: 'Возможности',
      smartClose: 'Закрытие',
      security: 'Безопасность',
      faq: 'FAQ',
      github: 'GitHub',
      download: 'Скачать',
      downloadAria: 'Скачать DockFlow',
      language: 'RU',
      languageAria: 'Выбрать язык интерфейса',
      languageMenuAria: 'Доступные языки',
    },
    hero: {
      titleLine1: 'Логичный Dock',
      titleLine2: 'для каждого окна.',
      lead: 'Сворачивайте окна повторным кликом с эффектом Джинна, закрывайте приложения целиком по крестику и оставляйте нужные программы работать в фоне.',
      downloadCta: 'Скачать для macOS',
      exploreCta: 'Смотреть возможности',
      githubCta: 'GitHub',
      stageAria: 'Интерактивная демонстрация эффекта Джинна',
      menuFile: 'Файл',
      menuEdit: 'Правка',
      menuWindow: 'Окно',
      statusMinimized: 'Свёрнуто',
      statusAutoplay: 'Автопоказ',
      statusPaused: 'Пауза',
      pauseAria: 'Пауза демонстрации',
      playAria: 'Воспроизвести демонстрацию',
      replayAria: 'Повторить анимацию',
      dockFlowAria: 'DockFlow — свернуть или развернуть',
      notesName: 'Заметки',
      windowMinimized: 'свёрнуто в Dock',
      windowOpen: 'открыто',
    },
    design: {
      headingBefore1: 'Логика ',
      headingStrong1: 'сворачивания',
      headingMid: ' и',
      headingStrong2: 'порядок',
      headingAfter2: ' на рабочем столе.',
      nativeTitle: 'Нативная строка меню',
      nativeWinAria: 'Настройки DockFlow',
      nativeToggles: ['Эффект Джинна', 'Закрывать (⌘Q)', 'Force Touch'],
      hapticAria: 'Проверить тактильный отклик Force Touch',
      hapticStrong: 'Тактильный отклик',
      hapticAfter: ' на каждое действие в Dock',
      hapticIdle: 'Force Touch · нажмите для проверки',
      hapticTriggered: 'Force Touch · отклик #{n}',
      modePrefix: 'Эффект',
      modeGenie: 'Джинн',
      modeInstant: 'Мгновенно',
      genieCaptionStrong: 'Повторный клик по иконке',
      genieCaptionAfter: ' плавно сворачивает и разворачивает окно.',
      modeGroupAria: 'Режим анимации сворачивания',
      toggleMinimizeAria: 'Переключить сворачивание окна',
    },
    smartClose: {
      headingBefore1: 'Умное ',
      headingStrong1: 'закрытие окон',
      headingBefore2: 'с контролем ',
      headingStrong2: 'приложений.',
      regularTag: 'обычное',
      backgroundTag: 'в фоне',
      closeWinAria: 'Закрыть последнее окно',
      closeWinTitle: 'Нажмите, чтобы закрыть окно',
      safariWinTitle: 'Safari — 8 вкладок',
      reopenBtn: 'Повторить демо',
      statusOpen: '{app} открыт — нажмите «×»',
      statusBackground: 'Окно закрыто · процесс остался в фоне',
      statusQuit: 'Приложение завершено (⌘Q)',
      excTitle: 'Список исключений',
      excDesc: 'Мессенджеры и плееры продолжают работать в фоне, даже когда все окна закрыты.',
      excBadgeOn: 'В фоне',
      excBadgeOff: 'Завершать',
      excToggleAria: 'Оставлять {app} в фоне',
      apps: {
        telegram: { name: 'Telegram', subtitle: 'Уведомления и звонки' },
        discord: { name: 'Discord', subtitle: 'Голосовые каналы' },
        spotify: { name: 'Spotify', subtitle: 'Фоновая музыка' },
        music: { name: 'Музыка', subtitle: 'Системный медиаплеер' },
      },
    },
    architecture: {
      headingS1: 'Приватность',
      headingMid1: ' и ',
      headingS2: 'контроль.',
      headingLine2: 'Локально на вашем Mac,',
      headingS3: '0% нагрузки',
      headingAfter3: ' в простое.',
      prevAria: 'Предыдущая карточка',
      nextAria: 'Следующая карточка',
      moreBtn: 'Подробнее',
      closeBtn: 'Закрыть',
      moreAria: 'Подробнее: {title}',
      closeAria: 'Закрыть описание',
      copyBtn: 'Копировать',
      copiedBtn: 'Скопировано',
      copyAria: 'Копировать SHA-256',
      cards: {
        'zero-cpu': {
          title: '0% в простое.',
          subtitle: 'Никаких таймеров и фоновых опросов.',
          backText:
            'DockFlow работает исключительно на событиях macOS (CGEventTap и AXObserver). Пока вы не кликаете по Dock или крестику окна, процесс спит и не тратит батарею MacBook.',
        },
        security: {
          title: 'Безопасность.',
          subtitle: 'Универсальный доступ — только для окон и Dock.',
          backText:
            'DockFlow не записывает экран, не читает нажатия клавиш и не передаёт данные в сеть. Доступ всегда можно отозвать в Системных настройках macOS.',
        },
        'local-only': {
          title: 'Полностью локально.',
          subtitle: 'Без телеметрии и внешних серверов.',
          backText:
            'Никакие данные об открытых окнах, запущенных приложениях или кликах не покидают ваш Mac. Сеть используется только при проверке обновлений на GitHub Releases.',
        },
        'signed-ota': {
          title: 'Подписанные обновления.',
          subtitle: 'Проверка SHA-256 и Hardened Runtime.',
          backText:
            'Каждое обновление сверяет контрольную сумму DMG, закреплённый сертификат DockFlow Release 2026 и флаги безопасности macOS до замены приложения.',
        },
        'session-safe': {
          title: 'Корректное завершение.',
          subtitle: 'Завершение браузера вместо закрытия окна.',
          backText:
            'При закрытии последнего окна поддерживаемого браузера DockFlow может корректно завершить его. Какие вкладки откроются снова, зависит от настроек запуска браузера.',
        },
        'native-swift': {
          title: 'Нативный Swift.',
          subtitle: 'Universal для Apple Silicon и Intel.',
          backText:
            'Собрано без Electron и тяжёлых веб-движков. Мгновенный запуск, нативная строка меню macOS 14+, светлая и тёмная темы и минимальный вес дистрибутива.',
        },
        'open-source': {
          title: 'Открытый код.',
          subtitle: 'MIT License на GitHub.',
          backText:
            'Весь исходный код открыт для проверки. Вы можете изучить реализацию, собрать приложение самостоятельно или предложить улучшение через Pull Request.',
        },
      },
    },
    controls: {
      headingBefore: 'Настройте ',
      headingStrong: 'каждый клик',
      headingLine2: 'под себя.',
      midclickTitle: 'Клик колёсиком по иконке в Dock',
      midclickDesc: 'Выберите действие справа и нажмите на приложение ниже.',
      midclickInitialToast: 'Нажмите на любую иконку, чтобы проверить действие',
      midclickSelectedPrefix: 'Выбрано',
      notesName: 'Заметки',
      actions: {
        newWindow: {
          title: 'Новое окно',
          desc: 'Мгновенно открывает новое окно приложения прямо с Dock.',
        },
        quitApp: {
          title: 'Завершить приложение',
          desc: 'Полностью закрывает программу вместе со всеми её окнами.',
        },
        hideApp: {
          title: 'Скрыть окна',
          desc: 'Аккуратно убирает приложение с экрана, не завершая его.',
        },
      },
      langsTitle: '4 языка и обновления в приложении',
      langsDesc:
        'Интерфейс автоматически подстраивается под систему. Переключите язык — обновится и сайт, и панель справа.',
      langTabsAria: 'Язык интерфейса',
      otaTitle: 'Автопроверка релизов GitHub',
      otaSubtitle: 'Установлена актуальная версия v{version} · с проверкой подписи',
      popoverTitle: 'Панель в строке меню',
      popoverDesc: 'Все правила всегда под рукой — переключение без перезапуска приложения.',
      popover: {
        tabs: ['Правила', 'Искл.', 'Система'],
        row1: 'Эффект Джинна в Доке',
        row2: 'Закрывать по крестику (⌘Q)',
        row3: 'Тактильный отклик (Haptic)',
        exclStatus: 'В фоне',
        sysAxLabel: 'Универсальный доступ',
        sysAxState: 'Активен',
        sysLangLabel: 'Язык интерфейса',
        sysUpdLabel: 'Обновления',
      },
    },
    faq: {
      titleLine1: 'Ответы на',
      titleStrong: 'частые вопросы.',
      installSteps: [
        { num: '01', title: 'Скачайте DMG', text: 'Актуальный Universal-образ (arm64 + x86_64).' },
        { num: '02', title: 'Перенесите в Программы', text: 'Перетащите иконку DockFlow в папку Applications.' },
        { num: '03', title: 'Разрешите доступ', text: 'Включите DockFlow в разделе «Универсальный доступ».' },
      ],
      downloadDmg: 'Скачать DMG',
      github: 'GitHub',
      items: [
        {
          q: 'Что такое DockFlow?',
          a: 'DockFlow — лёгкая нативная macOS-утилита на Swift, которая возвращает привычную логику работы с Dock: сворачивание окна повторным кликом с эффектом Джинна, умное завершение приложений по крестику и защиту выбранных фоновых программ.',
        },
        {
          q: 'DockFlow бесплатный?',
          a: 'Да. DockFlow полностью бесплатен и распространяется с открытым исходным кодом под лицензией MIT. Все релизы публикуются на GitHub Releases.',
        },
        {
          q: 'Какие версии macOS и процессоры поддерживаются?',
          a: 'Требуется macOS 14.0 Sonoma или новее. В одном Universal-пакете сразу собраны версии для Apple Silicon (M1/M2/M3/M4) и Intel Mac.',
        },
        {
          q: 'Зачем нужен Универсальный доступ (Accessibility)?',
          a: 'Это системное разрешение macOS, без которого ни одна утилита не может считывать позицию иконок Dock, сворачивать окна и отслеживать клик по кнопке закрытия. Доступ используется строго локально и только для управления окнами.',
        },
        {
          q: 'Как восстанавливаются вкладки браузера?',
          a: 'При включённой функции завершения по крестику DockFlow может корректно завершить поддерживаемый браузер при закрытии последнего окна. Восстановление вкладок зависит от настроек запуска браузера; DockFlow не сохраняет вкладки самостоятельно.',
        },
        {
          q: 'Как оставить Telegram, Discord или Spotify в фоне?',
          a: 'Откройте панель DockFlow в строке меню, перейдите во вкладку «Исключения» и добавьте нужное приложение в список. При закрытии окна оно продолжит работать в фоне и принимать уведомления.',
        },
        {
          q: 'Как работают обновления?',
          a: 'Встроенный механизм проверяет новые релизы на GitHub, скачивает образ и автоматически проверяет контрольную сумму SHA-256 и подпись разработчика перед установкой.',
        },
        {
          q: 'Сколько ресурсов тратит приложение?',
          a: 'DockFlow построен на событийной модели (без фонового опроса процессора). В простое нагрузка на CPU составляет 0.0%, а приложение не нагружает аккумулятор MacBook.',
        },
      ],
    },
    footer: {
      downloadCta: 'Скачать для macOS',
      reportBug: 'Сообщить о баге',
    },
  },

  en: {
    meta: {
      htmlLang: 'en',
      title: 'DockFlow — Smart Dock & Window Control for macOS',
      description:
        'A lightweight native macOS utility: click active Dock icons to minimize with the Genie effect, quit apps cleanly on last window close, and keep chosen apps running in the background.',
    },
    nav: {
      ariaNav: 'Section navigation',
      brandAria: 'DockFlow — back to top',
      features: 'Features',
      smartClose: 'Smart Close',
      security: 'Security',
      faq: 'FAQ',
      github: 'GitHub',
      download: 'Download',
      downloadAria: 'Download DockFlow',
      language: 'EN',
      languageAria: 'Change language',
      languageMenuAria: 'Available languages',
    },
    hero: {
      titleLine1: 'A logical Dock',
      titleLine2: 'for every window.',
      lead: 'Minimize windows by clicking an active Dock icon with the Genie effect, quit apps cleanly on the last close button click, and keep essential apps alive in the background.',
      downloadCta: 'Download for macOS',
      exploreCta: 'Explore features',
      githubCta: 'GitHub',
      stageAria: 'Interactive Genie effect demonstration',
      menuFile: 'File',
      menuEdit: 'Edit',
      menuWindow: 'Window',
      statusMinimized: 'Minimized',
      statusAutoplay: 'Autoplay',
      statusPaused: 'Paused',
      pauseAria: 'Pause demonstration',
      playAria: 'Play demonstration',
      replayAria: 'Replay animation',
      dockFlowAria: 'DockFlow — minimize or restore',
      notesName: 'Notes',
      windowMinimized: 'minimized to Dock',
      windowOpen: 'open',
    },
    design: {
      headingBefore1: 'Effortless ',
      headingStrong1: 'minimizing',
      headingMid: ' and',
      headingStrong2: 'desktop calm',
      headingAfter2: ' by design.',
      nativeTitle: 'Native menu bar',
      nativeWinAria: 'DockFlow preferences',
      nativeToggles: ['Genie Effect', 'Quit on Close (⌘Q)', 'Force Touch'],
      hapticAria: 'Test Force Touch haptic feedback',
      hapticStrong: 'Tactile feedback',
      hapticAfter: ' on every Dock action',
      hapticIdle: 'Force Touch · click to test',
      hapticTriggered: 'Force Touch · pulse #{n}',
      modePrefix: 'Effect',
      modeGenie: 'Genie',
      modeInstant: 'Instant',
      genieCaptionStrong: 'Clicking an active icon',
      genieCaptionAfter: ' smoothly minimizes and restores its window.',
      modeGroupAria: 'Minimize animation mode',
      toggleMinimizeAria: 'Toggle window minimize',
    },
    smartClose: {
      headingBefore1: 'Smart ',
      headingStrong1: 'window close',
      headingBefore2: 'with a clean ',
      headingStrong2: 'app quit.',
      regularTag: 'regular',
      backgroundTag: 'background',
      closeWinAria: 'Close last window',
      closeWinTitle: 'Click to close window',
      safariWinTitle: 'Safari — 8 tabs',
      reopenBtn: 'Reset demo',
      statusOpen: '{app} is open — click “×”',
      statusBackground: 'Window closed · app stays in background',
      statusQuit: 'App quit cleanly (⌘Q)',
      excTitle: 'Exceptions list',
      excDesc: 'Messengers and music players keep running in the background even after every window is closed.',
      excBadgeOn: 'Background',
      excBadgeOff: 'Quit',
      excToggleAria: 'Keep {app} in background',
      apps: {
        telegram: { name: 'Telegram', subtitle: 'Notifications & calls' },
        discord: { name: 'Discord', subtitle: 'Voice channels' },
        spotify: { name: 'Spotify', subtitle: 'Background music' },
        music: { name: 'Music', subtitle: 'System media player' },
      },
    },
    architecture: {
      headingS1: 'Privacy',
      headingMid1: ' and ',
      headingS2: 'control.',
      headingLine2: 'Locally on your Mac,',
      headingS3: '0% CPU load',
      headingAfter3: ' when idle.',
      prevAria: 'Previous card',
      nextAria: 'Next card',
      moreBtn: 'Details',
      closeBtn: 'Close',
      moreAria: 'Details: {title}',
      closeAria: 'Close details',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      copyAria: 'Copy SHA-256',
      cards: {
        'zero-cpu': {
          title: '0% at idle.',
          subtitle: 'No timers or background polling.',
          backText:
            'DockFlow runs purely on macOS event hooks (CGEventTap and AXObserver). When you are not clicking the Dock or a window close button, it sleeps with zero battery drain.',
        },
        security: {
          title: 'Security.',
          subtitle: 'Accessibility strictly for windows & Dock.',
          backText:
            'DockFlow never records your screen, reads keystrokes, or sends usage data over the network. Access can be revoked anytime in macOS System Settings.',
        },
        'local-only': {
          title: 'Fully local.',
          subtitle: 'No telemetry or external servers.',
          backText:
            'Nothing about your open windows, apps, or clicks ever leaves your Mac. Network access is only used when checking GitHub Releases for updates.',
        },
        'signed-ota': {
          title: 'Signed updates.',
          subtitle: 'SHA-256 & Hardened Runtime verified.',
          backText:
            'Every update verifies the DMG checksum, pinned DockFlow Release 2026 certificate, and macOS security flags before replacing the app bundle.',
        },
        'session-safe': {
          title: 'Graceful browser quit.',
          subtitle: 'Quits the browser instead of its window.',
          backText:
            'When you close the last window of a supported browser, DockFlow can request a normal quit. The browser’s startup settings determine which tabs reopen.',
        },
        'native-swift': {
          title: 'Native Swift.',
          subtitle: 'Universal for Apple Silicon & Intel.',
          backText:
            'Built without Electron or heavy web engines. Instant launch, native macOS 14+ menu bar popover, light and dark modes, and a tiny download size.',
        },
        'open-source': {
          title: 'Open source.',
          subtitle: 'MIT License on GitHub.',
          backText:
            'Every line of source code is open for audit. Inspect how DockFlow works, build it yourself, or contribute improvements via Pull Request.',
        },
      },
    },
    controls: {
      headingBefore: 'Tune ',
      headingStrong: 'every click',
      headingLine2: 'to fit your workflow.',
      midclickTitle: 'Middle-click on any Dock icon',
      midclickDesc: 'Pick an action on the right, then click an app below.',
      midclickInitialToast: 'Click any icon to preview the action',
      midclickSelectedPrefix: 'Selected',
      notesName: 'Notes',
      actions: {
        newWindow: {
          title: 'New window',
          desc: 'Opens a fresh window for the app straight from the Dock.',
        },
        quitApp: {
          title: 'Quit application',
          desc: 'Fully terminates the app along with all of its windows.',
        },
        hideApp: {
          title: 'Hide windows',
          desc: 'Cleanly hides the app from view without quitting it.',
        },
      },
      langsTitle: '4 languages & built-in updates',
      langsDesc:
        'DockFlow adapts to your system locale automatically. Switch a language below to update both the site and the menu-bar preview.',
      langTabsAria: 'Interface language',
      otaTitle: 'GitHub Releases auto-check',
      otaSubtitle: 'Latest version v{version} · signature verified',
      popoverTitle: 'Menu bar popover',
      popoverDesc: 'Every rule is one click away — toggle instantly without restarting.',
      popover: {
        tabs: ['Rules', 'Excl.', 'System'],
        row1: 'Genie Effect on Dock Click',
        row2: 'Quit on Last Window Close',
        row3: 'Force Touch Haptic Feedback',
        exclStatus: 'Background',
        sysAxLabel: 'Accessibility',
        sysAxState: 'Active',
        sysLangLabel: 'Language',
        sysUpdLabel: 'Updates',
      },
    },
    faq: {
      titleLine1: 'Frequently',
      titleStrong: 'asked questions.',
      installSteps: [
        { num: '01', title: 'Download the DMG', text: 'Latest Universal build (arm64 + x86_64).' },
        { num: '02', title: 'Move to Applications', text: 'Drag the DockFlow icon into Applications.' },
        { num: '03', title: 'Grant Accessibility', text: 'Enable DockFlow in macOS Accessibility settings.' },
      ],
      downloadDmg: 'Download DMG',
      github: 'GitHub',
      items: [
        {
          q: 'What is DockFlow?',
          a: 'DockFlow is a lightweight native Swift utility for macOS that brings logical Dock behavior: minimizing windows on repeated icon clicks with the Genie effect, quitting apps cleanly on last window close, and protecting chosen background apps.',
        },
        {
          q: 'Is DockFlow free?',
          a: 'Yes. DockFlow is completely free and open source under the MIT License. All releases are published on GitHub Releases.',
        },
        {
          q: 'Which macOS versions and Macs are supported?',
          a: 'macOS 14.0 Sonoma or newer is required. A single Universal binary supports both Apple Silicon (M1/M2/M3/M4) and Intel Macs.',
        },
        {
          q: 'Why does it need Accessibility permission?',
          a: 'macOS requires Accessibility permission for any utility to read Dock icon positions, minimize windows, and detect close-button clicks. Access is used strictly locally for window control.',
        },
        {
          q: 'How are browser tabs restored?',
          a: 'With Quit on Close enabled, DockFlow can request a normal quit when you close the last window of a supported browser. The browser’s startup settings determine which tabs reopen; DockFlow does not save tabs itself.',
        },
        {
          q: 'How do I keep Telegram, Discord, or Spotify running?',
          a: 'Open the DockFlow menu bar popover, switch to the Exceptions tab, and toggle the app on. Closing its window will keep it running in the background for calls and notifications.',
        },
        {
          q: 'How do updates work?',
          a: 'The built-in updater checks GitHub Releases, downloads the disk image, and automatically verifies its SHA-256 checksum and developer signature before installing.',
        },
        {
          q: 'How much CPU and battery does it use?',
          a: 'DockFlow is entirely event-driven with zero polling loops. CPU usage at idle is 0.0%, so it has no noticeable impact on MacBook battery life.',
        },
      ],
    },
    footer: {
      downloadCta: 'Download for macOS',
      reportBug: 'Report an issue',
    },
  },

  uk: {
    meta: {
      htmlLang: 'uk',
      title: 'DockFlow — Розумний Dock і керування вікнами для macOS',
      description:
        'Нативна macOS-утиліта: згортання вікон кліком по Dock з ефектом Джина, розумне завершення застосунків при закритті останнього вікна й захист фонових програм.',
    },
    nav: {
      ariaNav: 'Навігація по секціях',
      brandAria: 'DockFlow — нагору',
      features: 'Можливості',
      smartClose: 'Закриття',
      security: 'Безпека',
      faq: 'FAQ',
      github: 'GitHub',
      download: 'Завантажити',
      downloadAria: 'Завантажити DockFlow',
      language: 'UK',
      languageAria: 'Оберіть мову інтерфейсу',
      languageMenuAria: 'Доступні мови',
    },
    hero: {
      titleLine1: 'Логічний Dock',
      titleLine2: 'для кожного вікна.',
      lead: 'Згортайте вікна повторним кліком з ефектом Джина, закривайте застосунки повністю по хрестику та залишайте потрібні програми працювати у фоні.',
      downloadCta: 'Завантажити для macOS',
      exploreCta: 'Дивитись можливості',
      githubCta: 'GitHub',
      stageAria: 'Інтерактивна демонстрація ефекту Джина',
      menuFile: 'Файл',
      menuEdit: 'Правка',
      menuWindow: 'Вікно',
      statusMinimized: 'Згорнуто',
      statusAutoplay: 'Автопоказ',
      statusPaused: 'Пауза',
      pauseAria: 'Пауза демонстрації',
      playAria: 'Відтворити демонстрацію',
      replayAria: 'Повторити анімацію',
      dockFlowAria: 'DockFlow — згорнути або розгорнути',
      notesName: 'Нотатки',
      windowMinimized: 'згорнуто в Dock',
      windowOpen: 'відкрито',
    },
    design: {
      headingBefore1: 'Логіка ',
      headingStrong1: 'згортання',
      headingMid: ' та',
      headingStrong2: 'порядок',
      headingAfter2: ' на робочому столі.',
      nativeTitle: 'Нативний рядок меню',
      nativeWinAria: 'Налаштування DockFlow',
      nativeToggles: ['Ефект Джина', 'Закривати (⌘Q)', 'Force Touch'],
      hapticAria: 'Перевірити тактильний відгук Force Touch',
      hapticStrong: 'Тактильний відгук',
      hapticAfter: ' на кожну дію в Dock',
      hapticIdle: 'Force Touch · натисніть для перевірки',
      hapticTriggered: 'Force Touch · відгук #{n}',
      modePrefix: 'Ефект',
      modeGenie: 'Джин',
      modeInstant: 'Миттєво',
      genieCaptionStrong: 'Повторний клік по іконці',
      genieCaptionAfter: ' плавно згортає і розгортає вікно.',
      modeGroupAria: 'Режим анімації згортання',
      toggleMinimizeAria: 'Перемкнути згортання вікна',
    },
    smartClose: {
      headingBefore1: 'Розумне ',
      headingStrong1: 'закриття вікон',
      headingBefore2: 'з контролем ',
      headingStrong2: 'застосунків.',
      regularTag: 'звичайне',
      backgroundTag: 'у фоні',
      closeWinAria: 'Закрити останнє вікно',
      closeWinTitle: 'Натисніть, щоб закрити вікно',
      safariWinTitle: 'Safari — 8 вкладок',
      reopenBtn: 'Повторити демо',
      statusOpen: '{app} відкритий — натисніть «×»',
      statusBackground: 'Вікно закрито · процес залишився у фоні',
      statusQuit: 'Застосунок завершено (⌘Q)',
      excTitle: 'Список винятків',
      excDesc: 'Месенджери та плеєри продовжують працювати у фоні, навіть коли всі вікна закриті.',
      excBadgeOn: 'У фоні',
      excBadgeOff: 'Завершувати',
      excToggleAria: 'Залишати {app} у фоні',
      apps: {
        telegram: { name: 'Telegram', subtitle: 'Сповіщення та дзвінки' },
        discord: { name: 'Discord', subtitle: 'Голосові канали' },
        spotify: { name: 'Spotify', subtitle: 'Фонова музика' },
        music: { name: 'Музика', subtitle: 'Системний медіаплеєр' },
      },
    },
    architecture: {
      headingS1: 'Приватність',
      headingMid1: ' і ',
      headingS2: 'контроль.',
      headingLine2: 'Локально на вашому Mac,',
      headingS3: '0% навантаження',
      headingAfter3: ' у простої.',
      prevAria: 'Попередня картка',
      nextAria: 'Наступна картка',
      moreBtn: 'Детальніше',
      closeBtn: 'Закрити',
      moreAria: 'Детальніше: {title}',
      closeAria: 'Закрити опис',
      copyBtn: 'Копіювати',
      copiedBtn: 'Скопійовано',
      copyAria: 'Копіювати SHA-256',
      cards: {
        'zero-cpu': {
          title: '0% у простої.',
          subtitle: 'Жодних таймерів і фонового опитування.',
          backText:
            'DockFlow працює виключно на подіях macOS (CGEventTap і AXObserver). Поки ви не клікаєте по Dock чи хрестику вікна, процес спить і не витрачає батарею MacBook.',
        },
        security: {
          title: 'Безпека.',
          subtitle: 'Універсальний доступ — лише для вікон і Dock.',
          backText:
            'DockFlow не записує екран, не зчитує натискання клавіш і не передає дані в мережу. Доступ завжди можна відкликати в Системних параметрах macOS.',
        },
        'local-only': {
          title: 'Повністю локально.',
          subtitle: 'Без телеметрії та зовнішніх серверів.',
          backText:
            'Жодні дані про відкриті вікна, запущені застосунки чи кліки не залишають ваш Mac. Мережа використовується лише під час перевірки оновлень на GitHub Releases.',
        },
        'signed-ota': {
          title: 'Підписані оновлення.',
          subtitle: 'Перевірка SHA-256 і Hardened Runtime.',
          backText:
            'Кожне оновлення звіряє контрольну суму DMG, закріплений сертифікат DockFlow Release 2026 і прапорці безпеки macOS до заміни застосунку.',
        },
        'session-safe': {
          title: 'Коректне завершення.',
          subtitle: 'Завершення браузера замість закриття вікна.',
          backText:
            'При закритті останнього вікна підтримуваного браузера DockFlow може коректно завершити його. Які вкладки відкриються знову, залежить від налаштувань запуску браузера.',
        },
        'native-swift': {
          title: 'Нативний Swift.',
          subtitle: 'Universal для Apple Silicon та Intel.',
          backText:
            'Зібрано без Electron і важких веб-рушіїв. Миттєвий запуск, нативний рядок меню macOS 14+, світла й темна теми та мінімальний розмір дистрибутива.',
        },
        'open-source': {
          title: 'Відкритий код.',
          subtitle: 'MIT License на GitHub.',
          backText:
            'Увесь вихідний код відкритий для перевірки. Ви можете дослідити реалізацію, зібрати програму самостійно або запропонувати покращення через Pull Request.',
        },
      },
    },
    controls: {
      headingBefore: 'Налаштуйте ',
      headingStrong: 'кожен клік',
      headingLine2: 'під себе.',
      midclickTitle: 'Клік коліщатком по іконці в Dock',
      midclickDesc: 'Оберіть дію праворуч і натисніть на програму нижче.',
      midclickInitialToast: 'Натисніть на будь-яку іконку, щоб перевірити дію',
      midclickSelectedPrefix: 'Обрано',
      notesName: 'Нотатки',
      actions: {
        newWindow: {
          title: 'Нове вікно',
          desc: 'Миттєво відкриває нове вікно застосунку прямо з Dock.',
        },
        quitApp: {
          title: 'Завершити програму',
          desc: 'Повністю закриває застосунок разом з усіма його вікнами.',
        },
        hideApp: {
          title: 'Сховати вікна',
          desc: 'Акуратно прибирає програму з екрана, не завершуючи її.',
        },
      },
      langsTitle: '4 мови та оновлення в програмі',
      langsDesc:
        'Інтерфейс автоматично підлаштовується під систему. Перемкніть мову — оновиться і сайт, і панель праворуч.',
      langTabsAria: 'Мова інтерфейсу',
      otaTitle: 'Автоперевірка релізів GitHub',
      otaSubtitle: 'Встановлено актуальну версію v{version} · з перевіркою підпису',
      popoverTitle: 'Панель у рядку меню',
      popoverDesc: 'Усі правила завжди під рукою — перемикання без перезапуску програми.',
      popover: {
        tabs: ['Правила', 'Викл.', 'Система'],
        row1: 'Ефект Джина в Доці',
        row2: 'Закривати по хрестику (⌘Q)',
        row3: 'Тактильний відгук (Haptic)',
        exclStatus: 'У фоні',
        sysAxLabel: 'Універсальний доступ',
        sysAxState: 'Активний',
        sysLangLabel: 'Мова інтерфейсу',
        sysUpdLabel: 'Оновлення',
      },
    },
    faq: {
      titleLine1: 'Відповіді на',
      titleStrong: 'часті запитання.',
      installSteps: [
        { num: '01', title: 'Завантажте DMG', text: 'Актуальний Universal-образ (arm64 + x86_64).' },
        { num: '02', title: 'Перенесіть у Програми', text: 'Перетягніть іконку DockFlow у папку Applications.' },
        { num: '03', title: 'Надайте доступ', text: 'Увімкніть DockFlow у розділі «Універсальний доступ».' },
      ],
      downloadDmg: 'Завантажити DMG',
      github: 'GitHub',
      items: [
        {
          q: 'Що таке DockFlow?',
          a: 'DockFlow — легка нативна macOS-утиліта на Swift, яка повертає логічну роботу з Dock: згортання вікна повторним кліком з ефектом Джина, розумне завершення програм по хрестику та захист обраних фонових застосунків.',
        },
        {
          q: 'DockFlow безкоштовний?',
          a: 'Так. DockFlow повністю безкоштовний і поширюється з відкритим вихідним кодом під ліцензією MIT. Усі релізи публікуються на GitHub Releases.',
        },
        {
          q: 'Які версії macOS і процесори підтримуються?',
          a: 'Потрібна macOS 14.0 Sonoma або новіша. В одному Universal-пакеті одразу зібрані версії для Apple Silicon (M1/M2/M3/M4) та Intel Mac.',
        },
        {
          q: 'Навіщо потрібен Універсальний доступ (Accessibility)?',
          a: 'Це системний дозвіл macOS, без якого жодна утиліта не може зчитувати позицію іконок Dock, згортати вікна й відстежувати клік по кнопці закриття. Доступ використовується строго локально лише для керування вікнами.',
        },
        {
          q: 'Як відновлюються вкладки браузера?',
          a: 'Якщо ввімкнено завершення по хрестику, DockFlow може коректно завершити підтримуваний браузер при закритті останнього вікна. Відновлення вкладок залежить від налаштувань запуску браузера; DockFlow не зберігає вкладки самостійно.',
        },
        {
          q: 'Як залишити Telegram, Discord або Spotify у фоні?',
          a: 'Відкрийте панель DockFlow у рядку меню, перейдіть на вкладку «Винятки» і додайте потрібний застосунок до списку. При закритті вікна він продовжить працювати у фоні та отримувати сповіщення.',
        },
        {
          q: 'Як працюють оновлення?',
          a: 'Вбудований механізм перевіряє нові релізи на GitHub, завантажує образ і автоматично перевіряє контрольну суму SHA-256 та підпис розробника перед встановленням.',
        },
        {
          q: 'Скільки ресурсів споживає програма?',
          a: 'DockFlow побудований на подійній моделі (без фонового опитування процесора). У простої навантаження на CPU становить 0.0%, тож застосунок не витрачає заряд MacBook.',
        },
      ],
    },
    footer: {
      downloadCta: 'Завантажити для macOS',
      reportBug: 'Повідомити про помилку',
    },
  },

  zh: {
    meta: {
      htmlLang: 'zh-Hans',
      title: 'DockFlow — 智能 macOS Dock 与窗口管理工具',
      description:
        '轻量原生 macOS 工具：再次点击 Dock 图标即可触发神奇效果最小化窗口，关闭最后一个窗口时可自动退出应用，并支持后台应用白名单。',
    },
    nav: {
      ariaNav: '分区导航',
      brandAria: 'DockFlow — 返回顶部',
      features: '功能',
      smartClose: '智能关闭',
      security: '安全',
      faq: 'FAQ',
      github: 'GitHub',
      download: '下载',
      downloadAria: '下载 DockFlow',
      language: '中文',
      languageAria: '切换语言',
      languageMenuAria: '可用语言',
    },
    hero: {
      titleLine1: '更合直觉的 Dock',
      titleLine2: '掌控每个窗口。',
      lead: '再次点击活跃的 Dock 图标即可触发神奇效果最小化窗口，关闭最后一个窗口时优雅退出应用，同时让常用软件在后台安心运行。',
      downloadCta: '下载 macOS 版',
      exploreCta: '探索功能',
      githubCta: 'GitHub',
      stageAria: '神奇效果交互演示',
      menuFile: '文件',
      menuEdit: '编辑',
      menuWindow: '窗口',
      statusMinimized: '已最小化',
      statusAutoplay: '自动演示',
      statusPaused: '已暂停',
      pauseAria: '暂停演示',
      playAria: '播放演示',
      replayAria: '重播动画',
      dockFlowAria: 'DockFlow — 最小化或恢复窗口',
      notesName: '备忘录',
      windowMinimized: '已最小化至 Dock',
      windowOpen: '已打开',
    },
    design: {
      headingBefore1: '流畅的',
      headingStrong1: '最小化逻辑',
      headingMid: '，让桌面',
      headingStrong2: '井然有序',
      headingAfter2: '。',
      nativeTitle: '原生菜单栏',
      nativeWinAria: 'DockFlow 设置',
      nativeToggles: ['神奇效果', '关闭时退出 (⌘Q)', 'Force Touch 反馈'],
      hapticAria: '测试 Force Touch 触感反馈',
      hapticStrong: '触感反馈',
      hapticAfter: '，伴随每次 Dock 操作',
      hapticIdle: 'Force Touch · 点击测试',
      hapticTriggered: 'Force Touch · 反馈 #{n}',
      modePrefix: '效果',
      modeGenie: '神奇效果',
      modeInstant: '即时',
      genieCaptionStrong: '再次点击图标',
      genieCaptionAfter: '即可顺滑最小化并恢复窗口。',
      modeGroupAria: '最小化动画模式',
      toggleMinimizeAria: '切换窗口最小化状态',
    },
    smartClose: {
      headingBefore1: '智能',
      headingStrong1: '关闭窗口',
      headingBefore2: '灵活控制',
      headingStrong2: '应用退出。',
      regularTag: '普通应用',
      backgroundTag: '后台运行',
      closeWinAria: '关闭最后一个窗口',
      closeWinTitle: '点击关闭窗口',
      safariWinTitle: 'Safari — 8 个标签页',
      reopenBtn: '重置演示',
      statusOpen: '{app} 已打开 — 点击“×”',
      statusBackground: '窗口已关闭 · 进程保留在后台',
      statusQuit: '应用已正常退出 (⌘Q)',
      excTitle: '例外列表',
      excDesc: '即时通讯和音乐播放器在关闭所有窗口后仍会保持后台运行。',
      excBadgeOn: '后台运行',
      excBadgeOff: '退出应用',
      excToggleAria: '让 {app} 在后台运行',
      apps: {
        telegram: { name: 'Telegram', subtitle: '通知与通话' },
        discord: { name: 'Discord', subtitle: '语音频道' },
        spotify: { name: 'Spotify', subtitle: '后台音乐' },
        music: { name: '音乐', subtitle: '系统媒体播放器' },
      },
    },
    architecture: {
      headingS1: '隐私',
      headingMid1: '与',
      headingS2: '掌控。',
      headingLine2: '完全在本地 Mac 运行，',
      headingS3: '静默 0% 占用',
      headingAfter3: '。',
      prevAria: '上一张卡片',
      nextAria: '下一张卡片',
      moreBtn: '详情',
      closeBtn: '关闭',
      moreAria: '详情：{title}',
      closeAria: '关闭详情',
      copyBtn: '复制',
      copiedBtn: '已复制',
      copyAria: '复制 SHA-256',
      cards: {
        'zero-cpu': {
          title: '空闲 0% 占用。',
          subtitle: '无定时器，无后台轮询。',
          backText:
            'DockFlow 完全基于 macOS 事件机制（CGEventTap 与 AXObserver）。未点击 Dock 或关闭按钮时进程处于休眠状态，不消耗 MacBook 电量。',
        },
        security: {
          title: '安全透明。',
          subtitle: '辅助功能权限仅用于窗口与 Dock。',
          backText:
            'DockFlow 不录制屏幕、不读取键盘输入，也不会向外部发送任何数据。你可随时在 macOS 系统设置中撤销权限。',
        },
        'local-only': {
          title: '完全本地。',
          subtitle: '无遥测，无外部追踪服务器。',
          backText:
            '关于打开窗口、运行应用与点击操作的数据绝不会离开你的 Mac。仅在检查 GitHub Releases 更新时才会发起网络请求。',
        },
        'signed-ota': {
          title: '签名更新。',
          subtitle: '校验 SHA-256 与 Hardened Runtime。',
          backText:
            '每次更新在替换应用前，都会校验 DMG 校验和、固定的 DockFlow Release 2026 证书及 macOS 安全标识。',
        },
        'session-safe': {
          title: '正常退出浏览器。',
          subtitle: '退出浏览器而非仅关闭窗口。',
          backText:
            '关闭受支持浏览器的最后一个窗口时，DockFlow 可以请求正常退出浏览器。下次启动时重新打开哪些标签页，取决于浏览器的启动设置。',
        },
        'native-swift': {
          title: '原生 Swift。',
          subtitle: 'Universal 兼容 Apple Silicon 与 Intel。',
          backText:
            '无 Electron 与笨重网页引擎。启动瞬时响应，原生 macOS 14+ 菜单栏弹窗，支持浅色与深色模式，体积轻巧。',
        },
        'open-source': {
          title: '开源代码。',
          subtitle: 'GitHub MIT License。',
          backText:
            '全部源代码公开可查。你可以审计实现细节、自行编译构建，或通过 Pull Request 提交改进。',
        },
      },
    },
    controls: {
      headingBefore: '按你的习惯',
      headingStrong: '自定义每次点击',
      headingLine2: '操作方式。',
      midclickTitle: '中键点击 Dock 图标',
      midclickDesc: '在右侧选择动作，然后点击下方任意应用测试。',
      midclickInitialToast: '点击任意图标预览动作',
      midclickSelectedPrefix: '已选择',
      notesName: '备忘录',
      actions: {
        newWindow: {
          title: '新建窗口',
          desc: '直接从 Dock 为应用快速打开新窗口。',
        },
        quitApp: {
          title: '退出应用',
          desc: '连同所有窗口一起彻底退出程序。',
        },
        hideApp: {
          title: '隐藏窗口',
          desc: '整齐隐藏应用界面，但保持程序运行。',
        },
      },
      langsTitle: '4 种语言与内置更新',
      langsDesc:
        '界面自动跟随系统语言。切换下方语言，即可同步更新整个网页与右侧面板。',
      langTabsAria: '界面语言',
      otaTitle: 'GitHub Releases 自动检查',
      otaSubtitle: '当前已是最新版本 v{version} · 已通过签名校验',
      popoverTitle: '菜单栏面板',
      popoverDesc: '所有规则触手可及，即时切换无需重启应用。',
      popover: {
        tabs: ['规则', '例外', '系统'],
        row1: '点击 Dock 触发神奇效果',
        row2: '关闭最后窗口时退出应用',
        row3: '触控板力度反馈',
        exclStatus: '后台运行',
        sysAxLabel: '辅助功能权限',
        sysAxState: '已启用',
        sysLangLabel: '界面语言',
        sysUpdLabel: '检查更新',
      },
    },
    faq: {
      titleLine1: '常见',
      titleStrong: '问题解答。',
      installSteps: [
        { num: '01', title: '下载 DMG', text: '获取最新 Universal 镜像（arm64 + x86_64）。' },
        { num: '02', title: '拖入应用程序', text: '将 DockFlow 图标拖入 Applications 文件夹。' },
        { num: '03', title: '授予辅助功能权限', text: '在 macOS 系统设置中启用 DockFlow。' },
      ],
      downloadDmg: '下载 DMG',
      github: 'GitHub',
      items: [
        {
          q: 'DockFlow 是什么？',
          a: 'DockFlow 是一款基于 Swift 的轻量原生 macOS 工具，提供更合直觉的 Dock 交互：再次点击图标触发神奇效果最小化、关闭最后窗口时优雅退出应用，以及保护指定后台程序。',
        },
        {
          q: 'DockFlow 是免费的吗？',
          a: '是的。DockFlow 完全免费，基于 MIT 许可证开源，所有版本均发布于 GitHub Releases。',
        },
        {
          q: '支持哪些 macOS 版本与芯片？',
          a: '需要 macOS 14.0 Sonoma 或更高版本。单个 Universal 安装包同时原生支持 Apple Silicon（M1/M2/M3/M4）与 Intel Mac。',
        },
        {
          q: '为什么需要“辅助功能”权限？',
          a: 'macOS 要求工具拥有辅助功能权限才能读取 Dock 图标位置、最小化窗口并响应关闭按钮点击。该权限仅在本地用于窗口管理。',
        },
        {
          q: '浏览器标签页如何恢复？',
          a: '启用关闭窗口时退出应用功能后，关闭受支持浏览器的最后一个窗口时，DockFlow 可以请求正常退出。标签页是否恢复取决于浏览器的启动设置；DockFlow 本身不会保存标签页。',
        },
        {
          q: '如何让 Telegram、Discord 或 Spotify 保持后台运行？',
          a: '打开菜单栏中的 DockFlow 面板，切换至“例外”标签并将对应应用加入列表。关闭窗口后它仍会在后台继续运行并接收通知。',
        },
        {
          q: '应用更新是如何工作的？',
          a: '内置更新器会检查 GitHub Releases，下载镜像并在安装前自动校验 SHA-256 校验和与开发者签名。',
        },
        {
          q: '占用多少系统资源与电量？',
          a: 'DockFlow 采用纯事件驱动架构，没有后台轮询。空闲时 CPU 占用为 0.0%，几乎不影响 MacBook 续航。',
        },
      ],
    },
    footer: {
      downloadCta: '下载 macOS 版',
      reportBug: '反馈问题',
    },
  },
};
