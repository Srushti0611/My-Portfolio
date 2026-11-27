
function About() {
  return (
    <section className="about section" id="about">
      <div className="section-heading">
        <p className="section-tag">GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h3>Building my journey in software development.</h3>

          <p>
            I am a B.Tech graduate in Artificial Intelligence and
            Machine Learning with a strong interest in software
            development and web technologies.
          </p>

          <p>
            I have hands-on experience with Python, Django, SQL,
            HTML, CSS ,JavaScript and React. I have also completed Python
            Full Stack training.
          </p>

          <p>
            I enjoy building practical projects, learning new
            technologies and improving my problem-solving skills.
          </p>
        </div>

        <div className="about-details">
          <div>
            <span>Education</span>
            <strong>B.Tech – AIML</strong>
          </div>
          <div>
            <span>Specialization</span>
            <strong>Python Full Stack</strong>
          </div>
          
          <div>
            <span>Career Goal</span>
            <strong>Software Developer</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
