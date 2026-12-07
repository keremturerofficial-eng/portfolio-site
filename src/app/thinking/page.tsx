export default function Thinking() {
  return (
    <main className="flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* HEADER */}
      <section className="border-b border-[var(--border-subtle)] py-16 md:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-[clamp(20px,4vw,64px)] md:grid-cols-12">
          <div className="md:col-span-8 md:col-start-3">
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.04em] text-[var(--text-muted)]">
              Foundational White Paper — September 23, 2026
            </p>
            <h1 className="mb-6 text-[clamp(1.75rem,3.2vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)]">
              Life Engine
            </h1>
            <p className="max-w-[62ch] text-[clamp(1.125rem,1.6vw,1.35rem)] leading-[1.5] text-[var(--text-secondary)]">
              The Operating System for Reality: Implementing Biological and Physical Fidelity into World Models.
            </p>
            <p className="mt-8 max-w-[62ch] font-mono text-xs leading-[1.6] tracking-[0.02em] text-[var(--text-muted)]">
              All concepts in this document — including Scientific Polygon Logic (SPL), Neural Evolution,
              Genesis Protocol, Observer&apos;s Light, and the 20-Year Echo — are original intellectual
              property of Kerem Türer / Oanki Studio.
            </p>
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-14 md:py-16">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-[clamp(20px,4vw,64px)] md:grid-cols-12">
          <div className="md:col-span-8 md:col-start-3">
            <blockquote className="text-[clamp(1.25rem,2vw,1.65rem)] font-medium leading-[1.35] tracking-[-0.015em] text-[var(--text-primary)]">
              &ldquo;Everyone asks: are we living in a simulation?
              <br />
              I ask: why shouldn&apos;t we?&rdquo;
            </blockquote>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.04em] text-[var(--accent-primary)]">
              — Kerem Türer
            </p>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-16 md:py-24">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-16 px-[clamp(20px,4vw,64px)]">
          {/* 01 */}
          <article className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-2 md:col-start-3">
              <h2 className="font-mono text-xs uppercase tracking-[0.04em] tabular-nums text-[var(--text-muted)]">
                01
              </h2>
            </div>
            <div className="md:col-span-6">
              <h3 className="mb-6 text-[clamp(1.25rem,2vw,1.65rem)] font-medium leading-[1.25] tracking-[-0.015em] text-[var(--text-primary)]">
                Abstract
              </h3>
              <div className="flex max-w-[62ch] flex-col gap-4 text-[0.9375rem] leading-[1.65] text-[var(--text-secondary)]">
                <p>
                  The dominant paradigm of generative artificial intelligence is built on a fundamental
                  misunderstanding of what reality is. Current systems predict the visual appearance of
                  reality — they do not simulate its underlying mechanics. The result is a world that looks
                  plausible but behaves impossibly: faces that drift between frames, buildings that cannot
                  be entered from the other side, light that does not know where the sun is, and human
                  bodies that do not age.
                </p>
                <p>Life Engine proposes a different foundation.</p>
                <p>
                  Rather than training models to predict pixels, Life Engine implements a{" "}
                  <span className="font-medium text-[var(--text-primary)]">Reality Protocol</span> — a computational
                  framework in which every visible object is a consequence of internal biological and
                  physical laws. A human face does not look old because a model was shown old faces.
                  It looks old because entropy has been running inside it, autonomously, since the
                  moment it was born.
                </p>
                <p className="italic text-[var(--text-muted)]">
                  This is not a rendering engine. This is not a game engine. This is not a generative AI model.
                </p>
                <p className="font-medium text-[var(--text-primary)]">
                  Life Engine is the operating system for reality itself.
                </p>
              </div>
            </div>
          </article>

          {/* 02 */}
          <article className="grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-12 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-2 md:col-start-3">
              <h2 className="font-mono text-xs uppercase tracking-[0.04em] tabular-nums text-[var(--text-muted)]">
                02
              </h2>
            </div>
            <div className="md:col-span-6">
              <h3 className="mb-6 text-[clamp(1.25rem,2vw,1.65rem)] font-medium leading-[1.25] tracking-[-0.015em] text-[var(--text-primary)]">
                The Problem: The Hallucination Gap
              </h3>
              <div className="flex max-w-[62ch] flex-col gap-4 text-[0.9375rem] leading-[1.65] text-[var(--text-secondary)]">
                <p>
                  In 2026, the most advanced AI video systems can generate footage that, for a few seconds,
                  is indistinguishable from reality. This is an extraordinary achievement. It is also, in a
                  precise technical sense, a lie.
                </p>
                <p>
                  Current generative systems are inference engines. They predict what reality looks like.
                  But prediction is not simulation. A system that predicts the appearance of fire does not
                  understand combustion. A system that predicts the appearance of an aging face does not
                  understand entropy.
                </p>
                <p>
                  This distinction produces what we call the{" "}
                  <span className="font-medium text-[var(--text-primary)]">Hallucination Gap</span> — the space between
                  what AI can show and what reality actually is.
                </p>
                <div className="mt-2 flex flex-col gap-3 border-l border-[var(--border-strong)] pl-6">
                  <p>
                    <span className="font-medium text-[var(--text-primary)]">Spatial Drift:</span> A character walks through a door. The room on the other side has rearranged itself.
                  </p>
                  <p>
                    <span className="font-medium text-[var(--text-primary)]">Anatomical Errors:</span> A hand reaches for an object and briefly has six fingers.
                  </p>
                  <p>
                    <span className="font-medium text-[var(--text-primary)]">Temporal Collapse:</span> A conversation begins at 9am and ends at noon. The light has not changed.
                  </p>
                  <p>
                    <span className="font-medium text-[var(--text-primary)]">Biological Impossibility:</span> A character ages twenty years between scenes. The aging is not earned.
                  </p>
                </div>
                <p>
                  These are not bugs. They are the inevitable consequence of building systems that predict
                  appearance rather than simulate reality. Life Engine closes the Hallucination Gap by
                  replacing prediction with determinism.
                </p>
              </div>
            </div>
          </article>

          {/* 03 */}
          <article className="grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-12 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-2 md:col-start-3">
              <h2 className="font-mono text-xs uppercase tracking-[0.04em] tabular-nums text-[var(--text-muted)]">
                03
              </h2>
            </div>
            <div className="md:col-span-6">
              <h3 className="mb-6 text-[clamp(1.25rem,2vw,1.65rem)] font-medium leading-[1.25] tracking-[-0.015em] text-[var(--text-primary)]">
                The Vision: Why Simulation Changes Everything
              </h3>
              <div className="flex max-w-[62ch] flex-col gap-4 text-[0.9375rem] leading-[1.65] text-[var(--text-secondary)]">
                <p>
                  The difference between prediction and simulation is not aesthetic. It is ontological.
                  A predicted world can only show what it has seen. A simulated world can show what has
                  never existed — and show it honestly, because it is governed by laws that do not lie.
                </p>
                <p>
                  In current generative AI, an oak tree is a visual pattern. It cannot be cut down,
                  because there is no wood inside it. It cannot grow, because there is no biological
                  process driving it. It cannot weather, because there is no time passing through it.
                </p>
                <p>
                  In Life Engine, the same oak tree is a{" "}
                  <span className="font-medium text-[var(--text-primary)]">Scientific Polygon</span> — a mesh whose
                  every vertex carries metadata: species classification, xylematic structure, annual
                  ring count, moisture content, metabolic rate. The tree can be cut down and its rings
                  read. It can be burned and its combustion is chemically accurate.
                </p>
                <p className="font-medium text-[var(--text-primary)]">
                  Not a tool for making things look real. A system for making things be real.
                </p>
              </div>
            </div>
          </article>

          {/* 04 */}
          <article className="grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-12 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-2 md:col-start-3">
              <h2 className="font-mono text-xs uppercase tracking-[0.04em] tabular-nums text-[var(--text-muted)]">
                04
              </h2>
            </div>
            <div className="md:col-span-6">
              <h3 className="mb-8 text-[clamp(1.25rem,2vw,1.65rem)] font-medium leading-[1.25] tracking-[-0.015em] text-[var(--text-primary)]">
                Core Operating Principles
              </h3>
              <div className="flex max-w-[62ch] flex-col gap-10">
                <div>
                  <h4 className="mb-1 text-[1.125rem] font-medium leading-[1.35] text-[var(--text-primary)]">
                    Scientific Polygon Logic (SPL)
                  </h4>
                  <p className="mb-3 font-mono text-xs uppercase tracking-[0.04em] text-[var(--accent-technical)]">
                    The DNA of the Mesh
                  </p>
                  <p className="text-[0.9375rem] leading-[1.65] text-[var(--text-secondary)]">
                    Standard 3D meshes are hollow vectors. SPL transforms them into intelligent agents.
                    Every vertex carries a payload of scientific metadata: for biological entities —
                    species classification, cellular density, metabolic state; for architectural materials —
                    mineral composition, tensile strength, seismic response; for celestial objects —
                    gravitational influence, electromagnetic output. Visual fidelity is a byproduct
                    of physical integrity.
                  </p>
                </div>

                <div>
                  <h4 className="mb-1 text-[1.125rem] font-medium leading-[1.35] text-[var(--text-primary)]">
                    Observer&apos;s Light
                  </h4>
                  <p className="mb-3 font-mono text-xs uppercase tracking-[0.04em] text-[var(--accent-technical)]">
                    The Diagnostic Filter
                  </p>
                  <p className="text-[0.9375rem] leading-[1.65] text-[var(--text-secondary)]">
                    A dynamic illumination system that is not a lighting model but a consequence of
                    physical reality. The sun has a position calculated from latitude, longitude, date,
                    and time. Shadow is not a visual effect — it is the absence of photons. Extended
                    into the invisible: infrared reveals metabolic heat signatures; ultraviolet reveals
                    oxidative stress; diagnostic rendering reveals pathological processes within
                    biological tissue.
                  </p>
                </div>

                <div>
                  <h4 className="mb-1 text-[1.125rem] font-medium leading-[1.35] text-[var(--text-primary)]">
                    Neural Evolution
                  </h4>
                  <p className="mb-3 font-mono text-xs uppercase tracking-[0.04em] text-[var(--accent-technical)]">
                    Autonomous Aging
                  </p>
                  <p className="text-[0.9375rem] leading-[1.65] text-[var(--text-secondary)]">
                    Every biological entity contains a neural evolution parameter — internal variables
                    that respond to time, environment, and biological law. A character born at age
                    twenty-five will, over thirty simulated years, develop the specific aging patterns
                    that are the deterministic consequence of their genetics, environment, diet, and
                    stress levels. They will not look old because they were shown old people. They will
                    look old because they have been old — inside the system, for thirty simulated years.
                  </p>
                </div>

                <div>
                  <h4 className="mb-1 text-[1.125rem] font-medium leading-[1.35] text-[var(--text-primary)]">
                    The Genesis Protocol
                  </h4>
                  <p className="mb-3 font-mono text-xs uppercase tracking-[0.04em] text-[var(--accent-technical)]">
                    Zero-Template Evolution
                  </p>
                  <p className="text-[0.9375rem] leading-[1.65] text-[var(--text-secondary)]">
                    A biological entity begins as a single polygon carrying its complete genetic payload.
                    Over simulated time, driven by biological laws governing real cellular division, it
                    divides, differentiates, and evolves into a complete organism. No template.
                    No training data. No prediction. Reality, rendered from the first cell.
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* 05 */}
          <article className="grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-12 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-2 md:col-start-3">
              <h2 className="font-mono text-xs uppercase tracking-[0.04em] tabular-nums text-[var(--text-muted)]">
                05
              </h2>
            </div>
            <div className="md:col-span-6">
              <h3 className="mb-6 text-[clamp(1.25rem,2vw,1.65rem)] font-medium leading-[1.25] tracking-[-0.015em] text-[var(--text-primary)]">
                The Time Problem: The 20-Year Echo
              </h3>
              <div className="flex max-w-[62ch] flex-col gap-4 text-[0.9375rem] leading-[1.65] text-[var(--text-secondary)]">
                <p>
                  There is a conversation that begins at nine in the morning. Two people sit in a kitchen.
                  The sun is low. The light comes through the window at a long angle, catching the steam
                  from two cups of coffee.
                </p>
                <p>
                  Three hours later, the conversation is still happening. The sun is overhead. The light
                  has changed — not slightly, but fundamentally. The shadows are shorter and harder.
                  The coffee cups are empty. Three hours have passed through these two people and left marks.
                </p>
                <p>
                  Current AI cannot show this. Not because it lacks the visual vocabulary. Because it has
                  no concept of the three hours that passed.
                </p>
                <p>
                  Life Engine calls this the{" "}
                  <span className="font-medium text-[var(--text-primary)]">20-Year Echo</span> — the principle that time
                  is not a metadata tag but a physical process with consequences that compound. Stone
                  erodes. Wood weathers. Metal oxidizes. Characters age in the particular way that the
                  particular pressures of their particular simulated life have aged them.
                </p>
              </div>
            </div>
          </article>

          {/* 06 */}
          <article className="grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-12 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-2 md:col-start-3">
              <h2 className="font-mono text-xs uppercase tracking-[0.04em] tabular-nums text-[var(--text-muted)]">
                06
              </h2>
            </div>
            <div className="md:col-span-6">
              <h3 className="mb-8 text-[clamp(1.25rem,2vw,1.65rem)] font-medium leading-[1.25] tracking-[-0.015em] text-[var(--text-primary)]">
                Sector Applications
              </h3>
              <div className="flex max-w-[62ch] flex-col gap-8">
                {[
                  {
                    title: "Medicine",
                    sub: "The Patient Pathological Twin",
                    body: "With Life Engine, a physician can show a patient their own lungs — not a generic illustration but a simulation built from their specific biological data. The patient can see what happens over the next ten years if they continue smoking — and what happens if they stop. Not a visualization tool. A decision support system that speaks the language every human understands: their own future, shown honestly.",
                  },
                  {
                    title: "Cinema",
                    sub: "Infinite Character Persistence",
                    body: "A character built in Life Engine exists continuously. They can be filmed from any angle, in any light, at any point in their simulated life — and they will be consistent, because their appearance is not a prediction but a consequence of who they are. A scene set thirty years after the story begins does not require a different actor or visual effects. It requires the same character, with thirty years of their specific life written in their face.",
                  },
                  {
                    title: "Architecture",
                    sub: "The Structural Truth Laboratory",
                    body: "Life Engine can show what a building will look like in fifty years — not as an artistic rendering, but as a deterministic consequence of its materials, its exposure to climate, its structural loading, and the seismic history of its location. An architect using Life Engine is designing a system that will interact with the physical world for a century.",
                  },
                  {
                    title: "Education & Life Planning",
                    sub: "The Decision Simulator",
                    body: "Consider a child who wants to become a doctor — but cannot decide which kind. Life Engine places her — her specific character, her specific biology, her specific values — inside a simulation of each path. She does not read about a surgeon's life. She lives a version of it. Then she chooses. Life Engine does not remove the choice. It makes the choice possible. And the choice — always, entirely — remains human.",
                  },
                  {
                    title: "Space",
                    sub: "Biological Habitability Simulation",
                    body: "The human body can be simulated in Martian gravity, in a specific radiation environment, with a specific nutritional profile, over a specific duration — and the consequences can be observed before any human being experiences them.",
                  },
                  {
                    title: "Legal",
                    sub: "The Deterministic Reconstruction",
                    body: "Life Engine can reconstruct events from their physical evidence and simulate forward — showing not what probably happened but what must have happened, given the physical laws that govern the objects involved. Not a persuasion tool. A truth tool.",
                  },
                ].map((item) => (
                  <div key={item.title} className="border-l border-[var(--border-subtle)] pl-6">
                    <h4 className="text-[1.125rem] font-medium leading-[1.35] text-[var(--text-primary)]">
                      {item.title}
                    </h4>
                    <p className="mb-3 font-mono text-xs uppercase tracking-[0.04em] text-[var(--text-muted)]">
                      {item.sub}
                    </p>
                    <p className="text-[0.9375rem] leading-[1.65] text-[var(--text-secondary)]">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* 07 */}
          <article className="grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-12 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-2 md:col-start-3">
              <h2 className="font-mono text-xs uppercase tracking-[0.04em] tabular-nums text-[var(--text-muted)]">
                07
              </h2>
            </div>
            <div className="md:col-span-6">
              <h3 className="mb-6 text-[clamp(1.25rem,2vw,1.65rem)] font-medium leading-[1.25] tracking-[-0.015em] text-[var(--text-primary)]">
                The AGI Connection: A World for the Brain
              </h3>
              <div className="flex max-w-[62ch] flex-col gap-4 text-[0.9375rem] leading-[1.65] text-[var(--text-secondary)]">
                <p>
                  The most significant development in artificial intelligence is the emergence of systems
                  that can act — robotics, autonomous agents, systems that must navigate and manipulate
                  physical reality. These systems require training environments where physical laws are
                  non-negotiable and biological responses are honest.
                </p>
                <p>
                  Because Life Engine simulates reality from first principles, an agent trained here
                  encounters the same physical laws it will encounter in the real world. The friction
                  is right. The inertia is right. The biological responses are right.
                </p>
                <p>
                  If the leading AI labs are building the brain of robotics, Life Engine provides
                  the world for that brain.
                </p>
              </div>
            </div>
          </article>

          {/* 08 MANIFESTO */}
          <article className="grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-12 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-2 md:col-start-3">
              <h2 className="font-mono text-xs uppercase tracking-[0.04em] tabular-nums text-[var(--text-muted)]">
                08
              </h2>
            </div>
            <div className="md:col-span-6">
              <h3 className="mb-8 text-[clamp(1.25rem,2vw,1.65rem)] font-medium leading-[1.25] tracking-[-0.015em] text-[var(--text-primary)]">
                Manifesto
              </h3>
              <div className="flex max-w-[62ch] flex-col gap-4 text-[0.9375rem] leading-[1.65] text-[var(--text-secondary)]">
                <p>
                  We are living through the first chapter of a revolution that will define the next century.
                </p>
                <p>
                  The first chapter was about generation — teaching machines to produce content that
                  resembles reality. That chapter is nearly complete. And it has shown us, precisely
                  by its astonishment, where the limit is.
                </p>
                <p className="font-medium text-[var(--text-primary)]">The limit is reality.</p>
                <p>
                  Not the appearance of reality. Reality itself — the underlying mechanics, the physical
                  laws, the biological processes, the passage of time that leaves its marks on everything
                  it touches.
                </p>
                <p>The second chapter must be about simulation.</p>
                <p>
                  Life Engine is a proposal for how that chapter begins. Not with better prediction.
                  With honest determinism. Not with more training data. With implemented physical law.
                  Not with hallucination. With truth.
                </p>

                <div className="my-6 border-t border-[var(--border-subtle)]" />

                <p>The question everyone asks is: are we living in a simulation?</p>
                <p>The question Life Engine asks is different.</p>
                <p>
                  If we could build a simulation — one genuinely governed by the laws that govern
                  reality, one that ages honestly and weathers truthfully —{" "}
                  <span className="font-medium text-[var(--text-primary)]">why wouldn&apos;t we?</span>
                </p>

                <div className="mt-4 flex flex-col gap-2 italic text-[var(--text-muted)]">
                  <p>Not to escape reality.</p>
                  <p>To understand it.</p>
                  <p>To prepare for it.</p>
                  <p>To show it — honestly, completely, without hallucination — to the people who need to see it most.</p>
                </div>

                <div className="mt-8 flex flex-col gap-2 italic text-[var(--text-secondary)]">
                  <p>A patient who needs to see their future.</p>
                  <p>A child who needs to understand a choice.</p>
                  <p>A scientist who needs to test a theory.</p>
                  <p>A filmmaker who needs a world that will not lie.</p>
                </div>

                <div className="mt-10 border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 md:p-8">
                  <p className="text-[1.125rem] font-medium leading-[1.35] text-[var(--text-primary)]">
                    Life Engine is not a product.
                  </p>
                  <p className="text-[1.125rem] font-medium leading-[1.35] text-[var(--text-primary)]">
                    It is a paradigm shift.
                  </p>
                  <p className="mt-4 text-[0.9375rem] italic leading-[1.65] text-[var(--text-secondary)]">
                    The operating system for reality — not as it appears, but as it is.
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* AUTHOR / PUBLICATION METADATA */}
      <section className="border-t border-[var(--border-subtle)] py-12">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-[clamp(20px,4vw,64px)] md:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 md:col-span-8 md:col-start-3 md:flex-row md:items-end">
            <div>
              <p className="text-[0.9375rem] font-medium text-[var(--text-primary)]">Kerem Türer</p>
              <p className="text-[0.9375rem] text-[var(--text-secondary)]">
                Concept Architect &amp; Visionary Director
              </p>
              <p className="font-mono text-xs tracking-[0.04em] text-[var(--text-muted)]">
                Oanki Studio
              </p>
            </div>
            <div className="md:text-right">
              <p className="font-mono text-xs tracking-[0.04em] text-[var(--text-muted)]">
                First published: September 23, 2026
              </p>
              <a
                href="mailto:info@keremturer.com"
                className="editorial-link inline-flex min-h-[44px] items-center font-mono text-xs tracking-[0.04em] text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
              >
                info@keremturer.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
