
import {
  CodeXml,
  Monitor,
  Server,
  Database,
  ArrowRight
} from 'lucide-react';

import './Services.css';

function Services() {

  const services = [
    {
      icon: <CodeXml />,
      title: 'Web Development',
      description:
        'Building modern, responsive and user-friendly websites with clean code and professional design.',
      technologies: 'HTML, CSS, JavaScript'
    },
    {
      icon: <Monitor />,
      title: 'Frontend Development',
      description:
        'Creating attractive and interactive user interfaces with responsive layouts and smooth experiences.',
      technologies: 'React.js, JavaScript, CSS'
    },
    {
      icon: <Server />,
      title: 'Backend Development',
      description:
        'Developing server-side applications, REST APIs and reliable backend functionality.',
      technologies: 'Node.js, Express.js, PHP'
    },
    {
      icon: <Database />,
      title: 'Database Design',
      description:
        'Designing structured databases and managing application data efficiently and securely.',
      technologies: 'MySQL, SQL'
    }
  ];

  return (
    <section className="services-section" id="services">

      <div className="services-container">

        {/* SECTION HEADING */}

        <div className="services-heading">
          <span>WHAT I DO</span>
          <h2>My Services</h2>
          <p>
            Building digital experiences with modern technologies
            and creative solutions.
          </p>
        </div>

        {/* SERVICES CARDS */}

        <div className="services-grid">

          {services.map((service, index) => (

            <div className="service-card" key={index}>

              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p className="service-description">
                {service.description}
              </p>

              <span className="service-tech">
                {service.technologies}
              </span>

              <a href="#contact" className="service-link">
                LEARN MORE
                <ArrowRight size={14} />
              </a>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Services;
