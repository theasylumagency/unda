"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { problem } from "@/content/home";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ProblemSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play reverse play reverse",
        },
      });

      timeline
        .fromTo(".problem-panel", { opacity: 0, y: 40, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out" })
        .fromTo(".problem-intro", { opacity: 0, x: -15 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, "-=0.4")
        .fromTo(".problem-list", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, "-=0.3")
        .fromTo(".problem-item", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.12, ease: "power2.out" }, "-=0.2")
        .fromTo(".problem-num", { opacity: 0, scale: 0.5, rotation: -10 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.6, stagger: 0.12, ease: "back.out(2)" }, "<0.1")
        .fromTo(".problem-text", { opacity: 0, x: 10 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.12, ease: "power2.out" }, "<0.1")
        .fromTo(".noise-label", { opacity: 0, x: 10 }, { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }, "-=0.2")
        .fromTo(".problem-meter", { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "expo.inOut", transformOrigin: "left center" }, "<0.1")
        .fromTo(".system-label", { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }, "-=0.4");
    },
    { scope: sectionRef, dependencies: [] },
  );

  return (
    <section ref={sectionRef} className="system-section py-20 md:py-28">
      <div className="relative z-10 mx-auto grid max-w-6xl gap-12 px-6 md:px-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="reveal lg:pt-8">
          <span className="system-kicker">{problem.eyebrow}</span>
          <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-normal text-[#151514] md:text-3xl">
            {problem.headline}
          </h2>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#68655d]">{problem.body}</p>
          <p className="mt-7 max-w-xl border-l-2 border-[#c6a35c] pl-5 text-lg font-semibold leading-relaxed text-[#151514]">
            {problem.closing}
          </p>
        </div>

        <div className="problem-panel system-panel p-5 md:p-7">
          <p className="problem-intro font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8b6f2f]">
            {problem.bulletsIntro}
          </p>
          <ul className="problem-list mt-6 overflow-hidden rounded-[8px] border border-[#151514]/10 bg-[#fffef8]/40">
            {problem.bullets.map((item, index) => (
              <li
                key={item}
                className="problem-item grid grid-cols-[4.5rem_1fr] border-b border-[#151514]/10 last:border-b-0"
              >
                <span className="problem-num border-r border-[#151514]/10 px-4 py-4 font-mono text-xs font-semibold text-[#8b6f2f]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="problem-text px-5 py-4 text-sm font-medium leading-relaxed text-[#151514]/82">
                  {item}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#151514]/46">
            <span className="noise-label">noise</span>
            <span className="relative h-px flex-1 overflow-hidden bg-[#151514]/14">
              <span className="problem-meter absolute inset-0 bg-[linear-gradient(90deg,#c6a35c,#8b6f2f)]" />
            </span>
            <span className="system-label">system</span>
          </div>
        </div>
      </div>
    </section>
  );
}
