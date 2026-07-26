"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  PawPrint,
  Scissors,
  Siren,
  Stethoscope,
  Syringe,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentType,
} from "react";

import { softEase } from "@/components/motion/variants";
import { hero, type HeroBadgeIcon, type HeroSlide } from "@/lib/content";

const AUTOPLAY_MS = 6500;

const BADGE_ICONS: Record<
  HeroBadgeIcon,
  ComponentType<{
    className?: string;
    strokeWidth?: number;
    "aria-hidden"?: boolean;
  }>
> = {
  stethoscope: Stethoscope,
  syringe: Syringe,
  siren: Siren,
  scissors: Scissors,
  pawPrint: PawPrint,
};

/** Mobile: chevron only (no pill). md+: rounded bordered control. */
const heroCarouselArrowClass =
  "pointer-events-auto touch-manipulation absolute top-1/2 z-30 flex size-11 -translate-y-1/2 items-center justify-center " +
  "rounded-full bg-surface text-primary shadow-[0_6px_20px_-6px_rgba(30,65,66,0.35)] ring-1 ring-line " +
  "transition-all duration-200 hover:bg-amber " +
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.96]";

function HeroCarouselNavButton({
  direction,
  onClick,
}: {
  direction: "prev" | "next";
  onClick: () => void;
}) {
  const Icon = direction === "prev" ? ChevronLeft : ChevronRight;
  const edge =
    direction === "prev"
      ? "left-2 md:-left-4"
      : "right-2 md:-right-4";

  return (
    <button
      type="button"
      aria-label={direction === "prev" ? "Previous slide" : "Next slide"}
      className={`${heroCarouselArrowClass} ${edge}`}
      onClick={onClick}
    >
      <Icon
        className="size-5 shrink-0"
        strokeWidth={2.35}
        aria-hidden
      />
    </button>
  );
}

type HeroExperienceProps = {
  slides: HeroSlide[];
  ownerAvatars: string[];
};

export function HeroExperience({ slides, ownerAvatars }: HeroExperienceProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const resumeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduce = useReducedMotion();

  const count = slides.length;
  const safeIndex = count ? index % count : 0;
  const slide = slides[safeIndex];

  const go = useCallback(
    (dir: -1 | 1) => {
      if (!count) return;
      setIndex((i) => (i + dir + count) % count);
    },
    [count],
  );

  const goTo = useCallback(
    (i: number) => {
      if (!count) return;
      setIndex(((i % count) + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (count <= 1 || paused) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [count, paused]);

  useEffect(() => {
    return () => {
      if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    };
  }, []);

  const handleManual = useCallback((action: () => void) => {
    action();
    setPaused(true);
    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    resumeTimeoutRef.current = setTimeout(() => setPaused(false), AUTOPLAY_MS * 2);
  }, []);

  const contentTransition = reduce
    ? { duration: 0 }
    : { duration: 0.48, ease: softEase };
  const exitTransition = reduce
    ? { duration: 0 }
    : { duration: 0.3, ease: softEase };

  if (!count || !slide) return null;

  const BadgeIcon = BADGE_ICONS[slide.badgeIcon];

  return (
    <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 py-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-16">
      <div aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="wait">
          <motion.div
            key={safeIndex}
            className="space-y-7"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={
              reduce
                ? { opacity: 1, y: 0 }
                : { opacity: 1, y: 0, transition: contentTransition }
            }
            exit={
              reduce
                ? { opacity: 0 }
                : { opacity: 0, y: -14, transition: exitTransition }
            }
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-sage px-3.5 py-1.5">
              <BadgeIcon
                className="size-3.5 shrink-0 text-primary"
                strokeWidth={2.5}
                aria-hidden
              />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                {slide.badge}
              </span>
            </div>

            <h1 className="font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              {slide.line1}{" "}
              <span className="text-accent">{slide.highlight}</span>
              {slide.line2Suffix}
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-body md:text-lg">
              {slide.description}
            </p>

            <div className="flex flex-col items-start gap-5 pt-1 sm:flex-row sm:items-center sm:gap-6">
              <a
                href={slide.ctaHref}
                className="inline-flex w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-8 py-4 text-sm font-black uppercase tracking-widest text-primary-foreground shadow-[0_10px_28px_-10px_rgba(30,65,66,0.6)] transition-all hover:bg-accent active:scale-95 sm:w-auto"
              >
                {slide.ctaLabel}
                <ArrowRight className="size-4" strokeWidth={2.5} aria-hidden />
              </a>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {ownerAvatars.map((src, i) => (
                    <Image
                      key={src}
                      alt=""
                      className="size-10 rounded-full border-2 border-surface object-cover"
                      src={src}
                      width={40}
                      height={40}
                      loading={i === 0 ? "eager" : "lazy"}
                    />
                  ))}
                </div>
                <p className="min-w-0 flex-1 text-xs font-bold leading-snug text-muted sm:max-w-[15rem]">
                  {hero.socialProof}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div
        className="relative"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Soft blob echo behind the photo, as in the reference */}
        <div
          className="absolute -inset-4 z-0 -rotate-3 rounded-2xl bg-sage md:-inset-5"
          aria-hidden
        />
        <div className="relative z-10 aspect-[4/3] w-full overflow-hidden rounded-2xl">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={slide.src}
              className="absolute inset-0"
              initial={reduce ? { opacity: 1 } : { opacity: 0.35 }}
              animate={{ opacity: 1 }}
              exit={reduce ? { opacity: 1 } : { opacity: 0.35 }}
              transition={{ duration: reduce ? 0 : 0.45, ease: softEase }}
            >
              <Image
                alt={slide.alt}
                className="absolute inset-0 size-full object-cover object-center"
                src={slide.src}
                fill
                priority={safeIndex === 0}
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {count > 1 ? (
          <>
            <HeroCarouselNavButton
              direction="prev"
              onClick={() => handleManual(() => go(-1))}
            />
            <HeroCarouselNavButton
              direction="next"
              onClick={() => handleManual(() => go(1))}
            />
            <div className="mt-6 flex justify-center gap-2">
              {slides.map((sl, i) => (
                <button
                  key={`${sl.src}-${i}`}
                  type="button"
                  aria-label={`Show slide ${i + 1} of ${count}`}
                  aria-current={i === safeIndex}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === safeIndex
                      ? "w-8 bg-accent"
                      : "w-2 bg-line hover:bg-faint"
                  }`}
                  onClick={() => handleManual(() => goTo(i))}
                />
              ))}
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
