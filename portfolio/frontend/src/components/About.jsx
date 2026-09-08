import { codingProfiles } from "../data/staticData.js";

export default function About() {
  return (
    <section id="about" className="section border-b border-ink-border">
      <p className="section-label">01 · About</p>

      <div className="mt-6 grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
          <p>
            I'm Kavyashree S N, a passionate developer with a strong interest in
            building impactful and scalable software solutions. Currently pursuing
            B.E. in Computer Science (Batch '28), I enjoy problem-solving and
            constantly exploring new technologies to expand my skill set.
          </p>
          <p>
            The thrill of solving real-world problems, collaborating with
            like-minded peers, and creating solutions that make an impact is
            what drives me.
          </p>
          <p>
            Beyond coding, I enjoy reading tech blogs, contributing to open-source,
            and mentoring peers in DSA and coding concepts.
          </p>
          <p className="text-paper">
            Fun fact: I believe consistency beats intensity — one step at a time
            leads to big achievements!
          </p>
        </div>

        <div className="card p-6">
          <p className="font-mono text-xs text-muted">quick facts</p>
          <dl className="mt-4 space-y-4">
            <div>
              <dt className="font-mono text-xs text-amber">Education</dt>
              <dd className="mt-1 text-paper">B.E. in Computer Science</dd>
              <dd className="mt-0.5 text-sm text-muted">Batch of 2028</dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-amber">Focus Areas</dt>
              <dd className="mt-1 text-paper">
                Data Structures &amp; Algorithms, Full-Stack Development,
                Blockchain
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-amber">Currently Exploring</dt>
              <dd className="mt-1 text-paper">Motoko, Open Source Contributions</dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-amber">Profiles</dt>
              <dd className="mt-2 space-y-1.5 font-mono text-sm">
                {codingProfiles.map((profile) => (
                  <a
                    key={profile.href}
                    href={profile.href}
                    target="_blank"
                    rel="noreferrer"
                    className="block text-muted hover:text-amber"
                  >
                    {profile.label} → {profile.display}
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
