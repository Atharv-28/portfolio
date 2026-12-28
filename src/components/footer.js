import React from "react";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import "../styles/footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <nav className="social-links" aria-label="Social links">
        <a
          href="https://github.com/Atharv-28"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <FaGithub className="social-icon" />
        </a>
        <a
          href="https://www.linkedin.com/in/atharv-tambekar/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin className="social-icon" />
        </a>
        <a href="mailto:atharvtambekar28@gmail.com" aria-label="Email">
          <FaEnvelope className="social-icon" />
        </a>
      </nav>
      <p className="footer-text">
        © 2024-27 ATHARV MAYUR TAMBEKAR. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
