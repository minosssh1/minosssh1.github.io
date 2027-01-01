import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { Check, ChevronsUpDown, Plus, RefreshCw, X } from 'lucide-react';
import { DOCKFLOW_META } from '../data/dockflowData';
import { useI18n } from '../i18n/I18nContext';
import { LOCALE_LIST, type LocaleId } from '../i18n/translations';
import { MacAppIcon, type MacAppId } from './MacAppIcon';

type TabId = 'rules' | 'exclusions' | 'system';
type MidAction = 'newWindow' | 'quitApp' | 'hideApp' | 'disabled';
type PauseState = 'active' | '15m' | '1h' | 'forever';
type UpdatePolicy = 'daily' | 'weekly' | 'disabled';

interface PresetApp {
  id: MacAppId;
  name: string;
}

const PRESET_APPS: readonly PresetApp[] = [
  { id: 'telegram', name: 'Telegram' },
  { id: 'discord', name: 'Discord' },
  { id: 'spotify', name: 'Spotify' },
  { id: 'music', name: 'Music' },
];

const UI_COPY: Record<
  LocaleId,
  {
    tabs: [string, string, string];
    rules: {
      genie: [string, string];
      quit: [string, string];
      haptic: [string, string];
      clip: [string, string];
      pause: [string, string];
      middleTitle: string;
      mid: Record<MidAction, string>;
    };
    pauseStates: Record<PauseState, string>;
    excl: {
      subtitle: string;
      emptyTitle: string;
      emptySub: string;
      quickAdd: string;
      removeAria: string;
    };
    sys: {
      upToDate: string;
      checking: string;
      checkedOk: string;
      checkBtn: string;
      launchLogin: string;
      showLaunch: string;
      updatePolicy: string;
      policies: Record<UpdatePolicy, string>;
      language: string;
      logging: string;
    };
    statusPaused: string;
    quitDemo: string;
    resetToast: string;
  }
