import Image from "next/image";

import {
  FadeUp,
  Stagger,
  StaggerChild,
} from "@/components/motion/MotionPrimitives";
import { professionals } from "@/lib/content";
import { SectionDivider } from "@/components/layout/SectionDivider";

export function ProfessionalsSection() {
  return (
    <section
      className="band py-24 px-6"
      id="doctors"
    >
      <div className="max-w-7xl mx-auto">
        <FadeUp className="mb-12 md:mb-14 max-w-2xl">
          <p className="text-accent text-xs font-black uppercase tracking-[0.4em] mb-4">
            BVC-registered veterinarians
          </p>
          <h2 className="squiggle text-4xl md:text-5xl lg:text-6xl font-serif font-semibold tracking-tight text-ink">
            Meet <span className="text-accent">your vets</span>
          </h2>
          <p className="mt-4 text-muted text-sm leading-relaxed">
            Two consultant surgeons with 22 years of combined experience in
            small animal medicine — evidence-based diagnosis, explained in
            language you can act on.
          </p>
        </FadeUp>

        <Stagger className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
          {professionals.map((pro) => (
            <StaggerChild key={pro.name}>
                <article className="group h-full flex flex-row sm:flex-col gap-4 rounded-2xl card p-4 md:p-5 transition-all hover:border-accent-soft/50 hover:shadow-[0_12px_40px_-8px_rgba(30,65,66,0.15)]">
                  <div className="relative h-[100px] w-[100px] shrink-0 overflow-hidden rounded-lg sm:h-44 sm:w-full sm:aspect-[4/3]">
                    <Image
                      src={pro.imageSrc}
                      alt={pro.imageAlt}
                      fill
                      className="origin-top scale-100 object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      sizes="(max-width: 640px) 100px, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-2">
                    <div>
                      <h3 className="text-lg font-serif font-semibold tracking-tight text-ink">
                        {pro.name}
                      </h3>
                      <p className="text-accent text-[10px] font-black uppercase tracking-widest mt-1">
                        {pro.designation}
                      </p>
                    </div>
                    <p className="text-xs text-muted leading-relaxed line-clamp-4 sm:line-clamp-none">
                      {pro.experience}
                    </p>
                    <ul className="flex flex-wrap gap-1.5 pt-1">
                      {pro.expertise.map((item) => (
                        <li
                          key={item}
                          className="rounded-md border border-line bg-sand px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-body"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
            </StaggerChild>
          ))}
        </Stagger>
      </div>
      <SectionDivider variant="arch" tone="band-tint" />
    </section>
  );
}
