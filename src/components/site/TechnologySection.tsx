import { technology } from "@/content/home";

export default function TechnologySection() {
  return (
    <section className="system-section py-20 md:py-28">
      <div className="reveal relative z-10 mx-auto grid max-w-6xl gap-12 px-6 md:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <span className="system-kicker">{technology.eyebrow}</span>
          <h2 className="mt-5 max-w-xl font-display text-3xl font-semibold leading-tight tracking-normal text-[#151514] md:text-4xl">
            {technology.headline}
          </h2>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#68655d]">{technology.body}</p>
          <p className="mt-7 max-w-xl border-l-2 border-[#c6a35c] pl-5 text-base font-medium leading-relaxed text-[#151514]/85">
            {technology.note}
          </p>
        </div>

        <div className="system-panel p-5 md:p-7">
          <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#151514]/46">
            <span>ამოცანა</span>
            <span>მოდელი</span>
          </div>

          <div className="mt-4 overflow-hidden rounded-[8px] border border-[#151514]/10 bg-[#fffef8]/40">
            {technology.routes.map((route, index) => (
              <div
                key={route.task}
                className="grid grid-cols-[minmax(7rem,10rem)_1fr_auto] items-center gap-3 border-b border-[#151514]/10 px-4 py-4 last:border-b-0 md:gap-4 md:px-5"
              >
                <span className="text-sm font-medium leading-snug text-[#151514]/82">
                  {route.task}
                </span>

                <span aria-hidden="true" className="relative h-2">
                  <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#151514]/12" />
                  <span
                    className="tech-route-dot absolute top-1/2 h-1.5 w-1.5 rounded-full bg-[#c6a35c] opacity-0 shadow-[0_0_8px_rgba(198,163,92,0.55)]"
                    style={{ animationDelay: `${index * 0.7}s` }}
                  />
                </span>

                <span
                  className="tech-route-chip rounded-[6px] border border-[#151514]/12 bg-[#f8f5ed] px-3 py-2 text-right"
                  style={{ animationDelay: `${index * 0.7}s` }}
                >
                  <span className="block font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8b6f2f]">
                    {route.tag}
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold text-[#151514]/85">
                    {route.model}
                  </span>
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#151514]/44">
            <span>auto-routing</span>
            <span className="h-px flex-1 bg-[#151514]/12" />
            <span>auto-upgrade</span>
          </div>
        </div>
      </div>
    </section>
  );
}
