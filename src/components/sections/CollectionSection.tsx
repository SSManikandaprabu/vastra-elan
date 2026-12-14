"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/config/site.config";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function CollectionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleCharsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const insetRef = useRef<HTMLDivElement>(null);
  const inkRef = useRef<HTMLDivElement>(null);
  const [filmOpen, setFilmOpen] = useState(false);
  const { stopScroll, startScroll } = useSmoothScroll();

  useEffect(() => {
    if (filmOpen) stopScroll();
    else startScroll();
  }, [filmOpen, stopScroll, startScroll]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleCharsRef.current.filter(Boolean),
        { opacity: 0, filter: "blur(10px)", y: 18 },
        {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          duration: 0.7,
          stagger: 0.025,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        }
      );

      if (insetRef.current) {
        gsap.to(insetRef.current, {
          y: -70,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (inkRef.current) {
        gsap.fromTo(
          inkRef.current,
          { scaleY: 0.25, opacity: 0.2 },
          {
            scaleY: 1,
            opacity: 0.85,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              end: "bottom 30%",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const titleChars = SITE_CONFIG.collection.title.split("");

  return (
    <>
      <section
        id="collection"
        ref={sectionRef}
        className="relative overflow-hidden bg-bone px-5 py-24 text-void sm:px-10 md:py-36"
      >
        {/* Ink-brush mask growing on scroll along the right edge */}
        <div
          ref={inkRef}
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-16 z-0 h-[70%] w-48 origin-top opacity-75 sm:w-72 md:w-96"
        >
          <picture>
            <source srcSet={SITE_CONFIG.assets.inkBrush.webpPath} type="image/webp" />
            <img
              src={SITE_CONFIG.assets.inkBrush.path}
              alt=""
              className="h-full w-full rotate-90 object-contain opacity-30"
            />
          </picture>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl">
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-void/10 pb-6">
            <div className="flex items-center gap-4">
              <span className="mono-label text-void">{SITE_CONFIG.collection.marker}</span>
              <span className="font-devanagari text-xs text-void/60">
                {SITE_CONFIG.collection.devanagariAccent}
              </span>
            </div>
            <span className="mono-label text-stone">{SITE_CONFIG.collection.counter}</span>
          </div>

          {/* Per-letter blur-to-sharp headline */}
          <h2 className="mt-10 max-w-4xl font-display text-[clamp(2.8rem,6.5vw,6.2rem)] font-light leading-[0.94] tracking-[-0.02em] text-void">
            {titleChars.map((ch, idx) => (
              <span
                key={idx}
                ref={(el) => {
                  titleCharsRef.current[idx] = el;
                }}
                className="inline-block"
              >
                {ch === " " ? "\u00A0" : ch}
              </span>
            ))}
          </h2>

          {/* Asymmetric 12-col media composition */}
          <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Main Collection Video */}
            <div className="relative lg:col-span-8">
              <div
                data-cursor="PLAY"
                onClick={() => setFilmOpen(true)}
                className="group relative aspect-video w-full cursor-pointer overflow-hidden bg-charcoal"
              >
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="none"
                  poster={SITE_CONFIG.assets.collection.poster}
                  aria-label={SITE_CONFIG.assets.collection.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                >
                  <source src={SITE_CONFIG.assets.collection.webmPath} type="video/webm" />
                  <source src={SITE_CONFIG.assets.collection.path} type="video/mp4" />
                </video>
                <div className="absolute inset-0 border border-void/15" />
              </div>

              {/* Overlapping Inset Still at different parallax speed */}
              <div
                ref={insetRef}
                className="relative z-20 -mt-12 ml-auto w-2/3 border border-void/15 bg-charcoal shadow-2xl sm:-mt-20 sm:w-5/12 lg:-mr-10"
              >
                <picture>
                  <source
                    srcSet={SITE_CONFIG.assets.lookbook6.avifPath}
                    type="image/avif"
                  />
                  <source
                    srcSet={SITE_CONFIG.assets.lookbook6.webpPath}
                    type="image/webp"
                  />
                  <img
                    src={SITE_CONFIG.assets.lookbook6.path}
                    alt={SITE_CONFIG.assets.lookbook6.alt}
                    loading="lazy"
                    className="aspect-video w-full object-cover"
                  />
                </picture>
                <div className="flex items-center justify-between bg-void px-3 py-2 text-bone">
                  <span className="mono-label">SAREE-JACKET STUDY</span>
                  <span className="mono-label text-gold">06</span>
                </div>
              </div>
            </div>

            {/* Right Editorial Copy + Style Film Trigger */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-4 lg:pl-6">
              <p className="text-sm leading-relaxed text-void/80 sm:text-base">
                {SITE_CONFIG.collection.description}
              </p>

              <div className="zari-rule w-full" />

              <div>
                <button
                  type="button"
                  onClick={() => setFilmOpen(true)}
                  data-cursor="PLAY"
                  className="group inline-flex items-center gap-4 border border-void bg-void px-7 py-4 text-bone transition-colors hover:border-gold hover:bg-charcoal"
                >
                  <span className="mono-label tracking-[0.26em]">
                    {SITE_CONFIG.collection.cta}
                  </span>
                  <span className="text-xs text-gold transition-transform duration-300 group-hover:translate-x-1">
                    ▶
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Style Film Modal with Clip-Path Expand */}
      <AnimatePresence>
        {filmOpen && (
          <motion.div
            initial={{ clipPath: "inset(45% 45% 45% 45%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(45% 45% 45% 45%)" }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-void p-6 sm:p-10"
          >
            <div className="flex items-center justify-between">
              <span className="mono-label text-gold">
                VASTRA ÉLAN — ARCHIVE 01 STYLE FILM
              </span>
              <button
                type="button"
                onClick={() => setFilmOpen(false)}
                className="mono-label border border-bone/20 px-4 py-2 text-bone hover:border-gold hover:text-gold"
              >
                CLOSE ✕
              </button>
            </div>

            <div className="my-auto flex items-center justify-center">
              <video
                autoPlay
                loop
                controls
                playsInline
                poster={SITE_CONFIG.assets.collection.poster}
                className="max-h-[75vh] w-full max-w-5xl border border-bone/10 object-contain"
              >
                <source src={SITE_CONFIG.assets.collection.webmPath} type="video/webm" />
                <source src={SITE_CONFIG.assets.collection.path} type="video/mp4" />
              </video>
            </div>

            <div className="flex justify-between">
              <span className="mono-label text-stone">SHOT IN JAIPUR & VARANASI</span>
              <span className="mono-label text-stone">00:08 LOOP</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
