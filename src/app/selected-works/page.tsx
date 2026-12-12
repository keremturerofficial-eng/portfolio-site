import WorkShowcase from "@/components/WorkShowcase";
import CopyEmailButton from "@/components/CopyEmailButton";

export default function SelectedWorksPage() {
  return (
    <main className="flex flex-1 flex-col bg-[var(--bg-canvas)]">
      <WorkShowcase />

      <section className="mt-auto border-t border-[var(--border-subtle)] py-16">
        <div className="mx-auto max-w-[1400px] px-[clamp(20px,4vw,64px)]">
          <CopyEmailButton variant="display" />
        </div>
      </section>
    </main>
  );
}
