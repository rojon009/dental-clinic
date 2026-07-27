import Image from "next/image";
import { Check } from "lucide-react";

import {
  FadeUp,
  SideFade,
  Stagger,
  StaggerChild,
} from "@/components/motion/MotionPrimitives";
import { about, petsTreated, stats, whyChooseUs } from "@/lib/content";
import { SectionDivider } from "@/components/layout/SectionDivider";

export function AboutSection() {
  return (
    <section className="band py-24 px-6" id="about">
      <div className="max-w-7xl mx-auto space-y-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeUp className="space-y-6">
            <p className="text-accent text-xs font-black uppercase tracking-[0.4em]">
              {about.eyebrow}
            </p>
            <h2 className="squiggle text-4xl md:text-5xl lg:text-6xl font-serif font-semibold tracking-tight text-ink">
              {about.heading}{" "}
              <span className="text-accent">{about.headingAccent}</span>
            </h2>
            <p className="text-body text-sm md:text-base leading-relaxed">
              {about.body}
            </p>
            <div className="rounded-2xl bg-sage/45 p-5 md:p-6">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted">
                Our mission
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-body">
                {about.mission}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {about.values.map((value) => (
                  <li
                    key={value}
                    className="rounded-full bg-surface px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-primary"
                  >
                    {value}
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>

          <SideFade className="space-y-8" delay={0.06}>
            <Stagger className="grid grid-cols-2 gap-3 md:gap-4">
              {stats.map((stat) => (
                <StaggerChild key={stat.label}>
                  <div className="card h-full rounded-2xl p-5 md:p-6">
                    <p className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-accent">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[10px] md:text-xs font-black uppercase tracking-widest text-muted">
                      {stat.label}
                    </p>
                  </div>
                </StaggerChild>
              ))}
            </Stagger>

            <div className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted">
                Animals we treat
              </h3>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {petsTreated.map((pet) => (
                  <li
                    key={pet.name}
                    className="relative h-28 overflow-hidden rounded-2xl border border-line"
                  >
                    <Image
                      src={pet.imageSrc}
                      alt={pet.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 45vw, 160px"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(20,42,43,0.88)] to-transparent px-3 pb-2 pt-6 text-xs font-black uppercase tracking-widest text-white">
                      {pet.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </SideFade>
        </div>

        <div className="space-y-8">
          <FadeUp>
            <h3 className="text-2xl md:text-3xl font-serif font-semibold tracking-tight text-ink">
              Why pet owners <span className="text-accent">choose us</span>
            </h3>
          </FadeUp>
          <Stagger className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 md:gap-4">
            {whyChooseUs.map((reason) => (
              <StaggerChild key={reason}>
                <div className="flex h-full items-start gap-3 rounded-2xl card p-4 md:p-5">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-sage">
                    <Check
                      className="size-3.5 text-primary"
                      strokeWidth={3}
                      aria-hidden
                    />
                  </span>
                  <p className="text-sm leading-relaxed text-body">
                    {reason}
                  </p>
                </div>
              </StaggerChild>
            ))}
          </Stagger>
        </div>
      </div>
      <SectionDivider variant="seam" />
    </section>
  );
}
