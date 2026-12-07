"use client";

import { useState } from "react";
import VideoEmbed from "@/components/VideoEmbed";

type Category = "All" | "Commercial & Spec Film" | "Mockumentary" | "Process Film";

interface WorkItem {
  id: string;
  videoId: string;
  title: string;
  poster: string;
  description: string;
  role: string;
  categories: Exclude<Category, "All">[];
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
    categories: ["Commercial & Spec Film"],
  },
  {
    id: "schneetraum-eis",
    videoId: "mfPxJq_ZToE",
    title: "Project Schneetraum Eis",
    poster: "/thumbnails/schneetraum-eis.jpeg",
    description:
      "This mockumentary commercial tells the story of Helmer Schneider and the accidental creation of Schneetraum Eis.",
    role: "Director / Sound & Post",
    categories: ["Commercial & Spec Film", "Mockumentary"],
  },
  {
    id: "uruo-winery",
    videoId: "MdvbbFcIFwk",
    title: "Project Uruo Winery",
    poster: "/thumbnails/uruo-winery.png",
    description:
      "AI-powered filmmaking meets the technical precision of a winery, tracing the process of red wine production from harvest to bottling.",
    role: "Director / AI Production",
    categories: ["Commercial & Spec Film", "Process Film"],
  },
  {
    id: "ioni-dental",
    videoId: "3BZW-13Su04",
    title: "Project Ioni Dental",
    poster: "/thumbnails/IONI.jpg",
    description:
      "This commercial was created for IONI Dental Center, a fictional brand designed from scratch to demonstrate the pinnacle of AI-powered production to the B2B market and creative agencies.",
    role: "Creative Director / AI Production",
    categories: ["Commercial & Spec Film"],
  },
];

const CATEGORIES: Category[] = [
  "All",
  "Commercial & Spec Film",
  "Mockumentary",
  "Process Film",
];

export default function WorkShowcase() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredWorks =
    activeCategory === "All"
      ? WORKS
      : WORKS.filter((work) => work.categories.includes(activeCategory));

  return (
    <section id="work" className="border-t border-[var(--border-subtle)] py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-[clamp(20px,4vw,64px)]">
        {/* Section Header & Category Filter Bar */}
        <div className="mb-10 flex flex-col gap-6 border-b border-[var(--border-subtle)] pb-4 md:mb-12 md:flex-row md:items-end md:justify-between">
          <h2 className="text-[clamp(1.25rem,2vw,1.65rem)] font-medium leading-[1.25] tracking-[-0.015em] text-[var(--text-primary)]">
            Work
          </h2>

          <div
            role="tablist"
            aria-label="Filter work by category"
            className="flex flex-wrap items-center gap-2 sm:gap-6"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`editorial-link relative inline-flex min-h-[44px] cursor-pointer items-center px-1 font-mono text-xs tracking-[0.04em] ${
                    isSelected
                      ? "text-[var(--accent-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {category}
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 -bottom-[17px] left-0 hidden h-[1px] bg-[var(--accent-primary)] md:block"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 12-Column Editorial Cinema Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-6">
          {filteredWorks.map((work) => (
            <article
              key={work.id}
              className="cinema-card flex flex-col gap-4 md:col-span-6"
            >
              <div className="relative aspect-video w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <VideoEmbed
                  videoId={work.videoId}
                  title={work.title}
                  poster={work.poster}
                />
              </div>

              <div className="flex flex-col gap-1.5 pt-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[1.125rem] font-medium leading-[1.35] text-[var(--text-primary)]">
                    {work.title}
                  </h3>
                  <span className="font-mono text-xs tracking-[0.04em] tabular-nums text-[var(--text-muted)]">
                    {work.role}
                  </span>
                </div>
                <p className="max-w-[62ch] text-[0.9375rem] leading-[1.65] text-[var(--text-secondary)]">
                  {work.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
