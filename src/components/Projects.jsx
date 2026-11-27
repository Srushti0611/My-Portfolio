
function Projects() {
  const projects = [
    
         {
      title: "AI Mock Interview System",
      description:
        "A web application that helps users practice technical interviews through domain-based questions and feedback features.",
      tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      github: "https://github.com/Srushti0611/AI-MOCK",
      type: "Web Development"
    },
    {
      title: "FinTrack – Personal Finance Manager",
      description:
        "A personal finance management application to track income, expenses, budgets and savings goals.",
      tech: ["Python", "Django", "MySQL", "Bootstrap"],
      github: "https://github.com/Srushti0611/FinTrack",
      type: "Full Stack Web Application"
    },
    {
      title: "Weather App",
      description:
        "A responsive weather application with a clean interface for displaying weather information.",
      tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      github: "https://github.com/Srushti0611/Weather-app",
      type: "Frontend Development"
    }
  ];

  return (
    <section className="section projects" id="projects">
      <div className="section-heading">
        <p className="section-tag">MY RECENT WORK</p>
        <h2>Featured <span>Projects</span></h2>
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

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View on GitHub ↗
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
