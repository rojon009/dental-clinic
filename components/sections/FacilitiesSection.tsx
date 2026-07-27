import {
  FadeUp,
  Stagger,
  StaggerChild,
} from "@/components/motion/MotionPrimitives";
import { facilities } from "@/lib/content";

import { FacilityCard } from "./FacilityCard";
import { SectionDivider } from "@/components/layout/SectionDivider";

export function FacilitiesSection() {
  return (
    <section
      className="band py-24 px-6 relative overflow-hidden"
      id="services"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <FadeUp className="space-y-4">
            <p className="text-accent text-xs font-black uppercase tracking-[0.4em]">
              Preventive · Diagnostic · Surgical
            </p>
            <h2 className="squiggle text-4xl md:text-5xl lg:text-6xl font-serif font-semibold tracking-tight text-ink">
              Complete <span className="text-accent">pet care</span>
            </h2>
          </FadeUp>
          <FadeUp
            className="max-w-md text-muted text-sm leading-relaxed"
            delay={0.06}
          >
            Consultation, vaccination, surgery, lab work, emergency treatment
            and grooming — under one roof, with the price explained before we
            start.
          </FadeUp>
        </div>
        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {facilities.map((f) => (
            <StaggerChild key={f.title}>
              <FacilityCard {...f} />
            </StaggerChild>
          ))}
        </Stagger>
      </div>
      <SectionDivider variant="tilt" tone="band-tint" />
    </section>
  );
}
