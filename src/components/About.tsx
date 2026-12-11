const experience = {
  company: 'Dhobi G',
  role: 'Full Stack Developer Intern',
  period: 'Jun 2025 – Jul 2025',
  location: 'Remote',
  description:
    'Built a laundry management platform with Django REST APIs and Next.js UI in Agile sprints. Shipped features used by real users.',
};

const About = () => {
  return (
    <section id="about" className="page-wrap content-section">
      <div className="section-heading">
        <span>01</span>
        <h2>About</h2>
      </div>
      <div className="about-grid">
        <p className="about-copy">
          BTech graduate in Computer Science from Lovely Professional University. I like systems
          that feel simple on the surface and stay dependable underneath.
        </p>
        <div className="experience-card">
          <div className="experience-topline">
            <div>
              <p className="experience-company">{experience.company}</p>
              <p className="experience-role">{experience.role}</p>
            </div>
            <p className="experience-meta">{experience.period}<span>{experience.location}</span></p>
          </div>
          <p className="experience-description">{experience.description}</p>
        </div>
      </div>
    </section>
  );
};

export default About;
