import VideoEmbed from "@/components/VideoEmbed";
import CopyEmailButton from "@/components/CopyEmailButton";

export default function MusicVideos() {
  return (
    <main className="flex flex-1 flex-col bg-[var(--bg-canvas)]">
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-[1400px] px-[clamp(20px,4vw,64px)]">
          <div className="mb-10 border-b border-[var(--border-subtle)] pb-4 md:mb-12">
            <h1 className="text-[clamp(1.75rem,3.2vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)]">
              Music Videos
            </h1>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-6">
            {/* Turn That Light Down */}
            <article className="cinema-card flex flex-col gap-4 md:col-span-6">
              <div className="relative aspect-video w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <VideoEmbed
                  videoId="eIhHZsvrX38"
                  title="Turn That Light Down — AI Music Video by Oanki Studio"
                  poster="/thumbnails/turn_tuhumb.jpeg"
                />
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pt-1">
                <h2 className="text-[1.125rem] font-medium leading-[1.35] text-[var(--text-primary)]">
                  Turn That Light Down
                </h2>
                <span className="font-mono text-xs tracking-[0.04em] text-[var(--text-muted)]">
                  AI Music Video — Oanki Studio
                </span>
              </div>
            </article>

            {/* Clear as Glass */}
            <article className="cinema-card flex flex-col gap-4 md:col-span-6">
              <div className="relative aspect-video w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <VideoEmbed
                  videoId="7tLL-UvEKvo"
                  title="Clear as Glass is Oanki Studio's debut music video"
                  poster="/thumbnails/Clear.jpeg"
                />
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pt-1">
                <h2 className="text-[1.125rem] font-medium leading-[1.35] text-[var(--text-primary)]">
                  Clear as Glass
                </h2>
                <span className="font-mono text-xs tracking-[0.04em] text-[var(--text-muted)]">
                  Debut Music Video — Oanki Studio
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
