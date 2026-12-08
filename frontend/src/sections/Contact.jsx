
import { useState } from 'react';

import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send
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

import './Contact.css';

function Contact() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    budget: '',
    message: ''
  });

  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus('');
    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/contact`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to send your message.');
      }

      setStatus('success');
      
      setFormData({
        name: '',
        email: '',
        projectType: '',
        budget: '',
        message: ''
      });

    } catch (error) {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section" id="contact">

      <div className="contact-container">

        {/* SECTION HEADING */}

        <div className="contact-heading">
          <span>GET IN TOUCH</span>
          <h2>Let's Build Something<br />
            <strong>Amazing Together</strong>
          </h2>
          <p>
            Have a project in mind? Let's discuss how we can bring
            your ideas to life. I'm always excited to work on new
            challenges and innovative projects.
          </p>
        </div>

        <div className="contact-content">

          {/* LEFT SIDE - CONTACT INFORMATION */}

          <div className="contact-info">

            <h3>Contact Information</h3>

            <p className="contact-info-description">
              Feel free to reach out. I'm always open to
              discussing new projects and opportunities.
            </p>

            <div className="contact-info-list">

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <Mail />
                </div>
                <div>
                  <span>Email</span>
                  <a href="mailto:[EMAIL_ADDRESS]">
                    sharmaayan005@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <Phone />
                </div>
                <div>
                  <span>Phone</span>
                  <a href="tel:+918959514285">
                    +91 8959514285
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <MapPin />
                </div>
                <div>
                  <span>Location</span>
                  <p>Gwalior, Madhya Pradesh, India</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <Clock />
                </div>
                <div>
                  <span>Response Time</span>
                  <p>Within 24–48 hours</p>
                </div>
              </div>

            </div>

            {/* SOCIAL LINKS */}

            <div className="contact-socials">

              <h4>Follow Me</h4>

              <div className="contact-social-links">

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
                  target="https://www.instagram.com/ayan.sharma_005?dmpr=MWZkOHFhdHBoN3F3ZQ=="
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <Instagram />
                </a>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE - CONTACT FORM */}

          <div className="contact-form-area">

            <h3>Send Me a Message</h3>

            <p>
              Fill out the form below and I'll get back to you.
            </p>

            <form onSubmit={handleSubmit} className="contact-form">

              <div className="contact-form-row">

                <div className="form-group">
                  <label htmlFor="contact-name">Your Name *</label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    minLength="2"
                    maxLength="100"
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">Your Email *</label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    maxLength="254"
                    autoComplete="email"
                    required
                  />
                </div>

              </div>

              <div className="contact-form-row">

                <div className="form-group">
                  <label htmlFor="project-type">Project Type *</label>

                  <select
                    id="project-type"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select project type</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Frontend Development">Frontend Development</option>
                    <option value="Backend Development">Backend Development</option>
                    <option value="Full Stack Development">Full Stack Development</option>
                    <option value="Database Design">Database Design</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="budget">Budget Range</label>

                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                  >
                    <option value="">Select budget</option>
                    <option value="Below ₹5,000">Below ₹5,000</option>
                    <option value="₹5,000 - ₹10,000">₹5,000 - ₹10,000</option>
                    <option value="₹10,000 - ₹25,000">₹10,000 - ₹25,000</option>
                    <option value="Above ₹25,000">Above ₹25,000</option>
                    <option value="Not decided">Not decided</option>
                  </select>
                </div>

              </div>

              <div className="form-group">
                <label htmlFor="contact-message">
                  Tell Me About Your Project *
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Describe your project or idea..."
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  minLength="10"
                  maxLength="3000"
                  required
                ></textarea>
              </div>

              {/* STATUS MESSAGE */}

              {status === 'success' && (
                <div className="form-status success">
                  Message sent successfully! Thank you for contacting me.
                </div>
              )}

              {status === 'error' && (
                <div className="form-status error">
                  Unable to send your message. Please try again.
                </div>
              )}

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                className="contact-submit"
                disabled={loading}
              >
                {loading ? 'SENDING...' : 'SEND MESSAGE'}

                <Send size={16} />
              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;
