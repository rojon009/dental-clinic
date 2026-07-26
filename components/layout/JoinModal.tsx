"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircleCheck, Phone, X } from "lucide-react";

import { contact, site } from "@/lib/content";
import { whatsappConversationUrl } from "@/lib/whatsappHref";
import { CartoonButton } from "@/components/ui/cartoon-button";
import { BrandMark } from "./BrandMark";

type JoinModalProps = {
  open: boolean;
  onClose: () => void;
};

export function JoinModal({ open, onClose }: JoinModalProps) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-100 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="join-modal-title"
          onClick={onClose}
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
        >
          <motion.div
            className="absolute inset-0 bg-[rgba(20,42,43,0.45)] backdrop-blur-sm"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
          />
          <motion.div
            className="relative w-full max-w-md rounded-3xl bg-surface p-6 shadow-[0_24px_64px_-16px_rgba(30,65,66,0.45)]"
            onClick={(e) => e.stopPropagation()}
            initial={
              reduceMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 16, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduceMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 10, scale: 0.99 }
            }
            transition={{
              duration: reduceMotion ? 0 : 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full bg-sand text-primary transition-colors hover:bg-amber"
              aria-label="Close join modal"
            >
              <X className="size-4" />
            </button>

            <div className="flex flex-col items-center text-center">
              <BrandMark
                iconClassName="size-12"
                titleClassName="text-2xl text-ink"
                wrapClassName="gap-2"
                iconWrapClassName="p-2 rounded-2xl bg-sage"
              />
              <h3
                id="join-modal-title"
                className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink"
              >
                Book an appointment
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-body">
                Tell us your pet&apos;s species, age and what&apos;s wrong —{" "}
                {site.practiceName} will confirm the next available slot. For
                emergencies, call instead of messaging.
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex justify-center">
                <CartoonButton
                  color="bg-primary"
                  onClick={() => {
                    window.location.href = `tel:${contact.phone.replace(/\s+/g, "")}`;
                  }}
                >
                  <div className="flex items-center gap-2">
                    <Phone className="size-4" />
                    Call now
                  </div>
                </CartoonButton>
              </div>
              <div className="flex items-center gap-3 py-1 text-muted">
                <div className="h-px flex-1 bg-line" />
                <span className="text-xs font-bold tracking-[0.3em] text-faint">OR</span>
                <div className="h-px flex-1 bg-line" />
              </div>
              <div className="flex justify-center">
                <CartoonButton
                  color="bg-primary"
                  onClick={() => {
                    const url = whatsappConversationUrl();
                    if (url) {
                      window.open(url, "_blank", "noopener,noreferrer");
                    }
                  }}
                >
                  <div className="flex items-center gap-2">
                    <MessageCircleCheck className="size-4" />
                    WhatsApp us
                  </div>
                </CartoonButton>
              </div>
            </div>
            <p className="mt-4 text-center text-xs leading-relaxed text-muted">
              Phone: {contact.phone} · {contact.phoneAlt}
              <br />
              Email: {contact.email}
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
