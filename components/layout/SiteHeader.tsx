"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";

import { BrandMark } from "@/components/layout/BrandMark";
import { JoinModal } from "@/components/layout/JoinModal";
import { transitionHeader, softEase } from "@/components/motion/variants";
import { CartoonButton } from "@/components/ui/cartoon-button";
import { navLinks } from "@/lib/content";

export function SiteHeader() {
  const reduce = useReducedMotion();
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Lock scroll + allow Escape while the mobile sheet is open.
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prev;
    };
  }, [isMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none pt-3 sm:pt-4 md:pt-5 px-3 sm:px-4 md:px-6">
      <motion.div
        className="pointer-events-auto mx-auto w-full max-w-5xl md:max-w-6xl"
        initial={reduce ? false : { opacity: 0 }}
        animate={reduce ? undefined : { opacity: 1 }}
        transition={transitionHeader}
      >
        <div className="nav-frost flex w-full items-center justify-between gap-2 rounded-full border border-line px-2.5 py-2 shadow-[0_8px_28px_-12px_rgba(30,65,66,0.3)] sm:gap-3 sm:px-4 sm:py-2.5 md:px-5">
          <motion.div
            className="min-w-0 shrink"
            initial={reduce ? false : { opacity: 0 }}
            animate={reduce ? undefined : { opacity: 1 }}
            transition={{ duration: 0.4, ease: softEase, delay: 0.06 }}
          >
            <BrandMark
              href="#top"
              iconClassName="size-5 sm:size-6"
              titleClassName="truncate text-sm text-ink sm:text-base lg:text-lg"
              wrapClassName="gap-2 sm:gap-2.5"
              iconWrapClassName="p-1.5 sm:p-2 rounded-xl bg-sage"
            />
          </motion.div>

          <nav className="hidden min-w-0 flex-1 justify-center md:flex md:px-2">
            <div className="flex items-center gap-3 lg:gap-5 xl:gap-7">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-widest text-body transition-colors hover:text-accent lg:text-xs"
                  href={link.href}
                  initial={reduce ? false : { opacity: 0, y: -6 }}
                  animate={reduce ? undefined : { opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.38,
                    ease: softEase,
                    delay: 0.1 + i * 0.045,
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={reduce ? undefined : { opacity: 1 }}
              transition={{ duration: 0.4, ease: softEase, delay: 0.28 }}
            >
              <CartoonButton
                label="Book visit"
                color="bg-primary"
                size="compact"
                onClick={() => setIsJoinModalOpen(true)}
              />
            </motion.div>
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav"
              className="flex size-10 items-center justify-center rounded-full bg-sage text-primary transition-colors hover:bg-amber focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
            >
              <Menu className="size-5" strokeWidth={2.25} aria-hidden />
            </button>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isMenuOpen ? (
          <motion.div
            id="mobile-nav"
            className="pointer-events-auto fixed inset-0 z-50 md:hidden"
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2, ease: "easeOut" }}
          >
            <div
              className="absolute inset-0 bg-[rgba(20,42,43,0.45)]"
              onClick={() => setIsMenuOpen(false)}
              aria-hidden
            />
            <motion.nav
              className="absolute inset-x-3 top-3 rounded-3xl bg-surface p-5 shadow-[0_24px_60px_-20px_rgba(30,65,66,0.45)]"
              initial={reduce ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduce ? 0 : 0.24, ease: softEase }}
              aria-label="Site"
            >
              <div className="mb-4 flex items-center justify-between">
                <BrandMark
                  iconClassName="size-5"
                  titleClassName="text-base text-ink"
                  wrapClassName="gap-2"
                  iconWrapClassName="p-1.5 rounded-xl bg-sage"
                />
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex size-10 items-center justify-center rounded-full bg-sand text-primary transition-colors hover:bg-amber focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <X className="size-5" strokeWidth={2.25} aria-hidden />
                </button>
              </div>
              <ul className="divide-y divide-line">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex min-h-12 items-center text-sm font-semibold text-ink transition-colors hover:text-accent"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <JoinModal
        open={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
      />
    </header>
  );
}
