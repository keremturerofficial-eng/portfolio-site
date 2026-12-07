import VideoEmbed from "@/components/VideoEmbed";
import CopyEmailButton from "@/components/CopyEmailButton";

export default function SpecialProjects() {
  return (
    <main className="flex flex-1 flex-col bg-[var(--bg-canvas)]">
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-[1400px] px-[clamp(20px,4vw,64px)]">
          <div className="mb-10 border-b border-[var(--border-subtle)] pb-4 md:mb-12">
            <h1 className="text-[clamp(1.75rem,3.2vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)]">
              Personal Files
            </h1>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-6">
            {/* Arctic Leviathan */}
            <article className="cinema-card flex flex-col gap-4 md:col-span-6">
              <div className="relative aspect-video w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <VideoEmbed
                  videoId="d81X48ZTFE0"
                  title="Project Arctic Leviathan"
                  poster="/thumbnails/Arctic_Leviathan.jpeg"
                />
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pt-1">
                <h2 className="text-[1.125rem] font-medium leading-[1.35] text-[var(--text-primary)]">
                  Project Arctic Leviathan
                </h2>
                <span className="font-mono text-xs tracking-[0.04em] text-[var(--text-muted)]">
                  Screener
                </span>
              </div>
            </article>

            {/* Arctic Leviathan - Proof of Concept */}
            <article className="cinema-card flex flex-col gap-4 md:col-span-6">
              <a
                href="https://drive.google.com/file/d/12r21IHtb6wdtsSZRna1YtskaZ1ouKFzK/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link group relative flex aspect-video w-full items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
              >
                <span className="px-6 text-center text-[1.125rem] font-medium leading-[1.35] text-[var(--text-secondary)] transition-colors duration-200 group-hover:text-[var(--text-primary)]">
                  Arctic Leviathan <br /> Proof of Concept
                </span>
              </a>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pt-1">
                <h2 className="text-[1.125rem] font-medium leading-[1.35] text-[var(--text-primary)]">
                  Arctic Leviathan &mdash; Proof of Concept (PDF)
                </h2>
                <span className="font-mono text-xs tracking-[0.04em] text-[var(--accent-technical)]">
                  Document
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="mt-auto border-t border-[var(--border-subtle)] py-16">
        <div className="mx-auto max-w-[1400px] px-[clamp(20px,4vw,64px)]">
          <CopyEmailButton variant="display" />
        </div>
      </section>
    </main>
  );
}
