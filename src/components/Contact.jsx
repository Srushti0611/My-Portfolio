
function Contact() {
  return (
    <>
      <section className="section contact" id="contact">
        <div className="section-heading">
          <p className="section-tag">LET'S CONNECT</p>
          <h2>Get In <span>Touch</span></h2>
          <p className="contact-intro">
            I'm open to entry-level software development opportunities.
            Feel free to connect with me!
          </p>
        </div>

        <div className="contact-links">
          <a href="mailto:sagaresrushti8@gmail.com">
            Email Me
          </a>

          <a
            href="https://linkedin.com/in/srushti-sagare-6b7441277/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/Srushti0611"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 Srushti Sagare. All rights reserved.</p>
        <p>Designed & Built with React</p>
      </footer>
    </>
  );
}

export default Contact;