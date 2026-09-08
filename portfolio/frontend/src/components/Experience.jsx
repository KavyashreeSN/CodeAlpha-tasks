import { experience } from "../data/staticData.js";

export default function Experience() {
  return (
    <section id="experience" className="section border-b border-ink-border">
      <p className="section-label">04 · Experience &amp; Hackathons</p>

      {experience.length === 0 ? (
        <div className="mt-8 card p-8">
          <p className="text-muted">
            Experience and hackathon highlights will appear here once they are
            added.
          </p>
        </div>
      ) : (
        <ol className="mt-10 space-y-10 border-l border-ink-border pl-8">
          {experience.map((item, index) => (
            <li key={index} className="relative">
              <span className="absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full bg-amber" />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-lg font-medium text-paper">{item.title}</h3>
                <span className="font-mono text-xs text-muted">{item.period}</span>
              </div>
              <p className="mt-1 font-mono text-sm text-amber">{item.org}</p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
