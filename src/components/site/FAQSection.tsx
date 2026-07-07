import { faq } from "@/content/home";

export default function FAQSection() {
  return (
    <section id="faq" className="border-b border-surface-border py-20 md:py-28 relative">
      <div className="reveal mx-auto max-w-3xl px-6 md:px-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-surface px-3 py-1 font-mono text-xs uppercase tracking-widest text-accent">
          {faq.eyebrow}
        </span>
        <h2 className="mt-6 font-display text-3xl font-bold leading-tight tracking-tight text-ink md:text-4xl">
          {faq.headline}
        </h2>

        <div className="mt-12 flex flex-col divide-y divide-surface-border rounded-3xl border border-surface-border bg-surface/60 glass-panel">
          {faq.items.map((item) => (
            <details key={item.q} className="faq-item group px-6 py-6 md:px-8">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="text-sm font-semibold text-ink/90 md:text-base group-hover:text-accent transition-colors">{item.q}</span>
                <span className="faq-chevron shrink-0 font-mono text-lg text-accent">+</span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
