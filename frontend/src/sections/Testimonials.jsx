
import {
  MessageCircle,
  Users,
  Lightbulb,
  HeartHandshake
} from 'lucide-react';

import './Testimonials.css';

function Testimonials() {

  const values = [
    {
      icon: <Users />,
      title: 'Team Collaboration',
      description:
        'I enjoy working with teammates, sharing ideas and contributing towards common project goals.'
    },
    {
      icon: <Lightbulb />,
      title: 'Creative Thinking',
      description:
        'I focus on exploring new ideas and finding practical solutions to development challenges.'
    },
    {
      icon: <HeartHandshake />,
      title: 'Continuous Growth',
      description:
        'I believe in learning from feedback, improving my skills and building better experiences.'
    }
  ];

  return (
    <section className="testimonials-section" id="testimonials">

      <div className="testimonials-container">

        {/* SECTION HEADING */}

        <div className="testimonials-heading">

          <span>FEEDBACK & COLLABORATION</span>

          <h2>What People Say</h2>

          <p>
            Great work comes from collaboration,
            communication and continuous learning.
          </p>

        </div>

        {/* COLLABORATION CARDS */}

        <div className="testimonials-grid">

          {values.map((item, index) => (

            <div className="testimonial-card" key={index}>

              <div className="testimonial-quote">
                <MessageCircle size={24} />
              </div>

              <div className="testimonial-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="testimonial-footer">
                <span>AYAN SHARMA</span>
                <span>MY APPROACH</span>
              </div>

            </div>

          ))}

        </div>

        {/* GENUINE FEEDBACK PLACEHOLDER */}

        <div className="feedback-note">

          <MessageCircle size={20} />

          <div>
            <h3>Real Feedback Coming Soon</h3>

            <p>
              Genuine feedback from teachers, teammates
              and project collaborators will be featured here.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Testimonials;
