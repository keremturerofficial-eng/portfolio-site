export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-4 px-[clamp(20px,4vw,64px)] py-8 md:grid-cols-12 md:items-center md:gap-6">
        <div className="md:col-span-6">
          <p className="font-mono text-xs tracking-[0.04em] text-[var(--text-secondary)]">
            Kerem Türer — Oanki Studio (Independent Creative Practice)
          </p>
        </div>

        <nav
          aria-label="Footer links"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 md:col-span-6 md:justify-end"
        >
          <a
            href="mailto:info@keremturer.com"
            className="editorial-link inline-flex min-h-[44px] items-center font-mono text-xs tracking-[0.04em] text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
          >
            info@keremturer.com
          </a>
          <a
            href="https://www.youtube.com/@oankistudio"
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link inline-flex min-h-[44px] items-center font-mono text-xs tracking-[0.04em] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            YouTube
          </a>
          <a
            href="https://www.linkedin.com/in/oankistudio/"
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link inline-flex min-h-[44px] items-center font-mono text-xs tracking-[0.04em] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            LinkedIn
          </a>
          <a
            href="https://keremturer.substack.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link inline-flex min-h-[44px] items-center font-mono text-xs tracking-[0.04em] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            Substack
          </a>
        </nav>
      </div>
    </footer>
  );
}
