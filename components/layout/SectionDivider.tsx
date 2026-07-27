import { cn } from "@/lib/utils";

/**
 * Decorative shape divider that sits at the bottom of a section and is filled
 * with the *next* section's background, so the two bands blend through a shape
 * instead of a hard edge.
 *
 * Positioned absolutely inside the section, so it adds no height and cannot
 * shift layout. Sections carry >=96px bottom padding, clear of the divider's
 * 64px ceiling, so nothing overlaps content.
 */
export type DividerVariant =
  | "wave"
  | "curve"
  | "curveInverse"
  | "tilt"
  | "blob"
  | "arch"
  | "mountain"
  | "zigzag"
  | "waveLayered"
  | "seam";

/** Matches the background of the section *below* the divider. */
export type DividerTone = "band" | "band-tint" | "primary";

const TONE_CLASS: Record<DividerTone, string> = {
  band: "divider-band",
  "band-tint": "divider-band-tint",
  primary: "divider-primary",
};

/**
 * Top edge of each shape, in a shared 1440x100 box. Stored open (no closing
 * box) so the same curve can be both filled and stroked as a hairline.
 */
const EDGES: Record<Exclude<DividerVariant, "seam">, string> = {
  wave: "M0,32 C240,72 480,-8 720,24 C960,56 1200,8 1440,40",
  curve: "M0,72 Q720,-8 1440,72",
  curveInverse: "M0,20 Q720,96 1440,20",
  tilt: "M0,96 L1440,20",
  blob: "M0,52 C180,16 330,84 520,58 C740,28 890,88 1110,54 C1250,32 1350,58 1440,44",
  arch: "M0,84 C360,16 1080,16 1440,84",
  mountain:
    "M0,78 Q170,72 340,30 Q520,66 700,54 Q880,44 1060,18 Q1250,54 1440,42",
  zigzag:
    "M0,64 Q120,28 240,46 Q360,64 480,28 Q600,62 720,42 Q840,24 960,58 Q1080,30 1200,50 Q1320,68 1440,36",
  waveLayered: "M0,44 C260,84 520,4 780,36 C1000,62 1230,20 1440,48",
};

/** Second, dimmer pass behind the main shape for a sense of depth. */
const BACK_EDGES: Partial<Record<DividerVariant, string>> = {
  waveLayered: "M0,62 C240,98 500,22 760,52 C990,78 1220,34 1440,64",
  blob: "M0,66 C200,34 360,92 560,70 C780,44 920,96 1130,68 C1270,50 1360,72 1440,60",
};

/** Same-colour transition: a hairline seam instead of a colour block. */
const SEAM_EDGE = "M0,70 C240,30 480,90 720,60 C960,32 1200,84 1440,52";

/** Close an open edge down to the bottom of the box so it can be filled. */
const fill = (edge: string) => `${edge} L1440,100 L0,100 Z`;

type SectionDividerProps = {
  variant: DividerVariant;
  /** Background of the section below; ignored for the `seam` variant. */
  tone?: DividerTone;
  /** Mirror horizontally so a repeated silhouette still reads as distinct. */
  flip?: boolean;
  className?: string;
};

export function SectionDivider({
  variant,
  tone = "band",
  flip = false,
  className,
}: SectionDividerProps) {
  const isSeam = variant === "seam";
  const edge = isSeam ? SEAM_EDGE : EDGES[variant];
  const backEdge = BACK_EDGES[variant];

  // The two band fills sit close together in value, so the silhouette gets a
  // hairline to define it. Pine already contrasts hard — no outline needed.
  const showEdgeLine = !isSeam && tone !== "primary";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 bottom-0 z-[1] overflow-hidden leading-[0]",
        isSeam ? "divider-seam" : TONE_CLASS[tone],
        flip && "-scale-x-100",
        className,
      )}
    >
      <svg
        className="block h-[clamp(1.75rem,4.5vw,4rem)] w-full"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        focusable="false"
        role="presentation"
      >
        {isSeam ? null : (
          <>
            {backEdge ? (
              <path d={fill(backEdge)} fill="currentColor" opacity={0.4} />
            ) : null}
            <path d={fill(edge)} fill="currentColor" />
          </>
        )}
        {(isSeam || showEdgeLine) && (
          <path
            d={edge}
            fill="none"
            stroke={isSeam ? "currentColor" : "var(--color-line)"}
            strokeWidth={isSeam ? 2 : 1.5}
            strokeLinecap="round"
            opacity={isSeam ? 1 : 0.9}
            // Keeps the hairline even when the viewBox is stretched.
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>
    </div>
  );
}
