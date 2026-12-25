import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { DOCKFLOW_META, LOCALES, MIDDLE_CLICK_ACTIONS, type MiddleClickAction } from '../data/dockflowData';

const DOCK_DEMO_APPS = [
  { name: 'Finder', icon: './assets/icons/finder.png' },
  { name: 'Safari', icon: './assets/icons/safari.png' },
  { name: 'Terminal', icon: './assets/icons/terminal.png' },
  { name: 'Заметки', icon: './assets/icons/notes.png' },
];

export function ControlsSection() {
  const [action, setAction] = useState<MiddleClickAction>('newWindow');
  const [toast, setToast] = useState<string>('Нажмите на любую иконку, чтобы проверить действие');
  const [localeIdx, setLocaleIdx] = useState(0);
  const [popTab, setPopTab] = useState<'rules' | 'excl' | 'sys'>('rules');
  const [popToggles, setPopToggles] = useState([true, true, false]);

  const activeAction = MIDDLE_CLICK_ACTIONS.find((a) => a.id === action)!;
  const activeLocale = LOCALES[localeIdx];

  const fireMiddleClick = (appName: string) => {
    setToast(`${appName} → ${activeAction.title} (${activeAction.shortcut})`);
  };

  return (
    <section id="controls" className="section-controls">
      <div className="site-container">
        <h2 className="section-heading reveal">
          Настройте <strong>каждый клик</strong>
          <br />
          под себя.
        </h2>

        {/* Wide card: Middle-click Dock + glass action stack */}
        <div className="controls-wide reveal">
          <div className="midclick-dock-box">
            <div>
              <strong style={{ fontSize: 18 }}>Клик колёсиком по иконке в Dock</strong>
              <p style={{ margin: '6px 0 0', fontSize: 14, color: 'rgba(255,255,255,0.55)' }}>
                Выберите действие справа и нажмите на приложение ниже.
              </p>
            </div>

            <div className="midclick-icons">
              {DOCK_DEMO_APPS.map((app) => (
                <button
                  key={app.name}
                  type="button"
                  className="midclick-icon-btn"
                  onClick={() => fireMiddleClick(app.name)}
                  onAuxClick={(e) => {
                    if (e.button === 1) {
                      e.preventDefault();
                      fireMiddleClick(app.name);
                    }
                  }}
                >
                  <img src={app.icon} alt="" width={44} height={44} loading="lazy" decoding="async" />
                  <span>{app.name}</span>
                </button>
              ))}
            </div>

            <div className="midclick-toast" role="status" aria-live="polite">
              <span>{toast}</span>
              <span className="keycap-badge">{activeAction.shortcut}</span>
            </div>
          </div>

          <div className="glass-stack">
            {MIDDLE_CLICK_ACTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`glass-row-btn ${action === item.id ? 'is-active' : ''}`}
                onClick={() => {
                  setAction(item.id);
                  setToast(`Выбрано: ${item.title} (${item.shortcut})`);
                }}
              >
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.desc}</span>
                </div>
                <span className="keycap-badge">{item.shortcut}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 2-column subgrid: 4-language live switcher + fully translated menu-bar popover */}
        <div className="controls-subgrid">
          <div className="sub-card reveal">
            <div>
              <h3 style={{ margin: '0 0 8px', fontSize: 22, letterSpacing: '-0.02em' }}>
                4 языка и обновления в приложении
              </h3>
              <p style={{ margin: 0, fontSize: 14.5, color: 'rgba(255,255,255,0.55)', lineHeight: 1.5 }}>
                Интерфейс автоматически подстраивается под систему. Попробуйте переключить язык — панель справа обновится целиком.
              </p>
            </div>

            <div className="locale-pills" role="tablist" aria-label="Язык интерфейса">
              {LOCALES.map((loc, idx) => (
                <button
                  key={loc.id}
                  type="button"
                  role="tab"
                  aria-selected={localeIdx === idx}
                  className={`locale-btn ${localeIdx === idx ? 'is-active' : ''}`}
                  onClick={() => setLocaleIdx(idx)}
                >
                  {loc.label}
                </button>
              ))}
            </div>

            <div className="ota-status-card">
              <CheckCircle2 size={18} aria-hidden="true" />
              <div>
                <strong>Автопроверка релизов GitHub</strong>
                <span>Установлена актуальная версия v{DOCKFLOW_META.version} · с проверкой подписи</span>
              </div>
            </div>
          </div>

          <div className="sub-card reveal reveal-d1">
            <div>
              <h3 style={{ margin: '0 0 8px', fontSize: 22, letterSpacing: '-0.02em' }}>
                Панель в строке меню
              </h3>
              <p style={{ margin: 0, fontSize: 14.5, color: 'rgba(255,255,255,0.55)', lineHeight: 1.5 }}>
                Все правила всегда под рукой — переключение без перезапуска приложения.
              </p>
            </div>

            <div className="popover-mock">
              <div className="popover-head">
                <strong style={{ fontSize: 14 }}>
                  DockFlow{' '}
                  <span style={{ color: 'rgba(255,255,255,0.4)', fontWeight: 400 }}>
                    v{DOCKFLOW_META.version}
                  </span>
                </strong>
                <div className="popover-tabs">
                  <button
                    type="button"
                    className={`popover-tab ${popTab === 'rules' ? 'is-active' : ''}`}
                    onClick={() => setPopTab('rules')}
                  >
                    {activeLocale.tabs[0]}
                  </button>
                  <button
                    type="button"
                    className={`popover-tab ${popTab === 'excl' ? 'is-active' : ''}`}
                    onClick={() => setPopTab('excl')}
                  >
                    {activeLocale.tabs[1]}
                  </button>
                  <button
                    type="button"
                    className={`popover-tab ${popTab === 'sys' ? 'is-active' : ''}`}
                    onClick={() => setPopTab('sys')}
                  >
                    {activeLocale.tabs[2]}
                  </button>
                </div>
              </div>

              {popTab === 'rules' &&
                [activeLocale.row1, activeLocale.row2, activeLocale.row3].map((label, idx) => (
                  <div className="mini-toggle-row" key={label}>
                    <span>{label}</span>
                    <button
                      type="button"
                      className={`mini-sw ${popToggles[idx] ? 'is-on' : ''}`}
                      aria-label={label}
                      aria-pressed={popToggles[idx]}
                      onClick={() =>
                        setPopToggles((prev) => prev.map((v, i) => (i === idx ? !v : v)))
                      }
                    />
                  </div>
                ))}

              {popTab === 'excl' && (
                <>
                  <div className="mini-toggle-row">
                    <span>Telegram</span>
                    <span className="keycap-badge">{activeLocale.exclStatus}</span>
                  </div>
                  <div className="mini-toggle-row">
                    <span>Discord</span>
                    <span className="keycap-badge">{activeLocale.exclStatus}</span>
                  </div>
                  <div className="mini-toggle-row">
                    <span>Spotify</span>
                    <span className="keycap-badge">{activeLocale.exclStatus}</span>
                  </div>
                </>
              )}

              {popTab === 'sys' && (
                <>
                  <div className="mini-toggle-row">
                    <span>{activeLocale.sysAxLabel}</span>
                    <span className="keycap-badge">{activeLocale.sysAxState}</span>
                  </div>
                  <div className="mini-toggle-row">
                    <span>{activeLocale.sysLangLabel}</span>
                    <span className="keycap-badge">{activeLocale.label}</span>
                  </div>
                  <div className="mini-toggle-row">
                    <span>{activeLocale.sysUpdLabel}</span>
                    <span className="keycap-badge">v{DOCKFLOW_META.version}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
