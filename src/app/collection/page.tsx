import Link from "next/link";
import { SITE_CONFIG } from "@/config/site.config";
import { FooterSection } from "@/components/sections/FooterSection";

export const metadata = {
  title: "Collection — VASTRA ÉLAN",
  description: "Archive 01: Fragments of Heritage. Handloom silk and architectural tailoring.",
};

export default function CollectionPage() {
  return (
    <main className="min-h-[100svh] bg-bone pt-28 text-void">
      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-void/10 pb-6">
          <span className="mono-label text-void">02 — ARCHIVE 01 COLLECTION</span>
          <span className="font-devanagari text-sm text-void/70">
            {SITE_CONFIG.collection.devanagariAccent}
          </span>
        </div>

        <h1 className="mt-10 font-display text-[clamp(3.2rem,8vw,7.5rem)] font-light leading-[0.88] tracking-[-0.025em]">
          {SITE_CONFIG.collection.title}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-void/80">
          {SITE_CONFIG.collection.description}
        </p>

        {/* Featured Film Panel */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <video
              autoPlay
              loop
              muted
              playsInline
              poster={SITE_CONFIG.assets.sareeJacket.poster}
              aria-label={SITE_CONFIG.assets.sareeJacket.alt}
              className="aspect-video w-full border border-void/15 object-cover"
            >
              <source src={SITE_CONFIG.assets.sareeJacket.webmPath} type="video/webm" />
              <source src={SITE_CONFIG.assets.sareeJacket.path} type="video/mp4" />
            </video>
          </div>
          <div className="flex flex-col justify-between border border-void/15 bg-void p-8 text-bone lg:col-span-4">
            <div>
              <span className="mono-label text-gold">ATELIER NOTE</span>
              <h2 className="mt-4 font-display text-3xl font-light">
                The Saree-Jacket Architecture
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-bone/75">
                Engineered with unbleached Tussar silk and hand-pleated dhoti geometry, bridging Savile Row structure with Varanasi drape.
              </p>
            </div>
            <Link
              href="/lookbook"
              className="mono-label mt-8 inline-flex items-center justify-between border-t border-bone/15 pt-4 text-gold hover:text-bone"
            >
              <span>VIEW ALL 8 LOOKS</span>
              <span>→</span>
            </Link>
          </div>
        </div>

        {/* Collection Grid */}
        <div className="mt-20 grid grid-cols-1 gap-10 md:grid-cols-2">
          {SITE_CONFIG.runway.looks.slice(0, 4).map((look) => (
            <article key={look.id} className="group border-b border-void/15 pb-6">
              <div className="overflow-hidden border border-void/10 bg-charcoal">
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
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <div>
                  <span className="mono-label text-stone">LOOK {look.id}</span>
                  <h3 className="font-display text-3xl font-light text-void">{look.name}</h3>
                  <p className="text-xs text-void/70">{look.fabric}</p>
                </div>
                <span className="mono-label text-void">{look.price}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
      <FooterSection />
    </main>
  );
}
