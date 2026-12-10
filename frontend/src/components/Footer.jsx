
import {
  Mail,
  ArrowUp,
  Code2
} from 'lucide-react';

const Github = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Instagram = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

import './Footer.css';
import {
  DIRECT_EMAIL_HREF,
  WHATSAPP_HREF,
  WhatsAppIcon
} from '../utils/contactConfig';

function Footer() {

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' }
  ];

  const services = [
    'Frontend Development',
    'Backend Development',
    'Full Stack Development',
    'Database Management'
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      <footer className="footer-section">

        <div className="footer-container">

          <div className="footer-main">

            {/* BRAND */}

            <div className="footer-brand">

              <a href="#home" className="footer-logo">
                AYAN<span>DEV</span>
                <Code2 size={20} />
              </a>

              <p>
                I'm Ayan Sharma, a passionate developer
                focused on creating modern, responsive
                and user-friendly web applications.
              </p>

              <a
                href="mailto:YOUR_EMAIL@gmail.com"
                className="footer-email"
              >
                <Mail size={16} />
                sharmaayan005@gmail.com
              </a>

            </div>

            {/* QUICK LINKS */}

            <div className="footer-links">

              <h3>Quick Links</h3>

              {quickLinks.map((link) => (
                <a href={link.href} key={link.name}>
                  {link.name}
                </a>
              ))}

            </div>

            {/* SERVICES */}

            <div className="footer-links">

              <h3>My Services</h3>

              {services.map((service) => (
                <a href="#services" key={service}>
                  {service}
                </a>
              ))}

            </div>

            {/* SOCIAL LINKS */}

            <div className="footer-social">

              <h3>Connect With Me</h3>

              <p>
                Let's connect and create something amazing together.
              </p>

              <div className="footer-social-icons">

                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <Github />
                </a>

                <a
                  href="https://linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin />
                </a>

                <a
                  href="https://instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <Instagram />
                </a>

                <a
                  href={DIRECT_EMAIL_HREF}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Email"
                >
                  <Mail />
                </a>

                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                >
                  <WhatsAppIcon size={17} />
                </a>

              </div>

              <span className="footer-location">
                Based in Gwalior, Madhya Pradesh, India
              </span>

            </div>

          </div>

          {/* FOOTER BOTTOM */}

          <div className="footer-bottom">

            <p>
              © {currentYear} AYANDEV. All Rights Reserved.
            </p>

            <p>
              Designed & Developed by
              <span> Ayan Sharma</span>
            </p>

          </div>

        </div>

      </footer>

      {/* BACK TO TOP */}

      <button
        className="back-to-top"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
      >
        <ArrowUp size={20} />
      </button>

    </>
  );
}

export default Footer;
