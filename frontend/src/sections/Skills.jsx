
import {
  Code2,
  Globe,
  Database,
  Server,
  Braces,
  Terminal,
  GitBranch,
  Wind,
  Zap,
  FileCode,
  Layers
} from 'lucide-react';

const Github = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

import './Skills.css';

function Skills() {

  // These are initial self-assessment values.
  // Adjust them according to your actual proficiency.

  const skills = [
    { name: 'HTML / CSS', level: 85 },
    { name: 'JavaScript', level: 75 },
    { name: 'React.js', level: 70 },
    { name: 'Node.js / Express', level: 65 },
    { name: 'MySQL / SQL', level: 75 },
    { name: 'PHP', level: 65 }
  ];

  const technologies = [
    { name: 'HTML5', icon: <Globe />, className: 'html' },
    { name: 'CSS3', icon: <FileCode />, className: 'css' },
    { name: 'JavaScript', icon: <Braces />, className: 'javascript' },
    { name: 'React.js', icon: <Code2 />, className: 'react' },

    { name: 'Node.js', icon: <Server />, className: 'node' },
    { name: 'Express.js', icon: <Terminal />, className: 'express' },
    { name: 'MySQL', icon: <Database />, className: 'mysql' },
    { name: 'PHP', icon: <Code2 />, className: 'php' },

    { name: 'Git', icon: <GitBranch />, className: 'git' },
    { name: 'GitHub', icon: <Github />, className: 'github' },
    { name: 'Tailwind CSS', icon: <Wind />, className: 'tailwind' },
    { name: 'Vite', icon: <Zap />, className: 'vite' }
  ];

  return (
    <section className="skills-section" id="skills">

      <div className="skills-container">

        {/* SECTION HEADING */}

        <div className="skills-heading">
          <span>MY EXPERTISE</span>
          <h2>Skills & Technologies</h2>
          <p>
            Technologies and tools I use to build
            modern digital experiences.
          </p>
        </div>

        <div className="skills-grid">

          {/* LEFT SIDE - SKILL BARS */}

          <div className="skill-bars-area">

            <h3>Technical Expertise</h3>

            <div className="skill-bars">

              {skills.map((skill, index) => (

                <div className="skill-item" key={index}>

                  <div className="skill-info">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>

                  <div className="skill-track">

                    <div
                      className="skill-progress"
                      style={{
                        '--skill-level': `${skill.level}%`,
                        animationDelay: `${index * 0.15}s`
                      }}
                    ></div>

                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* RIGHT SIDE - TECHNOLOGY GRID */}

          <div className="technology-area">

            <h3>Technologies & Tools</h3>

            <div className="technology-grid">

              {technologies.map((tech, index) => (

                <div
                  className="technology-card"
                  key={index}
                  style={{
                    animationDelay: `${index * 0.08}s`
                  }}
                >

                  <div className={`technology-icon ${tech.className}`}>
                    {tech.icon}
                  </div>

                  <span>{tech.name}</span>

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* BOTTOM MESSAGE */}

        <div className="skills-footer">
          <Layers size={18} />
          <p>
            Always learning, always building, always improving.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Skills;
