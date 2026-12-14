"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SITE_CONFIG } from "@/config/site.config";

export function Preloader({ onComplete }: { onComplete?: () => void }) {
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setDone(true);
      onComplete?.();
      return;
    }

    // Preload hero poster & video metadata
    const img = new Image();
    img.src = SITE_CONFIG.assets.hero.poster || "";

    const counterObj = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setDone(true);
        onComplete?.();
      },
    });

    tl.fromTo(
      lettersRef.current.filter(Boolean),
      { opacity: 0, filter: "blur(14px)", y: 14 },
      {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        duration: 0.75,
        stagger: 0.045,
        ease: "power3.out",
      }
    )
      .to(
        counterObj,
        {
          val: 100,
          duration: 1.15,
          ease: "power2.inOut",
          onUpdate: () => setCount(Math.round(counterObj.val)),
        },
        0.1
      )
      .to(containerRef.current, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.9,
        ease: "power4.inOut",
        delay: 0.15,
      });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  if (done) return null;

  const chars = SITE_CONFIG.brand.name.split("");

  return (
    <div
      ref={containerRef}
      aria-label="Loading Vastra Élan"
      className="fixed inset-0 z-[90] flex flex-col items-center justify-between bg-void px-6 py-10 text-bone"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div className="flex w-full items-center justify-between">
        <span className="mono-label text-stone">{SITE_CONFIG.brand.location}</span>
        <span className="font-devanagari text-xs text-gold/80">
          {SITE_CONFIG.brand.devanagari}
        </span>
      </div>

      <div className="flex flex-col items-center gap-4">
        <div
          className="font-display text-4xl font-light tracking-[0.18em] sm:text-6xl md:text-7xl"
          aria-hidden="true"
        >
          {chars.map((char, idx) => (
            <span
              key={idx}
              ref={(el) => {
                lettersRef.current[idx] = el;
              }}
              className="inline-block opacity-0"
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </div>
        <div className="zari-rule w-32" />
      </div>

      <div className="flex w-full items-end justify-between">
        <span className="mono-label text-stone">{SITE_CONFIG.brand.season}</span>
        <span className="mono-label text-lg tracking-[0.16em] text-gold">
          {String(count).padStart(3, "0")}
        </span>
      </div>
    </div>
  );
}
