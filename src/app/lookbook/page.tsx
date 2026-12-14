"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site.config";
import { FooterSection } from "@/components/sections/FooterSection";
import { VelocityMarquee } from "@/components/ui/VelocityMarquee";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const ZariParticlesCanvas = dynamic(
  () => import("@/components/webgl/ZariParticlesCanvas"),
  { ssr: false }
);
const RgbSplitCanvas = dynamic(
  () => import("@/components/webgl/RgbSplitCanvas"),
  { ssr: false }
);

type Category = "ALL" | "SAREES" | "TAILORING" | "ARCHIVE";

const LOOK_VIDEO_MAP: Record<string, { mp4: string; webm?: string }> = {
  "03": { mp4: SITE_CONFIG.assets.collection.path, webm: SITE_CONFIG.assets.collection.webmPath },
  "04": { mp4: SITE_CONFIG.assets.portrait.path, webm: SITE_CONFIG.assets.portrait.webmPath },
  "05": { mp4: SITE_CONFIG.assets.runway.path, webm: SITE_CONFIG.assets.runway.webmPath },
  "06": { mp4: SITE_CONFIG.assets.sareeJacket.path, webm: SITE_CONFIG.assets.sareeJacket.webmPath },
  "07": { mp4: SITE_CONFIG.assets.hero.path, webm: SITE_CONFIG.assets.hero.webmPath },
  "08": { mp4: SITE_CONFIG.assets.textileMacro.path, webm: SITE_CONFIG.assets.textileMacro.webmPath },
};

const LOOK_CATEGORY_MAP: Record<string, Category> = {
  "01": "TAILORING",
  "02": "TAILORING",
  "03": "SAREES",
  "04": "SAREES",
  "05": "TAILORING",
  "06": "TAILORING",
  "07": "SAREES",
  "08": "ARCHIVE",
};

