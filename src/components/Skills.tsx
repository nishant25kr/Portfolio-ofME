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
    <section id="skills" className="page-wrap mb-14">
      <h2 className="section-title mb-5">Skills</h2>
      <p className="mb-4 text-sm text-zinc-600">
        What I bring to your engineering team from day one.
      </p>
      <div className="space-y-3">
        {skillGroups.map((group) => (
          <div key={group.label} className="flex flex-col gap-1 sm:flex-row sm:gap-4">
            <span className="w-24 shrink-0 text-sm font-medium text-zinc-900">{group.label}</span>
            <span className="text-sm text-zinc-600">{group.items.join(' · ')}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
