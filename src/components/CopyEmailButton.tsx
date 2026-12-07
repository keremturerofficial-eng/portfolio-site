"use client";

import { useState } from "react";

const EMAIL = "info@keremturer.com";

export default function CopyEmailButton({
  variant = "compact",
}: {
  variant?: "compact" | "display";
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  if (variant === "display") {
    return (
      <div className="flex flex-wrap items-center gap-4">
        <a
          href={`mailto:${EMAIL}`}
          className="editorial-link inline-flex min-h-[44px] items-center text-[clamp(1.5rem,4vw,3rem)] font-medium tracking-[-0.025em] text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
        >
          {EMAIL}
        </a>
        <button
          type="button"
          onClick={handleCopy}
          className="editorial-link inline-flex min-h-[44px] cursor-pointer items-center border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 font-mono text-xs tracking-[0.04em] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          {copied ? "Copied" : "Copy address"}
        </button>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2">
      <a
        href={`mailto:${EMAIL}`}
        className="editorial-link inline-flex min-h-[44px] items-center border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 font-mono text-xs tracking-[0.04em] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
      >
        {EMAIL}
      </a>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy email address"
        className="editorial-link inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 font-mono text-xs tracking-[0.04em] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--accent-primary)]"
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
