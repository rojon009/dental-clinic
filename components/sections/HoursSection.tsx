import { Clock, Siren } from "lucide-react";

import {
  FadeUp,
  Stagger,
  StaggerChild,
} from "@/components/motion/MotionPrimitives";
import {
  contact,
  scheduleLimited,
  scheduleRegular,
  type ScheduleSlot,
} from "@/lib/content";
import { SectionDivider } from "@/components/layout/SectionDivider";

function SlotCard({ slot }: { slot: ScheduleSlot }) {
  const Icon = slot.type === "featured" ? Siren : Clock;
  const badge = slot.type === "featured" ? "Priority" : "Open";

  return (
    <div
      className={`rounded-xl p-5 md:p-6 ${
        slot.type === "featured" ? "card-accent" : "card"
      }`}
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <p
          className={`text-sm md:text-base font-bold tracking-wide ${
            slot.type === "featured" ? "text-primary-foreground" : "text-ink"
          }`}
        >
          {slot.timeLabel}
        </p>
        <span
          className={`shrink-0 inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded ${
            slot.type === "featured"
              ? "bg-amber text-primary"
              : "bg-sage text-primary"
          }`}
        >
          <Icon className="size-3.5" strokeWidth={2} aria-hidden />
          {badge}
        </span>
      </div>
      <p
        className={`text-xs md:text-sm leading-relaxed ${
          slot.type === "featured" ? "text-primary-foreground/80" : "text-muted"
        }`}
      >
        {slot.detail}
      </p>
    </div>
  );
}

function ScheduleBlock({
  title,
  subtitle,
  slots,
}: {
  title: string;
  subtitle: string;
  slots: ScheduleSlot[];
}) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-xl md:text-2xl font-serif font-semibold tracking-tight text-ink">
          {title}
        </h3>
        <p className="text-sm text-muted max-w-xl leading-relaxed">
          {subtitle}
        </p>
      </div>
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {slots.map((slot) => (
          <StaggerChild key={slot.timeLabel}>
            <SlotCard slot={slot} />
          </StaggerChild>
        ))}
      </Stagger>
    </div>
  );
}

export function HoursSection() {
  return (
    <section className="band-tint py-24 px-6" id="hours">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-14 md:mb-16">
          <FadeUp className="space-y-4">
            <p className="text-accent text-xs font-black uppercase tracking-[0.4em]">
              Open six days a week
            </p>
            <h2 className="squiggle text-4xl md:text-5xl lg:text-6xl font-serif font-semibold tracking-tight text-ink">
              Clinic <span className="text-accent">hours</span>
            </h2>
          </FadeUp>
          <FadeUp
            className="max-w-md text-muted text-sm leading-relaxed"
            delay={0.06}
          >
            Appointments run 20–30 minutes and evening slots fill fastest. Call{" "}
            <a
              className="font-bold text-body underline decoration-accent-soft underline-offset-4 transition-colors hover:text-accent"
              href={`tel:${contact.phone}`}
            >
              {contact.phone}
            </a>{" "}
            or message on WhatsApp to hold your time. Emergency? Call — we
            triage the same day.
          </FadeUp>
        </div>

        <div className="space-y-16 md:space-y-20">
          <FadeUp>
            <ScheduleBlock
              title={scheduleRegular.title}
              subtitle={scheduleRegular.subtitle}
              slots={scheduleRegular.slots}
            />
          </FadeUp>
          <FadeUp delay={0.06}>
            <ScheduleBlock
              title={scheduleLimited.title}
              subtitle={scheduleLimited.subtitle}
              slots={scheduleLimited.slots}
            />
          </FadeUp>
        </div>
      </div>
      <SectionDivider variant="blob" tone="band" />
    </section>
  );
}
