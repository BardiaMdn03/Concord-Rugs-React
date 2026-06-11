import { useCart } from '../context/CartContext';

const PersianSVG = () => (
  <svg viewBox="0 0 400 533" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="533" fill="#1A0A2E"/>
    <rect x="12" y="12" width="376" height="509" fill="none" stroke="#C4973A" strokeWidth="3"/>
    <rect x="22" y="22" width="356" height="489" fill="none" stroke="#7C1D2E" strokeWidth="1.5"/>
    <g opacity="0.6">
      <ellipse cx="80" cy="100" rx="20" ry="35" fill="#7C1D2E" transform="rotate(-20 80 100)"/>
      <ellipse cx="80" cy="100" rx="10" ry="18" fill="#C4973A" transform="rotate(-20 80 100)"/>
      <ellipse cx="240" cy="100" rx="20" ry="35" fill="#7C1D2E" transform="rotate(-25 240 100)"/>
      <ellipse cx="240" cy="100" rx="10" ry="18" fill="#C4973A" transform="rotate(-25 240 100)"/>
      <ellipse cx="160" cy="220" rx="20" ry="35" fill="#7C1D2E" transform="rotate(15 160 220)"/>
      <ellipse cx="160" cy="220" rx="10" ry="18" fill="#C4973A" transform="rotate(15 160 220)"/>
      <ellipse cx="320" cy="220" rx="20" ry="35" fill="#7C1D2E" transform="rotate(10 320 220)"/>
      <ellipse cx="320" cy="220" rx="10" ry="18" fill="#C4973A" transform="rotate(10 320 220)"/>
      <ellipse cx="80" cy="340" rx="20" ry="35" fill="#7C1D2E" transform="rotate(20 80 340)"/>
      <ellipse cx="80" cy="340" rx="10" ry="18" fill="#C4973A" transform="rotate(20 80 340)"/>
      <ellipse cx="280" cy="420" rx="20" ry="35" fill="#7C1D2E" transform="rotate(-10 280 420)"/>
      <ellipse cx="280" cy="420" rx="10" ry="18" fill="#C4973A" transform="rotate(-10 280 420)"/>
    </g>
    <circle cx="200" cy="266" r="60" fill="none" stroke="#C4973A" strokeWidth="2" opacity="0.8"/>
    <circle cx="200" cy="266" r="40" fill="#1A0A2E" stroke="#7C1D2E" strokeWidth="1.5"/>
    <circle cx="200" cy="266" r="20" fill="#7C1D2E" opacity="0.8"/>
    <circle cx="200" cy="266" r="8" fill="#C4973A"/>
  </svg>
);

const TurkishSVG = () => (
  <svg viewBox="0 0 400 533" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="533" fill="#2A0E18"/>
    <rect x="12" y="12" width="376" height="509" fill="none" stroke="#C4973A" strokeWidth="3"/>
    <rect x="22" y="22" width="356" height="489" fill="none" stroke="#A0522D" strokeWidth="1.5"/>
    <g opacity="0.65">
      <rect x="60" y="60" width="60" height="60" fill="none" stroke="#C4973A" strokeWidth="1.5" transform="rotate(45 90 90)"/>
      <rect x="200" y="60" width="60" height="60" fill="none" stroke="#C4973A" strokeWidth="1.5" transform="rotate(45 230 90)"/>
      <rect x="60" y="200" width="60" height="60" fill="none" stroke="#C4973A" strokeWidth="1.5" transform="rotate(45 90 230)"/>
      <rect x="200" y="200" width="60" height="60" fill="none" stroke="#C4973A" strokeWidth="1.5" transform="rotate(45 230 230)"/>
      <rect x="60" y="360" width="60" height="60" fill="none" stroke="#C4973A" strokeWidth="1.5" transform="rotate(45 90 390)"/>
      <rect x="200" y="360" width="60" height="60" fill="none" stroke="#C4973A" strokeWidth="1.5" transform="rotate(45 230 390)"/>
      <polygon points="130,90 200,130 130,170 60,130" fill="#A0522D" opacity="0.5"/>
      <polygon points="270,90 340,130 270,170 200,130" fill="#A0522D" opacity="0.5"/>
      <polygon points="130,230 200,270 130,310 60,270" fill="#A0522D" opacity="0.5"/>
      <polygon points="270,230 340,270 270,310 200,270" fill="#A0522D" opacity="0.5"/>
    </g>
    <polygon points="200,196 215,240 200,284 185,240" fill="#C4973A" opacity="0.8"/>
    <polygon points="200,196 215,240 200,284 185,240" fill="#C4973A" opacity="0.8" transform="rotate(60 200 240)"/>
    <polygon points="200,196 215,240 200,284 185,240" fill="#C4973A" opacity="0.8" transform="rotate(120 200 240)"/>
    <circle cx="200" cy="240" r="20" fill="#2A0E18"/>
    <circle cx="200" cy="240" r="12" fill="#C4973A" opacity="0.9"/>
  </svg>
);

