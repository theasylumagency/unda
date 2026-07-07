import { controlModes } from "@/content/home";

export default function ControlModesSection() {
  return (
    <section className="border-b border-surface-border py-20 md:py-28 relative">
      <div className="reveal mx-auto max-w-6xl px-6 md:px-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-surface px-3 py-1 font-mono text-xs uppercase tracking-widest text-accent">
          {controlModes.eyebrow}
        </span>
        <h2 className="mt-6 max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight text-ink md:text-4xl">
          {controlModes.headline}
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {controlModes.modes.map((mode) => (
            <div
              key={mode.title}
              className="group glass-panel rounded-3xl bg-surface/60 p-8 md:p-10 transition-all hover:bg-white hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/10"
            >
              <span className="inline-block rounded-full bg-accent/10 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-accent ring-1 ring-accent/30 transition-colors">
                {mode.tag}
              </span>
              <h3 className="mt-6 font-display text-2xl font-semibold text-ink">{mode.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">{mode.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
