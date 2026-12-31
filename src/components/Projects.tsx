import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'Coding Agent',
    tagline: 'AI React App Builder',
    period: 'Dec 2026',
    description:
      'Built a full-stack monorepo with a React frontend, Express services, and a shared PostgreSQL data layer. The message API validates prompts and project records before routing; an orchestrator assigns projects to worker nodes and forwards messages, while E2B sandboxes run previews and return preview URLs.',
    stack: 'React · Express · E2B · Bun · PostgreSQL',
    url: 'https://github.com/nishant25kr/Coding-agent',
  },
  {
    title: 'AI Interview Platform',
    tagline: 'Full-stack, real-time voice interviews',
    period: 'Jul 2026',
    description:
      'Personalizes interviews with candidates’ public GitHub repositories and streams two-way audio between the browser and Gemini Live, with live transcription and persisted interview conversations. PostgreSQL-backed REST APIs support interview setup, automated post-interview summaries, and scoring. Docker Compose and Caddy package the frontend, API, and WebSocket services for deployment.',
    stack: 'React · Express · Bun · WebSockets · PostgreSQL · Prisma',
    url: 'https://github.com/nishant25kr/AI-InterviewPlatform',
  },
  {
    title: '2D-Meta Verse Platform',
    tagline: 'Real-time multi-user metaverse',
    period: 'Sep 2026',
    description:
      'Architected modular HTTP, WebSocket, and database services for a real-time multi-user platform. Built a secure Node.js and Express API for JWT authentication, user management, avatar selection, and virtual-space creation. A custom WebSocket server synchronizes movement and presence; PostgreSQL and Prisma store user data, spatial layouts, and entity coordinates.',
    stack: 'Node.js · React · WebSocket · PostgreSQL · Prisma',
    url: 'https://github.com/nishant25kr/Real-time-2D-Metaverse-platform',
  },
  {
    title: 'Jitsi Meet',
    tagline: 'Open-source contributions',
    period: '2026',
    description:
      'Contributed merged improvements for configurable transcription languages, readable dial-in room names, and end-to-end coverage of JaaS recording-start notifications.',
    stack: 'React · TypeScript · JavaScript · E2E testing',
    url: 'https://github.com/jitsi/jitsi-meet/pulls?q=is%3Apr+state%3Aclosed+author%3Anishant25kr',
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
              <p className="project-tagline">{project.tagline} · {project.period}</p>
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