export default function LookbookPage() {
  const [category, setCategory] = useState<Category>("ALL");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [viewerIdx, setViewerIdx] = useState<number | null>(null);
  const [enableDesktopFX, setEnableDesktopFX] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const { stopScroll, startScroll } = useSmoothScroll();

  const filteredLooks = useMemo(() => {
    if (category === "ALL") return SITE_CONFIG.runway.looks;
    return SITE_CONFIG.runway.looks.filter(
      (look) => LOOK_CATEGORY_MAP[look.id] === category
    );
  }, [category]);

  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isDesktop && !reducedMotion) setEnableDesktopFX(true);
  }, []);

  useEffect(() => {
    if (viewerIdx !== null) stopScroll();
    else startScroll();
  }, [viewerIdx, stopScroll, startScroll]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (viewerIdx === null) return;
      if (e.key === "Escape") setViewerIdx(null);
      if (e.key === "ArrowRight")
        setViewerIdx((i) => (i === null ? 0 : (i + 1) % filteredLooks.length));
      if (e.key === "ArrowLeft")
        setViewerIdx((i) =>
          i === null
            ? 0
            : (i - 1 + filteredLooks.length) % filteredLooks.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [viewerIdx, filteredLooks.length]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !gridRef.current) return;
    const cards = gridRef.current.querySelectorAll("article");
    gsap.fromTo(
      cards,
      { clipPath: "inset(12% 0% 12% 0%)", opacity: 0.25, y: 28 },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
      }
    );
  }, [category]);

  const categories: { key: Category; label: string }[] = [
    { key: "ALL", label: "ALL (08)" },
    { key: "SAREES", label: "DRAPED SAREES" },
    { key: "TAILORING", label: "TAILORING" },
    { key: "ARCHIVE", label: "ZARI ARCHIVE" },
  ];

  return (
    <main className="min-h-[100svh] bg-void text-bone">
      {/* Cinematic Runway Header */}
      <section className="relative flex min-h-[68svh] flex-col justify-between overflow-hidden px-5 pb-12 pt-28 sm:px-10">
        <div className="pointer-events-none absolute inset-0 z-0 opacity-45">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={SITE_CONFIG.assets.runway.poster}
            className="h-full w-full object-cover"
          >
            <source src={SITE_CONFIG.assets.runway.webmPath} type="video/webm" />
            <source src={SITE_CONFIG.assets.runway.path} type="video/mp4" />
          </video>
          {enableDesktopFX && (
            <div className="absolute inset-0">
              <ZariParticlesCanvas />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-void/75 via-void/30 to-void" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-bone/15 pb-5">
            <span className="mono-label text-gold">03 — COMPLETE LOOKBOOK</span>
            <span className="font-devanagari text-xs text-stone">
              वस्त्र · देह · विद्रोह
            </span>
          </div>
        </div>

        <div className="relative z-10 mx-auto mt-auto w-full max-w-7xl pt-16">
          <h1 className="font-display text-[clamp(3.4rem,9vw,8.5rem)] font-light leading-[0.86] tracking-[-0.025em] text-bone">
            Archive 01 Study
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-bone/75">
            Hover any silhouette to trigger live motion studies or chromatic weave inspection. Click to enter the cinema viewer.
          </p>
        </div>
      </section>

      <VelocityMarquee tone="dark" />

      {/* Filter Bar + Interactive Grid */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-10">
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-bone/10 pb-6">
          <div className="flex flex-wrap gap-6 sm:gap-10">
            {categories.map((c) => {
              const active = category === c.key;
              return (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => setCategory(c.key)}
                  className={`relative pb-2 mono-label transition-colors ${
                    active ? "text-gold" : "text-stone hover:text-bone"
                  }`}
                >
                  {c.label}
                  {active && (
                    <motion.span
                      layoutId="lookbookFilterUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[1px] bg-gold"
                    />
                  )}
                </button>
              );
            })}
          </div>
          <span className="mono-label text-stone">
            SHOWING {String(filteredLooks.length).padStart(2, "0")} SILHOUETTES
          </span>
        </div>

        <div
          ref={gridRef}
          className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12"
        >
          {filteredLooks.map((look, idx) => {
            const isWide = idx % 3 === 0;
            const motionClip = LOOK_VIDEO_MAP[look.id];
            const isHovered = hoveredId === look.id;

            return (
              <article
                key={look.id}
                onMouseEnter={() => setHoveredId(look.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setViewerIdx(idx)}
                data-cursor={motionClip ? "PLAY" : "VIEW"}
                className={`group cursor-pointer ${
                  isWide ? "md:col-span-7" : "md:col-span-5"
                }`}
              >
                <div className="relative overflow-hidden border border-bone/15 bg-charcoal transition-transform duration-500 group-hover:-translate-y-1.5">
                  <picture>
                    <source srcSet={look.asset.avifPath} type="image/avif" />
                    <source srcSet={look.asset.webpPath} type="image/webp" />
                    <img
                      src={look.asset.path}
                      alt={look.asset.alt}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </picture>

                  {motionClip && isHovered && (
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="pointer-events-none absolute inset-0 z-10 h-full w-full object-cover"
                    >
                      {motionClip.webm && <source src={motionClip.webm} type="video/webm" />}
                      <source src={motionClip.mp4} type="video/mp4" />
                    </video>
                  )}

                  {!motionClip && enableDesktopFX && isHovered && (
                    <div className="pointer-events-none absolute inset-0 z-10">
                      <RgbSplitCanvas imageUrl={look.asset.path} />
                    </div>
                  )}

                  <div className="pointer-events-none absolute right-3 top-3 z-20 flex items-center gap-1.5 bg-void/75 px-2.5 py-1 backdrop-blur-sm">
                    {motionClip && <Play className="h-2.5 w-2.5 text-gold" />}
                    <span className="mono-label text-[9px] text-bone/90">
                      {motionClip ? "MOTION STUDY" : "STILL STUDY"}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-baseline justify-between border-b border-bone/10 pb-3">
                  <div>
                    <span className="mono-label text-gold">LOOK {look.id}</span>
                    <h2 className="font-display text-3xl font-light text-bone transition-colors group-hover:text-gold">
                      {look.name}
                    </h2>
                    <p className="text-xs text-stone">{look.silhouette}</p>
                  </div>
                  <span className="mono-label text-bone/80">{look.price}</span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Fullscreen Cinema Viewer */}
      <AnimatePresence>
        {viewerIdx !== null && filteredLooks[viewerIdx] && (
          <motion.div
            initial={{ clipPath: "inset(10% 10% 10% 10%)", opacity: 0 }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
            exit={{ clipPath: "inset(10% 10% 10% 10%)", opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[75] flex flex-col justify-between bg-void/95 p-6 backdrop-blur-md sm:p-10"
          >
            <div className="flex items-center justify-between border-b border-bone/10 pb-4">
              <span className="mono-label text-gold">
                LOOK {filteredLooks[viewerIdx].id} — {filteredLooks[viewerIdx].name}
              </span>
              <button
                type="button"
                onClick={() => setViewerIdx(null)}
                className="mono-label flex items-center gap-2 text-bone hover:text-gold"
              >
                CLOSE <X className="h-4 w-4" />
              </button>
            </div>

            <div className="my-auto grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                {LOOK_VIDEO_MAP[filteredLooks[viewerIdx].id] ? (
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    poster={filteredLooks[viewerIdx].asset.path}
                    className="max-h-[68vh] w-full border border-bone/10 object-contain"
                  >
                    <source
                      src={LOOK_VIDEO_MAP[filteredLooks[viewerIdx].id].mp4}
                      type="video/mp4"
                    />
                  </video>
                ) : (
                  <img
                    src={filteredLooks[viewerIdx].asset.path}
                    alt={filteredLooks[viewerIdx].asset.alt}
                    className="max-h-[68vh] w-full border border-bone/10 object-contain"
                  />
                )}
              </div>
              <div className="flex flex-col gap-5 lg:col-span-4">
                <h3 className="font-display text-4xl font-light text-bone sm:text-5xl">
                  {filteredLooks[viewerIdx].name}
                </h3>
                <p className="text-sm text-bone/80">
                  {filteredLooks[viewerIdx].silhouette}
                </p>
                <div className="zari-rule w-full" />
                <div className="flex flex-col gap-2">
                  <span className="mono-label text-stone">TEXTILE</span>
                  <span className="text-sm text-bone">
                    {filteredLooks[viewerIdx].fabric}
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="mono-label text-stone">ATELIER PRICE</span>
                  <span className="mono-label text-base text-gold">
                    {filteredLooks[viewerIdx].price}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-bone/10 pt-4">
              <button
                type="button"
                onClick={() =>
                  setViewerIdx((i) =>
                    i === null
                      ? 0
                      : (i - 1 + filteredLooks.length) % filteredLooks.length
                  )
                }
                className="mono-label flex items-center gap-2 text-bone hover:text-gold"
              >
                <ChevronLeft className="h-4 w-4" /> PREV
              </button>
              <button
                type="button"
                onClick={() =>
                  setViewerIdx((i) =>
                    i === null ? 0 : (i + 1) % filteredLooks.length
                  )
                }
                className="mono-label flex items-center gap-2 text-bone hover:text-gold"
              >
                NEXT <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <FooterSection />
    </main>
  );
}
