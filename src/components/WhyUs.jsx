const WHY_ITEMS = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7C1D2E" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
      </svg>
    ),
    title: 'Authentic Origins',
    text: 'Every rug is sourced directly from master weavers in Iran and Turkey, guaranteeing provenance and quality.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7C1D2E" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
      </svg>
    ),
    title: 'Decades of Expertise',
    text: 'Our team brings generations of knowledge to every piece, helping you choose with genuine confidence.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7C1D2E" strokeWidth="1.5">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    ),
    title: 'Loved for Generations',
    text: 'Handcrafted rugs that outlast trends, becoming heirlooms your family will treasure for lifetimes.',
  },
];

export default function WhyUs() {
  return (
    <section className="section-why" id="why">
      <p className="section-label" style={{ textAlign: 'center', fontSize: '0.6rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--burgundy)', marginBottom: '0.75rem' }}>
        Why Concord Rugs
      </p>
      <h2>Chosen by collectors and homes alike</h2>
      <div className="why-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {WHY_ITEMS.map(item => (
          <div className="why-item" key={item.title}>
            <div className="why-icon" style={{ borderColor: 'var(--burgundy)' }}>
              {item.icon}
            </div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
