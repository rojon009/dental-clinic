// import { PawPrint } from "lucide-react";

import { hero, heroSlides } from "@/lib/content";

import { HeroExperience } from "./HeroExperience";
import { SectionDivider } from "@/components/layout/SectionDivider";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden pt-[6.5rem] pb-24 lg:min-h-screen lg:pt-[7rem] lg:pb-28">
      {/* Paw motifs — decorative only */}
      {/* <PawPrint
        className="pointer-events-none absolute left-[4%] top-[22%] hidden size-10 -rotate-12 text-accent-soft/25 lg:block"
        aria-hidden
      />
      <PawPrint
        className="pointer-events-none absolute left-[9%] top-[32%] hidden size-7 rotate-6 text-amber/50 lg:block"
        aria-hidden
      /> */}
      <HeroExperience slides={[heroSlides[0]]} ownerAvatars={hero.ownerAvatars} />
      <SectionDivider variant="wave" tone="band" />
    </section>
  );
}
