"use client";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Viewport-triggered reveal for every `.reveal` element.
 * Without JS (or with reduced motion) content simply stays visible.
 */
export default function ScrollReveal() {
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const elements = gsap.utils.toArray<HTMLElement>(".reveal");

    elements.forEach((element) => {
      gsap.fromTo(
        element,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 84%",
            once: true,
          },
        },
      );
    });
  });

  return null;
}
