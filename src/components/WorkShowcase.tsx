"use client";

import { useState } from "react";
import VideoEmbed from "@/components/VideoEmbed";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface WorkItem {
  id: string;
  videoId: string;
  title: string;
  poster: string;
  description: string;
  role: string;
}

const WORKS: WorkItem[] = [
  {
    id: "aelia",
    videoId: "l27aeWB48QU",
    title: "Project Aelia",
    poster: "/thumbnails/Aelia.jpeg",
    description:
      "Silk dancing in the desert. This serves as an example of how a high-production commercial film can be executed using AI.",
    role: "Director / AI Production",
  },
  {
    id: "schneetraum-eis",
    videoId: "mfPxJq_ZToE",
    title: "Project Schneetraum Eis",
    poster: "/thumbnails/schneetraum-eis.jpeg",
    description:
      "This mockumentary commercial tells the story of Helmer Schneider and the accidental creation of Schneetraum Eis.",
    role: "Director / Sound & Post",
  },
  {
    id: "uruo-winery",
    videoId: "MdvbbFcIFwk",
    title: "Project Uruo Winery",
    poster: "/thumbnails/uruo-winery.png",
    description:
      "AI-powered filmmaking meets the technical precision of a winery, tracing the process of red wine production from harvest to bottling.",
    role: "Director / AI Production",
  },
  {
    id: "ioni-dental",
    videoId: "3BZW-13Su04",
    title: "Project Ioni Dental",
    poster: "/thumbnails/IONI.jpg",
    description:
      "This commercial was created for IONI Dental Center, a fictional brand designed from scratch to demonstrate the pinnacle of AI-powered production to the B2B market and creative agencies.",
    role: "Creative Director / AI Production",
  },
];

export default function WorkShowcase() {
  const [activeWork, setActiveWork] = useState<WorkItem | null>(null);

  return (
    <section id="selected-works" className="py-12 md:py-20">
      <div className="mx-auto max-w-[1400px] px-[clamp(20px,4vw,64px)]">
        <div className="mb-10 flex items-baseline justify-between border-b border-[var(--border-subtle)] pb-4 md:mb-12">
          <h1 className="text-[clamp(1.75rem,3.2vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)]">
            Selected Works
          </h1>
          <span className="font-mono text-xs uppercase tracking-[0.04em] text-[var(--text-muted)]">
            0{WORKS.length} Films
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {WORKS.map((work) => (
            <Card
              key={work.id}
              className="cinema-card md:col-span-6 rounded-none border-[var(--border-subtle)] bg-[var(--bg-surface)]/40 py-0 transition-colors duration-200 hover:border-[var(--accent-primary)]/50"
            >
              <div className="relative aspect-video w-full border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <VideoEmbed
                  videoId={work.videoId}
                  title={work.title}
                  poster={work.poster}
                />
              </div>

              <CardHeader className="gap-1.5 px-5 pt-5 pb-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <CardTitle className="text-[1.125rem] font-medium leading-[1.35] text-[var(--text-primary)]">
                    {work.title}
                  </CardTitle>
                  <span className="font-mono text-xs tracking-[0.04em] text-[var(--text-muted)]">
                    {work.role}
                  </span>
                </div>
              </CardHeader>

              <CardContent className="flex flex-col gap-4 px-5 pb-5">
                <p className="text-[0.875rem] leading-[1.6] text-[var(--text-secondary)]">
                  {work.description}
                </p>
                <div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveWork(work)}
                    className="rounded-none border-[var(--border-subtle)] bg-transparent font-mono text-xs uppercase tracking-[0.04em] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary)]/10 hover:text-[var(--accent-primary)]"
                  >
                    Theater View
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Dialog open={!!activeWork} onOpenChange={(open) => !open && setActiveWork(null)}>
        <DialogContent className="max-w-4xl rounded-none border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 text-[var(--text-primary)] sm:max-w-4xl">
          {activeWork && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-baseline justify-between gap-2 pr-6">
                  <DialogTitle className="text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                    {activeWork.title}
                  </DialogTitle>
                  <span className="font-mono text-xs tracking-[0.04em] text-[var(--accent-primary)]">
                    {activeWork.role}
                  </span>
                </div>
                <DialogDescription className="pt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeWork.description}
                </DialogDescription>
              </DialogHeader>
              <div className="relative mt-2 aspect-video w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <VideoEmbed
                  videoId={activeWork.videoId}
                  title={activeWork.title}
                  poster={activeWork.poster}
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
