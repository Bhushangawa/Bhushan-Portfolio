
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-heading">
        <p>GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
      </div>

      <div className="about-content">

        <div className="about-card">
          <div className="about-icon">👨‍💻</div>

          <h3>Hello, I'am Bhushan Gawande</h3>

          <p>
            I am a Computer Engineering student and an aspiring
            Frontend Developer passionate about creating modern,
            creative and user-friendly digital experiences.
          </p>

          <p>
            I enjoy exploring UI design, developing interactive
            websites and learning new technologies. I am also
            interested in Artificial Intelligence and Full Stack
            Web Development.
          </p>

          <p>
            My goal is to continuously improve my development
            skills and build meaningful digital solutions.
          </p>
        </div>

        <div className="about-details">

          <div className="detail-box">
            <span>🎓</span>
            <div>
              <h4>Education</h4>
              <p>B.Tech – Computer Engineering</p>
            </div>
          </div>

          <div className="detail-box">
            <span>🏫</span>
            <div>
              <h4>College</h4>
              <p>Suryodaya College of Engineering & Technology Nagpur, Maharashtra</p>
            </div>
          </div>

          <div className="detail-box">
            <span>📍</span>
            <div>
              <h4>Location</h4>
              <p>Nagpur, Maharashtra, India</p>
            </div>
          </div>

          <div className="detail-box">
            <span>💡</span>
            <div>
              <h4>Interests</h4>
              <p>UI Design, Web Development,FullStack Web-Development, Artificial Intelligence</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
