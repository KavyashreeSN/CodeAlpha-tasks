import { skills } from "../data/staticData.js";

export default function Skills() {
  return (
    <section id="skills" className="section border-b border-ink-border">
      <p className="section-label">02 · Skills</p>

      <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-ink-border bg-ink-border sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => (
          <div key={group.group} className="bg-ink-surface p-6">
            <h3 className="font-mono text-sm text-amber">{group.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-ink-border px-3 py-1.5 text-sm text-paper"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
