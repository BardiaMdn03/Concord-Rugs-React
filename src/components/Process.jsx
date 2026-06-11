const STEPS = [
  { num: 'I',   title: 'Browse or Visit',       text: 'Explore our inventory online or come see the rugs in person — touch the pile, see the colours in real light.' },
  { num: 'II',  title: 'Expert Consultation',   text: 'Our team walks you through origin, age, knot count, dye history, and how each piece will age in your space.' },
  { num: 'III', title: 'Yours, Forever',         text: 'Once you\'ve chosen, we handle delivery and provide care guidance so your rug lasts for generations.' },
];

export default function Process() {
  return (
    <section className="section-process" id="process">
      <div className="section-header">
        <p className="section-label" style={{ textAlign: 'center', marginBottom: '0.5rem' }}>How It Works</p>
        <h2>From loom to living room</h2>
      </div>
      <div className="process-steps" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {STEPS.map(step => (
          <div className="process-step" key={step.num}>
            <div className="step-number">{step.num}</div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
