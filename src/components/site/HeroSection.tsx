"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { hero } from "@/content/home";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const processCards = [
  {
    label: "იდეა",
    detail: "სიგნალი",
    position: "left-[3%] top-[21%] rotate-[-8deg]",
  },
  {
    label: "ტექსტი",
    detail: "მონახაზი",
    position: "left-[72%] top-[23%] rotate-[5deg]",
  },
  {
    label: "ვიზუალი",
    detail: "მიმართულება",
    position: "left-[14%] top-[74%] rotate-[7deg]",
  },
  {
    label: "კალენდარი",
    detail: "რიგი",
    position: "left-[76%] top-[62%] rotate-[-5deg]",
  },
  {
    label: "დამტკიცება",
    detail: "კონტროლი",
    position: "left-[47%] top-[82%] rotate-[4deg]",
  },
];

const processFlow = ["იდეა", "ტექსტი", "ვიზუალი", "კალენდარი", "გამოქვეყნება"];

const supportLines = [
  "სისტემა სწავლობს თქვენს ბრენდს, ქმნის პოსტების იდეებს, წერს ტექსტებს,",
  "ამზადებს ვიზუალურ მიმართულებებს, აწყობს კალენდარს და გეხმარებათ გამოქვეყნებაში",
  "— თქვენი კონტროლით ან მინიმალური ჩარევით.",
];

const cardTargets = [
  { x: "8vw", y: "-5vh" },
  { x: "-16vw", y: "14vh" },
  { x: "-8vw", y: "-12vh" },
  { x: "-12vw", y: "-8vh" },
  { x: "2vw", y: "-24vh" },
];

