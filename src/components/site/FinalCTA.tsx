import Link from "next/link";
import { finalCta } from "@/content/home";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-24 md:py-36">
      {/* Background ambient glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-accent/5" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[300px] w-[600px] rounded-[100%] bg-accent-glow/10 blur-[150px] pointer-events-none" />

      <div className="reveal relative mx-auto flex max-w-3xl flex-col items-center gap-8 text-center px-6 md:px-10 z-10">
        <h2 className="font-display text-4xl font-bold leading-tight tracking-tight text-ink md:text-5xl lg:text-6xl">
          {finalCta.headline}
        </h2>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={finalCta.ctaPrimary.href}
            className="rounded-full bg-gradient-glow px-8 py-4 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-[0_10px_20px_rgba(168,85,247,0.2)]"
          >
            {finalCta.ctaPrimary.label}
          </Link>
          <a
            href={finalCta.ctaSecondary.href}
            className="rounded-full border border-surface-border bg-surface px-8 py-4 text-sm font-medium text-ink transition-all hover:bg-black/5"
          >
            {finalCta.ctaSecondary.label}
          </a>
        </div>
      </div>
    </section>
  );
}
