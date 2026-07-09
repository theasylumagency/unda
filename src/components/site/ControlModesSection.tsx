import { controlModes } from "@/content/home";

const states = ["prepare", "review", "publish"];

export default function ControlModesSection() {
  return (
    <section className="system-dark-grid relative overflow-hidden border-b border-white/10 py-20 text-[#f6f1e5] md:py-28">
      <div className="reveal relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <span className="system-kicker text-[#c6a35c]">{controlModes.eyebrow}</span>
        <h2 className="mt-5 max-w-3xl font-display text-3xl font-semibold leading-tight tracking-normal md:text-3xl">
          {controlModes.headline}
        </h2>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {controlModes.modes.map((mode) => (
            <div
              key={mode.title}
              className="flex flex-col rounded-[8px] border border-white/12 bg-white/[0.045] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.22)] md:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c6a35c]">
                  {mode.tag}
                </span>
                {mode.badge && (
                  <span className="rounded-[4px] bg-[#c6a35c] px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#050506]">
                    {mode.badge}
                  </span>
                )}
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold">{mode.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-[#f6f1e5]/68">{mode.text}</p>

              <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                <div className="flex items-start gap-3">
                  <span className="w-14 shrink-0 pt-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#c6a35c]">
                    AI
                  </span>
                  <span className="text-sm leading-relaxed text-[#f6f1e5]/72">{mode.aiDoes}</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-14 shrink-0 pt-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f6f1e5]/85">
                    თქვენ
                  </span>
                  <span className="text-sm leading-relaxed text-[#f6f1e5]/72">{mode.youDo}</span>
                </div>
              </div>

              <div className="mt-auto pt-8">
                <div aria-hidden="true" className="relative mb-3 h-2">
                  <span className="absolute inset-x-1 top-1/2 h-px -translate-y-1/2 bg-white/12" />
                  <span
                    className={`absolute top-1/2 h-2 w-2 rounded-full bg-[#c6a35c] opacity-0 shadow-[0_0_10px_rgba(198,163,92,0.65)] ${
                      mode.autoFlow ? "control-dot-flow" : "control-dot-gate"
                    }`}
                  />
                </div>
                <div className="grid grid-cols-3 gap-px overflow-hidden rounded-[8px] border border-white/10 bg-white/10">
                  {states.map((state, index) => {
                    const isActive = mode.autoFlow || index === 1;

                    return (
                      <span
                        key={state}
                        className={`bg-[#050506]/72 px-3 py-3 text-center font-mono text-[10px] uppercase tracking-[0.16em] ${
                          isActive
                            ? "text-[#c6a35c]"
                            : "text-[#f6f1e5]/38"
                        } ${!mode.autoFlow && index === 1 ? "shadow-[inset_0_-2px_0_#c6a35c]" : ""}`}
                      >
                        {state}
                      </span>
                    );
                  })}
                </div>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#f6f1e5]/44">
                  {mode.flowNote}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
