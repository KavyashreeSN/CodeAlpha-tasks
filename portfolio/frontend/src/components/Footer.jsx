export default function Footer() {
  return (
    <footer className="border-t border-ink-border py-8">
      <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-4 px-6 sm:flex-row sm:px-10 lg:px-12">
        <p className="font-mono text-xs text-muted">
          &copy; {new Date().getFullYear()} Kavyashree S N. Built with React &amp; Express.
        </p>
        <a href="#home" className="font-mono text-xs text-muted hover:text-amber">
          Back to top
        </a>
      </div>
    </footer>
  );
}
