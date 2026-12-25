import { useState } from 'react';
import { EXCEPTION_APPS } from '../data/dockflowData';
import { useI18n } from '../i18n/I18nContext';

function AppBrandIcon({ id }: { id: string }) {
  switch (id) {
    case 'telegram':
      return (
        <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
          <path d="M20.665 3.717 2.935 10.554c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z" />
        </svg>
      );
    case 'discord':
      return (
        <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
          <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.11 13.11 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .078-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.029zM8.02 15.33c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.332-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.332-.946 2.418-2.157 2.418z" />
        </svg>
      );
    case 'spotify':
      return (
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" strokeWidth="1.5" opacity="0.26" />
          <path d="M6.8 9.4c3.4-1.05 7.3-.82 10.6.92" />
          <path d="M7.6 12.6c2.85-.82 6.05-.64 8.7.78" />
          <path d="M8.5 15.6c2.25-.62 4.75-.46 6.85.62" strokeWidth="1.85" />
        </svg>
      );
    case 'music':
    default:
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
          <path d="M18.6 3.2c-.3-.06-.6-.03-.88.04L9.7 5.28c-.68.17-1.2.8-1.2 1.52v9.15c-.47-.23-1.04-.35-1.65-.31-1.66.11-2.92 1.18-2.83 2.4.09 1.21 1.49 2.11 3.15 2 1.59-.1 2.83-1.11 2.83-2.29V9.68l7.5-1.9v5.97c-.47-.23-1.04-.35-1.65-.31-1.66.11-2.92 1.18-2.83 2.4.09 1.21 1.49 2.11 3.15 2 1.59-.1 2.83-1.11 2.83-2.29V4.52c0-.66-.42-1.2-1-1.32z" />
        </svg>
      );
  }
}

/**
 * Balanced 50/50 split with contained rounded exception rows and uniform monochrome app brand icons.
 */
export function SmartCloseSection() {
  const { t } = useI18n();
  const [selectedApp, setSelectedApp] = useState<'safari' | 'telegram'>('safari');
  const [windowClosed, setWindowClosed] = useState(false);
  const [exclusions, setExclusions] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(EXCEPTION_APPS.map((a) => [a.id, a.defaultExcluded]))
  );

  const isExcluded = selectedApp === 'telegram' ? exclusions.telegram : false;

  const switchApp = (app: 'safari' | 'telegram') => {
    setSelectedApp(app);
    setWindowClosed(false);
  };

  return (
    <section id="smart-close" className="section-smart">
      <div className="site-container">
        <h2 className="section-heading reveal">
          {t.smartClose.headingBefore1}
          <strong>{t.smartClose.headingStrong1}</strong>
          <br />
          {t.smartClose.headingBefore2}
          <strong>{t.smartClose.headingStrong2}</strong>
        </h2>

        <div className="split-grid split-grid--even">
          {/* Left interactive Smart Close demo */}
          <div className="smart-stage-card reveal">
            <div className="smart-stage__switcher">
              <button
                type="button"
                className={`smart-chip ${selectedApp === 'safari' ? 'is-active' : ''}`}
                onClick={() => switchApp('safari')}
              >
                Safari ({t.smartClose.regularTag})
              </button>
              <button
                type="button"
                className={`smart-chip ${selectedApp === 'telegram' ? 'is-active' : ''}`}
                onClick={() => switchApp('telegram')}
              >
                Telegram ({exclusions.telegram ? t.smartClose.backgroundTag : t.smartClose.regularTag})
              </button>
            </div>

            <div className={`smart-demo-win ${windowClosed ? 'is-closed' : ''}`}>
              <div className="smart-demo-win__head">
                <button
                  type="button"
                  className="close-action-btn"
                  onClick={() => setWindowClosed(true)}
                  aria-label={t.smartClose.closeWinAria}
                  title={t.smartClose.closeWinTitle}
                >
                  ×
                </button>
                <strong style={{ fontSize: 14 }}>
                  {selectedApp === 'safari' ? t.smartClose.safariWinTitle : 'Telegram'}
                </strong>
                <span style={{ width: 24 }} />
              </div>

              <div className="smart-demo-win__body">
                {selectedApp === 'safari' ? (
                  <>
                    <div className="win-bar-line win-bar-line--wide" style={{ height: 10 }} />
                    <div className="win-bar-line" style={{ width: '90%', height: 8 }} />
                    <div className="win-bar-line" style={{ width: '74%', height: 8 }} />
                  </>
                ) : (
                  <>
                    <div className="win-bar-line win-bar-line--wide" style={{ height: 10 }} />
                    <div className="win-bar-line" style={{ width: '64%', height: 8 }} />
                    <div className="win-bar-line" style={{ width: '82%', height: 8 }} />
                  </>
                )}
              </div>
            </div>

            <div className="smart-stage__foot">
              <div className="smart-status-pill">
                <span
                  className={`smart-status-dot ${!windowClosed || isExcluded ? 'is-running' : ''}`}
                />
                <span>
                  {!windowClosed
                    ? t.smartClose.statusOpen.replace(
                        '{app}',
                        selectedApp === 'safari' ? 'Safari' : 'Telegram'
                      )
                    : isExcluded
                    ? t.smartClose.statusBackground
                    : t.smartClose.statusQuit}
                </span>
              </div>

              {windowClosed && (
                <button
                  type="button"
                  className="smart-chip"
                  onClick={() => setWindowClosed(false)}
                >
                  {t.smartClose.reopenBtn}
                </button>
              )}
            </div>
          </div>

          {/* Right contained exclusions list card */}
          <div className="exceptions-card exceptions-card--contained reveal reveal-d1">
            <div className="exceptions-card__head">
              <h3 className="exceptions-card__title">{t.smartClose.excTitle}</h3>
              <p className="exceptions-card__desc">{t.smartClose.excDesc}</p>
            </div>

            <div className="exc-list">
              {EXCEPTION_APPS.map((app) => {
                const on = exclusions[app.id];
                const localizedApp =
                  t.smartClose.apps[app.id as keyof typeof t.smartClose.apps];
                return (
                  <div className="exc-row" key={app.id}>
                    <div className="exc-pill__left">
                      <span className="exc-pill__avatar" aria-hidden="true">
                        <AppBrandIcon id={app.id} />
                      </span>
                      <div>
                        <span className="exc-pill__name">{localizedApp.name}</span>
                        <span className="exc-pill__sub">{localizedApp.subtitle}</span>
                      </div>
                    </div>

                    <div className="exc-row__right">
                      <span className={`exc-badge ${on ? 'is-on' : ''}`}>
                        {on ? t.smartClose.excBadgeOn : t.smartClose.excBadgeOff}
                      </span>
                      <button
                        type="button"
                        className={`mini-sw ${on ? 'is-on' : ''}`}
                        aria-label={t.smartClose.excToggleAria.replace('{app}', localizedApp.name)}
                        aria-pressed={on}
                        onClick={() =>
                          setExclusions((prev) => ({ ...prev, [app.id]: !prev[app.id] }))
                        }
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
