const Contact = () => {
  return (
    <section id="contact" className="page-wrap contact-section">
      <div className="section-heading">
        <span>04</span>
        <h2>Contact</h2>
      </div>
      <div className="contact-card">
        <p className="contact-lede">Have a team or product worth building?</p>
        <p className="contact-copy">
          I’m looking for full-time full stack or backend work where strong systems and clear
          ownership matter.
        </p>
        <div className="contact-actions">
        <a
          href="mailto:nishant927472@gmail.com"
          className="primary-button"
        >
          Start a conversation
        </a>
        <a
          href="https://linkedin.com/in/nishant25kr"
          target="_blank"
          rel="noopener noreferrer"
          className="quiet-link"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/nishant25kr"
          target="_blank"
          rel="noopener noreferrer"
          className="quiet-link"
        >
          GitHub
        </a>
        <a
          href="https://x.com/nishant4o4"
          target="_blank"
          rel="noopener noreferrer"
          className="quiet-link"
        >
          Twitter
        </a>
        </div>
      </div>
      <p className="footer">
        © {new Date().getFullYear()} Nishant Kumar
      </p>
    </section>
  );
};

export default Contact;
