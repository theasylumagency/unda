import Link from "next/link";
import { pricing } from "@/content/home";

export default function PricingSection() {
  return (
    <section id="pricing" className="border-b border-surface-border py-20 md:py-32 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[400px] w-[800px] rounded-[100%] bg-accent/5 blur-[120px] pointer-events-none" />

      <div className="reveal mx-auto max-w-6xl px-6 md:px-10 relative z-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1 font-mono text-xs uppercase tracking-widest text-accent">
          {pricing.eyebrow}
        </span>
        <h2 className="mt-6 max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight text-ink md:text-5xl">
          {pricing.headline}
        </h2>
        <p className="mt-4 max-w-xl text-lg text-muted">{pricing.note}</p>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {pricing.plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                plan.highlight
                  ? "glass-panel bg-surface/80 border-accent/30 shadow-xl shadow-accent/5 ring-1 ring-accent/10"
                  : "glass-panel bg-surface/40 hover:bg-surface/60 border-surface-border shadow-md shadow-black/5"
              }`}
            >
              {plan.highlight && (
                <span className="mb-6 w-fit rounded-full bg-gradient-glow px-3 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-white shadow-md">
                  პოპულარული
                </span>
              )}
              <h3 className="font-display text-2xl font-semibold text-ink">{plan.name}</h3>
              <p
                className={`mt-2 text-sm leading-relaxed ${plan.highlight ? "text-ink/80" : "text-muted"}`}
              >
                {plan.description}
              </p>
              <p className="mt-8 font-display text-4xl font-bold text-ink">
                {plan.price}
              </p>

              <ul className="mt-8 flex-1 space-y-4 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span className={plan.highlight ? "text-accent font-bold" : "text-accent/80"}>✓</span>
                    <span className="text-muted">{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.cta.href}
                className={`mt-10 rounded-full px-6 py-4 text-center text-sm font-semibold transition-all ${
                  plan.highlight
                    ? "bg-gradient-glow text-white shadow-md hover:shadow-[0_8px_20px_rgba(99,102,241,0.25)] hover:scale-105"
                    : "border border-surface-border bg-surface text-ink hover:bg-black/5 hover:border-black/10"
                }`}
              >
                {plan.cta.label}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
