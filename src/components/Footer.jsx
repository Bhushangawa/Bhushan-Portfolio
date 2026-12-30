
import "./Footer.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <h2>Bhushan<span>.</span></h2>

      <p>
        Building modern, creative and user-friendly digital experiences.
      </p>

      <div className="footer-socials">
        <a
          href="https://github.com/Bhushangawa"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/bhushan-gawande-4619763b3/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>
      </div>

      <div className="footer-line"></div>

      <p className="footer-copy">
        © 2026 Bhushan Gawande. All Rights Reserved.
      </p>

      <a href="#home" className="back-to-top">
        Back to Top ↑
      </a>
    </footer>
  );
}

export default Footer;
