import { ChevronDown, Download, ExternalLink } from 'lucide-react';
import { DOCKFLOW_META, FAQ_ITEMS, INSTALL_STEPS } from '../data/dockflowData';

/**
 * Clean editorial heading + compact 3-step install guide inside sticky left aside
 * (replaces Glance's vertical bold-initial F/A/Q heading).
 */
export function FaqSection() {
  return (
    <section id="faq" className="section-faq">
      <div className="site-container faq-grid">
        <aside className="faq-aside reveal">
          <h2 className="faq-title-clean">
            Ответы на
            <br />
            <strong>частые вопросы.</strong>
          </h2>

          <ol className="faq-install">
            {INSTALL_STEPS.map((step) => (
              <li key={step.num} className="faq-install__item">
                <span className="faq-install__num">{step.num}</span>
                <div>
                  <strong>{step.title}</strong>
                  <span>{step.text}</span>
                </div>
              </li>
            ))}
          </ol>

          <div className="faq-aside__actions">
            <a
              href={DOCKFLOW_META.dmgUrl}
              rel="noopener noreferrer"
              className="pill-btn pill-btn--sheen"
              data-sheen-btn
            >
              <Download size={16} aria-hidden="true" />
              <span>Скачать DMG</span>
            </a>
            <a
              href={DOCKFLOW_META.releasesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn pill-btn--glass"
            >
              <span>GitHub</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
        </aside>

        <div className="faq-list reveal reveal-d1">
          {FAQ_ITEMS.map((item) => (
            <details className="faq-item" key={item.q}>
              <summary>
                <span>{item.q}</span>
                <ChevronDown size={20} className="faq-item__chev" aria-hidden="true" />
              </summary>
              <p className="faq-item__body">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
