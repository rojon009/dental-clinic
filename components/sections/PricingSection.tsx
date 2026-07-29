"use client";

import { useState } from "react";

import { JoinModal } from "@/components/layout/JoinModal";
import {
  FadeUp,
  Stagger,
  StaggerChild,
} from "@/components/motion/MotionPrimitives";
import { pricingPlans } from "@/lib/content";

import { EmergencyBanner } from "./EmergencyBanner";
import { PricingCard } from "./PricingCard";
import { SectionDivider } from "@/components/layout/SectionDivider";

export function PricingSection() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  return (
    <section
      className="band-tint py-24 px-6"
      id="pricing"
    >
      <div className="max-w-7xl mx-auto">
        {/* <FadeUp className="mb-20">
          <EmergencyBanner />
        </FadeUp> */}
        <FadeUp className="text-center mb-16 space-y-4" delay={0.05}>
          <p className="text-accent text-xs font-black uppercase tracking-[0.4em]">
            No surprises at the counter
          </p>
          <h2 className="squiggle squiggle-center text-4xl md:text-5xl lg:text-6xl font-serif font-semibold tracking-tight text-ink">
            Transparent <span className="text-accent">pricing</span>
          </h2>
          <p className="text-muted text-sm max-w-xl mx-auto leading-relaxed">
            Indicative ranges in Bangladeshi Taka. The final quote depends on
            your pet&apos;s size, species and condition — and you always hear it
            before we begin.
          </p>
        </FadeUp>
        <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan) => (
            <StaggerChild key={plan.name}>
              <PricingCard
                {...plan}
                onCtaClick={() => {
                  setIsJoinModalOpen(true);
                }}
              />
            </StaggerChild>
          ))}
        </Stagger>
        <FadeUp className="mt-10 text-center" delay={0.1}>
          <p className="text-xs leading-relaxed text-muted">
            Orthopaedic, tumour, hernia and other specialised surgery is quoted
            after examination (৳2,000–20,000 depending on the procedure). Pet
            pharmacy items are charged at actual cost.
          </p>
        </FadeUp>
      </div>
      <JoinModal
        open={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
      />
      <SectionDivider variant="curveInverse" tone="band" />
    </section>
  );
}
