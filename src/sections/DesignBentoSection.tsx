import { useCallback, useEffect, useRef, useState } from 'react';
import { Wifi } from 'lucide-react';
import { DockFlowMenuIcon } from '../components/MacAppIcon';
import { useI18n } from '../i18n/I18nContext';

type WebkitForceEvent = MouseEvent & { webkitForce?: number };

/**
 * Compact 2-card design row (tall Genie preview window removed for tighter rhythm):
 *   Left:  Native macOS menu-bar utility card
 *   Right: Real cross-device Force Touch pad
 *     - iOS 17.4+ / 18+ Safari: direct full-area <label><input type="checkbox" switch /></label>
 *       so the user's real finger tap fires native hardware Taptic Engine haptics.
 *     - Android Chrome/Edge/Firefox: synchronous navigator.vibrate([18, 22, 14]).
 *     - macOS Safari Force Touch trackpad: webkitmouseforcewillbegin / changed / down / up
 *       maps real finger pressure to --force-p (0..1) and fires deep burst on Force Click.
 */
export function DesignBentoSection() {
  const { t } = useI18n();
  const padRef = useRef<HTMLDivElement | null>(null);
  const [toggles, setToggles] = useState([true, true, true]);
  const [pulseCount, setPulseCount] = useState(0);
  const [pressed, setPressed] = useState(false);

  const fireVibrate = () => {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate([18, 22, 14]);
      } catch {
        // Ignore blocked vibration calls
      }
    }
  };

  const fireHapticPulse = useCallback(() => {
    fireVibrate();
    setPulseCount((c) => c + 1);
    setPressed(true);
    window.setTimeout(() => setPressed(false), 180);
  }, []);

  // Bind macOS Safari Force Touch pressure listeners on the trackpad surface
  useEffect(() => {
    const pad = padRef.current;
    if (!pad) return;

    const setPressure = (p: number) => {
      const clamped = Math.max(0, Math.min(1, p));
      pad.style.setProperty('--force-p', clamped.toFixed(3));
    };

    const onForceWillBegin = (ev: Event) => {
      // Enable continuous Force Touch pressure tracking without Dictionary Lookup popup
      ev.preventDefault();
    };

    const onForceChanged = (ev: Event) => {
      const e = ev as WebkitForceEvent;
      if (typeof e.webkitForce === 'number') {
        // macOS Safari: 1.0 = normal click threshold, 2.0+ = Force Click
        setPressure((e.webkitForce - 0.9) / 1.4);
      }
    };

    const onForceDown = () => {
      setPressure(1);
      fireHapticPulse();
    };

    const onForceReset = () => {
      setPressure(0);
    };

    pad.addEventListener('webkitmouseforcewillbegin', onForceWillBegin);
    pad.addEventListener('webkitmouseforcechanged', onForceChanged);
    pad.addEventListener('webkitmouseforcedown', onForceDown);
    pad.addEventListener('webkitmouseforceup', onForceReset);
    pad.addEventListener('pointerup', onForceReset);
    pad.addEventListener('pointercancel', onForceReset);
    pad.addEventListener('pointerleave', onForceReset);

    return () => {
      pad.removeEventListener('webkitmouseforcewillbegin', onForceWillBegin);
      pad.removeEventListener('webkitmouseforcechanged', onForceChanged);
      pad.removeEventListener('webkitmouseforcedown', onForceDown);
      pad.removeEventListener('webkitmouseforceup', onForceReset);
      pad.removeEventListener('pointerup', onForceReset);
      pad.removeEventListener('pointercancel', onForceReset);
      pad.removeEventListener('pointerleave', onForceReset);
    };
  }, [fireHapticPulse]);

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

        <div className="bento-grid bento-grid--compact">
          {/* Left card: Native macOS menu-bar utility */}
          <div className="bento-card bento-card--native reveal" data-window-edge>
            <div className="native-top-bar" aria-hidden="true">
              <span className="native-top-bar__app">{t.design.nativeTitle}</span>
              <span className="native-top-bar__right">
                <span className="native-top-bar__df is-active">
                  <DockFlowMenuIcon size={12} />
                </span>
                <Wifi size={11} strokeWidth={2} />
                <span>21:25</span>
              </span>
            </div>

            <p className="bento-native-desc">{t.controls.popoverDesc}</p>

            <div className="bento-native-win" data-window-edge aria-label={t.design.nativeWinAria}>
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

          {/* Right card: Real Force Touch / Taptic Engine pad */}
          <div className="bento-card bento-card--haptic reveal reveal-d1" data-window-edge>
            <h3 className="bento-haptic__title">
              <strong>{t.design.hapticStrong}</strong>
              {t.design.hapticAfter}
            </h3>

            <div
              ref={padRef}
              className={`trackpad-pad ${pressed ? 'is-pressed' : ''}`}
              onPointerDown={() => fireVibrate()}
            >
              {/* Direct-hit native iOS 17.4+ switch overlay for real Taptic Engine feedback */}
              <label className="haptic-ios-overlay" aria-label={t.design.hapticAria}>
                <input
                  type="checkbox"
                  className="haptic-ios-input"
                  {...({ switch: '' } as Record<string, string>)}
                  onChange={() => fireHapticPulse()}
                />
              </label>

              <span className="trackpad-reticle" aria-hidden="true" />
              <span className="trackpad-rings" key={pulseCount} aria-hidden="true">
                <span className={`trackpad-ring ${pulseCount > 0 ? 'is-pulsing' : ''}`} />
                <span className={`trackpad-ring trackpad-ring--2 ${pulseCount > 0 ? 'is-pulsing' : ''}`} />
                <span className={`trackpad-ring trackpad-ring--3 ${pulseCount > 0 ? 'is-pulsing' : ''}`} />
              </span>
              <span className="trackpad-label">
                {pulseCount > 0
                  ? t.design.hapticTriggered.replace('{n}', String(pulseCount))
                  : t.design.hapticIdle}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
