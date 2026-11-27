"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/data/site-config";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function ManifestoSection() {
  const pinRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLSpanElement[]>([]);
  const stripesRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const words = siteConfig.manifesto.split(" ");

  useEffect(() => {
    if (prefersReduced || !pinRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const wordEls = wordsRef.current.filter(Boolean);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top",
          end: "+=115%",
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        wordEls,
        { opacity: 0.22 },
        {
          opacity: 1,
          color: "#FFFFFF",
          stagger: 0.08,
          ease: "none",
        },
        0
      );

      if (stripesRef.current) {
        tl.to(stripesRef.current, { xPercent: -16, ease: "none" }, 0);
      }
    });

    mm.add("(max-width: 1023px)", () => {
      const wordEls = wordsRef.current.filter(Boolean);
      gsap.fromTo(
        wordEls,
        { opacity: 0.3 },
        {
          opacity: 1,
          stagger: 0.03,
          duration: 0.6,
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top 70%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, [prefersReduced]);

  return (
    <section aria-label="Our agency manifesto" className="relative overflow-hidden">
      <div
        ref={pinRef}
        className="relative overflow-hidden bg-gradient-to-br from-[#0A0F1C] via-[#11284B] to-[#163E73] py-20 sm:py-28 lg:min-h-[82vh] flex items-center text-white"
      >
        {/* Sweeping Diagonal Stripes */}
        <div
          ref={stripesRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-24 inset-y-0 bg-diagonal-stripes-light opacity-35 will-change-transform"
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-5xl">
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#85A3D6]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#5B7FC0]" />
              Our Manifesto
            </div>

            <p className="font-[family-name:var(--font-display)] text-2xl sm:text-4xl lg:text-[3.15rem] font-bold tracking-[-0.022em] leading-[1.24] text-white/95">
              {words.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  ref={(el) => {
                    if (el) wordsRef.current[idx] = el;
                  }}
                  className="inline-block mr-[0.26em] transition-opacity"
                >
                  {word}
                </span>
              ))}
            </p>

            <p className="mt-10 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[#85A3D6]">
              ADD Creatives · Strategy · Design · Engineering · Marketing
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
