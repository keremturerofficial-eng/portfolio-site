"use client";

import { useState } from "react";
import Image from "next/image";

type VideoEmbedProps = {
  videoId: string;
  title: string;
  /** Optional custom poster image (e.g. "/thumbnails/kinetiq.jpg"). Falls back to YouTube's own thumbnail. */
  poster?: string;
  /** Optional responsive image sizes attribute. */
  sizes?: string;
};

export default function VideoEmbed({
  videoId,
  title,
  poster,
  sizes = "(min-width: 768px) 50vw, 100vw",
}: VideoEmbedProps) {
  const [playing, setPlaying] = useState(false);
  const [posterSrc, setPosterSrc] = useState(
    poster ?? `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`
  );

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&cc_load_policy=0`}
        title={title}
        className="absolute top-0 left-0 h-full w-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`${title} videosunu oynat`}
      className="group absolute top-0 left-0 h-full w-full cursor-pointer overflow-hidden bg-[var(--bg-surface)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent-primary)]"
    >
      <Image
        src={posterSrc}
        alt={title}
        fill
        sizes={sizes}
        className="cinema-thumb object-cover"
        onError={() => {
          // maxresdefault.jpg doesn't exist for every upload; hqdefault.jpg always does.
          if (!posterSrc.includes("hqdefault")) {
            setPosterSrc(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`);
          }
        }}
      />
      <span
        aria-hidden="true"
        className="editorial-link absolute inset-0 bg-[#0A0A0C]/30 group-hover:bg-[#0A0A0C]/10"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="editorial-link flex h-14 w-14 min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass)] backdrop-blur-sm group-hover:border-[var(--accent-primary)] group-hover:bg-[var(--bg-surface-hover)] md:h-16 md:w-16">
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-5 w-5 translate-x-0.5 fill-[var(--text-primary)] transition-colors duration-200 group-hover:fill-[var(--accent-primary)] md:h-6 md:w-6"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </span>
    </button>
  );
}
