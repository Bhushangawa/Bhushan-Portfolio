
import "./Projects.css";

function Projects() {
  return (
    <section className="projects-section" id="projects">

      <div className="projects-heading">
        <p>MY RECENT WORK</p>
        <h2>Featured <span>Projects</span></h2>
        <h3>Turning ideas into meaningful digital experiences.</h3>
      </div>

      <div className="projects-grid">

        <div className="project-card featured-project">

          <div className="project-top">
            <span className="project-icon">🌳</span>
            <span className="project-label">FEATURED PROJECT</span>
          </div>

          <h3>GreenRoots</h3>

          <h4>Tree Plantation with GIS Mapping</h4>

          <p>
            A React.js-based web application focused on
            tree plantation and geographic mapping.
            It helps present plantation-related information
            through an interactive GIS mapping experience.
          </p>

          <div className="project-role">
            <strong>My Role:</strong> Web Developer
            <br />
            <strong>Team:</strong> 4 Members
          </div>

          <div className="project-tech">
            <span>React.js</span>
            <span>GIS Mapping</span>
            <span>CSS3</span>
          </div>

          <a
            href="https://greenrootscepproject.netlify.app/"
            target="_blank"
            rel="noreferrer"
            className="project-link"
          >
            Live Demo ↗
          </a>

        </div>

      </div>
    </section>
  );
}

export default Projects;
