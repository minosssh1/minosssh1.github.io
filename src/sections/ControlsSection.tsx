import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { DOCKFLOW_META, MIDDLE_CLICK_ACTIONS, type MiddleClickAction } from '../data/dockflowData';
import { useI18n } from '../i18n/I18nContext';
import { LOCALE_LIST } from '../i18n/translations';

type DemoAppId = 'finder' | 'safari' | 'terminal' | 'notes';

const DOCK_DEMO_APPS: { id: DemoAppId; icon: string }[] = [
  { id: 'finder', icon: './assets/icons/finder.png' },
  { id: 'safari', icon: './assets/icons/safari.png' },
  { id: 'terminal', icon: './assets/icons/terminal.png' },
  { id: 'notes', icon: './assets/icons/notes.png' },
];

type ToastState =
  | { kind: 'initial' }
  | { kind: 'selected'; actionId: MiddleClickAction }
  | { kind: 'fired'; appId: DemoAppId; actionId: MiddleClickAction };

export function ControlsSection() {
  const { locale, setLocale, t } = useI18n();
  const [action, setAction] = useState<MiddleClickAction>('newWindow');
  const [toastState, setToastState] = useState<ToastState>({ kind: 'initial' });
  const [popTab, setPopTab] = useState<'rules' | 'excl' | 'sys'>('rules');
  const [popToggles, setPopToggles] = useState([true, true, false]);

  const activeMeta = MIDDLE_CLICK_ACTIONS.find((a) => a.id === action)!;
  const activeLocaleEntry = LOCALE_LIST.find((l) => l.id === locale)!;

  const getAppName = (id: DemoAppId) => {
    switch (id) {
      case 'finder':
        return 'Finder';
      case 'safari':
        return 'Safari';
      case 'terminal':
        return 'Terminal';
      case 'notes':
        return t.controls.notesName;
    }
  };

  const renderToastText = () => {
    if (toastState.kind === 'initial') return t.controls.midclickInitialToast;
    const actText = t.controls.actions[toastState.actionId];
    const meta = MIDDLE_CLICK_ACTIONS.find((a) => a.id === toastState.actionId)!;
    if (toastState.kind === 'selected') {
      return `${t.controls.midclickSelectedPrefix}: ${actText.title} (${meta.shortcut})`;
    }
    return `${getAppName(toastState.appId)} → ${actText.title} (${meta.shortcut})`;
  };

  return (
    <section id="controls" className="section-controls">
      <div className="site-container">
        <h2 className="section-heading reveal">
          {t.controls.headingBefore}
          <strong>{t.controls.headingStrong}</strong>
          <br />
          {t.controls.headingLine2}
        </h2>

        {/* Wide card: Middle-click Dock + glass action stack */}
        <div className="controls-wide reveal">
          <div className="midclick-dock-box">
            <div>
              <strong style={{ fontSize: 18 }}>{t.controls.midclickTitle}</strong>
              <p style={{ margin: '6px 0 0', fontSize: 14, color: 'rgba(255,255,255,0.55)' }}>
                {t.controls.midclickDesc}
              </p>
            </div>

            <div className="midclick-icons">
              {DOCK_DEMO_APPS.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  className="midclick-icon-btn"
                  onClick={() => setToastState({ kind: 'fired', appId: app.id, actionId: action })}
                  onAuxClick={(e) => {
                    if (e.button === 1) {
                      e.preventDefault();
                      setToastState({ kind: 'fired', appId: app.id, actionId: action });
                    }
                  }}
                >
                  <img src={app.icon} alt="" width={44} height={44} loading="lazy" decoding="async" />
                  <span>{getAppName(app.id)}</span>
                </button>
              ))}
            </div>

            <div className="midclick-toast" role="status" aria-live="polite">
              <span>{renderToastText()}</span>
              <span className="keycap-badge">{activeMeta.shortcut}</span>
            </div>
          </div>

          <div className="glass-stack">
            {MIDDLE_CLICK_ACTIONS.map((item) => {
              const itemText = t.controls.actions[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`glass-row-btn ${action === item.id ? 'is-active' : ''}`}
                  onClick={() => {
                    setAction(item.id);
                    setToastState({ kind: 'selected', actionId: item.id });
                  }}
                >
                  <div>
                    <strong>{itemText.title}</strong>
                    <span>{itemText.desc}</span>
                  </div>
                  <span className="keycap-badge">{item.shortcut}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-column subgrid: 4-language live switcher synced with whole site */}
        <div className="controls-subgrid">
          <div className="sub-card reveal">
            <div>
              <h3 style={{ margin: '0 0 8px', fontSize: 22, letterSpacing: '-0.02em' }}>
                {t.controls.langsTitle}
              </h3>
              <p style={{ margin: 0, fontSize: 14.5, color: 'rgba(255,255,255,0.55)', lineHeight: 1.5 }}>
                {t.controls.langsDesc}
              </p>
            </div>

            <div className="locale-pills" role="tablist" aria-label={t.controls.langTabsAria}>
              {LOCALE_LIST.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  role="tab"
                  aria-selected={locale === loc.id}
                  className={`locale-btn ${locale === loc.id ? 'is-active' : ''}`}
                  onClick={() => setLocale(loc.id)}
                >
                  {loc.nativeName}
                </button>
              ))}
            </div>

            <div className="ota-status-card">
              <CheckCircle2 size={18} aria-hidden="true" />
              <div>
                <strong>{t.controls.otaTitle}</strong>
                <span>{t.controls.otaSubtitle.replace('{version}', DOCKFLOW_META.version)}</span>
              </div>
            </div>
          </div>

          <div className="sub-card reveal reveal-d1">
            <div>
              <h3 style={{ margin: '0 0 8px', fontSize: 22, letterSpacing: '-0.02em' }}>
                {t.controls.popoverTitle}
              </h3>
              <p style={{ margin: 0, fontSize: 14.5, color: 'rgba(255,255,255,0.55)', lineHeight: 1.5 }}>
                {t.controls.popoverDesc}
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
                    {t.controls.popover.tabs[0]}
                  </button>
                  <button
                    type="button"
                    className={`popover-tab ${popTab === 'excl' ? 'is-active' : ''}`}
                    onClick={() => setPopTab('excl')}
                  >
                    {t.controls.popover.tabs[1]}
                  </button>
                  <button
                    type="button"
                    className={`popover-tab ${popTab === 'sys' ? 'is-active' : ''}`}
                    onClick={() => setPopTab('sys')}
                  >
                    {t.controls.popover.tabs[2]}
                  </button>
                </div>
              </div>

              {popTab === 'rules' &&
                [
                  t.controls.popover.row1,
                  t.controls.popover.row2,
                  t.controls.popover.row3,
                ].map((label, idx) => (
                  <div className="mini-toggle-row" key={idx}>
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
                    <span className="keycap-badge">{t.controls.popover.exclStatus}</span>
                  </div>
                  <div className="mini-toggle-row">
                    <span>Discord</span>
                    <span className="keycap-badge">{t.controls.popover.exclStatus}</span>
                  </div>
                  <div className="mini-toggle-row">
                    <span>Spotify</span>
                    <span className="keycap-badge">{t.controls.popover.exclStatus}</span>
                  </div>
                </>
              )}

              {popTab === 'sys' && (
                <>
                  <div className="mini-toggle-row">
                    <span>{t.controls.popover.sysAxLabel}</span>
                    <span className="keycap-badge">{t.controls.popover.sysAxState}</span>
                  </div>
                  <div className="mini-toggle-row">
                    <span>{t.controls.popover.sysLangLabel}</span>
                    <span className="keycap-badge">{activeLocaleEntry.nativeName}</span>
                  </div>
                  <div className="mini-toggle-row">
                    <span>{t.controls.popover.sysUpdLabel}</span>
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
