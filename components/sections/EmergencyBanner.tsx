import { Siren } from "lucide-react";

import { contact } from "@/lib/content";

export function EmergencyBanner() {
  return (
    <div className="card-accent p-4 md:p-5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="shrink-0 rounded-2xl bg-accent-soft p-2.5 animate-pulse motion-reduce:animate-none">
          <Siren
            className="text-primary size-6"
            strokeWidth={2.5}
            aria-hidden
          />
        </div>
        <div>
          <h3 className="font-serif text-lg font-semibold tracking-tight text-primary-foreground">
            Emergency? Call, don&apos;t wait.
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-primary-foreground/80">
            Trauma, poisoning or breathing distress — we triage immediately.
            Oxygen support and nebulization on site. Tuesday is emergency-only,
            so call first and we will open for you.
          </p>
        </div>
      </div>
      <div className="flex w-full flex-col items-center gap-2 md:w-auto md:shrink-0">
        <a
          href={`tel:${contact.phone}`}
          className="w-full md:w-auto text-center bg-amber hover:bg-amber/85 text-primary text-xs font-black uppercase tracking-widest px-5 py-3 rounded-full transition-colors"
        >
          Call {contact.phone}
        </a>
        <a
          href={`tel:${contact.phoneAlt}`}
          className="text-[10px] font-bold uppercase tracking-widest text-primary-foreground/80 transition-colors hover:text-primary-foreground"
        >
          Alt: {contact.phoneAlt}
        </a>
      </div>
    </div>
  );
}
