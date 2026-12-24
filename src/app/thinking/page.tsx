const ENTRIES = [
  {
    lang: "en",
    label: "EN",
    text: "I didn’t think this way before, but it has become clearly evident that the capacity of artificial intelligence has surpassed that of human intelligence. If you fail to establish coordination between your own intelligence and an intelligence superior to your own, you inevitably face the prospect of becoming subservient—either to your own limited intellect or to the superior intelligence itself. You might continue to exist within your own sphere, all the while knowing that a superior intelligence is at work elsewhere; or, alternatively, you might end up living as an entity that merely issues commands to that superior intelligence. Things have reached a fascinating juncture, my friends. This is no longer just a matter of shifting focus from one type of task to another; it has reached the point where we must answer a fundamental question: how are we going to live from now on?",
  },
  {
    lang: "de",
    label: "DE",
    text: "Früher habe ich das nicht so gesehen... aber inzwischen ist offensichtlich, dass die Kapazität künstlicher Intelligenz die menschliche Intelligenzkapazität übersteigt. Wenn es einem nicht gelingt, eine Koordination zwischen der eigenen Intelligenz und einer ihr überlegenen Intelligenz herzustellen, läuft man Gefahr, entweder der eigenen Intelligenz oder aber der überlegenen Intelligenz zu verfallen – man wird gewissermaßen zu deren Gefangener. Man existiert zwar weiterhin im Rahmen der eigenen Intelligenz, ist sich aber bewusst, dass irgendwo eine überlegene Intelligenz am Werk ist. Alternativ könnte man in der Zusammenarbeit mit einer solchen überlegenen Intelligenz zu einem Wesen werden, das ihr lediglich Befehle erteilt – und so sein Leben bestreiten. Die Situation hat einen interessanten Punkt erreicht, Freunde. Es geht längst nicht mehr nur darum, welche Aufgaben man priorisiert oder worauf man seinen Fokus legt; die Frage hat sich vielmehr grundlegend gewandelt: Es geht nun darum, wie wir in Zukunft überhaupt leben werden.",
  },
  {
    lang: "tr",
    label: "TR",
    text: "Daha önce böyle düşünmüyordum ama artık yapay zeka kapasitesinin insan zeka kapasitesinin üstüne çıktığı açıkça görülüyor. Kendi zekan ile kendinden üstün bir zeka arasında koordinasyon yapamazsan ya kendi zekana ya da kendinden üstün bir zekaya esir olma sonucuna katlanma durumun doğar. Kendi zekan ile kendi bölgelerinde varolur ama kendinden üstün bir zekanın bir yerlerde çalışıyor olduğunu bilirsin. Ya da kendinden üstün bir zeka ile çalışırken sadece ona komut verebilen bir zekaya dönüşüp bu şekilde yaşarsın. Olay ilginç bir noktaya geldi dostlar. Bırakın hangi işlerden hangi işlere odaklanma seviyesini, bu artık tamamen bundan sonra nasıl yaşayacağız sorusunu cevaplama seviyesine gelmiş durumda.",
  },
];

export default function ThinkingPage() {
  return (
    <main className="flex flex-1 flex-col bg-[var(--bg-canvas)]">
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-[1400px] px-[clamp(20px,4vw,64px)]">
          <div className="mb-10 border-b border-[var(--border-subtle)] pb-4 md:mb-12">
            <h1 className="text-[clamp(1.75rem,3.2vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)]">
              Thinking
            </h1>
          </div>

          <div className="flex max-w-[68ch] flex-col">
            {ENTRIES.map((entry, index) => (
              <article
                key={entry.lang}
                lang={entry.lang}
                className={
                  index < ENTRIES.length - 1
                    ? "mb-10 border-b border-[var(--border-subtle)] pb-10 md:mb-12 md:pb-12"
                    : ""
                }
              >
                <p className="mb-4 font-mono text-xs uppercase tracking-[0.04em] text-[var(--text-muted)]">
                  {entry.label}
                </p>
                <p className="text-[1.0625rem] leading-[1.75] tracking-[-0.01em] text-[var(--text-primary)] md:text-[1.125rem]">
                  {entry.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}