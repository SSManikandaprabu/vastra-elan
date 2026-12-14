"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/config/site.config";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [curtainActive, setCurtainActive] = useState(false);
  const lastScrollY = useRef(0);
  const pathname = usePathname();
  const router = useRouter();
  const { stopScroll, startScroll } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 120 && y > lastScrollY.current && !menuOpen) {
        setHidden(true);
      } else if (y < lastScrollY.current) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen || bagOpen) {
      stopScroll();
    } else {
      startScroll();
    }
  }, [menuOpen, bagOpen, stopScroll, startScroll]);

  const navigateWithCurtain = (href: string) => {
    setMenuOpen(false);
    if (href === pathname) return;
    setCurtainActive(true);
    setTimeout(() => {
      router.push(href);
      setTimeout(() => setCurtainActive(false), 450);
    }, 450);
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-bone/10 bg-void/65 px-5 py-4 backdrop-blur-md transition-transform duration-500 sm:px-10 ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <Link
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigateWithCurtain("/");
          }}
          className="flex items-baseline gap-3"
        >
          <span className="font-display text-lg font-light tracking-[0.2em] text-bone sm:text-xl">
            {SITE_CONFIG.brand.name}
          </span>
          <span className="font-devanagari text-xs text-gold">
            {SITE_CONFIG.brand.devanagari}
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-6 sm:gap-10">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            className="mono-label flex items-center gap-2 text-bone transition-colors hover:text-gold"
          >
            <span>{menuOpen ? "CLOSE" : "INDEX"}</span>
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
          </button>

          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className="mono-label text-bone/80 transition-colors hover:text-gold"
          >
            BAG (0)
          </button>
        </nav>
      </header>

      {/* Fullscreen Editorial Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(100% 0% 0% 0%)" }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-void px-6 pb-10 pt-28 sm:px-14"
          >
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="hidden md:col-span-4 md:flex md:flex-col md:justify-between">
                <div>
                  <p className="mono-label text-stone">ARCHIVE NAVIGATION</p>
                  <p className="mt-4 max-w-xs text-sm leading-relaxed text-bone/70">
                    {SITE_CONFIG.hero.subcopy}
                  </p>
                </div>
                <p className="font-devanagari text-2xl text-gold/70">
                  {SITE_CONFIG.hero.devanagariAccent}
                </p>
              </div>

              <div className="flex flex-col divide-y divide-bone/10 md:col-span-8">
                {SITE_CONFIG.nav.links.map((item, idx) => (
                  <motion.button
                    key={item.href}
                    type="button"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + idx * 0.08, duration: 0.5 }}
                    onClick={() => navigateWithCurtain(item.href)}
                    className="group flex items-baseline justify-between py-6 text-left"
                  >
                    <div className="flex items-baseline gap-6">
                      <span className="mono-label text-gold">{item.index}</span>
                      <span className="font-display text-5xl font-light tracking-tight text-bone transition-colors duration-300 group-hover:text-gold sm:text-7xl">
                        {item.label}
                      </span>
                    </div>
                    <span className="mono-label text-stone transition-transform duration-300 group-hover:translate-x-2 group-hover:text-gold">
                      ENTER →
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-bone/10 pt-6">
              <span className="mono-label text-stone">{SITE_CONFIG.brand.location}</span>
              <span className="mono-label text-stone">{SITE_CONFIG.brand.email}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Atelier Bag Drawer */}
      <AnimatePresence>
        {bagOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-void/70 backdrop-blur-sm"
            onClick={() => setBagOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col justify-between border-l border-bone/10 bg-charcoal p-8"
            >
              <div className="flex items-center justify-between border-b border-bone/10 pb-5">
                <span className="mono-label text-bone">ATELIER BAG (0)</span>
                <button
                  type="button"
                  onClick={() => setBagOpen(false)}
                  className="mono-label text-stone hover:text-gold"
                >
                  CLOSE ✕
                </button>
              </div>
              <div className="my-auto text-center">
                <p className="font-display text-3xl font-light text-bone">
                  Your private selection is empty.
                </p>
                <p className="mt-3 text-xs leading-relaxed text-stone">
                  All Archive 01 silhouettes are woven to order. Explore the collection or book a private fitting.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setBagOpen(false);
                  navigateWithCurtain("/collection");
                }}
                className="mono-label w-full border border-gold/50 py-4 text-gold transition-colors hover:bg-gold hover:text-void"
              >
                EXPLORE COLLECTION
              </button>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Black Curtain Page Transition */}
      <AnimatePresence>
        {curtainActive && (
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-void"
          >
            <span className="font-display text-2xl font-light tracking-[0.28em] text-gold">
              {SITE_CONFIG.brand.name}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
