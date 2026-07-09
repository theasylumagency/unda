"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { howItWorks } from "@/content/home";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      gsap.set(".hiw-cell", { opacity: 0, y: 24 });
      gsap.set(".hiw-progress", { scaleX: 0, transformOrigin: "left center" });

      // სქრაბზე მიბმული ნაბიჯების "ახსნა": ოქროსფერი ხაზი ივსება,
      // უჯრები კი თანმიმდევრობით ინთება — hero-ს system-line ესთეტიკის გაგრძელება.
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 34%",
          end: "center 42%",
          scrub: 0.6,
        },
      });

      timeline
        .to(".hiw-progress", { scaleX: 1, duration: 1 }, 0)
        .to(
          ".hiw-cell",
          { opacity: 1, y: 0, duration: 0.32, ease: "power2.out", stagger: 0.12 },
          0.04,
        );
    },
    { scope: sectionRef, dependencies: [] },
  );

  return (
    <section ref={sectionRef} id="how-it-works" className="system-section py-20 md:py-28">
      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <div className="reveal">
          <span className="system-kicker">{howItWorks.eyebrow}</span>
          <h2 className="mt-5 max-w-3xl font-display text-3xl font-semibold leading-tight tracking-normal text-[#151514] md:text-3xl">
            {howItWorks.headline}
          </h2>
        </div>

        <div
          aria-hidden="true"
          className="relative mt-16 h-[2px] overflow-hidden rounded-full bg-[#151514]/10"
        >
          <div className="hiw-progress absolute inset-0 rounded-full bg-[linear-gradient(90deg,#c6a35c,#8b6f2f)]" />
        </div>

        <ol className="relative mt-5 grid gap-4 lg:grid-cols-6">
          {howItWorks.steps.map((step) => (
            <li key={step.n} className="hiw-cell system-cell relative p-5 md:p-6 lg:min-h-[22rem]">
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
