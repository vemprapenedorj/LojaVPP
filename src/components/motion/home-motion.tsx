"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Editorial GSAP choreography for Direction A (POSSE-inspired).
 * - Non-blocking LCP: hero elements stay legible before JS runs and settle gently via GPU-only transforms.
 * - Adapts for mobile/tablet via gsap.matchMedia() and strictly respects prefers-reduced-motion.
 */
export function HomeMotion({ children }: { children: ReactNode }) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Hero entrance (1x on load, gentle editorial settle)
        const heroTl = gsap.timeline({
          defaults: { ease: "power3.out", duration: 0.85 },
        });

        heroTl
          .from("[data-hero-copy]", {
            y: 18,
            opacity: 0,
            stagger: 0.08,
            clearProps: "transform,opacity",
          })
          .from(
            "[data-hero-media]",
            {
              scale: 1.035,
              opacity: 0,
              duration: 1.0,
              clearProps: "transform,opacity",
            },
            "-=0.65",
          )
          .from(
            "[data-hero-card]",
            {
              y: 14,
              opacity: 0,
              duration: 0.65,
              clearProps: "transform,opacity",
            },
            "-=0.5",
          );

        // 2. Editorial jewelry spread staggered reveal (1 memorable moment)
        gsap.from("[data-editorial-jewelry]", {
          y: 26,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-editorial-jewelry-section]",
            start: "top 78%",
            once: true,
          },
        });
      });

      // Subtle scroll parallax ONLY on tablet/desktop (keeps mobile scrolling crisp and fast)
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            "[data-story-parallax]",
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-story-section]",
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            },
          );
        },
      );

      return () => mm.revert();
    },
    { scope: scopeRef },
  );

  return <div ref={scopeRef}>{children}</div>;
}
