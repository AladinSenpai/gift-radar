import { useState } from "react";
import { buildAmzUrl } from "../data";

function generateJustification(product, overlaps, budget) {
  let text = `Hits your budget target beautifully (within $${Math.abs(product.price - budget)}). `;
  if (overlaps > 0) text += `Directly aligns with their interest in ${product.tags[0]}. `;
  text += `Currently trending as a top gift in the ${product.category} category for 2026.`;
  return text;
}

export default function Results({ matches, budget, onOpenSpecs, onReset }) {
  const [copied, setCopied] = useState(false);
  const hero = matches[0];
  const alts = matches.slice(1);

  function copyLink() {
    const url = window.location.href.split('?')[0] + "?shared=true";
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    });
  }

  return (
    <>
      <div className="results-header">
        <h2>Your Top Perfect Matches</h2>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>Curated uniquely based on your answers.</p>
      </div>

      <div id="results-container">
        {/* Hero match */}
        <div className="card hero-match">
          <div className="hero-badge">
            <i className="fa-solid fa-trophy"></i> #1 Match
          </div>
          <div className="hero-content">
            <div className="hero-icon">
              <i className={`fa-solid ${hero.product.icon}`}></i>
            </div>
            <div className="hero-details">
              <div className="hero-title" onClick={() => onOpenSpecs(hero.product)}>
                {hero.product.title}
              </div>
              <div className="hero-price">${hero.product.price}</div>
              <div className="hero-justification">
                <strong>Why this fits:</strong> {generateJustification(hero.product, hero.overlaps, budget)}
              </div>
              <div className="hero-actions">
                <a href={buildAmzUrl(hero.product.query)} target="_blank" rel="noreferrer" className="btn btn-primary">
                  View on Amazon <i className="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
                <button className="btn btn-secondary" onClick={() => onOpenSpecs(hero.product)}>
                  Quick Specs
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Alt matches */}
        <div className="alt-matches-grid">
          {alts.map((alt, idx) => (
            <div key={alt.product.id} className="card alt-card" onClick={() => onOpenSpecs(alt.product)}>
              <div className="alt-icon"><i className={`fa-solid ${alt.product.icon}`}></i></div>
              <div className="alt-details">
                <div style={{ fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: 700, textTransform: 'uppercase', marginBottom: 4 }}>
                  Rank #{idx + 2}
                </div>
                <div className="alt-title">{alt.product.title}</div>
                <div className="alt-price">${alt.product.price}</div>
                <a
                  href={buildAmzUrl(alt.product.query)}
                  target="_blank"
                  rel="noreferrer"
                  style={{ fontSize: '0.85rem', fontWeight: 600 }}
                  onClick={e => e.stopPropagation()}
                >
                  View on Amazon →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="share-container">
        <button className="btn btn-secondary" onClick={copyLink}>
          <i className="fa-solid fa-link"></i> Share this recommendation list
        </button>
        {copied && (
          <div style={{ marginTop: 12, fontWeight: 500, color: '#10B981' }}>
            Link copied to clipboard!
          </div>
        )}
      </div>
    </>
  );
}
