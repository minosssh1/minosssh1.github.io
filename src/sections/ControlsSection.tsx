import { useState, type CSSProperties } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { DOCKFLOW_META, MIDDLE_CLICK_ACTIONS, type MiddleClickAction } from '../data/dockflowData';
import { localePath, useI18n } from '../i18n/I18nContext';
import { LOCALE_LIST } from '../i18n/translations';
import { MacAppIcon } from '../components/MacAppIcon';
import { DockFlowLiveWindow } from '../components/DockFlowLiveWindow';

type DemoAppId = 'finder' | 'safari' | 'terminal' | 'notes';

const DOCK_DEMO_APPS: { id: DemoAppId; running: boolean }[] = [
  { id: 'finder', running: true },
  { id: 'safari', running: true },
  { id: 'terminal', running: true },
  { id: 'notes', running: false },
];

type ToastState =
  | { kind: 'initial' }
  | { kind: 'selected'; actionId: MiddleClickAction }
  | { kind: 'fired'; appId: DemoAppId; actionId: MiddleClickAction };

function getCtrlWaveStyle(idx: number, hovered: number | null): CSSProperties | undefined {
  if (hovered === null) {
    return undefined;
  }
  const dist = Math.abs(idx - hovered);
  if (dist === 0) {
    return { '--dock-scale': 1.24, '--dock-lift': '-6px', '--dock-gap': '4px' } as CSSProperties;
  }
  if (dist === 1) {
    return { '--dock-scale': 1.1, '--dock-lift': '-2px', '--dock-gap': '2px' } as CSSProperties;
  }
  return { '--dock-scale': 1, '--dock-lift': '0px', '--dock-gap': '0px' } as CSSProperties;
}

export function ControlsSection() {
  const { locale, t } = useI18n();
  const [action, setAction] = useState<MiddleClickAction>('newWindow');
  const [toastState, setToastState] = useState<ToastState>({ kind: 'initial' });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const activeMeta = MIDDLE_CLICK_ACTIONS.find((a) => a.id === action)!;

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

        {/* Wide card: Authentic mini macOS Dock tray + glass action stack */}
        <div className="controls-wide reveal" data-window-edge>
          <div className="midclick-dock-box" data-window-edge>
            <div>
              <strong>{t.controls.midclickTitle}</strong>
              <p>{t.controls.midclickDesc}</p>
            </div>

            <div className="ctrl-dock-wrap">
              <div
                className="macos-dock-tray ctrl-dock-tray"
                onPointerLeave={() => setHoveredIdx(null)}
              >
                {DOCK_DEMO_APPS.slice(0, 3).map((app, idx) => {
                  const name = getAppName(app.id);
                  return (
                    <button
                      key={app.id}
                      type="button"
                      className="mock-dock__btn macos-dock-btn macos-dock-btn--md"
                      style={getCtrlWaveStyle(idx, hoveredIdx)}
                      onPointerEnter={() => setHoveredIdx(idx)}
                      onClick={() => setToastState({ kind: 'fired', appId: app.id, actionId: action })}
                      onAuxClick={(e) => {
                        if (e.button === 1) {
                          e.preventDefault();
                          setToastState({ kind: 'fired', appId: app.id, actionId: action });
                        }
                      }}
                      aria-label={name}
                    >
                      <span className="mock-dock__tip" aria-hidden="true">{name}</span>
                      <MacAppIcon id={app.id} />
                      {app.running && <span className="mock-dock__dot is-on" />}
                    </button>
                  );
                })}
                <span className="mock-dock__sep" aria-hidden="true" />
                {DOCK_DEMO_APPS.slice(3).map((app, rawIdx) => {
                  const idx = rawIdx + 3;
                  const name = getAppName(app.id);
                  return (
                    <button
                      key={app.id}
                      type="button"
                      className="mock-dock__btn macos-dock-btn macos-dock-btn--md"
                      style={getCtrlWaveStyle(idx, hoveredIdx)}
                      onPointerEnter={() => setHoveredIdx(idx)}
                      onClick={() => setToastState({ kind: 'fired', appId: app.id, actionId: action })}
                      onAuxClick={(e) => {
                        if (e.button === 1) {
                          e.preventDefault();
                          setToastState({ kind: 'fired', appId: app.id, actionId: action });
                        }
                      }}
                      aria-label={name}
                    >
                      <span className="mock-dock__tip" aria-hidden="true">{name}</span>
                      <MacAppIcon id={app.id} />
                    </button>
                  );
                })}
              </div>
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
          <div className="sub-card reveal" data-window-edge>
            <div>
              <h3>{t.controls.langsTitle}</h3>
              <p>{t.controls.langsDesc}</p>
            </div>

            <div className="locale-pills" role="group" aria-label={t.controls.langTabsAria}>
              {LOCALE_LIST.map((loc) => (
                <a
                  key={loc.id}
                  href={localePath(loc.id) + '#controls'}
                  lang={loc.id === 'zh' ? 'zh-Hans' : loc.id}
                  aria-current={locale === loc.id ? 'page' : undefined}
                  className={`locale-btn ${locale === loc.id ? 'is-active' : ''}`}
                >
                  {loc.nativeName}
                </a>
              ))}
            </div>

            <div className="ota-status-card">
              <CheckCircle2 size={18} strokeWidth={1.6} aria-hidden="true" />
              <div>
                <strong>{t.controls.otaTitle}</strong>
                <span>{t.controls.otaSubtitle.replace('{version}', DOCKFLOW_META.version)}</span>
              </div>
            </div>
          </div>

          <div className="sub-card reveal reveal-d1" data-window-edge>
            <div>
              <h3>{t.controls.popoverTitle}</h3>
              <p>{t.controls.popoverDesc}</p>
            </div>

            <div className="popover-live-card-slot">
              <DockFlowLiveWindow variant="card" ariaLabel={t.controls.popoverTitle} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
