import { useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Cpu,
  Feather,
  Layers,
  Lock,
  Plus,
  RefreshCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import { ARCHITECTURE_CARDS, DOCKFLOW_META, type ArchitectureCard } from '../data/dockflowData';
import { useI18n } from '../i18n/I18nContext';
import type { SiteTranslation } from '../i18n/translations';

function renderIcon(kind: ArchitectureCard['icon']) {
  const props = { size: 26, strokeWidth: 1.75 };
  switch (kind) {
    case 'cpu':
      return <Cpu {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'check':
      return <CheckCircle2 {...props} />;
    case 'lock':
      return <Lock {...props} />;
    case 'refresh':
      return <RefreshCw {...props} />;
    case 'feather':
      return <Feather {...props} />;
    case 'layers':
      return <Layers {...props} />;
  }
}

export function ArchitectureBandSection() {
  const { t } = useI18n();
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const toggleFlip = (id: string) => {
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollCarousel = (dir: -1 | 1) => {
    carouselRef.current?.scrollBy({ left: dir * 404, behavior: 'smooth' });
  };

  const copySha = async () => {
    try {
      await navigator.clipboard.writeText(DOCKFLOW_META.dmgSha256);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="architecture" className="band-section">
      <div className="band-section__bg" aria-hidden="true" />

      <div className="band-section__inner">
        <div className="site-container band-head">
          <h2 className="section-heading reveal" style={{ marginBottom: 0 }}>
            <strong>{t.architecture.headingS1}</strong>
            {t.architecture.headingMid1}
            <strong>{t.architecture.headingS2}</strong>
            <br />
            {t.architecture.headingLine2}
            <br />
            <strong>{t.architecture.headingS3}</strong>
            {t.architecture.headingAfter3}
          </h2>

          <div className="carousel-arrows reveal reveal-d1">
            <button
              type="button"
              className="carousel-arrow"
              onClick={() => scrollCarousel(-1)}
              aria-label={t.architecture.prevAria}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="carousel-arrow"
              onClick={() => scrollCarousel(1)}
              aria-label={t.architecture.nextAria}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="carousel-viewport reveal" ref={carouselRef}>
          <div className="carousel-track">
            {ARCHITECTURE_CARDS.map((card, idx) => {
              const isFlipped = !!flipped[card.id];
              const cardText =
                t.architecture.cards[
                  card.id as keyof SiteTranslation['architecture']['cards']
                ];
              return (
                <article
                  key={card.id}
                  className={`flip-card ${card.isSecurityCard ? 'flip-card--security' : ''} ${
                    isFlipped ? 'is-flipped' : ''
                  }`}
                  style={{ ['--entry-delay' as string]: `${idx * 65}ms` }}
                >
                  <div className="flip-card__inner">
                    <div className="flip-card__face">
                      <div>
                        <div className="flip-card__top">
                          <div className="flip-card__icon" aria-hidden="true">
                            {renderIcon(card.icon)}
                          </div>
                          <span className="flip-card__num">{card.num}</span>
                        </div>
                        <h3 className="flip-card__title">{cardText.title}</h3>
                        <p className="flip-card__sub">{cardText.subtitle}</p>
                      </div>

                      <button
                        type="button"
                        className="flip-card__pill-btn"
                        onClick={() => toggleFlip(card.id)}
                        aria-label={t.architecture.moreAria.replace('{title}', cardText.title)}
                      >
                        <span>{t.architecture.moreBtn}</span>
                        <Plus size={15} />
                      </button>
                    </div>

                    <div className="flip-card__face flip-card__face--back">
                      <div>
                        <div className="flip-card__top">
                          <span className="flip-card__num">{card.num}</span>
                        </div>
                        <h3 className="flip-card__title" style={{ marginTop: 14 }}>
                          {cardText.title}
                        </h3>
                        <p className="flip-card__back-text">{cardText.backText}</p>

                        {card.isSecurityCard && (
                          <div className="card-sha-block" onClick={(e) => e.stopPropagation()}>
                            <div className="card-sha-block__head">
                              <span>SHA-256 · DockFlow-Installer.dmg</span>
                              <button
                                type="button"
                                className="verify-copy-btn"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  copySha();
                                }}
                                aria-label={t.architecture.copyAria}
                              >
                                {copied ? <Check size={13} /> : <Copy size={13} />}
                                <span>{copied ? t.architecture.copiedBtn : t.architecture.copyBtn}</span>
                              </button>
                            </div>
                            <code className="sha-line sha-line--compact">
                              {DOCKFLOW_META.dmgSha256}
                            </code>
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        className="flip-card__pill-btn"
                        onClick={() => toggleFlip(card.id)}
                        aria-label={t.architecture.closeAria}
                      >
                        <span>{t.architecture.closeBtn}</span>
                        <X size={15} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
