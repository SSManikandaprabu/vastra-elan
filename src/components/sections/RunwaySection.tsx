"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site.config";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const RgbSplitCanvas = dynamic(
  () => import("@/components/webgl/RgbSplitCanvas"),
  { ssr: false }
);

export function RunwaySection() {
  const galleryWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [viewerIdx, setViewerIdx] = useState<number | null>(null);
  const [enableShader, setEnableShader] = useState(false);
  const dragOffset = useRef(0);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const { stopScroll, startScroll } = useSmoothScroll();

  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isDesktop && !reducedMotion) setEnableShader(true);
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
        setViewerIdx((i) => (i === null ? 0 : (i + 1) % SITE_CONFIG.runway.looks.length));
      if (e.key === "ArrowLeft")
        setViewerIdx((i) =>
          i === null
            ? 0
            : (i - 1 + SITE_CONFIG.runway.looks.length) % SITE_CONFIG.runway.looks.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [viewerIdx]);

  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isDesktop || reducedMotion || !galleryWrapperRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const totalShift = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);

      gsap.to(track, {
        x: () => -totalShift(),
        ease: "none",
        scrollTrigger: {
          trigger: galleryWrapperRef.current,
          start: "top top",
          end: () => `+=${totalShift()}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              SITE_CONFIG.runway.looks.length - 1,
              Math.floor(self.progress * SITE_CONFIG.runway.looks.length)
            );
            setActiveIndex(idx);
            const skew = Math.max(-5, Math.min(5, self.getVelocity() / 400));
            gsap.to(track, { skewX: skew, duration: 0.25, overwrite: "auto" });
          },
        },
      });
    }, galleryWrapperRef);

    return () => ctx.revert();
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!trackRef.current) return;
    isDragging.current = true;
    startX.current = e.clientX - dragOffset.current;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current || !trackRef.current) return;
    const raw = e.clientX - startX.current;
    dragOffset.current = Math.max(-240, Math.min(240, raw * 0.45));
    gsap.to(trackRef.current, {
      marginLeft: dragOffset.current,
      duration: 0.25,
      ease: "power2.out",
    });
  };

  const handlePointerUp = () => {
    if (!isDragging.current || !trackRef.current) return;
    isDragging.current = false;
    dragOffset.current = 0;
    gsap.to(trackRef.current, {
      marginLeft: 0,
      duration: 0.7,
      ease: "power3.out",
    });
  };

  const looks = SITE_CONFIG.runway.looks;

  return (
    <section id="runway" className="bg-void text-bone">
      {/* Runway Video Intro */}
      <div className="relative flex min-h-[75svh] w-full flex-col justify-between overflow-hidden border-t border-bone/10 px-5 py-20 sm:px-10">
        <div className="pointer-events-none absolute inset-0 z-0 opacity-65">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            poster={SITE_CONFIG.assets.runway.poster}
            aria-label={SITE_CONFIG.assets.runway.alt}
            className="h-full w-full object-cover"
          >
            <source src={SITE_CONFIG.assets.runway.webmPath} type="video/webm" />
            <source src={SITE_CONFIG.assets.runway.path} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-void/70 via-transparent to-void" />
        </div>

        <div className="relative z-10 flex items-center justify-between border-b border-bone/10 pb-5">
          <span className="mono-label text-gold">{SITE_CONFIG.runway.marker}</span>
          <span className="mono-label text-stone">{SITE_CONFIG.runway.subtitle}</span>
        </div>

        <div className="relative z-10 mt-auto max-w-4xl pt-28">
          <h2 className="font-display text-[clamp(3rem,7vw,6.8rem)] font-light leading-[0.9] tracking-[-0.02em] text-bone">
            {SITE_CONFIG.runway.title}
          </h2>
        </div>
      </div>

      {/* Pinned, Draggable Horizontal Gallery */}
      <div
        ref={galleryWrapperRef}
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-void py-16"
      >
        <div className="flex items-center justify-between px-5 sm:px-10">
          <span className="mono-label text-stone">ARCHIVE 01 LOOKBOOK</span>
          <span className="mono-label text-gold">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(looks.length).padStart(2, "0")}
          </span>
        </div>

        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          data-cursor="DRAG"
          className="my-auto flex cursor-grab gap-6 overflow-x-auto px-5 py-6 active:cursor-grabbing lg:overflow-visible lg:px-10"
        >
          {looks.map((look, idx) => (
            <article
              key={look.id}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => setViewerIdx(idx)}
              data-cursor="VIEW"
              className="group relative w-[82vw] flex-shrink-0 cursor-pointer transition-transform duration-500 hover:-translate-y-2 sm:w-[54vw] lg:w-[34vw]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-bone/10 bg-charcoal">
                <picture>
                  <source srcSet={look.asset.avifPath} type="image/avif" />
                  <source srcSet={look.asset.webpPath} type="image/webp" />
                  <img
                    src={look.asset.path}
                    alt={look.asset.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </picture>

                {enableShader && hoveredIdx === idx && (
                  <div className="pointer-events-none absolute inset-0 z-10">
                    <RgbSplitCanvas imageUrl={look.asset.path} />
                  </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="pointer-events-none absolute bottom-3 left-3 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="mono-label text-gold">
                    LOOK {look.id} — {look.name}
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-baseline justify-between border-b border-bone/10 pb-3">
                <div>
                  <h3 className="font-display text-2xl font-light text-bone">
                    {look.name}
                  </h3>
                  <p className="text-xs text-stone">{look.silhouette}</p>
                </div>
                <span className="mono-label text-bone/70">{look.price}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="flex items-center justify-between px-5 sm:px-10">
          <span className="mono-label text-stone">CLICK ANY LOOK TO INSPECT</span>
          <span className="mono-label text-stone">8 SILHOUETTES</span>
        </div>
      </div>

      {/* Fullscreen Look Viewer */}
      <AnimatePresence>
        {viewerIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[75] flex flex-col justify-between bg-void/95 p-6 backdrop-blur-md sm:p-10"
          >
            <div className="flex items-center justify-between border-b border-bone/10 pb-4">
              <span className="mono-label text-gold">
                LOOK {looks[viewerIdx].id} / {String(looks.length).padStart(2, "0")} —{" "}
                {looks[viewerIdx].name}
              </span>
              <button
                type="button"
                onClick={() => setViewerIdx(null)}
                aria-label="Close look viewer"
                className="mono-label flex items-center gap-2 text-bone hover:text-gold"
              >
                CLOSE <X className="h-4 w-4" />
              </button>
            </div>

            <div className="my-auto grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <img
                  src={looks[viewerIdx].asset.path}
                  alt={looks[viewerIdx].asset.alt}
                  className="max-h-[68vh] w-full border border-bone/10 object-contain"
                />
              </div>
              <div className="flex flex-col gap-5 lg:col-span-4">
                <h3 className="font-display text-4xl font-light text-bone sm:text-5xl">
                  {looks[viewerIdx].name}
                </h3>
                <p className="text-sm text-bone/80">{looks[viewerIdx].silhouette}</p>
                <div className="zari-rule w-full" />
                <div className="flex flex-col gap-2">
                  <span className="mono-label text-stone">TEXTILE</span>
                  <span className="text-sm text-bone">{looks[viewerIdx].fabric}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="mono-label text-stone">ATELIER PRICE</span>
                  <span className="mono-label text-base text-gold">
                    {looks[viewerIdx].price}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-bone/10 pt-4">
              <button
                type="button"
                onClick={() =>
                  setViewerIdx((i) =>
                    i === null ? 0 : (i - 1 + looks.length) % looks.length
                  )
                }
                className="mono-label flex items-center gap-2 text-bone hover:text-gold"
              >
                <ChevronLeft className="h-4 w-4" /> PREV LOOK
              </button>
              <button
                type="button"
                onClick={() =>
                  setViewerIdx((i) => (i === null ? 0 : (i + 1) % looks.length))
                }
                className="mono-label flex items-center gap-2 text-bone hover:text-gold"
              >
                NEXT LOOK <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
