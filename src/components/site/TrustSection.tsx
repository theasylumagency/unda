import { trust } from "@/content/home";

export default function TrustSection() {
  return (
    <section className="border-b border-ink/10 bg-accent-soft px-6 py-20 md:px-10 md:py-28">
      <div className="reveal mx-auto max-w-6xl">
        <span className="font-mono text-xs uppercase tracking-widest text-accent">
          {trust.eyebrow}
        </span>
        <h2 className="mt-4 max-w-2xl font-display text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
          {trust.headline}
        </h2>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trust.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 rounded-xl border border-ink/10 bg-surface/70 p-5 text-sm text-ink/80"
            >
              <span className="mt-0.5 shrink-0 text-accent">✓</span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
