"use client";

import React, { useEffect, useRef } from "react";

export function GlobalOverlays() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Scroll progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[1px] bg-bone/10"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left scale-x-0 bg-gold transition-transform duration-75"
        />
      </div>

      {/* Film grain overlay */}
      <div aria-hidden="true" className="film-grain pointer-events-none fixed inset-0 z-40" />

      {/* Subtle vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, transparent 55%, rgba(10, 10, 10, 0.55) 100%)",
        }}
      />
    </>
  );
}
