import Image from "next/image";
import {
  Bath,
  Microscope,
  Scissors,
  Siren,
  Stethoscope,
  Syringe,
  type LucideIcon,
} from "lucide-react";

import type { FacilityIconKey } from "@/lib/content";

const facilityIcons: Record<FacilityIconKey, LucideIcon> = {
  stethoscope: Stethoscope,
  syringe: Syringe,
  scissors: Scissors,
  microscope: Microscope,
  siren: Siren,
  bath: Bath,
};

/** Pastel chip behind each icon, mirroring the "How we help" row in the brief's reference. */
const iconChip: Record<FacilityIconKey, string> = {
  stethoscope: "bg-sage",
  syringe: "bg-blush",
  scissors: "bg-amber",
  microscope: "bg-sage",
  siren: "bg-blush",
  bath: "bg-amber",
};

export type FacilityCardProps = {
  title: string;
  icon: FacilityIconKey;
  imageSrc: string;
  description: string;
};

export function FacilityCard({
  title,
  icon,
  imageSrc,
  description,
}: FacilityCardProps) {
  const Icon = facilityIcons[icon];

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl card transition-all duration-300 hover:-translate-y-1 hover:border-accent-soft/50 hover:shadow-[0_16px_44px_-12px_rgba(30,65,66,0.18)] motion-reduce:hover:translate-y-0">
      <div className="relative h-40 shrink-0 overflow-hidden md:h-44">
        <Image
          alt=""
          src={imageSrc}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
        <span
          className={`flex size-12 shrink-0 items-center justify-center rounded-2xl ${iconChip[icon]}`}
        >
          <Icon className="size-6 text-primary" strokeWidth={1.9} aria-hidden />
        </span>
        <h3 className="font-serif text-xl font-semibold tracking-tight text-ink">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-muted">{description}</p>
      </div>
    </div>
  );
}