function HeroSignalField() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        className="absolute inset-0 h-full w-full opacity-90"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        role="img"
      >
        <defs>
          <pattern id="hero-system-grid" width="92" height="92" patternUnits="userSpaceOnUse">
            <path d="M 92 0 L 0 0 0 92" fill="none" stroke="rgba(12,12,12,0.14)" strokeWidth="1" />
          </pattern>
          <linearGradient id="hero-signal-stroke" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="rgba(246,241,229,0.05)" />
            <stop offset="48%" stopColor="rgba(246,241,229,0.52)" />
            <stop offset="100%" stopColor="rgba(198,163,92,0.24)" />
          </linearGradient>
        </defs>

        <rect className="hero-system-grid" width="1440" height="900" fill="url(#hero-system-grid)" opacity="0" />
        <path className="hero-shadow-band" d="M0 690 C260 614 456 762 734 694 C950 641 1128 548 1440 614 L1440 900 L0 900 Z" fill="rgba(247,243,234,0.05)" />

        <g fill="none" strokeLinecap="round">
          <path className="hero-chaos-line hero-line-drift" d="M-90 312 C144 178 230 478 408 362 C626 220 708 506 922 366 C1116 240 1222 336 1532 242" stroke="url(#hero-signal-stroke)" strokeWidth="1.2" strokeDasharray="7 18" />
          <path className="hero-chaos-line hero-line-drift-reverse" d="M-80 556 C152 428 294 630 478 544 C668 454 733 334 950 430 C1132 510 1286 322 1534 440" stroke="rgba(246,241,229,0.24)" strokeWidth="1" strokeDasharray="3 14" />
          <path className="hero-chaos-line" d="M90 110 C206 236 344 106 472 218 C622 350 796 128 940 232 C1102 350 1204 184 1384 280" stroke="rgba(246,241,229,0.18)" strokeWidth="0.9" strokeDasharray="2 16" />
          <path className="hero-chaos-line" d="M34 786 C246 686 342 808 530 736 C746 654 828 820 1050 706 C1212 622 1308 668 1456 602" stroke="rgba(246,241,229,0.16)" strokeWidth="0.9" strokeDasharray="5 20" />
        </g>

        <g fill="none" stroke="rgba(33,33,31,0.72)" strokeLinecap="round" strokeWidth="1.25">
          <path className="hero-system-line" pathLength="1" d="M222 676 H405 C446 676 446 628 486 628 H668 C707 628 707 676 746 676 H938 C976 676 976 628 1014 628 H1218" />
          <path className="hero-system-line" pathLength="1" d="M248 734 H518 C560 734 560 776 604 776 H855 C898 776 898 734 942 734 H1188" />
          <path className="hero-system-line" pathLength="1" d="M316 610 H580 C620 610 620 568 660 568 H1068" />
        </g>

        <g className="hero-dot-field" fill="rgba(246,241,229,0.48)">
          <rect x="164" y="224" width="3" height="3" rx="0.5" />
          <rect x="312" y="438" width="3" height="3" rx="0.5" />
          <rect x="514" y="260" width="2.5" height="2.5" rx="0.5" />
          <rect x="692" y="492" width="3" height="3" rx="0.5" />
          <rect x="842" y="186" width="2" height="2" rx="0.5" />
          <rect x="1054" y="346" width="3" height="3" rx="0.5" />
          <rect x="1198" y="536" width="2.5" height="2.5" rx="0.5" />
          <rect x="1296" y="264" width="3" height="3" rx="0.5" />
        </g>
      </svg>

      <div className="hero-scan-line absolute left-0 top-0 h-px w-full bg-[linear-gradient(90deg,transparent,rgba(246,241,229,0.34),transparent)]" />
    </div>
  );
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const systemRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const pin = pinRef.current;
      const headline = headlineRef.current;
      const light = lightRef.current;
      const system = systemRef.current;

      if (!section || !pin || !headline || !light || !system) {
        return;
      }

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReducedMotion) {
        gsap.set(".hero-support-line, .hero-system-map, .hero-system-grid, .hero-system-line", {
          clearProps: "all",
        });
        return;
      }

      const lines = gsap.utils.toArray<HTMLElement>(".hero-support-line");
      const cards = gsap.utils.toArray<HTMLElement>(".hero-process-card");
      const systemLines = gsap.utils.toArray<SVGPathElement>(".hero-system-line");
      const mm = gsap.matchMedia();

      gsap.set(lines, { opacity: 0, y: 18 });
      gsap.set(system, { opacity: 0, y: 32 });
      gsap.set(light, { y: () => light.offsetHeight * 1.04, opacity: 0.9 });
      gsap.set(systemLines, { strokeDasharray: 1, strokeDashoffset: 1, opacity: 0 });
      gsap.set(".hero-system-grid", { opacity: 0 });

      mm.add("(min-width: 768px)", () => {
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${Math.max(window.innerHeight * 1.75, 1100)}`,
            scrub: 0.75,
            pin,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .to(headline, { x: "31vw", y: "-18vh", scale: 0.58, transformOrigin: "left top" }, 0.06)
          .to(".hero-chaos-line", { opacity: 0.18, y: -28, stagger: 0.02 }, 0.08)
          .to(
            cards,
            {
              opacity: 0.5,
              rotate: 0,
              x: (index) => cardTargets[index]?.x ?? "0vw",
              y: (index) => cardTargets[index]?.y ?? "0vh",
              stagger: 0.035,
            },
            0.12,
          )
          .to(lines, { opacity: 1, y: 0, stagger: 0.08 }, 0.25)
          .to(systemLines, { opacity: 0.88, strokeDashoffset: 0, stagger: 0.06 }, 0.36)
          .to(".hero-system-grid", { opacity: 0.44 }, 0.45)
          .to(light, { y: 0, opacity: 1 }, 0.46)
          .to(".hero-support-copy", { color: "rgba(21,21,20,0.76)" }, 0.5)
          .to(
            ".hero-secondary-cta",
            {
              backgroundColor: "rgba(255,255,255,0.38)",
              borderColor: "rgba(8,8,8,0.16)",
              color: "rgba(8,8,8,0.72)",
            },
            0.5,
          )
          .to(system, { opacity: 1, y: 0 }, 0.66)
          .to(cards, { opacity: 0.12, y: "-=32" }, 0.52)
          .to(".hero-chaos-line", { opacity: 0.05 }, 0.78);

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
      });

      mm.add("(max-width: 767px)", () => {
        gsap.set(".hero-process-card", { opacity: 0 });

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom 35%",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .to(headline, { y: -34, scale: 0.94, transformOrigin: "left top" }, 0)
          .to(lines, { opacity: 1, y: 0, stagger: 0.08 }, 0.18)
          .to(light, { y: () => light.offsetHeight * 0.82, opacity: 1 }, 0.5)
          .to(system, { opacity: 1, y: 0 }, 0.62)
          .to(".hero-system-grid", { opacity: 0.34 }, 0.62);

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const [name, tagline = ""] = hero.headline.split(" — ");

  return (
    <section
      ref={sectionRef}
      className="hero-scroll-experience relative -mt-[73px] isolate overflow-hidden bg-[#f7f3ea] text-[#f4efe4]"
      aria-labelledby="home-hero-title"
    >
      <div
        ref={pinRef}
        className="relative min-h-[100svh] overflow-hidden bg-[#050506] pt-[73px]"
      >
        <HeroSignalField />

        <div
          ref={lightRef}
          className="hero-light-plane pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[62%] bg-[#f7f3ea]"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(247,243,234,0),rgba(247,243,234,0.94)_22%,#f7f3ea_76%)]" />
          <div className="absolute inset-0 opacity-70 [background-image:linear-gradient(rgba(18,18,17,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(18,18,17,0.08)_1px,transparent_1px)] [background-size:72px_72px]" />
        </div>

        <div className="pointer-events-none absolute inset-0 z-[2] hidden md:block" aria-hidden="true">
          {processCards.map((card) => (
            <div
              key={card.label}
              className={`hero-process-card absolute w-36 rounded-[8px] border border-white/10 bg-[#0e0e0f]/72 p-3 shadow-[0_18px_70px_rgba(0,0,0,0.28)] backdrop-blur-md ${card.position}`}
            >
              <span className="block h-1.5 w-8 rounded-[2px] bg-[#c6a35c]" />
              <span className="mt-4 block text-sm font-semibold text-white/86">{card.label}</span>
              <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.2em] text-white/42">
                {card.detail}
              </span>
            </div>
          ))}
        </div>

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-6 pb-16 pt-14 md:px-10 md:pb-24 md:pt-20">
          <div ref={headlineRef} className="max-w-5xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-[#c6a35c]">
              {hero.eyebrow}
            </p>
            <h1
              id="home-hero-title"
              className="mt-5 font-display text-[clamp(4rem,17vw,10.5rem)] font-semibold leading-[0.82] tracking-normal text-[#f6f1e5] md:text-[clamp(5rem,12vw,10.5rem)]"
            >
              <span className="block">{name}</span>
              <span className="mt-5 block max-w-4xl hyphens-none text-[clamp(1.18rem,5vw,2.25rem)] font-semibold leading-[1.15] text-[#f6f1e5]/88 md:mt-7 md:text-[clamp(1.45rem,2.25vw,2.35rem)]">
                {tagline}
              </span>
            </h1>

          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={hero.ctaPrimary.href}
              className="hero-primary-cta inline-flex min-h-12 items-center justify-center rounded-full bg-[#f6f1e5] px-6 py-3 text-center text-sm font-semibold text-[#080808] shadow-[0_16px_50px_rgba(246,241,229,0.14)] transition-[background-color,transform] duration-200 hover:bg-white active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6f1e5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050506] md:px-7"
            >
              {hero.ctaPrimary.label}
            </Link>
            <a
              href={hero.ctaSecondary.href}
              className="hero-secondary-cta inline-flex min-h-12 items-center justify-center rounded-full border border-white/18 bg-white/[0.03] px-6 py-3 text-center text-sm font-medium text-[#f6f1e5]/86 transition-colors hover:border-white/38 hover:bg-white/[0.07] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f6f1e5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050506] md:px-7"
            >
              {hero.ctaSecondary.label}
            </a>
          </div>

          <div className="mt-12 max-w-2xl md:absolute md:bottom-[12vh] md:left-10 md:mt-0 lg:left-[calc((100vw-72rem)/2+2.5rem)]">
            <p className="sr-only">{hero.body}</p>
            <p
              className="hero-support-copy text-pretty text-lg leading-relaxed text-[#f6f1e5]/82 md:text-xl"
              aria-hidden="true"
            >
              {supportLines.map((line) => (
                <span
                  key={line}
                  className="hero-support-line motion-safe:opacity-0 block"
                >
                  {line}
                </span>
              ))}
            </p>
          </div>
        </div>

        <div
          ref={systemRef}
          className="hero-system-map motion-safe:opacity-0 absolute inset-x-6 bottom-7 z-[9] hidden translate-y-8 md:block"
          aria-hidden="true"
        >
          <div className="mx-auto max-w-4xl rounded-[8px] border border-black/10 bg-[#f7f3ea]/92 px-5 py-4 text-[#151514] shadow-[0_24px_90px_rgba(0,0,0,0.18)] backdrop-blur-md">
            <div className="grid grid-cols-5 items-center gap-4">
              {processFlow.map((item, index) => (
                <div key={item} className="relative min-w-0">
                  {index < processFlow.length - 1 && (
                    <span className="absolute left-[calc(100%+0.25rem)] top-1/2 hidden h-px w-6 -translate-y-1/2 bg-black/18 lg:block" />
                  )}
                  <span className="block h-1 w-8 rounded-[2px] bg-[#c6a35c]" />
                  <span className="mt-2 block truncate text-sm font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
