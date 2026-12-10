
import {
  ExternalLink,
  ArrowUpRight,
  FolderCode
} from 'lucide-react';

const Github = () => (
  <svg xmlns="http://github.com/sharmaayan005/beep " width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

import './Projects.css';

function Projects() {

  const projects = [
    {
      number: '01',
      title: 'THE SHARMA GRAND HOTEL',
      category: 'HOTEL MANAGEMENT SYSTEM',
      description:
        'A full-stack hotel booking and management platform featuring user authentication, room management, online booking, banquet venue management and event services.',
      image: '/projects/THE SHARMA GRAND HOTEL.png',
      fallback: 'Luxury Hotel Booking',
      technologies: [
        'PHP',
        'MySQL',
        'HTML',
        'CSS',
        'JavaScript'
      ],
      github: '',
      demo: 'https://hotel-management-system-nrrb.onrender.com/'
    },

    {
      number: '02',
      title: 'ERP MANAGEMENT SYSTEM',
      category: 'EDUCATIONAL MANAGEMENT',
      description:
        'An educational ERP system designed to manage academic departments, courses, faculty records and administrative operations through a centralized platform.',
      image: '/projects/ERP MANAGEMENT SYSTEM.png',
      fallback: 'Academic ERP Dashboard',
      technologies: [
        'PHP',
        'MySQL',
        'HTML',
        'CSS',
        'JavaScript'
      ],
      github: '',
      demo: 'https://dbsis-version-1.onrender.com/'
    },

    {
      number: '03',
      title: 'INSTITUTE EVENT MANAGEMENT',
      category: 'EVENT MANAGEMENT SYSTEM',
      description:
        'A centralized web-based management system designed to manage institutional events, approvals, scheduling, evidence collection, quality compliance, and analytics through a single administrative dashboard.',
      image: '/projects/INSTITUTE EVENT MANAGEMENT.png',
      fallback: 'Event Management Soring',
      technologies: [
        'HTML',
        'JavaScript',
        'CSS',
        'React.js'
        
      ],
      github: '',
      demo: 'https://emp-pimr.netlify.app/'
    },

    {
      number: '04',
      title: 'SPANDAN 2026',
      category: 'COLLEGE EVENT WEBSITE',
      description:
        'A modern college event website built to present event information and create an engaging digital experience for participants.',
      image: '/projects/SPANDAN 2026.png',
      fallback: 'College Fest Website',
      technologies: [
        'React.js',
        'Vite',
        'JavaScript',
        'CSS'
      ],
      github: '',
      demo: 'https://spandan-2k26.netlify.app/'
    }
  ];

  return (
    <section className="projects-section" id="projects">

      <div className="projects-container">

        {/* SECTION HEADING */}

        <div className="projects-heading">

          <div>
            <span>MY PORTFOLIO</span>
            <h2>Featured Projects</h2>
            <p>
              Some of my recent work and development projects.
            </p>
          </div>

          <div className="projects-count">
            <FolderCode size={20} />
            <span>04 PROJECTS</span>
          </div>

        </div>

        {/* PROJECT CARDS */}

        <div className="projects-grid">

          {projects.map((project) => (

            <article className="project-card" key={project.number}>

              {/* PROJECT IMAGE */}

              <div className="project-image">

                <div className="project-fallback">
                  <FolderCode size={42} />
                  <span>{project.fallback}</span>
                </div>

                <img
                  src={project.image}
                  alt={`${project.title} project screenshot`}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />

                <span className="project-number">
                  {project.number}
                </span>

                <a
                  href={project.demo || '#contact'}
                  target={project.demo ? '_blank' : undefined}
                  rel={project.demo ? 'noreferrer' : undefined}
                  className="project-image-link"
                  aria-label={project.demo ? `Open ${project.title}` : `Discuss ${project.title}`}
                >
                  <ArrowUpRight size={20} />
                </a>

              </div>

              {/* PROJECT DETAILS */}

              <div className="project-details">

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                {/* TECHNOLOGY TAGS */}

                <div className="project-technologies">

                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}

                </div>

                {/* PROJECT LINKS */}

                {(project.github || project.demo) && (

                  <div className="project-actions">

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Github size={15} />
                        GitHub
                      </a>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <ExternalLink size={15} />
                        Live Demo
                      </a>
                    )}

                  </div>

                )}

              </div>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;
