
import { useState } from "react";
import "./Hero.css";
import bhushan from "../assets/bhushan.png";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
    const roles = [
  "Frontend Developer",
  "UI Developer",
  "React.js Developer",
  "Web Developer",
];

const [roleIndex, setRoleIndex] = useState(0);

const changeRole = () => {
  setRoleIndex((prev) => (prev + 1) % roles.length);
};
  return (
    <section className="hero-section" id="home">

      <div className="hero-content">
        <p className="hero-greeting">HELLO, I'AM</p>

       <h1 className="hero-name">
  <span className="first-name">Bhushan</span>
  {" "}
  <span className="last-name">Gawande</span>
</h1>

        <h2 className="hero-role" onClick={changeRole}>
  {roles[roleIndex]}
</h2>

        <p className="hero-description">
          Building modern, creative and user-friendly
          digital experiences.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View My Work ↗
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="hero-socials">
          <a href="https://github.com/Bhushangawa"
             target="_blank" rel="noreferrer">
            <FaGithub />
          </a>

          <a href="https://www.linkedin.com/in/bhushan-gawande-4619763b3/"
             target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>
        </div>
      </div>

      <div className="hero-image">
        <div className="image-glow"></div>
        <img src={bhushan} alt="Bhushan Gawande" />
      </div>

    </section>
  );
}

export default Hero;
