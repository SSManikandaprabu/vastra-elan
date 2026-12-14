"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { SITE_CONFIG } from "@/config/site.config";

const LiquidVideoCanvas = dynamic(
  () => import("@/components/webgl/LiquidVideoCanvas"),
  { ssr: false }
);
const ZariParticlesCanvas = dynamic(
  () => import("@/components/webgl/ZariParticlesCanvas"),
  { ssr: false }
);

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const portraitCardRef = useRef<HTMLDivElement>(null);
  const [videoEl, setVideoEl] = useState<HTMLVideoElement | null>(null);
  const [enableShader, setEnableShader] = useState(false);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isDesktop && !reducedMotion) {
      setEnableShader(true);
    }

    if (videoRef.current) {
      setVideoEl(videoRef.current);
    }

    if (reducedMotion) return;

    gsap.fromTo(
      lineRefs.current.filter(Boolean),
      { yPercent: 110, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 1.15,
        stagger: 0.14,
        ease: "power4.out",
        delay: 1.45,
      }
    );
  }, []);

  const handleMagneticMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ctaRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
    gsap.to(el, { x, y, duration: 0.35, ease: "power2.out" });
  };

  const handleMagneticLeave = () => {
    if (!ctaRef.current) return;
    gsap.to(ctaRef.current, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.4)" });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-void px-5 pb-8 pt-24 sm:px-10"
    >
      {/* Full-bleed background video at low opacity + WebGL liquid displacement on desktop */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-35">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={SITE_CONFIG.assets.hero.poster}
          aria-label={SITE_CONFIG.assets.hero.alt}
          className="h-full w-full object-cover"
        >
          <source src={SITE_CONFIG.assets.hero.webmPath} type="video/webm" />
          <source src={SITE_CONFIG.assets.hero.path} type="video/mp4" />
        </video>
        {enableShader && videoEl && (
          <div className="absolute inset-0">
            <LiquidVideoCanvas videoEl={videoEl} />
          </div>
        )}
        {enableShader && (
          <div className="absolute inset-0">
            <ZariParticlesCanvas />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-void via-void/65 to-void/30" />
      </div>

      {/* Vertical side label */}
      <div className="pointer-events-none absolute left-3 top-1/2 z-10 hidden -translate-y-1/2 xl:block">
        <span className="mono-label vertical-label text-stone/70">
          {SITE_CONFIG.brand.season}
        </span>
      </div>

      {/* Main 12-col asymmetric grid */}
      <div className="relative z-10 my-auto grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left: Editorial Headline & CTA */}
        <div className="lg:col-span-7 xl:pl-8">
          <div className="mb-6 flex items-center gap-4">
            <span className="mono-label text-gold">{SITE_CONFIG.hero.marker}</span>
            <span className="font-devanagari text-xs text-stone">
              {SITE_CONFIG.hero.devanagariAccent}
            </span>
          </div>

          <h1 className="font-display text-[clamp(3.6rem,8.5vw,8.75rem)] font-light leading-[0.88] tracking-[-0.025em] text-bone">
            {SITE_CONFIG.hero.headlineLines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <span
                  ref={(el) => {
                    lineRefs.current[i] = el;
                  }}
                  className="block"
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p className="mt-8 max-w-md text-sm leading-relaxed text-bone/75 sm:text-base">
            {SITE_CONFIG.hero.subcopy}
          </p>

          <div className="mt-10">
            <a
              ref={ctaRef}
              href="#collection"
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
              data-cursor="VIEW"
              className="group relative inline-flex items-center gap-3 pb-2"
            >
              <span className="mono-label text-bone transition-colors group-hover:text-gold">
                {SITE_CONFIG.hero.cta}
              </span>
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
              <span className="absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-out group-hover:scale-x-100" />
            </a>
          </div>
        </div>

        {/* Right: Portrait Panel with subtle cursor 3D tilt */}
        <div className="lg:col-span-5">
          <div
            ref={portraitCardRef}
            onMouseMove={(e) => {
              if (!enableShader || !portraitCardRef.current) return;
              const r = portraitCardRef.current.getBoundingClientRect();
              const rx = ((e.clientY - r.top) / r.height - 0.5) * -8;
              const ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
              gsap.to(portraitCardRef.current, {
                rotateX: rx,
                rotateY: ry,
                transformPerspective: 900,
                duration: 0.45,
                ease: "power2.out",
              });
            }}
            onMouseLeave={() => {
              if (!portraitCardRef.current) return;
              gsap.to(portraitCardRef.current, {
                rotateX: 0,
                rotateY: 0,
                duration: 0.7,
                ease: "power3.out",
              });
            }}
            className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden border border-bone/10 bg-charcoal will-change-transform"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster={SITE_CONFIG.assets.portrait.poster}
              aria-label={SITE_CONFIG.assets.portrait.alt}
              className="h-full w-full object-cover object-center"
            >
              <source src={SITE_CONFIG.assets.portrait.webmPath} type="video/webm" />
              <source src={SITE_CONFIG.assets.portrait.path} type="video/mp4" />
            </video>
            <div className="pointer-events-none absolute inset-0 border border-gold/15" />
            <div className="pointer-events-none absolute bottom-3 left-3 bg-void/70 px-2.5 py-1 backdrop-blur-sm">
              <span className="mono-label text-bone/80">PORTRAIT STUDY — 01</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar + Rotating Circular Scroll Indicator */}
      <div className="relative z-10 flex items-end justify-between border-t border-bone/10 pt-5">
        <span className="mono-label text-stone">{SITE_CONFIG.brand.location}</span>

        <a
          href="#collection"
          aria-label="Scroll to Collection"
          className="group relative flex h-16 w-16 items-center justify-center"
        >
          <svg
            viewBox="0 0 100 100"
            className="h-full w-full animate-[spin_14s_linear_infinite] text-stone group-hover:text-gold"
          >
            <defs>
              <path
                id="scrollCirclePath"
                d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
              />
            </defs>
            <text className="fill-current font-mono text-[10px] uppercase tracking-[0.28em]">
              <textPath href="#scrollCirclePath">
                SCROLL · DISCOVER · VASTRA ·
              </textPath>
            </text>
          </svg>
          <span className="mono-label absolute text-gold">↓</span>
        </a>
      </div>
    </section>
  );
}
