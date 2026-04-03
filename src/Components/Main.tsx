import './Main.css';

export default function Main() {
  return (
    <section id="home" className="hero-section">
      <div className="section-container hero-content">
        <h1 className="hero-title heading-cyber">Secure Your Digital World</h1>
        <p className="hero-subtitle">
          Trusted IT and Cybersecurity Solutions for Businesses and Individuals.
        </p>
        {/* Fixed: was "cta-button", class is defined as "cta-btn" */}
        <a href="#contact" className="cta-btn heading-cyber">Book a Consultation</a>
      </div>
    </section>
  );
}