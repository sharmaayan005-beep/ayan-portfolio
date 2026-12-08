
import {
  User,
  GraduationCap,
  Code2,
  BriefcaseBusiness,
  MapPin,
  Mail,
  CheckCircle2,
  Download,
  Laptop
} from 'lucide-react';

import './About.css';

function About() {

  const stats = [
    {
      number: '4+',
      label: 'Development Projects',
      icon: <BriefcaseBusiness />
    },
    {
      number: '10+',
      label: 'Technologies Explored',
      icon: <Code2 />
    },
    {
      number: 'BCA',
      label: 'Academic Background',
      icon: <GraduationCap />
    }
  ];

  const details = [
    {
      icon: <User />,
      label: 'Name',
      value: 'Ayan Sharma'
    },
    {
      icon: <GraduationCap />,
      label: 'Education',
      value: 'Bachelor of Computer Applications'
    },
    {
      icon: <MapPin />,
      label: 'Institute',
      value: ' Prestige Institute of Management and Research, Gwalior'
    },
    {
      icon: <Laptop />,
      label: 'Specialization',
      value: 'Full-Stack Web Development'
    },
    {
      icon: <Mail />,
      label: 'Email',
      value: 'sharmaayan005@gmail.com'
    },
    {
      icon: <CheckCircle2 />,
      label: 'Current Focus',
      value: 'Building Real-World Projects'
    }
  ];

  return (
    <section className="about-section" id="about">

      <div className="about-container">

        {/* SECTION HEADING */}

        <div className="section-heading">
          <span>ABOUT ME</span>
          <h2>Building Digital Solutions</h2>
          <p>That Make a Difference</p>
        </div>

        <div className="about-grid">

          {/* LEFT CONTENT */}

          <div className="about-content">

            <p className="about-description">
              Hello! I'm <strong>Ayan Sharma</strong>, a
              Bachelor of Computer Applications (BCA) student
              at Prestige Institute of Management and Research,
              Gwalior.

              <br /><br />

              I'm passionate about Full-Stack Web Development
              and enjoy building modern, responsive and
              user-friendly web applications.

              <br /><br />

              I work with technologies like HTML, CSS,
              JavaScript, React.js, Node.js and MySQL.
              I also enjoy working with PHP and databases
              to develop complete web solutions.

              <br /><br />

              My goal is to continuously improve my development
              skills, solve real-world problems and create
              meaningful digital experiences.
            </p>

            {/* STATISTICS */}

            <div className="about-stats">

              {stats.map((stat, index) => (
                <div className="stat-card" key={index}>

                  <div className="stat-icon">
                    {stat.icon}
                  </div>

                  <h3>{stat.number}</h3>

                  <p>{stat.label}</p>

                </div>
              ))}

            </div>

            {/* RESUME BUTTON */}

            <a
              href="/Ayan-Sharma-Resume.pdf"
              className="resume-button"
              download
            >
              DOWNLOAD MY RESUME
              <Download size={16} />
            </a>

          </div>

          {/* RIGHT INFORMATION CARD */}

          <div className="about-right">

            <div className="about-info-card">

              <div className="info-card-heading">
                <User size={20} />
                <h3>Personal Information</h3>
              </div>

              {details.map((item, index) => (
                <div className="info-item" key={index}>

                  <div className="info-icon">
                    {item.icon}
                  </div>

                  <div className="info-text">
                    <span>{item.label}</span>
                    <p>{item.value}</p>
                  </div>

                </div>
              ))}

            </div>

            {/* SIGNATURE */}

            <div className="about-signature">
              <span>Ayan Sharma</span>
              <p>Full-Stack Developer</p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
