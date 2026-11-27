
function Projects() {
  const projects = [
    {
      type: "Full Stack Web Application",
      title: "FinTrack",
      description:
        "A personal finance management application to track income, expenses, savings goals and budgets.",
      tech: ["Python", "Django", "MySQL", "Bootstrap"],
      github: "https://github.com/Srushti0611/FinTrack",
    },
    {
      type: "Web Application",
      title: "AI Mock Interview System",
      description:
        "An interview practice platform with technical questions, domain-based practice and feedback features.",
      tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      github: "https://github.com/Srushti0611/AI-MOCK",
      live: "https://ai-mock-rho-nine.vercel.app/",
    },
    {
      type: "Frontend Project",
      title: "Weather App",
      description:
        "A weather application with a responsive interface built using web development technologies.",
      tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      github: "https://github.com/Srushti0611/Weather-app",
    },
  ];

  return (
    <section className="section projects" id="projects">
      <div className="section-heading">
        <p className="section-tag">MY RECENT WORK</p>
        <h2>Featured <span>Projects</span></h2>
        <p>Some projects I've worked on and learned from.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <p className="project-type">{project.type}</p>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-tech">
              {project.tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <div className="project-actions">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                GitHub ↗
              </a>

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  Live Demo ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
