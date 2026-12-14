"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_CONFIG } from "@/config/site.config";

gsap.registerPlugin(ScrollTrigger);

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const defyRef = useRef<HTMLDivElement>(null);
  const eyeWrapRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=220%",
          pin: true,
          scrub: 0.8,
        },
      });

      tl.fromTo(
        defyRef.current,
        { xPercent: 25 },
        { xPercent: -35, ease: "none" },
        0
      )
        .fromTo(
          eyeWrapRef.current,
          { scale: 1 },
          { scale: 1.24, ease: "none" },
          0
        )
        .fromTo(
          wordRefs.current.filter(Boolean),
          { opacity: 0.12 },
          { opacity: 1, stagger: 0.08, ease: "power1.inOut" },
          0.08
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const allWords = [
    ...SITE_CONFIG.philosophy.statements[0].split(" "),
    "—",
    ...SITE_CONFIG.philosophy.statements[1].split(" "),
  ];

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-void px-5 py-20 text-bone sm:px-10"
    >
      {/* Slowly scaling kohl-eye macro background */}
      <div
        ref={eyeWrapRef}
        className="pointer-events-none absolute inset-0 z-0 opacity-45"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          poster={SITE_CONFIG.assets.defyEye.poster}
          aria-label={SITE_CONFIG.assets.defyEye.alt}
          className="h-full w-full object-cover"
        >
          <source src={SITE_CONFIG.assets.defyEye.webmPath} type="video/webm" />
          <source src={SITE_CONFIG.assets.defyEye.path} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-void/55" />
      </div>

      {/* Top marker */}
      <div className="relative z-10 flex items-center justify-between border-b border-bone/10 pb-5">
        <span className="mono-label text-gold">{SITE_CONFIG.philosophy.marker}</span>
        <span className="font-devanagari text-sm text-stone">
          {SITE_CONFIG.philosophy.devanagariAccent}
        </span>
      </div>

      {/* Giant cropped DEFY sliding horizontally */}
      <div className="pointer-events-none relative z-10 my-auto overflow-hidden py-6">
        <div
          ref={defyRef}
          className="whitespace-nowrap font-display text-[clamp(8rem,26vw,24rem)] font-light leading-[0.8] tracking-[0.04em] text-bone/15"
        >
          {SITE_CONFIG.philosophy.giantWord} · {SITE_CONFIG.philosophy.giantWord}
        </div>
      </div>

      {/* Scrubbed word-by-word editorial statement */}
      <div className="relative z-10 max-w-4xl">
        <p className="font-display text-3xl font-light leading-[1.2] tracking-tight text-bone sm:text-5xl">
          {allWords.map((word, idx) => (
            <span
              key={idx}
              ref={(el) => {
                wordRefs.current[idx] = el;
              }}
              className={`mr-[0.26em] inline-block ${
                word === "—" ? "text-gold" : ""
              }`}
            >
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
