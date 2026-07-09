import { faq } from "@/content/home";

export default function FAQSection() {
  return (
    <section id="faq" className="system-section py-20 md:py-28">
      <div className="reveal relative z-10 mx-auto max-w-4xl px-6 md:px-10">
        <span className="system-kicker">{faq.eyebrow}</span>
        <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-normal text-[#151514] md:text-4xl">
          {faq.headline}
        </h2>

        <div className="system-panel mt-12 flex flex-col divide-y divide-[#151514]/10 overflow-hidden">
          {faq.items.map((item) => (
            <details key={item.q} className="faq-item group bg-[#f8f5ed]/72 px-6 py-6 md:px-8">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="text-sm font-semibold text-[#151514]/90 transition-colors group-hover:text-[#8b6f2f] md:text-base">{item.q}</span>
                <span className="faq-chevron shrink-0 font-mono text-lg text-[#8b6f2f]">+</span>
              </summary>
              <p className="faq-answer mt-4 text-sm leading-relaxed text-[#68655d]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
