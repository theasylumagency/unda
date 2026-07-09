import { trust } from "@/content/home";

export default function TrustSection() {
  return (
    <section className="system-section py-20 md:py-28">
      <div className="reveal relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <span className="system-kicker">{trust.eyebrow}</span>
        <h2 className="mt-5 max-w-3xl font-display text-3xl font-semibold leading-tight tracking-normal text-[#151514] md:text-4xl">
          {trust.headline}
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#68655d]">{trust.intro}</p>

        <div className="mt-12 overflow-hidden rounded-[8px] border border-[#151514]/12">
          <div className="hidden grid-cols-[1fr_1.35fr] border-b border-[#151514]/10 md:grid">
            <span className="border-r border-[#151514]/10 bg-[#f1ede2] px-6 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#151514]/46">
              შიში
            </span>
            <span className="bg-[#fffef8]/60 px-6 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8b6f2f]">
              მექანიზმი
            </span>
          </div>

          {trust.items.map((item, index) => (
            <div
              key={item.fear}
              className="grid border-b border-[#151514]/10 last:border-b-0 md:grid-cols-[1fr_1.35fr]"
            >
              <div className="flex items-start gap-3 border-b border-[#151514]/10 bg-[#f1ede2] px-6 py-5 md:border-b-0 md:border-r md:py-6">
                <span className="mt-0.5 font-mono text-xs font-semibold text-[#151514]/38">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-sm font-medium italic leading-relaxed text-[#151514]/64">
                  „{item.fear}"
                </p>
              </div>
              <div className="bg-[#fffef8]/60 px-6 py-5 md:py-6">
                <p className="text-sm leading-relaxed text-[#151514]/82">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 max-w-xl border-l-2 border-[#c6a35c] pl-5 text-lg font-semibold leading-relaxed text-[#151514]">
          {trust.closing}
        </p>
      </div>
    </section>
  );
}
