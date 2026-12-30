
import "./Skills.css";

const skillGroups = [
  {
    title: "Programming Languages",
    icon: "💻",
    skills: ["C", "C++", "JavaScript"]
  },
  {
    title: "Frontend Development",
    icon: "🌐",
    skills: ["HTML5", "CSS3", "React.js", "Bootstrap"]
  },
  {
    title: "Tools & Platforms",
    icon: "⚙️",
    skills: ["Git", "GitHub", "VS Code"]
  },
  {
    title: "Interests",
    icon: "🚀",
    skills: ["UI Design", "Full Stack Development", "Artificial Intelligence"]
  }
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-heading">
        <p>WHAT I WORK WITH</p>
        <h2>My <span>Skills</span></h2>
        <h3>Technologies I use to build digital experiences.</h3>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <div className="skill-card" key={index}>
            <div className="skill-card-heading">
              <span>{group.icon}</span>
              <h3>{group.title}</h3>
            </div>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
