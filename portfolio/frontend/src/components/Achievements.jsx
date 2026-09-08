import { achievements } from "../data/staticData.js";

export default function Achievements() {
  return (
    <section id="achievements" className="section border-b border-ink-border">
      <p className="section-label">05 · Achievements &amp; Certifications</p>

      {achievements.length === 0 ? (
        <div className="mt-8 card p-8">
          <p className="text-muted">
            Achievements and certifications will appear here once they are added.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {achievements.map((item) => (
            <div
              key={item.title}
              className="card flex items-start justify-between gap-4 p-5"
            >
              <div>
                <h3 className="font-medium text-paper">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">{item.issuer}</p>
              </div>
              <span className="shrink-0 font-mono text-xs text-amber">{item.date}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
