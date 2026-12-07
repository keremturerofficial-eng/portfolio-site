"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/#work", label: "Work", match: "/" },
  { href: "/music-videos", label: "Music Videos", match: "/music-videos" },
  { href: "/special-projects", label: "Personal Files", match: "/special-projects" },
  { href: "/thinking", label: "Thinking", match: "/thinking" },
  { href: "/#contact", label: "Contact", match: null },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-6 px-[clamp(20px,4vw,64px)]"
      >
        <Link
          href="/"
          className="editorial-link inline-flex min-h-[44px] shrink-0 items-center font-mono text-[0.85rem] uppercase tracking-[0.08em] text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
        >
          KEREM TÜRER
        </Link>

        <div className="flex items-center gap-4 overflow-x-auto sm:gap-6 md:gap-8">
          {NAV_LINKS.map((item) => {
            const isActive = item.match !== null && pathname === item.match;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`editorial-link relative inline-flex min-h-[44px] shrink-0 items-center text-[0.875rem] tracking-[-0.01em] whitespace-nowrap ${
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[1px] bg-[var(--accent-primary)]"
                  />
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
