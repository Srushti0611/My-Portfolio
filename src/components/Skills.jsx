
function Skills() {
  const skillGroups = [
    {
      title: "Programming Languages",
      skills: ["Python", "JavaScript", ]
    },
    {
      title: "Frontend Development",
      skills: ["HTML", "CSS", "Bootstrap", "React.js"]
    },
    {
      title: "Backend Development",
      skills: ["Python", "Django", "REST API Basics"]
    },
    {
      title: "Database & Tools",
      skills: ["MySQL", "SQL", "Git", "GitHub", "VS Code"]
    }
  ];

  return (
    <section className="section skills" id="skills">
      <div className="section-heading">
        <p className="section-tag">WHAT I WORK WITH</p>
        <h2>Technical <span>Skills</span></h2>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <div className="skill-card" key={index}>
            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
