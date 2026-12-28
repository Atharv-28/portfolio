import React from "react";
import {
  FaArrowRight,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import "../styles/contact.css";

const Contact = () => {
  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="contact-container">
        <div className="contact-header">
          <span className="contact-eyebrow">LET'S CONNECT</span>
          <h2 id="contact-title" className="contact-title">
            Contact Me
          </h2>
          <p className="contact-tagline">
            Have a project in mind or just want to say hello? I’d love to hear
            from you.
          </p>
        </div>

        <div className="contact-card">
          <div className="contact-message">
            <span className="contact-icon-wrap" aria-hidden="true">
              <FaEnvelope />
            </span>
            <h3>Let’s make something great together.</h3>
            <p>
              I’m open to new opportunities, collaborations, and interesting
              conversations. Drop me a message and let’s get started.
            </p>
            <a
              className="contact-email-button"
              href="mailto:atharvtambekar28@gmail.com"
            >
              Say hello <FaArrowRight aria-hidden="true" />
            </a>
          </div>

          <div className="contact-links" aria-label="Contact and social links">
            <a
              className="contact-link"
              href="mailto:atharvtambekar28@gmail.com"
            >
              <span className="contact-link-icon" aria-hidden="true">
                <FaEnvelope />
              </span>
              <span className="contact-link-copy">
                <span className="contact-link-label">Email me</span>
                <span className="contact-link-value">
                  atharvtambekar28@gmail.com
                </span>
              </span>
              <FaArrowRight className="contact-link-arrow" aria-hidden="true" />
            </a>
            <a
              className="contact-link"
              href="https://github.com/Atharv-28"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-link-icon" aria-hidden="true">
                <FaGithub />
              </span>
              <span className="contact-link-copy">
                <span className="contact-link-label">GitHub</span>
                <span className="contact-link-value">Explore my projects</span>
              </span>
              <FaArrowRight className="contact-link-arrow" aria-hidden="true" />
            </a>
            <a
              className="contact-link"
              href="https://www.linkedin.com/in/atharv-tambekar/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-link-icon" aria-hidden="true">
                <FaLinkedin />
              </span>
              <span className="contact-link-copy">
                <span className="contact-link-label">LinkedIn</span>
                <span className="contact-link-value">Let’s connect</span>
              </span>
              <FaArrowRight className="contact-link-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
