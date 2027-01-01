import { useState } from 'react';
import { EXCEPTION_APPS } from '../data/dockflowData';
import { useI18n } from '../i18n/I18nContext';
import { MacAppIcon, type MacAppId } from '../components/MacAppIcon';

/**
 * Balanced 50/50 split with realistic Safari / Telegram mini-windows
 * and polished macOS squircle exception icons.
 */
const TG_PREVIEW_COPY = {
  ru: {
    in: 'Окно закрыто, уведомления приходят.',
    out: 'Работает в фоне.',
    placeholder: 'Сообщение...',
  },
  en: {
    in: 'Window closed, notifications keep arriving.',
    out: 'Running in background.',
    placeholder: 'Message...',
  },
  uk: {
    in: 'Вікно закрито, сповіщення надходять.',
    out: 'Працює у фоні.',
    placeholder: 'Повідомлення...',
  },
  zh: {
    in: '窗口已关闭，通知仍会正常到达。',
    out: '正在后台运行。',
    placeholder: '消息...',
  },
} as const;

export function SmartCloseSection() {
  const { locale, t } = useI18n();
  const tgCopy = TG_PREVIEW_COPY[locale];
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
          <div className="smart-stage-card smart-stage-card--open reveal" data-window-edge>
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

            <div className={`smart-demo-win ${windowClosed ? 'is-closed' : ''}`} data-window-edge>
              <div className="smart-demo-win__head">
                <div className="smart-demo-win__dots">
                  <button
                    type="button"
                    className="close-action-btn smart-dot-close"
                    onClick={() => setWindowClosed(true)}
                    aria-label={t.smartClose.closeWinAria}
                    title={t.smartClose.closeWinTitle}
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                  <span className="smart-dot smart-dot--min" aria-hidden="true" />
                  <span className="smart-dot smart-dot--zoom" aria-hidden="true" />
                </div>
                {selectedApp === 'safari' ? (
                  <span className="mini-safari-url">github.com/minosssh1/DockFlow</span>
                ) : (
                  <strong>Telegram</strong>
                )}
                <span />
              </div>

              {selectedApp === 'safari' ? (
                <div className="mini-safari-body">
                  <div className="mini-safari-tabs">
                    <span className="is-active">DockFlow</span>
                    <span>GitHub</span>
                    <span>Docs</span>
                    <span>+5</span>
                  </div>
                  <div className="mini-safari-page">
                    <div className="mini-safari-hero">
                      <strong>DockFlow 3.5.2</strong>
                      <span>Smart Dock &amp; Window Control for macOS</span>
                    </div>
                    <div className="mini-safari-tiles">
                      <div>GitHub</div>
                      <div>Releases</div>
                      <div>MIT</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mini-tg-body">
                  <aside className="mini-tg-list">
                    <div className="mini-tg-chat is-active">
                      <span className="mini-tg-av">D</span>
                      <div>
                        <strong>DockFlow</strong>
                        <span>v3.5.2 ready</span>
                      </div>
                      <em className="mini-tg-badge">2</em>
                    </div>
                    <div className="mini-tg-chat">
                      <span className="mini-tg-av is-alt">S</span>
                      <div>
                        <strong>Saved</strong>
                        <span>Notes &amp; links</span>
                      </div>
                    </div>
                  </aside>
                  <div className="mini-tg-room">
                    <div className="mini-tg-msg">{tgCopy.in}</div>
                    <div className="mini-tg-msg is-out">{tgCopy.out}</div>
                    <div className="mini-tg-input">{tgCopy.placeholder}</div>
                  </div>
                </div>
              )}
            </div>

            <div className="smart-stage__foot">
              <div className="smart-status-pill">
                <span
                  className={`smart-status-dot ${
                    !windowClosed || isExcluded ? 'is-running' : 'is-quit'
                  }`}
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
          <div className="exceptions-card exceptions-card--contained reveal reveal-d1" data-window-edge>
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
                  <div className={`exc-row ${on ? 'is-protected' : ''}`} key={app.id}>
                    <div className="exc-pill__left">
                      <span className="exc-app-icon-wrap" aria-hidden="true">
                        <MacAppIcon id={app.id as MacAppId} size={40} />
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
