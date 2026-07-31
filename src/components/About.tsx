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
    <section id="about" className="page-wrap mb-14">
      <h2 className="section-title mb-5">About</h2>
      <p className="text-sm leading-relaxed text-zinc-600">
        Final-year CSE student at Lovely Professional University. I like building systems that are
        complex under the hood but simple to use. At Dhobi G, I shipped production-ready Django APIs
        in real Agile sprints. Outside work, I build real-time chess, a Metaverse platform, and an
        AI task assignment system to understand scale.
      </p>

      <div className="mt-6 border-t border-zinc-200 pt-6">
        <h3 className="mb-4 text-sm font-semibold text-zinc-900">Experience</h3>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-medium text-zinc-900">{experience.company}</p>
            <p className="text-sm text-zinc-600">{experience.role}</p>
          </div>
          <div className="text-sm text-zinc-500 sm:text-right">
            <p>{experience.period}</p>
            <p>{experience.location}</p>
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600">{experience.description}</p>
      </div>
    </section>
  );
};

export default About;
