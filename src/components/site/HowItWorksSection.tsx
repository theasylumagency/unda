import { howItWorks } from "@/content/home";

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-b border-surface-border py-20 md:py-28"
    >
      <div className="absolute left-0 top-1/4 h-[300px] w-[300px] rounded-full bg-accent/5 blur-[100px] pointer-events-none" />

      <div className="reveal mx-auto max-w-6xl px-6 md:px-10 relative z-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1 font-mono text-xs uppercase tracking-widest text-accent">
          {howItWorks.eyebrow}
        </span>
        <h2 className="mt-6 max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight text-ink md:text-5xl">
          {howItWorks.headline}
        </h2>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {howItWorks.steps.map((step) => (
            <div key={step.n} className="group glass-panel rounded-2xl bg-surface/60 p-8 transition-all hover:bg-white hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(99,102,241,0.1)]">
              <span className="inline-block bg-gradient-glow bg-clip-text font-display text-4xl font-bold text-transparent opacity-80 transition-opacity group-hover:opacity-100">
                {step.n}
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