> = {
  ru: {
    tabs: ['Правила', 'Исключения', 'Система'],
    rules: {
      genie: ['Эффект Джинна в Dock', 'Повторный клик плавно сворачивает окно'],
      quit: ['Завершать по крестику (⌘Q)', 'Вкладки и сессии браузера сохраняются'],
      haptic: ['Тактильный отклик', 'Вибрация Force Touch при действиях в Dock'],
      clip: ['Автокопирование скриншотов', 'Новые снимки экрана сразу в буфер (⌘V)'],
      pause: ['Пауза DockFlow', 'Временное отключение с автовозвратом'],
      middleTitle: 'Средняя кнопка по Dock',
      mid: {
        newWindow: 'Новое окно',
        quitApp: 'Завершить',
        hideApp: 'Скрыть',
        disabled: 'Выкл',
      },
    },
    pauseStates: {
      active: 'Активно',
      '15m': '15 мин',
      '1h': '1 час',
      forever: 'До возобн.',
    },
    excl: {
      subtitle: 'Эти программы останутся в фоне при закрытии последнего окна',
      emptyTitle: 'Список исключений пуст',
      emptySub: 'Все приложения завершатся по крестику',
      quickAdd: 'Быстрое добавление:',
      removeAria: 'Удалить из исключений',
    },
    sys: {
      upToDate: 'Версия 3.5.2 актуальна',
      checking: 'Проверка…',
      checkedOk: 'Обновлений нет',
      checkBtn: 'Проверить',
      launchLogin: 'Запуск при входе',
      showLaunch: 'Открывать панель при запуске',
      updatePolicy: 'Проверка обновлений',
      policies: { daily: 'Ежедневно', weekly: 'Раз в неделю', disabled: 'Выключено' },
      language: 'Язык интерфейса',
      logging: 'Журнал диагностики',
    },
    statusPaused: 'На паузе',
    quitDemo: 'Выход (⌘Q)',
    resetToast: 'Демо сброшено',
  },
  en: {
    tabs: ['Rules', 'Exclusions', 'System'],
    rules: {
      genie: ['Genie Effect in Dock', 'Clicking the active icon smoothly minimizes'],
      quit: ['Quit on Close Button (⌘Q)', 'Tabs and browser sessions are preserved'],
      haptic: ['Haptic Feedback', 'Force Touch feedback on Dock actions'],
      clip: ['Auto-Copy Screenshots', 'New captures go straight to clipboard (⌘V)'],
      pause: ['Pause DockFlow', 'Temporarily pause with auto-resume'],
      middleTitle: 'Middle-Click on Dock',
      mid: {
        newWindow: 'New Win',
        quitApp: 'Quit',
        hideApp: 'Hide',
        disabled: 'Off',
      },
    },
    pauseStates: {
      active: 'Active',
      '15m': '15 min',
      '1h': '1 hour',
      forever: 'Until resumed',
    },
    excl: {
      subtitle: 'These apps stay running in background when closed',
      emptyTitle: 'Exclusions list is empty',
      emptySub: 'All apps will quit when close is clicked',
      quickAdd: 'Quick Add:',
      removeAria: 'Remove from exclusions',
    },
    sys: {
      upToDate: 'Version 3.5.2 is up to date',
      checking: 'Checking…',
      checkedOk: 'Up to date',
      checkBtn: 'Check',
      launchLogin: 'Launch at Login',
      showLaunch: 'Show Panel on Launch',
      updatePolicy: 'Update Check',
      policies: { daily: 'Daily', weekly: 'Weekly', disabled: 'Disabled' },
      language: 'Interface Language',
      logging: 'Diagnostic Logging',
    },
    statusPaused: 'Paused',
    quitDemo: 'Quit (⌘Q)',
    resetToast: 'Demo reset',
  },
  uk: {
    tabs: ['Правила', 'Винятки', 'Система'],
    rules: {
      genie: ['Ефект Джина у Dock', 'Повторний клік плавно згортає вікно'],
      quit: ['Завершувати хрестиком (⌘Q)', 'Вкладки та сесії браузера зберігаються'],
      haptic: ['Тактильний відгук', 'Вібрація Force Touch для дій у Dock'],
      clip: ['Автокопіювання знімків', 'Нові скріншоти одразу в буфер (⌘V)'],
      pause: ['Пауза DockFlow', 'Тимчасове вимкнення з автовідновленням'],
      middleTitle: 'Середня кнопка по Dock',
      mid: {
        newWindow: 'Нове вікно',
        quitApp: 'Завершити',
        hideApp: 'Сховати',
        disabled: 'Вимк',
      },
    },
    pauseStates: {
      active: 'Активно',
      '15m': '15 хв',
      '1h': '1 год',
      forever: 'До відновлення',
    },
    excl: {
      subtitle: 'Ці програми залишатимуться у фоні після закриття вікна',
      emptyTitle: 'Список винятків порожній',
      emptySub: 'Усі програми завершуватимуться хрестиком',
      quickAdd: 'Швидке додавання:',
      removeAria: 'Видалити з винятків',
    },
    sys: {
      upToDate: 'Версія 3.5.2 актуальна',
      checking: 'Перевірка…',
      checkedOk: 'Оновлень немає',
      checkBtn: 'Перевірити',
      launchLogin: 'Запуск при вході',
      showLaunch: 'Відкривати панель при запуску',
      updatePolicy: 'Перевірка оновлень',
      policies: { daily: 'Щодня', weekly: 'Щотижня', disabled: 'Вимкнено' },
      language: 'Мова інтерфейсу',
      logging: 'Журнал діагностики',
    },
    statusPaused: 'На паузі',
    quitDemo: 'Вихід (⌘Q)',
    resetToast: 'Демо скинуто',
  },
  zh: {
    tabs: ['规则', '例外', '系统'],
    rules: {
      genie: ['Dock 神奇效果', '再次点击当前图标平滑最小化窗口'],
      quit: ['关闭按钮退出 (⌘Q)', '保留浏览器标签页和会话状态'],
      haptic: ['触觉反馈', '操作 Dock 时触发 Force Touch 反馈'],
      clip: ['自动复制截图', '新截图和录屏自动放入剪贴板 (⌘V)'],
      pause: ['暂停 DockFlow', '临时暂停功能并支持自动恢复'],
      middleTitle: 'Dock 中键操作',
      mid: {
        newWindow: '新窗口',
        quitApp: '退出',
        hideApp: '隐藏',
        disabled: '关闭',
      },
    },
    pauseStates: {
      active: '运行中',
      '15m': '15 分钟',
      '1h': '1 小时',
      forever: '直至恢复',
    },
    excl: {
      subtitle: '关闭最后一个窗口时，这些应用会继续在后台运行',
      emptyTitle: '例外列表为空',
      emptySub: '点击关闭按钮时将退出所有应用',
      quickAdd: '快速添加：',
      removeAria: '从例外中移除',
    },
    sys: {
      upToDate: '当前版本 3.5.2 已是最新',
      checking: '检查中…',
      checkedOk: '已是最新',
      checkBtn: '检查',
      launchLogin: '登录时启动',
      showLaunch: '启动时显示面板',
      updatePolicy: '更新检查',
      policies: { daily: '每天', weekly: '每周', disabled: '关闭' },
      language: '界面语言',
      logging: '诊断日志',
    },
    statusPaused: '已暂停',
    quitDemo: '退出 (⌘Q)',
    resetToast: '演示已重置',
  },
};

