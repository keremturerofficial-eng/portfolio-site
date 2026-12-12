import CopyEmailButton from "@/components/CopyEmailButton";

export default function ContactPage() {
  return (
    <main className="flex flex-1 flex-col bg-[var(--bg-canvas)]">
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-[1400px] px-[clamp(20px,4vw,64px)]">
          <div className="mb-10 border-b border-[var(--border-subtle)] pb-4 md:mb-12">
            <h1 className="text-[clamp(1.75rem,3.2vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)]">
              Contact
            </h1>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
            <div className="flex flex-col gap-4 md:col-span-8">
              <h2 className="font-mono text-xs uppercase tracking-[0.04em] text-[var(--text-muted)]">
                Direct Contact
              </h2>
              <CopyEmailButton variant="display" />
            </div>

            <nav
              aria-label="Contact links"
              className="flex flex-wrap gap-x-6 gap-y-2 md:col-span-4 md:justify-end"
            >
              <a
                href="https://www.youtube.com/@oankistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link inline-flex min-h-[44px] items-center font-mono text-xs uppercase tracking-[0.04em] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                Portfolio
              </a>
              <a
                href="https://www.linkedin.com/in/oankistudio/"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link inline-flex min-h-[44px] items-center font-mono text-xs uppercase tracking-[0.04em] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                LinkedIn
              </a>
              <a
                href="https://keremturer.substack.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link inline-flex min-h-[44px] items-center font-mono text-xs uppercase tracking-[0.04em] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                O Anki Newsletter
              </a>
            </nav>
          </div>
        </div>
      </section>
    </main>
  );
}
