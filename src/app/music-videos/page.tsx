import VideoEmbed from "@/components/VideoEmbed";
import CopyEmailButton from "@/components/CopyEmailButton";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

export default function MusicVideos() {
  return (
    <main className="flex flex-1 flex-col bg-[var(--bg-canvas)]">
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-[1400px] px-[clamp(20px,4vw,64px)]">
          <div className="mb-10 flex items-baseline justify-between border-b border-[var(--border-subtle)] pb-4 md:mb-12">
            <h1 className="text-[clamp(1.75rem,3.2vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)]">
              Music Videos
            </h1>
            <span className="font-mono text-xs uppercase tracking-[0.04em] text-[var(--text-muted)]">
              02 Films
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {/* Turn That Light Down */}
            <Card className="cinema-card md:col-span-6 rounded-none border-[var(--border-subtle)] bg-[var(--bg-surface)]/40 py-0 transition-colors duration-200 hover:border-[var(--accent-primary)]/50">
              <div className="relative aspect-video w-full border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <VideoEmbed
                  videoId="akX90SauYgs"
                  title="Turn That Light Down — AI Music Video by Oanki Studio"
                  poster="/thumbnails/turn_tuhumb.jpeg"
                />
              </div>
              <CardHeader className="px-5 py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <CardTitle className="text-[1.125rem] font-medium leading-[1.35] text-[var(--text-primary)]">
                    Turn That Light Down
                  </CardTitle>
                  <span className="font-mono text-xs tracking-[0.04em] text-[var(--text-muted)]">
                    AI Music Video — Oanki Studio
                  </span>
                </div>
              </CardHeader>
            </Card>

            {/* Clear as Glass */}
            <Card className="cinema-card md:col-span-6 rounded-none border-[var(--border-subtle)] bg-[var(--bg-surface)]/40 py-0 transition-colors duration-200 hover:border-[var(--accent-primary)]/50">
              <div className="relative aspect-video w-full border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <VideoEmbed
                  videoId="7tLL-UvEKvo"
                  title="Clear as Glass is Oanki Studio's debut music video"
                  poster="/thumbnails/Clear.jpeg"
                />
              </div>
              <CardHeader className="px-5 py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <CardTitle className="text-[1.125rem] font-medium leading-[1.35] text-[var(--text-primary)]">
                    Clear as Glass
                  </CardTitle>
                  <span className="font-mono text-xs tracking-[0.04em] text-[var(--text-muted)]">
                    Debut Music Video — Oanki Studio
                  </span>
                </div>
              </CardHeader>
            </Card>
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
