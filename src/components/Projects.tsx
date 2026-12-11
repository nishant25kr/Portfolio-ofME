import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'RealTime Chess Game',
    tagline: 'Distributed real-time multiplayer system',
    description:
      'Multi-server chess with WebSockets, Redis queue, and PostgreSQL. Moves validated, queued, and persisted without slowing gameplay.',
    stack: 'Node.js · React · WebSocket · Redis · PostgreSQL',
    url: 'https://github.com/nishant25kr/chess',
  },
  {
    title: 'MetaVerse Platform',
    tagline: 'Multi-user virtual world',
    description:
      'Real-time presence and movement with modular HTTP, WebSocket, and database services. JWT auth and Prisma ORM.',
    stack: 'Node.js · React · WebSocket · PostgreSQL · Prisma',
    url: 'https://github.com/nishant25kr/meta-verse',
  },
  {
    title: 'AI Interview Platform',
    tagline: 'Voice-based technical interviews with Gemini Live',
    description:
      'Pulls a candidate\'s GitHub profile to personalize questions, runs a real-time voice interview, then generates a hiring summary and score from the transcript.',
    stack: 'React · Express · Bun · PostgreSQL · Prisma · Gemini Live API',
    url: 'https://github.com/nishant25kr/AI-InterviewPlatform',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="page-wrap content-section">
      <div className="section-heading">
        <span>02</span>
        <h2>Selected work</h2>
      </div>
      <div className="project-list">
        {projects.map((project, index) => (
          <a
            key={project.title}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="project-row"
          >
            <span className="project-index">0{index + 1}</span>
            <div className="project-main">
              <h3>{project.title}</h3>
              <p className="project-tagline">{project.tagline}</p>
              <p className="project-description">{project.description}</p>
            </div>
            <div className="project-meta">
              <p>{project.stack}</p>
              <ArrowUpRight aria-hidden="true" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Projects;