const PAUSE_ORDER: readonly PauseState[] = ['active', '15m', '1h', 'forever'];
const POLICY_ORDER: readonly UpdatePolicy[] = ['daily', 'weekly', 'disabled'];
const MID_ORDER: readonly MidAction[] = ['newWindow', 'quitApp', 'hideApp', 'disabled'];

interface Props {
  variant?: 'hero' | 'card';
  ariaLabel: string;
}

/**
 * Interactive 1:1 replica of the native macOS DockFlow v3.5.2 popover window.
 * Brighter wallpaper-tinted oceanic frosted glass, clickable rules/tabs/exclusions/system
 * controls, and live synchronization with the website's 4-language switcher.
 */
export function DockFlowLiveWindow({ variant = 'hero', ariaLabel }: Props) {
  const { locale, setLocale } = useI18n();
  const copy = UI_COPY[locale];

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const parallaxRaf = useRef(0);

  const [tab, setTab] = useState<TabId>('rules');
  const [genieOn, setGenieOn] = useState(true);
  const [quitOn, setQuitOn] = useState(true);
  const [hapticOn, setHapticOn] = useState(true);
  const [clipOn, setClipOn] = useState(true);
  const [pauseState, setPauseState] = useState<PauseState>('active');
  const [midAction, setMidAction] = useState<MidAction>('newWindow');
  const [excluded, setExcluded] = useState<MacAppId[]>(['telegram', 'spotify']);

  const [launchLogin, setLaunchLogin] = useState(true);
  const [showLaunch, setShowLaunch] = useState(false);
  const [policy, setPolicy] = useState<UpdatePolicy>('daily');
  const [loggingOn, setLoggingOn] = useState(false);
  const [checkState, setCheckState] = useState<'idle' | 'checking' | 'done'>('idle');
  const [resetToast, setResetToast] = useState(false);

  const pulseVibrate = () => {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(16);
      } catch {
        // Ignore blocked vibration calls
      }
    }
  };

  const toggleExcluded = (id: MacAppId) => {
    pulseVibrate();
    setExcluded((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const cyclePause = () => {
    pulseVibrate();
    setPauseState((prev) => PAUSE_ORDER[(PAUSE_ORDER.indexOf(prev) + 1) % PAUSE_ORDER.length]);
  };

  const cyclePolicy = () => {
    pulseVibrate();
    setPolicy((prev) => POLICY_ORDER[(POLICY_ORDER.indexOf(prev) + 1) % POLICY_ORDER.length]);
  };

  const cycleLanguage = () => {
    pulseVibrate();
    const idx = LOCALE_LIST.findIndex((item) => item.id === locale);
    const next = LOCALE_LIST[(idx + 1) % LOCALE_LIST.length];
    setLocale(next.id);
  };

  const runUpdateCheck = () => {
    if (checkState === 'checking') return;
    pulseVibrate();
    setCheckState('checking');
    window.setTimeout(() => {
      setCheckState('done');
      window.setTimeout(() => setCheckState('idle'), 2000);
    }, 650);
  };

  const handleResetDemo = () => {
    pulseVibrate();
    setTab('rules');
    setGenieOn(true);
    setQuitOn(true);
    setHapticOn(true);
    setClipOn(true);
    setPauseState('active');
    setMidAction('newWindow');
    setExcluded(['telegram', 'spotify']);
    setLaunchLogin(true);
    setShowLaunch(false);
    setPolicy('daily');
    setLoggingOn(false);
    setCheckState('idle');
    setResetToast(true);
    window.setTimeout(() => setResetToast(false), 1600);
  };

  const isParallaxDisabled = () =>
    document.documentElement.classList.contains('perf-lite') ||
    document.documentElement.classList.contains('perf-mobile');

  const handleEnter = () => {
    if (variant !== 'hero' || isParallaxDisabled()) return;
    rectRef.current = wrapRef.current?.getBoundingClientRect() ?? null;
  };

  const handleMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (variant !== 'hero' || e.pointerType === 'touch' || isParallaxDisabled()) return;
    const wrap = wrapRef.current;
    if (!wrap) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (parallaxRaf.current) return;
    parallaxRaf.current = requestAnimationFrame(() => {
      parallaxRaf.current = 0;
      const r = rectRef.current ?? wrap.getBoundingClientRect();
      rectRef.current = r;
      if (r.width <= 0 || r.height <= 0) return;
      const px = Math.max(-1, Math.min(1, ((clientX - r.left) / r.width - 0.5) * 2));
      const py = Math.max(-1, Math.min(1, ((clientY - r.top) / r.height - 0.5) * 2));
      wrap.style.setProperty('--px', px.toFixed(3));
      wrap.style.setProperty('--py', py.toFixed(3));
      wrap.style.setProperty('--sx', `${(((clientX - r.left) / r.width) * 100).toFixed(1)}%`);
      wrap.style.setProperty('--sy', `${(((clientY - r.top) / r.height) * 100).toFixed(1)}%`);
    });
  };

  const handleLeave = () => {
    rectRef.current = null;
    if (variant !== 'hero') return;
    const wrap = wrapRef.current;
    if (!wrap) return;
    wrap.style.setProperty('--px', '0');
    wrap.style.setProperty('--py', '0');
  };

  const activeLocaleEntry = LOCALE_LIST.find((l) => l.id === locale)!;
  const isPaused = pauseState !== 'active';

  const ruleRows = [
    { key: 'genie', title: copy.rules.genie[0], sub: copy.rules.genie[1], on: genieOn, set: setGenieOn },
    { key: 'quit', title: copy.rules.quit[0], sub: copy.rules.quit[1], on: quitOn, set: setQuitOn },
    { key: 'haptic', title: copy.rules.haptic[0], sub: copy.rules.haptic[1], on: hapticOn, set: setHapticOn },
    { key: 'clip', title: copy.rules.clip[0], sub: copy.rules.clip[1], on: clipOn, set: setClipOn },
  ];

  return (
    <div
      ref={wrapRef}
      className={`df-app-wrap df-app-wrap--${variant}`}
      onPointerEnter={handleEnter}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <div className="df-app" role="region" aria-label={ariaLabel}>
        <div className="df-app__sheen" aria-hidden="true" />

        {/* Header Bar */}
        <div className="df-app__head">
          <div className="df-app__brand">
            <strong>DockFlow</strong>
            <span>v{DOCKFLOW_META.version}</span>
          </div>

          <div className="df-app__tabs" role="tablist" aria-label="DockFlow tabs">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'rules'}
              className={`df-app__tab ${tab === 'rules' ? 'is-active' : ''}`}
              onClick={() => setTab('rules')}
            >
              {copy.tabs[0]}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'exclusions'}
              className={`df-app__tab ${tab === 'exclusions' ? 'is-active' : ''}`}
              onClick={() => setTab('exclusions')}
            >
              {copy.tabs[1]} ({excluded.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'system'}
              className={`df-app__tab ${tab === 'system' ? 'is-active' : ''}`}
              onClick={() => setTab('system')}
            >
              {copy.tabs[2]}
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="df-app__body">
          {tab === 'rules' && (
            <div className="df-app__panel" key="rules">
              {ruleRows.map((row) => (
                <div className="df-app__card" key={row.key}>
                  <div className="df-app__card-text">
                    <strong>{row.title}</strong>
                    <span>{row.sub}</span>
                  </div>
                  <button
                    type="button"
                    className={`df-sw ${row.on ? 'is-on' : ''}`}
                    aria-label={row.title}
                    aria-pressed={row.on}
                    onClick={() => {
                      if (row.key === 'haptic' || hapticOn) pulseVibrate();
                      row.set((v) => !v);
                    }}
                  />
                </div>
              ))}

              <div className="df-app__card">
                <div className="df-app__card-text">
                  <strong>{copy.rules.pause[0]}</strong>
                  <span>{copy.rules.pause[1]}</span>
                </div>
                <button type="button" className="df-chip-btn" onClick={cyclePause}>
                  <ChevronsUpDown size={12} strokeWidth={2} aria-hidden="true" />
                  <span>{copy.pauseStates[pauseState]}</span>
                </button>
              </div>

              <div className="df-app__midbox">
                <strong>{copy.rules.middleTitle}</strong>
                <div className="df-app__seg" role="radiogroup" aria-label={copy.rules.middleTitle}>
                  {MID_ORDER.map((id) => (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={midAction === id}
                      className={`df-app__seg-btn ${midAction === id ? 'is-active' : ''}`}
                      onClick={() => {
                        if (hapticOn) pulseVibrate();
                        setMidAction(id);
                      }}
                    >
                      {copy.rules.mid[id]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'exclusions' && (
            <div className="df-app__panel" key="exclusions">
              <p className="df-app__excl-sub">{copy.excl.subtitle}</p>

              <div className="df-app__excl-list">
                {excluded.length === 0 ? (
                  <div className="df-app__excl-empty">
                    <strong>{copy.excl.emptyTitle}</strong>
                    <span>{copy.excl.emptySub}</span>
                  </div>
                ) : (
                  excluded.map((id) => {
                    const preset = PRESET_APPS.find((p) => p.id === id)!;
                    return (
                      <div className="df-app__excl-row" key={id}>
                        <div className="df-app__excl-app">
                          <MacAppIcon id={id} size={22} />
                          <span>{preset.name}</span>
                        </div>
                        <button
                          type="button"
                          className="df-app__excl-rm"
                          aria-label={`${copy.excl.removeAria}: ${preset.name}`}
                          onClick={() => toggleExcluded(id)}
                        >
                          <X size={13} strokeWidth={2.2} aria-hidden="true" />
                        </button>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="df-app__quick-label">{copy.excl.quickAdd}</div>
              <div className="df-app__quick-grid">
                {PRESET_APPS.map((app) => {
                  const active = excluded.includes(app.id);
                  return (
                    <button
                      key={app.id}
                      type="button"
                      className={`df-app__quick-btn ${active ? 'is-added' : ''}`}
                      onClick={() => toggleExcluded(app.id)}
                    >
                      {active ? (
                        <Check size={11} strokeWidth={2.5} aria-hidden="true" />
                      ) : (
                        <Plus size={11} strokeWidth={2.4} aria-hidden="true" />
                      )}
                      <span>{app.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'system' && (
            <div className="df-app__panel" key="system">
              <div className="df-app__card">
                <div className="df-app__card-text">
                  <strong>
                    {checkState === 'checking'
                      ? copy.sys.checking
                      : checkState === 'done'
                      ? copy.sys.checkedOk
                      : copy.sys.upToDate}
                  </strong>
                  <span>SHA-256 · GitHub Releases</span>
                </div>
                <button
                  type="button"
                  className="df-chip-btn"
                  onClick={runUpdateCheck}
                  disabled={checkState === 'checking'}
                >
                  {checkState === 'checking' ? (
                    <RefreshCw size={11} className="df-spin" aria-hidden="true" />
                  ) : checkState === 'done' ? (
                    <Check size={11} strokeWidth={2.6} aria-hidden="true" />
                  ) : null}
                  <span>{copy.sys.checkBtn}</span>
                </button>
              </div>

              <div className="df-app__group">
                <div className="df-app__group-row">
                  <span>{copy.sys.launchLogin}</span>
                  <button
                    type="button"
                    className={`df-sw ${launchLogin ? 'is-on' : ''}`}
                    aria-label={copy.sys.launchLogin}
                    aria-pressed={launchLogin}
                    onClick={() => setLaunchLogin((v) => !v)}
                  />
                </div>
                <div className="df-app__group-row">
                  <span>{copy.sys.showLaunch}</span>
                  <button
                    type="button"
                    className={`df-sw ${showLaunch ? 'is-on' : ''}`}
                    aria-label={copy.sys.showLaunch}
                    aria-pressed={showLaunch}
                    onClick={() => setShowLaunch((v) => !v)}
                  />
                </div>
                <div className="df-app__group-row">
                  <span>{copy.sys.updatePolicy}</span>
                  <button type="button" className="df-chip-btn" onClick={cyclePolicy}>
                    <ChevronsUpDown size={11} strokeWidth={2} aria-hidden="true" />
                    <span>{copy.sys.policies[policy]}</span>
                  </button>
                </div>
                <div className="df-app__group-row">
                  <span>{copy.sys.language}</span>
                  <button type="button" className="df-chip-btn" onClick={cycleLanguage}>
                    <ChevronsUpDown size={11} strokeWidth={2} aria-hidden="true" />
                    <span>{activeLocaleEntry.nativeName}</span>
                  </button>
                </div>
                <div className="df-app__group-row">
                  <span>{copy.sys.logging}</span>
                  <button
                    type="button"
                    className={`df-sw ${loggingOn ? 'is-on' : ''}`}
                    aria-label={copy.sys.logging}
                    aria-pressed={loggingOn}
                    onClick={() => setLoggingOn((v) => !v)}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="df-app__foot">
          <span className={`df-app__status ${isPaused ? 'is-paused' : ''}`}>
            {resetToast ? copy.resetToast : isPaused ? copy.statusPaused : ''}
          </span>
          <button type="button" className="df-app__quit" onClick={handleResetDemo}>
            {copy.quitDemo}
          </button>
        </div>
      </div>
    </div>
  );
}
