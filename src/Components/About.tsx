import './About.css';

export default function About() {
  const features = [
    "24/7 Protection",
    "Scalable Growth",
    "Client-First Approach"
  ];

  return (
    <section id="about" className="about-section">
      <div className="section-container about-grid">
        <div className="about-content">
          <span className="tech-mono text-[var(--color-deep-space-blue-500)] mb-2 block">
            // CORE_MISSION
          </span>
          <h2 className="heading-cyber text-4xl mb-6">Nexus SecuTech</h2>
          <p className="about-description">
            Nexus SecuTech Solutions provides reliable IT and cybersecurity services 
            designed to protect digital systems and ensure smooth operations. 
            We focus on delivering secure, efficient, and scalable solutions for 
            modern businesses.
          </p>
          <ul className="about-feature-list">
            {features.map((feature, index) => (
              <li key={index} className="feature-item">
                <span className="feature-bullet">//</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <div className="about-visual glass-panel">
          <div className="visual-overlay">
            <span className="tech-mono text-[var(--color-slate-grey-800)]">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe7SWvH2S_pQ8HBD6729LVoaLzc8-tOY57-g&s" alt="Just put an image here" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}