import { useRef, useState } from 'react';
import { MacGenieWindow } from '../components/MacGenieWindow';
import { useI18n } from '../i18n/I18nContext';

/**
 * Inverted bento rhythm (2 stacked tactile cards LEFT, tall interactive Genie stage RIGHT)
 * with authentic macOS Genie canvas warp + real vibration fallback on Force Touch card.
 */
export function DesignBentoSection() {
  const { t } = useI18n();
  const [mode, setMode] = useState<'genie' | 'instant'>('genie');
  const [minimized, setMinimized] = useState(false);
  const [toggles, setToggles] = useState([true, true, true]);
  const [pulseCount, setPulseCount] = useState(0);
  const [pressed, setPressed] = useState(false);
  const iosSwitchLabelRef = useRef<HTMLLabelElement | null>(null);

  const toggleMode = (next: 'genie' | 'instant') => {
    setMode(next);
    setMinimized(true);
    window.setTimeout(() => setMinimized(false), next === 'genie' ? 680 : 240);
  };

  const triggerHaptic = () => {
    setPulseCount((c) => c + 1);
    setPressed(true);
    window.setTimeout(() => setPressed(false), 180);

    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate([18, 24, 12]);
      } catch {
        // Ignore blocked vibration calls
      }
    }

    iosSwitchLabelRef.current?.click();
  };

  return (
    <section id="design" className="section-design">
      <div className="site-container">
        <h2 className="section-heading reveal">
          {t.design.headingBefore1}
          <strong>{t.design.headingStrong1}</strong>
          {t.design.headingMid}
          <br />
          <strong>{t.design.headingStrong2}</strong>
          {t.design.headingAfter2}
        </h2>

        <div className="bento-grid bento-grid--flipped">
          {/* Left-top card: Native macOS menu-bar utility */}
          <div className="bento-card bento-card--native reveal">
            <div className="bento-native-head">
              <h3 className="bento-card__title-side">{t.design.nativeTitle}</h3>
            </div>

            <div className="bento-native-win" aria-label={t.design.nativeWinAria}>
              {t.design.nativeToggles.map((label, idx) => (
                <div className="mini-toggle-row" key={idx}>
                  <span>{label}</span>
                  <button
                    type="button"
                    className={`mini-sw ${toggles[idx] ? 'is-on' : ''}`}
                    aria-label={label}
                    aria-pressed={toggles[idx]}
                    onClick={() =>
                      setToggles((prev) => prev.map((v, i) => (i === idx ? !v : v)))
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Left-bottom card: Force Touch interactive trackpad with real vibration trigger */}
          <div
            className="bento-card bento-card--haptic reveal reveal-d1"
            onClick={triggerHaptic}
            role="button"
            tabIndex={0}
            aria-label={t.design.hapticAria}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                triggerHaptic();
              }
            }}
          >
            <label
              ref={iosSwitchLabelRef}
              className="sr-only-haptic"
              aria-hidden="true"
              onClick={(e) => e.stopPropagation()}
            >
              <input type="checkbox" {...({ switch: '' } as Record<string, string>)} tabIndex={-1} />
            </label>

            <h3 className="bento-haptic__title">
              <strong>{t.design.hapticStrong}</strong>
              {t.design.hapticAfter}
            </h3>

            <div className={`trackpad-pad ${pressed ? 'is-pressed' : ''}`} key={pulseCount}>
              <span className={`trackpad-ring ${pulseCount > 0 ? 'is-pulsing' : ''}`} />
              <span className={`trackpad-ring trackpad-ring--2 ${pulseCount > 0 ? 'is-pulsing' : ''}`} />
              <span className={`trackpad-ring trackpad-ring--3 ${pulseCount > 0 ? 'is-pulsing' : ''}`} />
              <span className="trackpad-label">
                {pulseCount > 0
                  ? t.design.hapticTriggered.replace('{n}', String(pulseCount))
                  : t.design.hapticIdle}
              </span>
            </div>
          </div>

          {/* Right tall interactive card: authentic macOS Genie vs Instant playground */}
          <div className="bento-card bento-card--tall reveal reveal-d2">
            <div className="card-menubar" aria-hidden="true">
              <span>DockFlow</span>
              <span>
                {t.design.modePrefix} · {mode === 'genie' ? t.design.modeGenie : t.design.modeInstant}
              </span>
            </div>

            <div className="bento-tall__stage">
              <MacGenieWindow
                variant="compact"
                mode={mode}
                appName="DockFlow"
                minimized={minimized}
                targetXFrac={0.5}
                dockYFrac={0.73}
                ariaLabel={`DockFlow — ${minimized ? t.hero.windowMinimized : t.hero.windowOpen}`}
                onClick={() => setMinimized((v) => !v)}
              />

              <div className="genie-demo-dock">
                <button
                  type="button"
                  className="mock-dock__btn"
                  style={{ width: 38, height: 38 }}
                  onClick={() => setMinimized((v) => !v)}
                  aria-label="Safari"
                >
                  <img src="./assets/icons/safari.png" alt="" width={29} height={29} loading="lazy" decoding="async" />
                </button>
                <button
                  type="button"
                  className="mock-dock__btn is-active"
                  style={{ width: 42, height: 42 }}
                  onClick={() => setMinimized((v) => !v)}
                  aria-label={t.design.toggleMinimizeAria}
                >
                  <span className="brand-mark" style={{ background: 'transparent', color: '#050506' }}>
                    <span className="brand-mark__win" />
                    <span className="brand-mark__dock" />
                  </span>
                  <span className="mock-dock__dot is-on" />
                </button>
                <button
                  type="button"
                  className="mock-dock__btn"
                  style={{ width: 38, height: 38 }}
                  onClick={() => setMinimized((v) => !v)}
                  aria-label="Terminal"
                >
                  <img src="./assets/icons/terminal.png" alt="" width={29} height={29} loading="lazy" decoding="async" />
                </button>
              </div>
            </div>

            <div className="bento-tall__footer">
              <p className="bento-tall__caption">
                <strong>{t.design.genieCaptionStrong}</strong>
                {t.design.genieCaptionAfter}
              </p>

              <div
                className={`seg-toggle ${mode === 'instant' ? 'is-right' : ''}`}
                role="radiogroup"
                aria-label={t.design.modeGroupAria}
              >
                <span className="seg-toggle__thumb" aria-hidden="true" />
                <button
                  type="button"
                  role="radio"
                  aria-checked={mode === 'genie'}
                  className={`seg-toggle__btn ${mode === 'genie' ? 'is-active' : ''}`}
                  onClick={() => toggleMode('genie')}
                >
                  {t.design.modeGenie}
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={mode === 'instant'}
                  className={`seg-toggle__btn ${mode === 'instant' ? 'is-active' : ''}`}
                  onClick={() => toggleMode('instant')}
                >
                  {t.design.modeInstant}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
