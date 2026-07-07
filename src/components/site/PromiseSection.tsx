import { promise } from "@/content/home";

export default function PromiseSection() {
  return (
    <section id="promise" className="border-b border-surface-border py-20 md:py-28 relative">
      <div className="reveal mx-auto max-w-6xl px-6 md:px-10">
        <span className="font-mono text-xs uppercase tracking-widest text-accent">
          {promise.eyebrow}
        </span>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-ink md:text-4xl">
          {promise.headline}
        </h2>
        <p className="mt-5 max-w-2xl text-muted text-lg">{promise.note}</p>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-surface-border bg-surface-border sm:grid-cols-2 lg:grid-cols-3">
          {promise.capabilities.map((item, i) => (
            <div key={item} className="group flex items-start gap-4 bg-surface/60 p-8 transition-colors hover:bg-white hover:shadow-sm relative z-10">
              <span className="font-mono text-sm font-bold text-accent group-hover:text-accent-glow transition-colors">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-sm leading-relaxed text-ink/80">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
