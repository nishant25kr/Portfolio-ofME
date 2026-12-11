const skillGroups = [
  { label: 'Languages', items: ['C++', 'JavaScript', 'TypeScript', 'HTML/CSS'] },
  { label: 'Frontend', items: ['React.js', 'Next.js', 'Tailwind CSS'] },
  { label: 'Backend', items: ['Node.js', 'Express.js', 'Django'] },
  { label: 'Databases', items: ['PostgreSQL', 'MongoDB', 'Prisma ORM'] },
  { label: 'Real-time', items: ['WebSockets', 'Redis Queue'] },
  { label: 'Tools', items: ['Git', 'GitHub', 'Agile', 'AI Tools'] },
  { label: 'Core CS', items: ['DSA', 'Problem Solving', 'System Design'] },
];

const Skills = () => {
  return (
    <section id="skills" className="page-wrap content-section">
      <div className="section-heading">
        <span>03</span>
        <h2>Capabilities</h2>
      </div>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div key={group.label} className="skill-group">
            <p>{group.label}</p>
            <span>{group.items.join(' · ')}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
