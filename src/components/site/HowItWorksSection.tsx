import { howItWorks } from "@/content/home";

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="system-section py-20 md:py-28"
    >
      <div className="reveal relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <span className="system-kicker">{howItWorks.eyebrow}</span>
        <h2 className="mt-5 max-w-3xl font-display text-3xl font-semibold leading-tight tracking-normal text-[#151514] md:text-5xl">
          {howItWorks.headline}
        </h2>

        <ol className="relative mt-16 grid gap-4 lg:grid-cols-6">
          {howItWorks.steps.map((step) => (
            <li key={step.n} className="system-cell relative p-5 md:p-6 lg:min-h-[22rem]">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold text-[#8b6f2f]">{step.n}</span>
                <span className="h-px flex-1 bg-[#151514]/12" />
              </div>
              <h3 className="mt-8 font-display text-lg font-semibold text-[#151514] lg:text-xl">
                {step.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#68655d]">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
