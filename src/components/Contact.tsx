const Contact = () => {
  return (
    <section id="contact" className="page-wrap">
      <h2 className="section-title mb-5">Contact</h2>
      <p className="text-sm leading-relaxed text-zinc-600">
        Actively looking for full-time full stack or backend roles. If you're hiring someone who
        writes clean code, thinks in systems, and shows up ready to contribute — let's talk.
      </p>

      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href="mailto:nishant927472@gmail.com"
          className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-300"
        >
          Email me
        </a>
        <a
          href="https://linkedin.com/in/nishant25kr"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-300"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/nishant25kr"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-300"
        >
          GitHub
        </a>
        <a
          href="https://x.com/nishant4o4"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-300"
        >
          Twitter
        </a>
      </div>

      <p className="mt-10 border-t border-zinc-200 pt-6 text-center text-xs text-zinc-400">
        © {new Date().getFullYear()} Nishant Kumar
      </p>
    </section>
  );
};

export default Contact;
