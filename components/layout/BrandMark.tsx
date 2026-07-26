import { PawPrint } from "lucide-react";

import { site } from "@/lib/content";

type BrandMarkProps = {
  iconClassName?: string;
  titleClassName?: string;
  wrapClassName?: string;
  iconWrapClassName?: string;
  href?: string;
};

export function BrandMark({
  iconClassName = "size-8",
  // Colour comes from the caller so the mark works on cream and on the pine footer.
  titleClassName = "text-xl text-ink",
  wrapClassName = "gap-3",
  iconWrapClassName = "p-2 rounded-2xl bg-sage",
  href,
}: BrandMarkProps) {
  const inner = (
    <>
      <div
        className={`${iconWrapClassName} flex items-center justify-center shrink-0 text-primary`}
      >
        <PawPrint className={iconClassName} strokeWidth={2} aria-hidden />
      </div>
      <span
        className={`${titleClassName} font-serif font-semibold tracking-tight`}
      >
        {site.practiceName}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={`flex items-center ${wrapClassName} rounded-lg outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas`}
        aria-label={`${site.practiceName} — back to top`}
      >
        {inner}
      </a>
    );
  }

  return <div className={`flex items-center ${wrapClassName}`}>{inner}</div>;
}
