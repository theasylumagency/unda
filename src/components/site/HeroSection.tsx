import Link from "next/link";
import { hero } from "@/content/home";

const toneStyles: Record<string, string> = {
  review: "bg-accent/10 text-accent ring-1 ring-accent/30",
  queued: "bg-surface text-muted ring-1 ring-surface-border",
  approved: "bg-emerald-500/10 text-emerald-600 ring-1 ring-emerald-500/30",
};

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-surface-border py-20 md:py-32">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-accent-glow/10 blur-[120px]" />
      <div className="absolute top-0 right-0 h-[300px] w-[300px] rounded-full bg-accent/10 blur-[100px]" />
      
      <div className="reveal relative mx-auto grid max-w-6xl gap-14 px-6 md:px-10 lg:grid-cols-[1.05fr_1fr] lg:items-center z-10">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-accent">
            {hero.eyebrow}
          </span>
          <h1 className="mt-8 font-display text-4xl font-bold leading-[1.15] tracking-tight text-ink md:text-5xl lg:text-[3.5rem]">
            <span>{hero.headline.split("—")[0]}</span>
            <br />
            <span className="text-gradient">—{hero.headline.split("—")[1]}</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{hero.body}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href={hero.ctaPrimary.href}
              className="rounded-full bg-gradient-glow px-8 py-4 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-[0_10px_20px_rgba(99,102,241,0.2)]"
            >
              {hero.ctaPrimary.label}
            </Link>
            <a
              href={hero.ctaSecondary.href}
              className="rounded-full border border-surface-border bg-surface px-8 py-4 text-sm font-medium text-ink transition-all hover:bg-black/5"
            >
              {hero.ctaSecondary.label}
            </a>
          </div>
        </div>

        {/* Product preview panel — illustrative UI, not a live dashboard */}
        <div className="animate-float rounded-3xl p-2 glass-panel relative">
          <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-b from-surface-border to-transparent" />
          
          <div className="rounded-2xl border border-surface-border bg-paper/80 backdrop-blur-md p-5">
            <div className="flex items-center justify-between border-b border-surface-border pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-glow font-mono text-sm font-bold text-white shadow-md">
                  {hero.panel.brand.slice(0, 1)}
                </span>
                <div>
                  <p className="text-sm font-medium text-ink">{hero.panel.brand}</p>
                  <p className="font-mono text-[11px] text-accent">{hero.panel.status}</p>
                </div>
              </div>
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
            </div>

            <div className="mt-5 flex gap-4">
              <div className="hidden w-28 shrink-0 flex-col gap-1.5 sm:flex">
                {hero.panel.nav.map((item) => (
                  <span
                    key={item.label}
                    className={`rounded-lg px-3 py-2 text-[11px] font-medium transition-colors ${
                      item.active
                        ? "bg-accent/10 text-accent"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </span>
                ))}
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    {hero.panel.calendarLabel}
                  </p>
                </div>
                <div className="mt-4 grid grid-cols-7 gap-1.5">
                  {hero.panel.days.map((d, i) => (
                    <div key={d} className="flex flex-col items-center gap-1.5">
                      <span className="font-mono text-[10px] text-muted">{d}</span>
                      <span
                        className={`h-7 w-7 rounded-md transition-all ${
                          hero.panel.filledDays.includes(i)
                            ? "bg-gradient-glow shadow-md shadow-accent/20"
                            : "bg-surface border border-surface-border"
                        }`}
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  {hero.panel.cards.map((card) => (
                    <div
                      key={card.title}
                      className="flex items-center justify-between gap-3 rounded-xl border border-surface-border bg-surface px-3.5 py-3 hover:bg-black/5 transition-colors"
                    >
                      <span className="text-xs font-medium text-ink/90">{card.title}</span>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[10px] whitespace-nowrap ${toneStyles[card.tone] ?? "bg-surface text-muted"}`}
                      >
                        {card.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
