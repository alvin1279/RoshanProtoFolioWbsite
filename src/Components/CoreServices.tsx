import './CoreServices.css';

const CORE_SERVICES = [
  {
    title: "Cybersecurity Solutions",
    desc: "Threat protection, endpoint defense, and proactive monitoring.",
    icon: "fas fa-shield-virus"
  },
  {
    title: "Network Setup & Config",
    desc: "Reliable, encrypted networks optimized for performance.",
    icon: "fas fa-network-wired"
  },
  {
    title: "IT Support Services",
    desc: "24/7 troubleshooting, maintenance, and system updates.",
    icon: "fas fa-headset"
  },
  {
    title: "Security Audits",
    desc: "Identify weaknesses and strengthen your digital footprint.",
    icon: "fas fa-clipboard-list"
  }
];

export default function CoreServices() {
  function getServicesData() {
    return CORE_SERVICES;
  }

  const services = getServicesData();

  return (
    <section id="core-services" className="services-section">
      <div className="section-container">
        <h2 className="heading-cyber text-center mb-16 text-3xl md:text-4xl">
          Our Core Services
        </h2>
        
        <div className="grid-container">
          {services.map((service, index) => (
            <div key={index} className="service-card group">
              <div className="icon-box">
                <i className={service.icon}></i>
              </div>
              <h3 className="heading-cyber text-xl mb-3">{service.title}</h3>
              <p className="service-desc">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}