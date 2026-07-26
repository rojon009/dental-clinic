import {
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Users,
  type LucideIcon,
} from "lucide-react";

import {
  FadeUp,
  SideFade,
  Stagger,
  StaggerChild,
} from "@/components/motion/MotionPrimitives";
import { contact } from "@/lib/content";
import { whatsappConversationUrl } from "@/lib/whatsappHref";

/** Keyless Google Maps embed — no API key, no billing account. */
const mapEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  contact.address,
)}&output=embed`;

function contactLinks(c: typeof contact) {
  const whatsapp = whatsappConversationUrl(c.whatsappPrefillMessage);
  const maps =
    c.googleMapsUrl ??
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.address)}`;

  // Use encodeURIComponent (not URLSearchParams): + for spaces breaks many mail clients.
  const mailPieces: string[] = [];
  if (c.emailSubject?.trim()) {
    mailPieces.push(`subject=${encodeURIComponent(c.emailSubject.trim())}`);
  }
  if (c.emailBody?.trim()) {
    mailPieces.push(`body=${encodeURIComponent(c.emailBody.trim())}`);
  }
  const mailQuery = mailPieces.join("&");
  const email = mailQuery
    ? `mailto:${c.email}?${mailQuery}`
    : `mailto:${c.email}`;

  return {
    whatsapp,
    email,
    maps,
  } as const;
}

export function ContactSection() {
  const { whatsapp, email: emailHref, maps } = contactLinks(contact);

  return (
    <section
      className="band-tint py-24 overflow-hidden"
      id="contact"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-12">
            <FadeUp className="space-y-4">
              <h2 className="squiggle text-4xl md:text-5xl lg:text-6xl font-serif font-semibold tracking-tight text-ink">
                Book an <span className="text-accent">appointment</span>
              </h2>
              <p className="text-body text-sm max-w-sm">
                Call for the fastest response, or message on WhatsApp with your
                pet&apos;s species, age and symptoms. Walk-ins welcome during
                clinic hours.
              </p>
            </FadeUp>
            <Stagger className="space-y-8">
              <StaggerChild>
                <ContactRow
                  Icon={MapPin}
                  label="Location"
                  value={contact.address}
                  href={maps}
                  external
                  linkLabel={`Open ${contact.address} in Google Maps`}
                />
              </StaggerChild>
              <StaggerChild>
                <ContactRow
                  Icon={Phone}
                  label="Call us"
                  value={`${contact.phone} · ${contact.phoneAlt}`}
                  href={`tel:${contact.phone}`}
                  linkLabel={`Call ${contact.phone}`}
                />
              </StaggerChild>
              <StaggerChild>
                <ContactRow
                  Icon={MessageCircle}
                  label="WhatsApp"
                  value={contact.phone}
                  href={whatsapp}
                  external
                  linkLabel={
                    whatsapp
                      ? `Message ${contact.phone} on WhatsApp`
                      : undefined
                  }
                />
              </StaggerChild>
              <StaggerChild>
                <ContactRow
                  Icon={Mail}
                  label="Email"
                  value={contact.email}
                  href={emailHref}
                  linkLabel={`Send email to ${contact.email}`}
                />
              </StaggerChild>
            </Stagger>
            <FadeUp className="flex flex-wrap gap-3" delay={0.08}>
              <a
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-xs font-black uppercase tracking-widest text-primary-foreground transition-all hover:bg-accent"
                href={contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Users className="size-4" strokeWidth={2} aria-hidden />
                Facebook page
              </a>
              <a
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-xs font-black uppercase tracking-widest text-primary-foreground transition-all hover:bg-accent"
                href={maps}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation className="size-4" strokeWidth={2} aria-hidden />
                Get directions
              </a>
            </FadeUp>
          </div>
          <SideFade className="relative w-full" delay={0.06}>
            <div className="relative h-[300px] overflow-hidden rounded-3xl border border-line shadow-[0_20px_48px_-20px_rgba(30,65,66,0.35)] sm:h-[340px] lg:h-[520px]">
              <iframe
                title={`Map to ${contact.address}`}
                src={mapEmbedSrc}
                className="absolute inset-0 size-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </SideFade>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  Icon,
  label,
  value,
  href,
  external,
  linkLabel,
}: {
  Icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  linkLabel?: string;
}) {
  const inner = (
    <>
      <div className="w-12 h-12 rounded-2xl bg-sage flex items-center justify-center transition-colors group-hover:bg-amber shrink-0">
        <Icon className="text-primary size-5" strokeWidth={2} />
      </div>
      <div className="min-w-0">
        <h4 className="text-xs font-black uppercase tracking-[0.2em] text-faint">
          {label}
        </h4>
        <p className="text-sm font-bold text-ink wrap-break-word group-hover:text-accent transition-colors">
          {value}
        </p>
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        aria-label={linkLabel ?? `${label}: ${value}`}
        className="flex items-center gap-6 group rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {inner}
      </a>
    );
  }

  return <div className="flex items-center gap-6 group">{inner}</div>;
}
