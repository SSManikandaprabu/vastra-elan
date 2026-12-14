import { Preloader } from "@/components/ui/Preloader";
import { VelocityMarquee } from "@/components/ui/VelocityMarquee";
import { HeroSection } from "@/components/sections/HeroSection";
import { CollectionSection } from "@/components/sections/CollectionSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { CraftSection } from "@/components/sections/CraftSection";
import { RunwaySection } from "@/components/sections/RunwaySection";
import { FooterSection } from "@/components/sections/FooterSection";

export default function HomePage() {
  return (
    <main className="relative bg-void">
      <Preloader />
      <HeroSection />
      <VelocityMarquee tone="dark" />
      <CollectionSection />
      <PhilosophySection />
      <CraftSection />
      <VelocityMarquee tone="bone" />
      <RunwaySection />
      <FooterSection />
    </main>
  );
}
