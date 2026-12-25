import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Download, Pause, Play, RotateCcw } from 'lucide-react';
import { DOCKFLOW_META } from '../data/dockflowData';
import { useI18n } from '../i18n/I18nContext';
import { MonochromeFlowCanvas } from '../components/MonochromeFlowCanvas';
import { MacGenieWindow } from '../components/MacGenieWindow';

type HeroApp = 'DockFlow' | 'Safari' | 'Terminal';

const FALLBACK_X_FRAC: Record<HeroApp, number> = {
  Safari: 0.365,
  DockFlow: 0.435,
  Terminal: 0.505,
};

export function HeroSection() {
  const { t } = useI18n();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dockBtnRefs = useRef<Partial<Record<HeroApp, HTMLButtonElement | null>>>({});

  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(true);
  const [minimized, setMinimized] = useState(false);
  const [activeApp, setActiveApp] = useState<HeroApp>('DockFlow');
  const [targetXFrac, setTargetXFrac] = useState(FALLBACK_X_FRAC.DockFlow);

  const measureIconX = useCallback((app: HeroApp) => {
    const stage = stageRef.current;
    const btn = dockBtnRefs.current[app];
    if (!stage || !btn) return FALLBACK_X_FRAC[app];
    const sr = stage.getBoundingClientRect();
    const br = btn.getBoundingClientRect();
    if (sr.width <= 0) return FALLBACK_X_FRAC[app];
    return (br.left + br.width / 2 - sr.left) / sr.width;
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 }
    );
    io.observe(stage);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const sync = () => setTargetXFrac(measureIconX(activeApp));
    sync();
    window.addEventListener('resize', sync, { passive: true });
    return () => window.removeEventListener('resize', sync);
  }, [activeApp, measureIconX]);

  useEffect(() => {
    if (!playing || !inView) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setMinimized((v) => !v);
      }
    }, 3000);
    return () => window.clearInterval(timer);
  }, [playing, inView]);

  const handleDockClick = (app: HeroApp) => {
    setTargetXFrac(measureIconX(app));
    if (app === activeApp) {
      setMinimized((v) => !v);
    } else {
      setActiveApp(app);
      setMinimized(false);
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="hero__backdrop">
        <MonochromeFlowCanvas variant="hero" />
        <div className="hero__fade" />
      </div>

      <div className="site-container hero__inner">
        <h1 className="hero__title reveal revealed">
          {t.hero.titleLine1}
          <br />
          <span className="hero__title-muted">{t.hero.titleLine2}</span>
        </h1>

        <p className="hero__lead reveal revealed reveal-d1">{t.hero.lead}</p>

        <div className="hero__cta-row reveal revealed reveal-d2">
          <a
            href={DOCKFLOW_META.dmgUrl}
            rel="noopener noreferrer"
            className="pill-btn pill-btn--sheen"
            data-sheen-btn
          >
            <Download size={16} aria-hidden="true" />
            <span>{t.hero.downloadCta}</span>
            <span className="pill-btn__meta">v{DOCKFLOW_META.version}</span>
          </a>

          <a href="#design" className="pill-btn pill-btn--glass">
            <span>{t.hero.exploreCta}</span>
            <ArrowDownRight size={16} aria-hidden="true" />
          </a>

          <a
            href={DOCKFLOW_META.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-btn pill-btn--text"
          >
            <span>{t.hero.githubCta}</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        {/* Interactive 16:9 macOS Desktop Stage with authentic Quartz Genie canvas */}
        <div className="hero-frame reveal revealed reveal-d3">
          <div
            ref={stageRef}
            className="hero-stage"
            role="region"
            aria-label={t.hero.stageAria}
          >
            <div className="macos-menubar">
              <div className="macos-menubar__group">
                <strong>{activeApp}</strong>
                <span className="macos-menubar__extra">{t.hero.menuFile}</span>
                <span className="macos-menubar__extra">{t.hero.menuEdit}</span>
                <span className="macos-menubar__extra">{t.hero.menuWindow}</span>
              </div>

              <div className="macos-menubar__controls">
                <span className="macos-menubar__status">
                  {minimized
                    ? t.hero.statusMinimized
                    : playing
                    ? t.hero.statusAutoplay
                    : t.hero.statusPaused}
                </span>
                <button
                  type="button"
                  className="stage-ctrl-btn"
                  onClick={() => setPlaying((v) => !v)}
                  aria-label={playing ? t.hero.pauseAria : t.hero.playAria}
                >
                  {playing ? <Pause size={12} /> : <Play size={12} />}
                </button>
                <button
                  type="button"
                  className="stage-ctrl-btn"
                  onClick={() => {
                    setMinimized(false);
                    setPlaying(true);
                  }}
                  aria-label={t.hero.replayAria}
                >
                  <RotateCcw size={12} />
                </button>
              </div>
            </div>

            <MacGenieWindow
              variant="hero"
              appName={activeApp}
              minimized={minimized}
              targetXFrac={targetXFrac}
              dockYFrac={0.865}
              ariaLabel={`${activeApp} — ${minimized ? t.hero.windowMinimized : t.hero.windowOpen}`}
              onClick={() => setMinimized((v) => !v)}
            />

            <div className="mock-dock">
              <button
                ref={(el) => {
                  dockBtnRefs.current.Safari = el;
                }}
                type="button"
                className={`mock-dock__btn ${activeApp === 'Safari' ? 'is-active' : ''}`}
                onClick={() => handleDockClick('Safari')}
                aria-label="Safari"
              >
                <img src="./assets/icons/safari.png" alt="" width={40} height={40} decoding="async" />
                <span className={`mock-dock__dot ${activeApp === 'Safari' ? 'is-on' : ''}`} />
              </button>

              <button
                ref={(el) => {
                  dockBtnRefs.current.DockFlow = el;
                }}
                type="button"
                className={`mock-dock__btn ${activeApp === 'DockFlow' ? 'is-active' : ''}`}
                onClick={() => handleDockClick('DockFlow')}
                aria-label={t.hero.dockFlowAria}
              >
                <span
                  className="brand-mark"
                  style={{
                    background: 'transparent',
                    color: activeApp === 'DockFlow' ? '#050506' : '#fff',
                  }}
                >
                  <span className="brand-mark__win" style={{ background: 'currentColor' }} />
                  <span className="brand-mark__dock" style={{ background: 'currentColor' }} />
                </span>
                <span className={`mock-dock__dot ${activeApp === 'DockFlow' ? 'is-on' : ''}`} />
              </button>

              <button
                ref={(el) => {
                  dockBtnRefs.current.Terminal = el;
                }}
                type="button"
                className={`mock-dock__btn ${activeApp === 'Terminal' ? 'is-active' : ''}`}
                onClick={() => handleDockClick('Terminal')}
                aria-label="Terminal"
              >
                <img src="./assets/icons/terminal.png" alt="" width={40} height={40} decoding="async" />
                <span className={`mock-dock__dot ${activeApp === 'Terminal' ? 'is-on' : ''}`} />
              </button>

              <span className="mock-dock__sep" aria-hidden="true" />

              <button
                type="button"
                className="mock-dock__btn"
                onClick={() => setMinimized((v) => !v)}
                aria-label="Finder"
              >
                <img src="./assets/icons/finder.png" alt="" width={40} height={40} decoding="async" />
                <span className="mock-dock__dot" />
              </button>

              <button
                type="button"
                className="mock-dock__btn"
                onClick={() => setMinimized((v) => !v)}
                aria-label={t.hero.notesName}
              >
                <img src="./assets/icons/notes.png" alt="" width={40} height={40} decoding="async" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
