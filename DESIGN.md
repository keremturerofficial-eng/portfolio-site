# DESIGN.md — keremturer.com

## 1. Visual Philosophy & Positioning
- **Identity:** Portfolio and screening archive for **Kerem Türer** (Film Director, Narrative Sound Architect, Post-Production Specialist & Founder of Oanki Studio).
- **Aesthetic Direction:** European art-house screening room meets Swiss editorial precision. Dark, tactile, low-glare surfaces that prioritize moving image and sound without visual noise.
- **Target Audience:** International commissioning editors, executive producers, creative directors, film festival programmers, and art-science curators (Berlin / Europe & global).
- **Core Rule:** Restraint over decoration. Every visual element must serve legibility, video framing, or technical credit clarity.

---

## 2. Color Tokens (CSS Custom Properties)
Use warm archival off-whites instead of harsh `#FFFFFF` and deep neutral obsidian instead of flat `#000000`.

```css
:root {
  /* Surfaces */
  --bg-canvas: #0A0A0C;          /* Primary screening room background */
  --bg-surface: #121316;         /* Project cards, metadata drawers, player frames */
  --bg-surface-hover: #181A1F;   /* Subtle interactive elevation */
  --bg-glass: rgba(18, 19, 22, 0.84);

  /* Borders & Hairlines */
  --border-subtle: #22242A;      /* 1px structural grid dividers */
  --border-strong: #383C46;      /* Active filter or focused container */

  /* Typography */
  --text-primary: #F2F1ED;       /* Warm archival paper white (Body & Headings) */
  --text-secondary: #9A9CA3;     /* Synopses, secondary descriptions */
  --text-muted: #63666E;         /* Timecodes, technical specs, years */

  /* Accents (Use sparingly — max 5% of viewport) */
  --accent-primary: #D49B4B;     /* Warm tungsten / projection filament (Active states, play triggers) */
  --accent-technical: #5B8A9A;   /* Muted steel slate (Audio/AI pipeline tags) */
}
```

---

## 3. Typography & Hierarchy
Pair a clean geometric/neo-grotesque sans-serif for editorial clarity with a technical monospace font for frame rates, audio specs, durations, and years.

- **Primary Sans (`--font-sans`):** `'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif`
- **Technical Mono (`--font-mono`):** `'JetBrains Mono', 'IBM Plex Mono', monospace`

### Type Scale (`clamp` Fluid Rules)
- **Hero Statement (`h1`):** `clamp(1.75rem, 3.2vw, 2.75rem)` | Line-height: `1.15` | Letter-spacing: `-0.025em` | Weight: `500`
- **Section Header (`h2`):** `clamp(1.25rem, 2vw, 1.65rem)` | Line-height: `1.25` | Letter-spacing: `-0.015em` | Weight: `500`
- **Project Title (`h3`):** `1.125rem` (`18px`) | Line-height: `1.35` | Weight: `500`
- **Body / Synopsis:** `0.9375rem` (`15px`) | Line-height: `1.65` | Max measure: `62ch` | Color: `--text-secondary`
- **Technical Metadata / Credits (`--font-mono`):** `0.75rem` (`12px`) | Line-height: `1.4` | Letter-spacing: `0.04em` | `font-variant-numeric: tabular-nums`

---

## 4. Layout & Spatial Architecture
- **Container:** `max-width: 1400px`, centered, horizontal padding `clamp(20px, 4vw, 64px)`.
- **Grid System:** 12-column editorial grid with `24px` desktop gap and `16px` mobile gap. Structural separation via `1px solid var(--border-subtle)` hairlines rather than heavy drop shadows.

### Page Structure
1. **Header Bar (Sticky, `64px` height, `--bg-glass` with `backdrop-filter: blur(12px)`):**
   - Left: `KEREM TÜRER` (`--font-mono`, uppercase, `0.85rem`).
   - Right: Minimal text links (`Work`, `Sound & Score`, `Concept & Writing`, `About`, `Contact`) — no hamburger menu on desktop.
2. **Editorial Intro Block (Compact — max `35vh`):**
   - Concise positioning statement covering Film Direction, Post-Production, Narrative Sound Design, and AI-Assisted Visual Workflows (`Istanbul / Berlin 2027`).
   - Primary action: `Watch Showreel` (opens modal or scrolls to featured reel) + secondary action: `info@keremturer.com` (one-click copy + mailto).
3. **Category Filter Bar:**
   - Horizontal pill/tab row with hairline bottom border: `All`, `Commercial & Spec Film`, `Short Film`, `Sound & Score`, `Art-Science`.
4. **Work Grid (2-column asymmetric or clean 2-column cinema cards on desktop, 1-column on mobile):**
   - Aspect-ratio locked thumbnails (`16:9` or `2.39:1` letterbox) with `border: 1px solid var(--border-subtle)`.
   - Below thumbnail (never overlapping text on top of video frames): Project Title, Role (`Director / Sound Designer / Editor`), Year (`2026`), and concise 1-line technical note.
5. **Project Detail / Screener View:**
   - Clean 16:9 responsive embed container (privacy-enhanced Vimeo/YouTube or self-hosted poster + player).
   - Structured 2-column metadata grid below player: Left column = concise creative & technical brief; Right column = full credits, audio spec (`48 kHz / 24-bit, -14 LUFS`), and pipeline notes.
6. **Footer:**
   - `1px solid var(--border-subtle)` top divider.
   - Left: `Kerem Türer — Oanki Studio (Independent Creative Practice)`
   - Right: `info@keremturer.com` · Direct links (`Vimeo`, `YouTube`, `LinkedIn`, `Substack`).

---

## 5. Motion & Interaction Rules
- **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` (smooth, damped deceleration).
- **Durations:** Micro-interactions (link color, border highlight) `200ms`; card thumbnail zoom (`transform: scale(1.02)`) `450ms`.
- **Page Transitions:** Use native CSS `@view-transition { navigation: auto; }` where supported for seamless index-to-project transitions.
- **Accessibility & Performance:**
  - Respect `@media (prefers-reduced-motion: reduce)` by disabling all transforms and transitions.
  - Minimum contrast ratio `4.5:1` for all readable text.
  - Minimum interactive touch target `44px x 44px`.

---

## 6. Strict Anti-Patterns (Do Not Generate)
- **NO** AI startup clichés: purple/blue neon gradients, glowing borders, floating 3D blobs, or animated particle backgrounds.
- **NO** SaaS UI components: pricing tiers, fake client logo walls, star ratings, or carousel sliders with auto-advancing slides.
- **NO** unmuted video autoplay or heavy third-party animation libraries (GSAP/Framer Motion) when native CSS transitions suffice.
- **NO** placeholder text (`Lorem ipsum`), invented awards, or unverified corporate claims.
