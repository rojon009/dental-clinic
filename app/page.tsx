import dynamic from "next/dynamic";

import { ContactFab } from "@/components/layout/ContactFab";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FacilitiesSection } from "@/components/sections/FacilitiesSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HoursSection } from "@/components/sections/HoursSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { ProfessionalsSection } from "@/components/sections/ProfessionalsSection";

const ReviewsSection = dynamic(
  () => import("@/components/sections/ReviewsSection").then((m) => m.ReviewsSection),
);
const GallerySection = dynamic(
  () => import("@/components/sections/GallerySection").then((m) => m.GallerySection),
);

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        {/* <AboutSection /> */}
        <FacilitiesSection />
        {/* <HoursSection /> */}
        <ProfessionalsSection />
        <PricingSection />
        <ReviewsSection />
        <GallerySection />
        {/* <FaqSection /> */}
        {/* <ContactSection /> */}
      </main>
      <SiteFooter />
      <ContactFab />
    </>
  );
}
