import { problem } from "@/content/home";

export default function ProblemSection() {
  return (
    <section className="system-section py-20 md:py-28">
      <div className="reveal relative z-10 mx-auto grid max-w-6xl gap-12 px-6 md:px-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:pt-8">
          <span className="system-kicker">{problem.eyebrow}</span>
          <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-normal text-[#151514] md:text-5xl">
            {problem.headline}
          </h2>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#68655d]">{problem.body}</p>
          <p className="mt-7 max-w-xl border-l-2 border-[#c6a35c] pl-5 text-lg font-semibold leading-relaxed text-[#151514]">
            {problem.closing}
          </p>
        </div>

        <div className="system-panel p-5 md:p-7">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8b6f2f]">
            {problem.bulletsIntro}
          </p>
          <ul className="mt-6 overflow-hidden rounded-[8px] border border-[#151514]/10 bg-[#fffef8]/40">
            {problem.bullets.map((item, index) => (
              <li
                key={item}
                className="grid grid-cols-[4.5rem_1fr] border-b border-[#151514]/10 last:border-b-0"
              >
                <span className="border-r border-[#151514]/10 px-4 py-4 font-mono text-xs font-semibold text-[#8b6f2f]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="px-5 py-4 text-sm font-medium leading-relaxed text-[#151514]/82">
                  {item}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#151514]/46">
            <span>noise</span>
            <span className="h-px flex-1 bg-[#151514]/14" />
            <span>system</span>
          </div>
        </div>
      </div>
    </section>
  );
}
