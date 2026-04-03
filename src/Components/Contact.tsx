import './Contact.css';

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="section-container">

        <div className="contact-header">
          <span className="tech-mono contact-label">// GET_IN_TOUCH</span>
          <h2 className="heading-cyber contact-title">Let's Talk Security</h2>
          <p className="contact-subtitle">
            Ready to protect your digital assets? Reach out and we'll get back to you within 24 hours.
          </p>
        </div>

        <div className="contact-body">

          {/* Form card — Fixed: was using "contact-layout / form-column" (not in Contact.css) */}
          <div className="contact-form-card">
            <form className="contact-form-inner" onSubmit={(e) => e.preventDefault()}>
              <div className="contact-row">
                <input
                  type="text"
                  /* Fixed: was "input-field" — correct class is "contact-field" */
                  className="contact-field"
                  placeholder="Your Name"
                  required
                />
                <input
                  type="email"
                  className="contact-field"
                  placeholder="Email Address"
                  required
                />
              </div>
              <textarea
                className="contact-field contact-textarea"
                placeholder="Tell us about your security needs..."
                required
              />
              <button type="submit" className="submit-btn">
                Send Message
              </button>
            </form>

            {/* Fixed: was "status-box" (not in Contact.css) — correct class is "status-badge" */}
            <div className="status-badge">
              <span className="status-dot" />
              <span className="tech-mono status-text">System Online — Available for Consultation</span>
            </div>
          </div>

          {/* Contact info */}
          <div className="contact-info">
            <div className="info-item">
              <span className="info-icon">✉</span>
              <div>
                <p className="info-label tech-mono">Email</p>
                <p className="info-value">info@nexussecutech.com</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">✆</span>
              <div>
                <p className="info-label tech-mono">Phone</p>
                <p className="info-value">+1 800 000 000</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">◎</span>
              <div>
                <p className="info-label tech-mono">Location</p>
                <p className="info-value">Virtual HQ — North America</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}