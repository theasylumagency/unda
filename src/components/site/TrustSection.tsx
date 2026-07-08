import { trust } from "@/content/home";

export default function TrustSection() {
  return (
    <section className="system-section py-20 md:py-28">
      <div className="reveal relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <span className="system-kicker">{trust.eyebrow}</span>
        <h2 className="mt-5 max-w-3xl font-display text-2xl font-semibold leading-tight tracking-normal text-[#151514] md:text-4xl">
          {trust.headline}
        </h2>

        <ul className="mt-12 grid overflow-hidden rounded-[8px] border border-[#151514]/12 bg-[#151514]/10 sm:grid-cols-2 lg:grid-cols-3">
          {trust.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-4 bg-[#f8f5ed]/90 p-5 text-sm leading-relaxed text-[#151514]/80"
            >
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#2f6f5d]" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
