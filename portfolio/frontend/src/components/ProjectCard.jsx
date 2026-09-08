export default function ProjectCard({ project, index = 0 }) {
  const initial = project.title?.trim()?.charAt(0) || "P";
  const delay = `${0.08 + index * 0.12}s`;

  return (
    <article
      className="card group flex flex-col overflow-hidden opacity-0 animate-fade-up transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-dim hover:shadow-[0_16px_40px_-20px_rgba(34,211,238,0.45)]"
      style={{ animationDelay: delay }}
    >
      <div className="relative h-40 overflow-hidden border-b border-ink-border bg-ink-raised">
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt=""
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center"
            style={{
              background:
                "linear-gradient(135deg, rgba(34,211,238,0.18), rgba(15,23,42,0.9) 55%, rgba(56,189,248,0.12))",
            }}
            aria-hidden="true"
          >
            <span className="font-display text-5xl font-semibold text-amber/80">
              {initial}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl font-medium text-paper">{project.title}</h3>
          {project.featured && (
            <span className="shrink-0 rounded-full border border-amber-dim px-2.5 py-1 font-mono text-[11px] text-amber">
              Featured
            </span>
          )}
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

        {project.techStack?.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-ink-border bg-ink/60 px-3 py-1 font-mono text-xs text-amber"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex gap-5">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-md border border-ink-border px-3 py-1.5 font-mono text-sm text-paper transition-colors hover:border-amber hover:text-amber"
            >
              GitHub
            </a>
          )}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm text-paper underline decoration-ink-border underline-offset-4 hover:text-amber hover:decoration-amber"
            >
              Live demo
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
