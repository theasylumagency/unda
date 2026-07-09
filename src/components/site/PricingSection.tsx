import Link from "next/link";
import { pricing } from "@/content/home";

export default function PricingSection() {
  return (
    <section id="pricing" className="system-section py-20 md:py-32">
      <div className="reveal relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <span className="system-kicker">{pricing.eyebrow}</span>
        <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-normal text-[#151514] md:text-5xl">
          {pricing.headline}
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#68655d]">{pricing.note}</p>

        <div className="mt-12 flex items-center gap-3 rounded-[8px] border border-[#c6a35c]/40 bg-[#fffdf4] px-5 py-4">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#c6a35c]" />
          <p className="text-sm font-medium text-[#151514]/85">{pricing.trialNote}</p>
        </div>

        <div className="mt-6 grid gap-px overflow-hidden rounded-[8px] border border-[#151514]/12 bg-[#151514]/10 md:grid-cols-3">
          {pricing.plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col bg-[#f8f5ed] p-6 md:p-8 ${plan.highlight
                ? "relative shadow-[inset_0_3px_0_#c6a35c]"
                : ""
                }`}
            >
              {plan.highlight && (
                <span className="absolute top-3 right-3 mb-6 w-fit rounded-[4px] bg-[#151514] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f6f1e5]">
                  პოპულარული
                </span>
              )}
              <h3 className="font-display text-2xl font-semibold text-[#151514]">{plan.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#68655d]">
                {plan.description}
              </p>
              <p className="mt-8 border-y border-[#151514]/10 py-5">
                <span className="font-display text-4xl font-semibold text-[#151514]">
                  {plan.price}
                </span>
                <span className="ml-1 text-sm font-medium text-[#68655d]">{plan.per}</span>
              </p>

              <div className="mt-7 flex-1">
                {plan.includesNote && (
                  <p className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b6f2f]">
                    {plan.includesNote}
                  </p>
                )}
                <ul className="space-y-3 text-sm">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8b6f2f]" />
                      <span className="leading-relaxed text-[#68655d]">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={plan.cta.href}
                className={`mt-10 rounded-[8px] px-6 py-4 text-center text-sm font-semibold transition-[background-color,transform] duration-200 active:scale-[0.985] ${plan.highlight
                  ? "bg-[#151514] text-[#f6f1e5] hover:bg-[#2a2926]"
                  : "border border-[#151514]/14 bg-[#fffef8]/62 text-[#151514] hover:bg-[#fffef8]"
                  }`}
              >
                {plan.cta.label}
              </Link>
            </div>
          ))}
        </div>

        <p className="mt-5 text-xs leading-relaxed text-[#151514]/50">
          გაუქმება ნებისმიერ დროს · ფასები მითითებულია ლარში · ხმოვანი შეყვანა ყველა გეგმაშია
        </p>
      </div>
    </section>
  );
}
