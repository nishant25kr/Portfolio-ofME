import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import profile from '../photos/p.jpg';

const Hero = () => {
  return (
    <section id="home" className="page-wrap mb-14">
      <div className="flex items-start gap-4">
        <img
          src={profile}
          alt="Nishant Kumar"
          className="h-16 w-16 rounded-full border border-zinc-200 object-cover"
        />
        <div>
          <h1 className="text-xl font-semibold text-zinc-900">Nishant Kumar</h1>
          <p className="mt-0.5 text-sm text-zinc-600">
            Full Stack Developer ·{' '}
            <a
              href="mailto:nishant927472@gmail.com"
              className="underline decoration-zinc-300 underline-offset-2 hover:text-zinc-900"
            >
              nishant927472@gmail.com
            </a>
          </p>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-600">
            I build end-to-end web apps—from real-time multiplayer systems to AI-powered platforms.
            Open to full-time roles where I can ship great products with a great team.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <a
              href="https://github.com/nishant25kr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 transition-colors hover:text-zinc-900"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://linkedin.com/in/nishant25kr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 transition-colors hover:text-zinc-900"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="mailto:nishant927472@gmail.com"
              className="text-zinc-500 transition-colors hover:text-zinc-900"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="https://x.com/nishant4o4"
              className="text-zinc-500 transition-colors hover:text-zinc-900"
              aria-label="Email"
            >
              <Twitter className="h-4 w-4" />
            </a>
            <span className="mx-1 text-zinc-300">|</span>
            <a
              href="#contact"
              className="text-sm font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-500"
            >
              Open to Work — Let's Talk
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
