
function Home() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-tag">HELLO, I'M</p>

        <h1>
          Srushti <span>Sagare</span>
        </h1>

        <h2>Python Full Stack Developer</h2>

        <p className="hero-description">
          I build responsive web applications and practical software
          solutions using Python, Django, JavaScript and React.
          Passionate about learning, problem-solving and creating
          meaningful digital experiences.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View My Work
          </a>

          <a
            href="/resume.pdf"
            download="resume.pdf"
            className="secondary-btn"
          >
            Download Resume ↓
          </a>
        </div>
      </div>

      <div className="hero-image">
        <img src="/profile.png" alt="Srushti Sagare" />
      </div>
    </section>
  );
}

export default Home;
