
import "./Certificates.css";

function Certificates() {
  const certificates = [
    {
      title: "Tata Cybersecurity Analyst",
      platform: "Forage",
    },
    {
      title: "Deloitte Cyber Job Simulation",
      platform: "Deloitte",
    },
    {
      title: "Introduction to Generative AI",
      platform: "Google Cloud",
    },
    {
      title: "Smart India Hackathon 2026",
      platform: "Participation",
    },
    {
      title: "BUG-HUNT: Debug the Web",
      platform: "Participation",
    },
    {
      title: "CloneCraft - Frontend Web Development",
      platform: "Certificate of Appreciation",
    },
    {
      title: "Data Science Master",
      platform: "Siemens Student Tech Camp",
    },
    {
      title: "Campus Ambassador",
      platform: "CampusCrew",
    },
  ];

  return (
    <section className="certificates-section" id="certificates">
      <h2>Certificates & Achievements</h2>
      <p className="cert-subtitle">
        Learning, growing and achieving new milestones.
      </p>

      <div className="certificates-grid">
        {certificates.map((cert, index) => (
          <div className="certificate-card" key={index}>
            <h3>{cert.title}</h3>
            <p>{cert.platform}</p>
            <span>Achievement ✓</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certificates;
