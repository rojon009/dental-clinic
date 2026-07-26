import { MessageCircle, Phone } from "lucide-react";

import { contact } from "@/lib/content";
import { whatsappConversationUrl } from "@/lib/whatsappHref";

const fabClass =
  "flex size-14 items-center justify-center rounded-full ring-2 ring-surface shadow-[0_10px_30px_-8px_rgba(30,65,66,0.5)] transition-all active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function ContactFab() {
  const whatsapp = whatsappConversationUrl();

  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-50 flex flex-col gap-3">
      {whatsapp ? (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Message ${contact.phone} on WhatsApp`}
          className={`${fabClass} bg-accent-soft text-primary hover:bg-amber`}
        >
          <MessageCircle className="size-6" strokeWidth={2} aria-hidden />
        </a>
      ) : null}
      <a
        href={`tel:${contact.phone}`}
        aria-label={`Call ${contact.phone}`}
        className={`${fabClass} bg-primary text-primary-foreground hover:bg-accent`}
      >
        <Phone className="size-6" strokeWidth={2.25} aria-hidden />
      </a>
    </div>
  );
}
