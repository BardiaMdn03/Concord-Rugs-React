import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [newsletter, setNewsletter] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="section-contact" id="contact">
      <div className="contact-info">
        <p className="section-label">Get in Touch</p>
        <h2>We'd love to help you find the right rug</h2>
        <p>Whether you're furnishing a new home, seeking a collector's piece, or looking for rug restoration advice — reach out. Every inquiry is answered personally.</p>

        <div className="contact-detail">
          <div className="contact-detail-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C4973A" strokeWidth="1.5">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
          </div>
          <div className="contact-detail-text">
            <span className="contact-detail-label">Location</span>
            Concord, Ontario · Greater Toronto Area, Canada
          </div>
        </div>

        <div className="contact-detail">
          <div className="contact-detail-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C4973A" strokeWidth="1.5">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.28h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l.77-.77a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
          </div>
          <div className="contact-detail-text">
            <span className="contact-detail-label">Phone</span>
            Available upon request
          </div>
        </div>

        <div className="contact-detail">
          <div className="contact-detail-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C4973A" strokeWidth="1.5">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
          </div>
          <div className="contact-detail-text">
            <span className="contact-detail-label">Email</span>
            concordrugsinc.ca
          </div>
        </div>
      </div>

      <div className="contact-form">
        <div className="form-row">
          <input type="text" placeholder="First Name" />
          <input type="text" placeholder="Last Name" />
        </div>
        <input type="email" placeholder="Email Address" />
        <select defaultValue="">
          <option value="" disabled>I'm interested in…</option>
          <option>Persian Rugs</option>
          <option>Turkish Rugs</option>
          <option>Silk Collection</option>
          <option>Kilim &amp; Flatweave</option>
          <option>Antique &amp; Vintage</option>
          <option>Rug Appraisal</option>
          <option>General Inquiry</option>
        </select>
        <textarea placeholder="Tell us about your space, style, or what you're looking for…" />
        <label className="form-consent-label">
          <input
            type="checkbox"
            checked={newsletter}
            onChange={e => setNewsletter(e.target.checked)}
          />
          Sign up for new arrivals and events
        </label>
        <button
          className="btn-submit"
          type="button"
          onClick={handleSubmit}
          style={submitted ? { background: 'var(--teal)', color: 'var(--ivory)' } : {}}
        >
          {submitted ? 'Inquiry Sent ✓' : 'Send Inquiry'}
        </button>
      </div>
    </section>
  );
}
