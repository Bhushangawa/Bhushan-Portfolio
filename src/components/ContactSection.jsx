
import "./ContactSection.css";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";

function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <h2>Let's Connect</h2>

      <p className="contact-subtitle">
        Have a project or opportunity? Feel free to contact me.
      </p>

      <div className="contact-container">

        <a href="mailto:gawandebhushan11@gmail.com" className="contact-card">
          <FaEnvelope />
          <h3>Email</h3>
          <p>gawandebhushan11@gmail.com</p>
        </a>

        <a href="tel:+917020112196" className="contact-card">
          <FaPhone />
          <h3>Phone</h3>
          <p>+91 7020112196</p>
        </a>

        <a
          href="https://github.com/Bhushangawa"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <FaGithub />
          <h3>GitHub</h3>
          <p>View My Projects</p>
        </a>

        <a
          href="https://www.linkedin.com/in/bhushan-gawande-4619763b3/"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <FaLinkedin />
          <h3>LinkedIn</h3>
          <p>Connect With Me</p>
        </a>

      </div>

      <a href="mailto:gawandebhushan11@gmail.com" className="contact-button">
        Send Me a Message ↗
      </a>

    </section>
  );
}

export default ContactSection;

