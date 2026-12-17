import VideoEmbed from "@/components/VideoEmbed";
import CopyEmailButton from "@/components/CopyEmailButton";

export default function ShowreelPage() {
  return (
    <main className="flex flex-1 flex-col bg-[var(--bg-canvas)]">
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-[1400px] px-[clamp(20px,4vw,64px)]">
          <div className="mb-10 flex items-baseline justify-between gap-4 border-b border-[var(--border-subtle)] pb-4 md:mb-12">
            <h1 className="text-[clamp(1.75rem,3.2vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)]">
              Oanki Studio Showreel
            </h1>
            <span className="font-mono text-xs tracking-[0.04em] text-[var(--text-muted)]">
              Featured Reel
            </span>
          </div>

          <div className="cinema-card relative aspect-video w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <VideoEmbed
              videoId="PcjtaYPRJ88"
              title="Oanki Studio Showreel"
              poster="/thumbnails/new_show_thumb.jpg"
              sizes="(min-width: 1400px) 1272px, 100vw"
            />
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
