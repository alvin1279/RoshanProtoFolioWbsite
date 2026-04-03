import "./Services.css";
import { Shield, Mail, Phone } from "../Icons"; 

const SERVICES_DATA = [
  {
    title: "Cybersecurity Solutions",
    desc: "Threat protection, endpoint defense, and proactive monitoring.",
    Icon: Shield
  },
  {
    title: "Secure Communication",
    desc: "Encrypted email servers and protected messaging protocols.",
    Icon: Mail
  },
  {
    title: "24/7 Incident Support",
    desc: "Direct line to our security operations center for immediate response.",
    Icon: Phone
  },
  {
    title: "Network Shielding",
    desc: "Identifying weaknesses and strengthening your digital footprint.",
    Icon: Shield // Reusing Shield or add a fourth icon to your Icons.tsx
  }
];

export default function Services() {
  function getData() {
    return SERVICES_DATA;
  }

  const services = getData();

  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <h2 className="section-title">What We Offer</h2>
        
        <div className="card-grid">
          {services.map((service, index) => {
            const { Icon } = service;
            return (
              <div key={index} className="service-card">
                <div className="card-icon-container">
                  <Icon size={32} className="service-icon-svg" />
                </div>
                <h3 className="card-heading">{service.title}</h3>
                <p className="card-text">{service.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}