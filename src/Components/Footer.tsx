import "./Footer.css";

export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo-text">NEXUS</span>
          <span className="footer-logo-accent">SECUTECH</span>
        </div>
        <p className="footer-tagline tech-mono">
          // Securing Digital Infrastructure — North America
        </p>
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Nexus SecuTech Solutions. All rights reserved.
        </p>
      </div>
    </footer>
  );
}