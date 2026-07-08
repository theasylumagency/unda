import { technology } from "@/content/home";

export default function TechnologySection() {
  return (
    <section className="system-section py-16 md:py-20">
      <div className="reveal relative z-10 mx-auto grid max-w-6xl gap-8 px-6 md:px-10 lg:grid-cols-[0.55fr_1.45fr] lg:items-start">
        <div>
          <span className="system-kicker">{technology.eyebrow}</span>
          <h2 className="mt-5 font-display text-2xl font-semibold leading-tight tracking-normal text-[#151514] md:text-3xl">
            {technology.headline}
          </h2>
        </div>
        <div className="system-panel p-6 md:p-8">
          <p className="text-lg leading-relaxed text-[#68655d]">{technology.body}</p>
          <p className="mt-6 border-t border-[#151514]/10 pt-5 font-mono text-xs leading-relaxed tracking-[0.08em] text-[#151514]/50">
            {technology.note}
          </p>
        </div>
      </div>
    </section>
  );
}
