import { ChevronDown } from "lucide-react";

import {
  FadeUp,
  Stagger,
  StaggerChild,
} from "@/components/motion/MotionPrimitives";
import { faqs } from "@/lib/content";
import { SectionDivider } from "@/components/layout/SectionDivider";

// ponytail: native <details> — no JS, keyboard-accessible and searchable by default.
export function FaqSection() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <section className="band py-24 px-6" id="faq">
      <div className="max-w-4xl mx-auto">
        <FadeUp className="mb-12 space-y-4 text-center">
          <p className="text-accent text-xs font-black uppercase tracking-[0.4em]">
            Before you visit
          </p>
          <h2 className="squiggle squiggle-center text-4xl md:text-5xl lg:text-6xl font-serif font-semibold tracking-tight text-ink">
            Common <span className="text-accent">questions</span>
          </h2>
        </FadeUp>

        <Stagger className="space-y-3">
          {faqs.map((faq) => (
            <StaggerChild key={faq.question}>
              <details className="group rounded-2xl card px-5 py-4 transition-colors open:border-accent-soft/50 md:px-6 md:py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg text-left text-sm font-bold text-ink outline-none transition-colors hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface md:text-base [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ChevronDown
                    className="size-5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"
                    strokeWidth={2.25}
                    aria-hidden
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-body">
                  {faq.answer}
                </p>
              </details>
            </StaggerChild>
          ))}
        </Stagger>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <SectionDivider variant="curve" tone="band-tint" flip />
    </section>
  );
}
