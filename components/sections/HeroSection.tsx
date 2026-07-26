import { PawPrint } from "lucide-react";

import { hero, heroSlides } from "@/lib/content";

import { HeroExperience } from "./HeroExperience";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden pt-[6.5rem] pb-12 lg:min-h-screen lg:pt-[7rem]">
      {/* Paw motifs — decorative only */}
      <PawPrint
        className="pointer-events-none absolute left-[4%] top-[22%] hidden size-10 -rotate-12 text-accent-soft/25 lg:block"
        aria-hidden
      />
      <PawPrint
        className="pointer-events-none absolute left-[9%] top-[32%] hidden size-7 rotate-6 text-amber/50 lg:block"
        aria-hidden
      />
      <HeroExperience slides={heroSlides} ownerAvatars={hero.ownerAvatars} />
    </section>
  );
}
