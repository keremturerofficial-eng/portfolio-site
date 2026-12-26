import Image from "next/image";
import CopyEmailButton from "@/components/CopyEmailButton";
import VideoEmbed from "@/components/VideoEmbed";

export default function Home() {
  return (
    <main className="flex flex-col bg-[var(--bg-canvas)]">
      {/* 1. EDITORIAL INTRO BLOCK */}
      <section className="py-12 md:py-20">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-8 px-[clamp(20px,4vw,64px)] md:grid-cols-12 md:gap-6">
          <div className="flex flex-col gap-6 md:col-span-8 lg:col-span-9">
            <h1 className="text-[clamp(1.1rem,1.75vw,1.65rem)] font-medium leading-[1.2] tracking-[-0.025em] text-[var(--text-primary)] lg:whitespace-nowrap">
              Kerem Türer — Creative Director | AI Film, Sound &amp; Post-Production
            </h1>

            <p className="max-w-[62ch] text-[0.9375rem] leading-[1.65] text-[var(--text-secondary)]">
              Bringing creative awareness to AI
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#showreel"
                className="editorial-link inline-flex min-h-[44px] items-center border border-[var(--accent-primary)] bg-[var(--accent-primary)]/10 px-5 font-mono text-xs tracking-[0.04em] text-[var(--accent-primary)] transition-colors duration-200 hover:bg-[var(--accent-primary)] hover:text-[#0A0A0C]"
              >
                Watch Oanki Showreel 2027
              </a>
              <CopyEmailButton variant="compact" />
            </div>

            <nav
              aria-label="External links"
              className="flex flex-wrap gap-x-6 gap-y-2 border-t border-[var(--border-subtle)] pt-4"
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

          <div className="md:col-span-4 lg:col-span-3">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[192px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] md:ml-auto md:mr-0">
              <Image
                src="/Kerem_Turer_shot.png"
                alt="Kerem Türer - Creative Director | AI Film, Sound & Post-Production"
                fill
                sizes="192px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* 1.5 FEATURED SHOWREEL: OANKI SHOWREEL 2027 */}
      <section id="showreel" className="border-t border-[var(--border-subtle)] py-12 md:py-16">
        <div className="mx-auto max-w-[1400px] px-[clamp(20px,4vw,64px)]">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--accent-primary)]">
              Oanki Showreel 2027
            </h2>
            <span className="font-mono text-xs tracking-[0.04em] text-[var(--text-muted)]">
              Showreel
            </span>
          </div>

          <div className="cinema-card relative aspect-video w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <VideoEmbed
              videoId="PcjtaYPRJ88"
              title="Oanki Showreel 2027"
              poster="/thumbnails/new_show_thumb.jpg"
              sizes="(min-width: 1400px) 1272px, 100vw"
            />
          </div>
        </div>
      </section>

      {/* 2. CONTACT SECTION */}
      <section
        id="contact"
        className="border-t border-[var(--border-subtle)] py-16 md:py-24"
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-[clamp(20px,4vw,64px)] md:grid-cols-12 md:items-end">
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
      </section>
    </main>
  );
}
