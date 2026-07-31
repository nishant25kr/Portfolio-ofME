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
    <section id="projects" className="page-wrap mb-14">
      <h2 className="section-title mb-5">Projects</h2>
      <div className="space-y-3">
        {projects.map((project) => (
          <a
            key={project.title}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="card group block"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium text-zinc-900 group-hover:underline">{project.title}</p>
                <p className="mt-0.5 text-xs text-zinc-500">{project.tagline}</p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-zinc-900" />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">{project.description}</p>
            <p className="mt-2 text-xs text-zinc-500">{project.stack}</p>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Projects;
