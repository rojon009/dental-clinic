import { FadeUp } from "@/components/motion/MotionPrimitives";
import { BrandMark } from "@/components/layout/BrandMark";
import { contact, navLinks, site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-primary py-16 px-6 text-primary-foreground">
      <FadeUp className="max-w-7xl mx-auto flex flex-col items-center gap-8 text-center">
        <BrandMark
          iconClassName="size-12"
          titleClassName="text-lg text-primary-foreground"
          wrapClassName="gap-3"
          iconWrapClassName="p-2 rounded-2xl bg-sage"
        />
        <p className="max-w-md text-sm leading-relaxed text-primary-foreground/70">
          {contact.address}
          <br />
          <a
            className="font-bold text-primary-foreground transition-colors hover:text-amber"
            href={`tel:${contact.phone}`}
          >
            {contact.phone}
          </a>{" "}
          ·{" "}
          <a
            className="font-bold text-primary-foreground transition-colors hover:text-amber"
            href={`tel:${contact.phoneAlt}`}
          >
            {contact.phoneAlt}
          </a>
        </p>
        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              className="text-xs font-bold uppercase tracking-widest text-primary-foreground/60 hover:text-amber transition-colors"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <p className="text-[10px] uppercase tracking-[0.4em] font-black text-primary-foreground/40">
          © {new Date().getFullYear()} {site.practiceName} · {site.tagline}
        </p>
      </FadeUp>
    </footer>
  );
}
