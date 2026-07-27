import { FadeUp } from "@/components/motion/MotionPrimitives";
import { reviews } from "@/lib/content";

import { ReviewsCarousel } from "./ReviewsCarousel";
import { SectionDivider } from "@/components/layout/SectionDivider";

export function ReviewsSection() {
  return (
    <section className="band py-24 relative" id="reviews">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp className="text-center mb-16 space-y-4">
          <p className="text-accent text-xs font-black uppercase tracking-[0.4em]">
            Trusted across Nikunja, Khilkhet & Uttara
          </p>
          <h2 className="squiggle squiggle-center text-4xl md:text-5xl lg:text-6xl font-serif font-semibold tracking-tight text-ink">
            What <span className="text-accent">pet parents say</span>
          </h2>
        </FadeUp>
        <ReviewsCarousel reviews={reviews} />
      </div>
      <SectionDivider variant="mountain" tone="band-tint" />
    </section>
  );
}
