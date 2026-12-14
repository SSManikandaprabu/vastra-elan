"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_CONFIG } from "@/config/site.config";

gsap.registerPlugin(ScrollTrigger);

export function CraftSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [counts, setCounts] = useState<number[]>(
    SITE_CONFIG.craft.facts.map(() => 0)
  );

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setCounts(SITE_CONFIG.craft.facts.map((f) => f.value));
      return;
    }
    if (!sectionRef.current) return;

    const video = videoRef.current;
    if (video) {
      video.pause();
    }

    const ctx = gsap.context(() => {
      // Scroll-scrubbed textile macro playback
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          if (video && video.readyState >= 2 && video.duration) {
            const targetTime = self.progress * (video.duration - 0.05);
            if (Math.abs(video.currentTime - targetTime) > 0.04) {
              video.currentTime = targetTime;
            }
          }
        },
      });

      // Count-up facts on enter
      SITE_CONFIG.craft.facts.forEach((fact, idx) => {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: fact.value,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            once: true,
          },
          onUpdate: () => {
            setCounts((prev) => {
              const next = [...prev];
              next[idx] = Math.round(obj.val);
              return next;
            });
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="craft"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-charcoal px-5 py-24 text-bone sm:px-10"
    >
      {/* Fullscreen textile macro video */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-60">
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          poster={SITE_CONFIG.assets.textileMacro.poster}
          aria-label={SITE_CONFIG.assets.textileMacro.alt}
          className="h-full w-full object-cover"
        >
          <source src={SITE_CONFIG.assets.textileMacro.webmPath} type="video/webm" />
          <source src={SITE_CONFIG.assets.textileMacro.path} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/45 to-void/70" />
      </div>

      {/* Top marker */}
      <div className="relative z-10 flex items-center justify-between border-b border-bone/10 pb-5">
        <span className="mono-label text-gold">{SITE_CONFIG.craft.marker}</span>
        <span className="font-devanagari text-xs text-stone">
          {SITE_CONFIG.craft.devanagariAccent}
        </span>
      </div>

      {/* Center Title */}
      <div className="relative z-10 my-16 max-w-3xl">
        <h2 className="font-display text-[clamp(3rem,7vw,6.8rem)] font-light leading-[0.9] tracking-[-0.02em] text-bone">
          {SITE_CONFIG.craft.title}
        </h2>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-bone/75">
          Scroll to trace the warp and weft of hand-spun mulberry silk and beaten silver-gold zari.
        </p>
      </div>

      {/* Count-up facts */}
      <div className="relative z-10 grid grid-cols-1 gap-8 border-t border-bone/15 pt-10 md:grid-cols-3">
        {SITE_CONFIG.craft.facts.map((fact, idx) => (
          <div key={fact.label} className="flex flex-col gap-2">
            <div className="font-display text-5xl font-light text-gold sm:text-6xl">
              {counts[idx]}
              <span className="text-3xl text-bone">{fact.suffix}</span>
            </div>
            <span className="mono-label text-bone">{fact.label}</span>
            <span className="text-xs text-stone">{fact.detail}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
