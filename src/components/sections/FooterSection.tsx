"use client";

import React, { useRef, useState } from "react";
import { SITE_CONFIG } from "@/config/site.config";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

export function FooterSection() {
  const { scrollToTop } = useSmoothScroll();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const handleWordmarkMove = (e: React.MouseEvent<HTMLDivElement>) => {
    letterRefs.current.forEach((el) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const dist = Math.hypot(dx, dy);
      const maxDist = 220;
      if (dist < maxDist) {
        const factor = 1 - dist / maxDist;
        el.style.transform = `translateY(${-factor * 14}px) scale(${1 + factor * 0.08})`;
        el.style.color = factor > 0.45 ? "#B89B5E" : "#EAE5DC";
      } else {
        el.style.transform = "translateY(0px) scale(1)";
        el.style.color = "#EAE5DC";
      }
    });
  };

  const handleWordmarkLeave = () => {
    letterRefs.current.forEach((el) => {
      if (!el) return;
      el.style.transform = "translateY(0px) scale(1)";
      el.style.color = "#EAE5DC";
    });
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  const chars = SITE_CONFIG.brand.name.split("");

  return (
    <footer className="relative border-t border-bone/10 bg-void px-5 pb-20 pt-24 text-bone sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-12">
          <span className="mono-label text-gold">{SITE_CONFIG.footer.marker}</span>
          <span className="mono-label text-stone">{SITE_CONFIG.brand.location}</span>
        </div>

        <div className="grid grid-cols-1 gap-12 border-b border-bone/10 pb-16 md:grid-cols-12">
          {/* Underline-only Newsletter */}
          <div className="md:col-span-6">
            <label htmlFor="newsletter-email" className="mono-label block text-stone">
              {SITE_CONFIG.footer.newsletterLabel}
            </label>
            {submitted ? (
              <p className="mt-5 font-display text-2xl font-light text-gold">
                You are on the private dispatch list.
              </p>
            ) : (
              <form
                onSubmit={handleNewsletter}
                className="mt-4 flex items-center border-b border-bone/25 pb-3 focus-within:border-gold"
              >
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={SITE_CONFIG.footer.newsletterPlaceholder}
                  className="mono-label w-full bg-transparent text-bone placeholder:text-stone/60 focus:outline-none"
                />
                <button
                  type="submit"
                  className="mono-label ml-4 shrink-0 text-gold hover:text-bone"
                >
                  SUBSCRIBE →
                </button>
              </form>
            )}
          </div>

          {/* Socials & Back to top */}
          <div className="flex flex-wrap items-end justify-between gap-8 md:col-span-6 md:justify-end">
            <div className="flex gap-8">
              {SITE_CONFIG.footer.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                  className="mono-label text-bone/80 transition-colors hover:text-gold"
                >
                  {s.label}
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="mono-label border border-bone/20 px-4 py-2.5 text-bone transition-colors hover:border-gold hover:text-gold"
            >
              BACK TO THE TOP ↑
            </button>
          </div>
        </div>

        {/* Giant Cursor-Reactive Wordmark */}
        <div
          onMouseMove={handleWordmarkMove}
          onMouseLeave={handleWordmarkLeave}
          className="my-12 select-none overflow-hidden text-center"
        >
          <div className="font-display text-[clamp(3.2rem,12.5vw,13rem)] font-light leading-[0.88] tracking-[0.06em] text-bone">
            {chars.map((ch, idx) => (
              <span
                key={idx}
                ref={(el) => {
                  letterRefs.current[idx] = el;
                }}
                className="inline-block transition-all duration-200 ease-out"
              >
                {ch === " " ? "\u00A0" : ch}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
          <span className="mono-label text-stone">{SITE_CONFIG.footer.copyright}</span>
          <span className="font-devanagari text-xs text-gold/70">
            {SITE_CONFIG.brand.devanagari} · {SITE_CONFIG.brand.tagline}
          </span>
        </div>
      </div>
    </footer>
  );
}
