import { ArrowDownRight, Github, Linkedin, Mail, Twitter } from 'lucide-react';
import portrait from '../photos/nishant-profile.jpg';

const Hero = () => {
  return (
    <section id="home" className="page-wrap hero-section">
      <div className="hero-copy">
        <p className="availability"><span aria-hidden="true" /> Open to full-time roles</p>
        <div className="hero-heading">
          <img className="hero-portrait" src={portrait} alt="Nishant Kumar" />
          <h1>
            Nishant Kumar
            <span>Full stack developer</span>
          </h1>
        </div>
        <p className="hero-lede">
          I build reliable web systems where real-time interactions, clear interfaces,
          and thoughtful engineering meet.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="primary-button">
            View selected work
            <ArrowDownRight aria-hidden="true" />
          </a>
          <a href="mailto:nishant927472@gmail.com" className="quiet-link">
            nishant927472@gmail.com
          </a>
        </div>
      </div>

      <aside className="hero-panel" aria-label="Current focus">
        <div className="panel-topline">
          <span>Now</span>
          <span className="panel-index">01</span>
        </div>
        <div className="panel-content">
          <p>Building systems that hold up under real use</p>
          <div className="focus-list">
            <span>Real-time systems</span>
            <span>API architecture</span>
            <span>AI workflows</span>
          </div>
        </div>
        <div className="social-row" aria-label="Social links">
            <a
              href="https://github.com/nishant25kr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github aria-hidden="true" />
            </a>
            <a
              href="https://linkedin.com/in/nishant25kr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin aria-hidden="true" />
            </a>
            <a
              href="mailto:nishant927472@gmail.com"
              aria-label="Email"
            >
              <Mail aria-hidden="true" />
            </a>
            <a
              href="https://x.com/nishant4o4"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
            >
              <Twitter aria-hidden="true" />
            </a>
        </div>
      </aside>
    </section>
  );
};

export default Hero;
