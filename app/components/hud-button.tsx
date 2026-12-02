import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

/*
  HUD button from the mockup: a chamfered frame (top-right and bottom-left
  corners cut), a double line, a bright tab on the top-left and another one
  sticking out of the bottom-right, diagonal hatch marks and tiny readout
  text. Drawn as an SVG that stretches with the button (non-scaling strokes,
  so lines keep their thickness). No images, no JavaScript.
*/

type Geometry = {
  w: number;
  h: number;
  top: number;
  bottom: number;
  chamfer: number;
  tab: number;
};

const GEOMETRY = {
  lg: { w: 306, h: 86, top: 22, bottom: 74, chamfer: 14, tab: 128 },
  sm: { w: 170, h: 60, top: 14, bottom: 48, chamfer: 9, tab: 64 },
} satisfies Record<string, Geometry>;

export type HudSize = keyof typeof GEOMETRY;
export type HudTone = "cyan" | "violet";

const TONES: Record<HudTone, { line: string; text: string }> = {
  cyan: { line: "#27e8f5", text: "#2ff0f8" },
  violet: { line: "#a58cf0", text: "#c4b2ff" },
};

function HudFrame({ size }: { size: HudSize }) {
  const { w, h, top, bottom, chamfer: c, tab } = GEOMETRY[size];
  const x0 = 5;
  const x1 = w - 9;
  const hatch = Array.from({ length: 5 }, (_, i) => {
    const x = x1 - c - 46 + i * 8;
    return `M${x} ${top + 10} L${x + 5} ${top + 5}`;
  }).join(" ");

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      style={{ filter: "drop-shadow(0 0 7px color-mix(in srgb, var(--c) 55%, transparent))" }}
    >
      {/* Body */}
      <path
        d={`M${x0} ${top} L${x1 - c} ${top} L${x1} ${top + c} L${x1} ${bottom} L${x0 + c} ${bottom} L${x0} ${bottom - c} Z`}
        fill="color-mix(in srgb, var(--c) 9%, #090c1f)"
        stroke="var(--c)"
        strokeWidth="1.6"
        vectorEffect="non-scaling-stroke"
      />
      {/* Inner line */}
      <path
        d={`M${x0 + 4} ${top + 4} L${x1 - c - 2} ${top + 4} L${x1 - 4} ${top + c + 2} L${x1 - 4} ${bottom - 4} L${x0 + c + 2} ${bottom - 4} L${x0 + 4} ${bottom - c - 2} Z`}
        fill="none"
        stroke="var(--c)"
        strokeOpacity="0.32"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      {/* Top-left tab */}
      <path
        d={`M${x0 - 1} ${top - 2} L${x0 - 1} ${top - 11} L${x0 + 7} ${top - 18} L${tab} ${top - 18} L${tab + 8} ${top - 10}`}
        fill="none"
        stroke="var(--c)"
        strokeWidth="3.2"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d={`M${tab + 8} ${top - 10} L${x1 - c - 14} ${top - 10}`}
        stroke="var(--c)"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        vectorEffect="non-scaling-stroke"
      />
      {/* Bottom-right tab */}
      <path
        d={`M${x1} ${bottom - 14} L${x1 + 5} ${bottom - 9} L${x1 + 5} ${bottom + 5} L${x1 - 3} ${bottom + 12} L${x1 - w * 0.42} ${bottom + 12}`}
        fill="none"
        stroke="var(--c)"
        strokeWidth="3.4"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      {/* Hatch marks */}
      <path
        d={hatch}
        stroke="var(--c)"
        strokeOpacity="0.75"
        strokeWidth="1.8"
        vectorEffect="non-scaling-stroke"
      />
      {/* Readouts */}
      <g
        fill="var(--c)"
        fillOpacity="0.7"
        fontFamily="ui-monospace, monospace"
        fontSize={size === "lg" ? 5.5 : 4.2}
        letterSpacing="0.4"
      >
        <text x={x0 + 9} y={top + (size === "lg" ? 12 : 6)}>RSN-001 V.2</text>
        <text x={x0 + 9} y={top + (size === "lg" ? 19 : 11)}>08.12</text>
        <text x={x0 + 9} y={bottom - 9}>0X09</text>
        <text x={x1 - 52} y={bottom - 9}>00.1 / 1.0</text>
      </g>
    </svg>
  );
}

export function HudButton({
  href,
  tone = "cyan",
  size = "lg",
  className = "",
  children,
}: {
  href: string;
  tone?: HudTone;
  size?: HudSize;
  className?: string;
  children: ReactNode;
}) {
  const { line, text } = TONES[tone];
  const dims =
    size === "lg"
      ? "aspect-[306/86] w-[clamp(210px,14.9vw,300px)] font-label-caps text-[clamp(12px,0.95vw,17px)] md:w-[clamp(150px,min(14.9vw,32vh),300px)] md:text-[clamp(10px,min(0.95vw,1.9vh),17px)]"
      : "aspect-[170/60] w-[clamp(130px,8.5vw,180px)] font-mono-ui text-[clamp(14px,1.05vw,19px)] md:w-[clamp(110px,min(8.5vw,18vh),180px)]";

  return (
    <Link
      href={href}
      style={{ "--c": line, color: text } as CSSProperties}
      className={`group relative inline-flex items-center justify-center transition-transform duration-300 hover:-translate-y-0.5 ${dims} ${className}`}
    >
      <HudFrame size={size} />
      <span className="relative z-10 flex items-center gap-3 pb-[2px] pt-[6px] font-semibold tracking-[0.08em] transition-[text-shadow] duration-300 group-hover:[text-shadow:0_0_14px_currentColor]">
        {children}
      </span>
    </Link>
  );
}
