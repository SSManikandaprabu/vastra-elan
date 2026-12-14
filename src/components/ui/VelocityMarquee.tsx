"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  "VASTRA ÉLAN",
  "वस्त्र",
  "DRAPED IN DEFIANCE",
  "100% HANDLOOM",
  "विद्रोह",
  "JAIPUR · VARANASI · PARIS",
  "REAL SILVER-GILT ZARI",
  "ARCHIVE 01",
];

export function VelocityMarquee({ tone = "dark" }: { tone?: "dark" | "bone" }) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !trackRef.current) return;

    let xPercent = 0;
    let direction = -1;
    let velocityBoost = 0;

    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const vel = self.getVelocity();
        if (Math.abs(vel) > 20) {
          direction = vel > 0 ? -1 : 1;
          velocityBoost = Math.min(3.5, Math.abs(vel) / 600);
        }
      },
    });

    const tick = () => {
      velocityBoost *= 0.92;
      xPercent += direction * (0.045 + velocityBoost * 0.08);
      if (xPercent <= -50) xPercent = 0;
      if (xPercent > 0) xPercent = -50;
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${xPercent}%, 0, 0)`;
      }
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      trigger.kill();
    };
  }, []);

  const isBone = tone === "bone";

  return (
    <div
      className={`relative overflow-hidden border-y py-4 ${
        isBone
          ? "border-void/15 bg-bone text-void"
          : "border-bone/10 bg-void text-bone"
      }`}
    >
      <div ref={trackRef} className="flex w-max whitespace-nowrap will-change-transform">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-10 pr-10">
            {ITEMS.map((item, idx) => (
              <span key={`${dup}-${idx}`} className="flex items-center gap-10">
                <span
                  className={
                    /[^\u0000-\u007F]/.test(item) && !item.includes("É")
                      ? "font-devanagari text-sm text-gold"
                      : "mono-label tracking-[0.28em]"
                  }
                >
                  {item}
                </span>
                <span className="h-1 w-1 rounded-full bg-gold/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
