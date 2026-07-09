import Link from "next/link";
import { finalCta } from "@/content/home";

export default function FinalCTA() {
  return (
    <section className="system-section py-20 md:py-28">
      <div className="reveal relative z-10 mx-auto grid max-w-6xl gap-10 px-6 md:px-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
        <div>
          <span className="system-kicker">next state</span>
          <h2 className="mt-5 max-w-3xl font-display text-3xl font-semibold leading-tight tracking-normal text-[#151514] md:text-5xl">
            {finalCta.headline}
          </h2>
        </div>
        <div className="system-panel p-5 md:p-6">
          <div className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#151514]/46">
            <span>setup</span>
            <span className="h-px flex-1 bg-[#151514]/12" />
            <span>run</span>
          </div>
          <div className="flex flex-col gap-3">
            <Link
              href={finalCta.ctaPrimary.href}
              className="rounded-[8px] bg-[#151514] px-6 py-4 text-center text-sm font-semibold text-[#f6f1e5] transition-[background-color,transform] duration-200 hover:bg-[#2a2926] active:scale-[0.985]"
            >
              {finalCta.ctaPrimary.label}
            </Link>
            <a
              href={finalCta.ctaSecondary.href}
              className="rounded-[8px] border border-[#151514]/14 bg-[#fffef8]/60 px-6 py-4 text-center text-sm font-semibold text-[#151514] transition-[background-color,transform] duration-200 hover:bg-[#fffef8] active:scale-[0.985]"
            >
              {finalCta.ctaSecondary.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
