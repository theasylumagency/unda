import { controlModes } from "@/content/home";

export default function ControlModesSection() {
  return (
    <section className="system-dark-grid relative overflow-hidden border-b border-white/10 py-20 text-[#f6f1e5] md:py-28">
      <div className="reveal relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <span className="system-kicker text-[#c6a35c]">{controlModes.eyebrow}</span>
        <h2 className="mt-5 max-w-3xl font-display text-3xl font-semibold leading-tight tracking-normal md:text-5xl">
          {controlModes.headline}
        </h2>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {controlModes.modes.map((mode) => (
            <div
              key={mode.title}
              className="rounded-[8px] border border-white/12 bg-white/[0.045] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.22)] md:p-8"
            >
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c6a35c]">
                {mode.tag}
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold">{mode.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-[#f6f1e5]/68">{mode.text}</p>
              <div className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-[8px] border border-white/10 bg-white/10">
                {["prepare", "review", "publish"].map((state, index) => (
                  <span
                    key={state}
                    className={`bg-[#050506]/72 px-3 py-3 font-mono text-[10px] uppercase tracking-[0.16em] ${
                      index === 1 ? "text-[#c6a35c]" : "text-[#f6f1e5]/38"
                    }`}
                  >
                    {state}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
