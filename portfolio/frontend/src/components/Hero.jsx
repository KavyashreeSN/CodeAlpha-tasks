import { socials } from "../data/staticData.js";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden border-b border-ink-border"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(700px circle at 15% 20%, rgba(34,211,238,0.14), transparent 60%)",
        }}
      />

      <div className="section relative w-full pt-24">
        <p className="mb-6 font-mono text-sm text-amber opacity-0 animate-fade-up [animation-delay:0.05s]">
          <span className="text-muted">~/portfolio</span> $ whoami
          <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 bg-amber animate-blink" />
        </p>

        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-tight opacity-0 animate-fade-up [animation-delay:0.15s] sm:text-6xl lg:text-7xl">
          KAVYASHREE S N
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-paper opacity-0 animate-fade-up [animation-delay:0.22s] sm:text-xl">
          DSA Problem Solver • MERN Stack Developer • Blockchain Learner
        </p>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted opacity-0 animate-fade-up [animation-delay:0.3s] sm:text-lg">
          Building impactful solutions, solving problems, and exploring the
          future of decentralized technology.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4 opacity-0 animate-fade-up [animation-delay:0.38s]">
          <a
            href="#projects"
            className="rounded-md bg-amber px-6 py-3 font-mono text-sm font-medium text-ink transition-colors hover:bg-amber-light"
          >
            View Projects
          </a>
          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-ink-border px-6 py-3 font-mono text-sm text-paper transition-colors hover:border-amber hover:text-amber"
          >
            GitHub
          </a>
          <a
            href="#contact"
            className="rounded-md border border-ink-border px-6 py-3 font-mono text-sm text-paper transition-colors hover:border-amber hover:text-amber"
          >
            Contact Me
          </a>
        </div>

        <div className="mt-16 flex gap-6 opacity-0 animate-fade-up [animation-delay:0.48s]">
          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-sm text-muted hover:text-amber"
          >
            GitHub
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-sm text-muted hover:text-amber"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${socials.email}`}
            className="font-mono text-sm text-muted hover:text-amber"
          >
            Email
          </a>
        </div>
      </div>
    </section>
  );
}
