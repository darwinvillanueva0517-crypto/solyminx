import './NovemberMemorialSection.css';

function NovemberPrice({ bouquet }) {
  if (!bouquet.salePrice) {
    return <span className="november-card-price">{bouquet.price}</span>;
  }

  return (
    <span className="november-card-price-group">
      <span className="november-card-price-original">{bouquet.price}</span>
      <span className="november-card-price">{bouquet.salePrice}</span>
    </span>
  );
}

export default function NovemberMemorialSection({ bouquets, isPreviewSample = false, onSelect }) {
  return (
    <section className="november-memorial-section reveal" aria-labelledby="november-memorial-title">
      <div className="november-glow november-glow-left" aria-hidden="true" />
      <div className="november-glow november-glow-right" aria-hidden="true" />

      <header className="november-header">
        <span className="november-eyebrow">November 1 Collection</span>
        <h2 id="november-memorial-title">
          Flowers of <em>Remembrance</em>
        </h2>
        <p>
          Thoughtfully arranged blooms for honoring cherished memories and the people we hold close.
        </p>
        <span className="november-divider" aria-hidden="true"><i />✦<i /></span>
        {isPreviewSample && <span className="november-preview-label">Preview only · sample bouquets</span>}
      </header>

      <div className={`november-grid${bouquets.length === 0 ? ' is-empty' : ''}`}>
        {bouquets.length === 0 ? (
          <div className="november-empty-space" aria-hidden="true">
            <span />
          </div>
        ) : bouquets.map((bouquet, index) => (
          <article
            className={`november-card reveal reveal-delay-${Math.min(index + 1, 3)}`}
            key={bouquet.id}
          >
            <button
              type="button"
              className="november-card-button"
              onClick={() => onSelect(bouquet)}
              aria-label={`View ${bouquet.name} ${bouquet.number || bouquet.computedNumber || ''}`.trim()}
            >
              <span className="november-image-wrap">
                <img
                  src={bouquet.image}
                  alt={`${bouquet.name} ${bouquet.number || bouquet.computedNumber || ''}`.trim()}
                  loading="lazy"
                />
                {!bouquet.isAvailable && <span className="november-unavailable">Not Available</span>}
              </span>
              <span className="november-card-body">
                <span className="november-card-kicker">
                  {isPreviewSample ? 'Preview Arrangement' : 'Memorial Collection'}
                </span>
                <span className="november-card-row">
                  <strong>{bouquet.name} {bouquet.number || bouquet.computedNumber}</strong>
                  <NovemberPrice bouquet={bouquet} />
                </span>
                <span className="november-card-flowers">
                  {(bouquet.mainFlowers || []).slice(0, 3).join(' · ') || 'Thoughtfully handcrafted blooms'}
                </span>
                <span className="november-card-link">View arrangement <span aria-hidden="true">→</span></span>
              </span>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
