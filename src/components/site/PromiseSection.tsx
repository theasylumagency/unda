import { promise } from "@/content/home";

export default function PromiseSection() {
  return (
    <section id="promise" className="system-section py-20 md:py-28">
      <div className="reveal relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <span className="system-kicker">{promise.eyebrow}</span>
            <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-normal text-[#151514] md:text-3xl">
              {promise.headline}
            </h2>
          </div>
          <p className="max-w-2xl text-lg leading-relaxed text-[#68655d] lg:justify-self-end">
            {promise.note}
          </p>
        </div>

        <div className="mt-14 grid overflow-hidden rounded-[8px] border border-[#151514]/12 bg-[#151514]/10 sm:grid-cols-2 lg:grid-cols-3">
          {promise.capabilities.map((item, i) => {
            const isHumanStep = i === promise.humanStepIndex;

            return (
              <div
                key={item}
                className={`group relative p-6 transition-colors duration-300 md:p-8 ${
                  isHumanStep
                    ? "bg-[#fffdf4] shadow-[inset_0_0_0_1.5px_rgba(198,163,92,0.6)]"
                    : "bg-[#f8f5ed]/86 hover:bg-[#fffef8]"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-semibold text-[#8b6f2f]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`h-px flex-1 transition-colors duration-300 ${
                      isHumanStep
                        ? "bg-[#c6a35c]/60"
                        : "bg-[#151514]/12 group-hover:bg-[#c6a35c]/50"
                    }`}
                  />
                  {isHumanStep && (
                    <span className="rounded-[4px] bg-[#151514] px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#f6f1e5]">
                      თქვენი ნაბიჯი
                    </span>
                  )}
                </div>
                <p
                  className={`mt-8 text-sm leading-relaxed ${
                    isHumanStep ? "font-semibold text-[#151514]" : "font-medium text-[#151514]/82"
                  }`}
                >
                  {item}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-[#151514]/54">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2f6f5d]" />
          <span>ყოველი ნაბიჯი რჩება ბრენდის კონტექსტში და კონტროლის ქვეშ.</span>
        </div>
      </div>
    </section>
  );
}