const PlaceholderSVG = () => (
  <svg viewBox="0 0 400 533" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="533" fill="#141414"/>
    <rect x="12" y="12" width="376" height="509" fill="none" stroke="rgba(196,151,58,0.3)" strokeWidth="2" strokeDasharray="6 4"/>
    <line x1="40" y1="40" x2="360" y2="493" stroke="rgba(196,151,58,0.07)" strokeWidth="1"/>
    <line x1="360" y1="40" x2="40" y2="493" stroke="rgba(196,151,58,0.07)" strokeWidth="1"/>
    <circle cx="200" cy="266" r="60" fill="none" stroke="rgba(196,151,58,0.2)" strokeWidth="1.5" strokeDasharray="4 4"/>
    <text x="200" y="260" textAnchor="middle" fill="rgba(196,151,58,0.3)" fontFamily="serif" fontSize="12" letterSpacing="2">ADD IMAGE</text>
  </svg>
);

function Card({ tag, name, desc, price, productId, svg, placeholder }) {
  const { addToCart } = useCart();
  const isPlaceholder = placeholder;

  return (
    <div className="collection-card">
      <div className="collection-card-bg">{svg}</div>
      <div
        className="collection-card-overlay"
        style={isPlaceholder ? { background: 'linear-gradient(to top,rgba(18,17,26,0.85) 0%,rgba(18,17,26,0.1) 60%,transparent 100%)' } : undefined}
      />
      <div className="collection-card-content">
        <span
          className="collection-card-tag"
          style={isPlaceholder ? { color: 'rgba(196,151,58,0.45)', borderColor: 'rgba(196,151,58,0.2)' } : undefined}
        >
          {tag}
        </span>
        <h3 style={isPlaceholder ? { color: 'rgba(246,237,216,0.35)' } : undefined}>{name}</h3>
        {desc && (
          <p style={isPlaceholder ? { color: 'rgba(246,237,216,0.25)' } : undefined}>{desc}</p>
        )}
        <div className="card-price">${price.toFixed(2)}</div>
        <button className="card-atc" onClick={() => addToCart(productId)}>+ Add to Cart</button>
      </div>
    </div>
  );
}

function CategorySection({ id, label, labelStyle, children }) {
  return (
    <div className="category-block" id={id}>
      <div className="category-heading">
        <div className="category-heading-line" />
        <span className="category-heading-label" style={labelStyle}>{label}</span>
        <div className="category-heading-line" />
      </div>
      <div className="collections-grid">{children}</div>
    </div>
  );
}

export default function Collections() {
  return (
    <section className="section-collections" id="collections">
      <div className="section-header">
        <p className="section-label" style={{ textAlign: 'center', marginBottom: '0.5rem' }}>Curated Collections</p>
        <h2>Find Your Rug</h2>
        <p>Each piece is one of a kind — explore by tradition</p>
      </div>

      <div className="ornamental-divider" style={{ marginBottom: '3rem' }}>
        <div className="gem" />
        <div className="gem" style={{ background: 'var(--burgundy)' }} />
        <div className="gem" />
      </div>

      <CategorySection
        id="cat-bestsellers"
        label="★ Best Sellers"
        labelStyle={{ color: 'var(--gold-light)', borderColor: 'rgba(224,184,74,0.5)', background: 'rgba(224,184,74,0.08)' }}
      >
        <Card tag="Persian" name="Tabriz Masterworks" desc="Dense floral fields and central medallions in silk and wool." price={9.99} productId={1} svg={<PersianSVG />} />
        <Card tag="Turkish" name="Oushak &amp; Anatolia" desc="Bold geometric medallions from Turkey's ancient weaving heartland." price={9.99} productId={2} svg={<TurkishSVG />} />
        <Card tag="Category" name="Collection Name" desc="Add a short description here." price={9.99} productId={10} svg={<PlaceholderSVG />} placeholder />
      </CategorySection>

      <CategorySection id="cat-persian" label="Persian Rugs">
        <Card tag="Persian" name="Tabriz Masterworks" desc="Dense floral fields and central medallions in silk and wool." price={9.99} productId={1} svg={<PersianSVG />} />
        <Card tag="Persian" name="Collection Name" desc="Add a short description here." price={9.99} productId={3} svg={<PlaceholderSVG />} placeholder />
        <Card tag="Persian" name="Collection Name" desc="Add a short description here." price={9.99} productId={4} svg={<PlaceholderSVG />} placeholder />
      </CategorySection>

      <CategorySection id="cat-turkish" label="Turkish Rugs">
        <Card tag="Turkish" name="Oushak &amp; Anatolia" desc="Bold geometric medallions from Turkey's ancient weaving heartland." price={9.99} productId={2} svg={<TurkishSVG />} />
        <Card tag="Turkish" name="Collection Name" desc="Add a short description here." price={9.99} productId={5} svg={<PlaceholderSVG />} placeholder />
        <Card tag="Turkish" name="Collection Name" desc="Add a short description here." price={9.99} productId={6} svg={<PlaceholderSVG />} placeholder />
      </CategorySection>

      <CategorySection id="cat-other" label="Other">
        <Card tag="Other" name="Collection Name" desc="Add a short description here." price={9.99} productId={7} svg={<PlaceholderSVG />} placeholder />
        <Card tag="Other" name="Collection Name" desc="Add a short description here." price={9.99} productId={8} svg={<PlaceholderSVG />} placeholder />
        <Card tag="Other" name="Collection Name" desc="Add a short description here." price={9.99} productId={9} svg={<PlaceholderSVG />} placeholder />
      </CategorySection>
    </section>
  );
}
