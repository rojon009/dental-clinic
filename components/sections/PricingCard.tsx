import { CheckCircle2, CircleX } from "lucide-react";

import type { PlanFeature, PlanVariant } from "@/lib/content";
import { whatsappConversationUrl } from "@/lib/whatsappHref";

type PricingCardProps = {
  name: string;
  price: string;
  unit: string;
  variant: PlanVariant;
  badge?: string;
  features: PlanFeature[];
  cta: string;
  onCtaClick?: () => void;
};

export function PricingCard({
  name,
  price,
  unit,
  variant,
  badge,
  features,
  cta,
  onCtaClick,
}: PricingCardProps) {
  const isFeatured = variant === "featured";
  const isPro = variant === "pro";
  const waHref = whatsappConversationUrl();

  return (
    <div
      className={
        isFeatured
          ? "card-accent p-8 md:p-10 rounded-2xl flex flex-col h-full relative transform md:-translate-y-4"
          : "card p-8 md:p-10 rounded-2xl flex flex-col h-full transition-all duration-300 hover:border-accent-soft/50 hover:shadow-[0_16px_44px_-12px_rgba(30,65,66,0.16)]"
      }
    >
      {badge ? (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-amber px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.25em] text-primary shadow-[0_6px_18px_-6px_rgba(30,65,66,0.4)]">
          {badge}
        </div>
      ) : null}
      <div className="mb-8">
        <h3
          className={`font-serif text-xl font-semibold tracking-tight mb-2 ${isFeatured ? "text-primary-foreground" : "text-ink"}`}
        >
          {name}
        </h3>
        <div className="flex items-baseline gap-1.5">
          <span
            className={`text-3xl md:text-4xl font-black ${isFeatured ? "text-primary-foreground" : "text-ink"}`}
          >
            ৳{price}
          </span>
          <span
            className={`text-xs uppercase font-bold ${isFeatured ? "text-primary-foreground/70" : "text-muted"}`}
          >
            {unit}
          </span>
        </div>
      </div>
      <ul className="space-y-4 grow mb-10">
        {features.map((feature) => (
          <li
            key={feature.text}
            className={`flex items-center gap-3 text-sm ${rowClass(feature, isFeatured, isPro)}`}
          >
            {feature.included ? (
              <CheckCircle2
                className={`size-[18px] shrink-0 ${checkIconClass(isFeatured, isPro)}`}
                strokeWidth={2}
              />
            ) : (
              <CircleX
                className={`size-[18px] shrink-0 ${isFeatured ? "text-primary-foreground/50" : "text-faint"}`}
                strokeWidth={2}
              />
            )}
            {feature.text}
          </li>
        ))}
      </ul>
      {onCtaClick ? (
        <button
          type="button"
          onClick={onCtaClick}
          className={`inline-flex items-center justify-center text-center ${ctaClass(isFeatured)}`}
        >
          {cta}
        </button>
      ) : (
        <a
          href={waHref ?? "#contact"}
          target={waHref ? "_blank" : undefined}
          rel={waHref ? "noopener noreferrer" : undefined}
          className={`inline-flex items-center justify-center text-center ${ctaClass(isFeatured)}`}
        >
          {cta}
        </a>
      )}
    </div>
  );
}

function rowClass(feature: PlanFeature, isFeatured: boolean, isPro: boolean) {
  if (isFeatured) return "text-primary-foreground/90";
  if (isPro || feature.included) return "text-body";
  return "text-muted";
}

/** On the pine featured card the tick must be light; elsewhere it is pine on white. */
function checkIconClass(isFeatured: boolean, isPro: boolean) {
  void isPro;
  return isFeatured ? "text-amber" : "text-primary";
}

function ctaClass(isFeatured: boolean) {
  if (isFeatured) {
    return "w-full bg-amber hover:bg-amber/85 text-primary py-4 rounded-full font-black uppercase tracking-widest text-xs transition-all active:scale-95";
  }
  return "w-full bg-primary hover:bg-primary/90 text-primary-foreground py-4 rounded-full font-black uppercase tracking-widest text-xs transition-all active:scale-95";
}

