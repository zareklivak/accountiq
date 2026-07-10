import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function ArrowIcon(p: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" {...p}>
      <path d="M3 8h9M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square"/>
    </svg>
  );
}
export function DocIcon(p: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" {...p}>
      <path d="M4 2h5l3 3v9H4z" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M9 2v3h3M6 8h4M6 10.5h4" stroke="currentColor" strokeWidth="1.3"/>
    </svg>
  );
}
export function PlayIcon(p: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" {...p}>
      <rect x="2" y="2.5" width="12" height="11" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M7 6l3 2-3 2z" fill="currentColor"/>
    </svg>
  );
}
export function ShieldIcon(p: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" {...p}>
      <path d="M8 2l5 2v4c0 3-2.2 5-5 6-2.8-1-5-3-5-6V4z" stroke="currentColor" strokeWidth="1.3"/>
    </svg>
  );
}
export function LockIcon(p: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" {...p}>
      <rect x="3.5" y="7" width="9" height="6.5" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M5.5 7V5a2.5 2.5 0 015 0v2" stroke="currentColor" strokeWidth="1.3"/>
    </svg>
  );
}
export function CheckIcon(p: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" {...p}>
      <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square"/>
    </svg>
  );
}
export function SparkIcon(p: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" {...p}>
      <path d="M8 1.5v4M8 10.5v4M1.5 8h4M10.5 8h4" stroke="currentColor" strokeWidth="1.3"/>
    </svg>
  );
}
export function DotIcon(p: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" {...p}>
      <circle cx="8" cy="8" r="3.5" fill="currentColor"/>
    </svg>
  );
}

/* Faceted-gem brand mark (line-art). */
export function GemMark({ size = 24, color = "var(--brand)" }: { size?: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden
    >
      {/* outer gem */}
      <path d="M6.5 12.7 L11 8 L21 8 L25.5 12.7 L16 25 Z" />
      {/* split top facets: a triangle and a rhombus, converging to the point */}
      <path d="M11 8 L14.3 12.7 L6.5 12.7" />
      <path d="M14.3 12.7 L21 8" />
      <path d="M14.3 12.7 L25.5 12.7" />
      <path d="M14.3 12.7 L16 25" />
    </svg>
  );
}

/* AccountIQ lockup: gem + AccountIQ wordmark. */
export function AccountIQMark({
  size = 24,
  color = "var(--brand)",
  accent = "var(--brand)",
}: { size?: number; color?: string; accent?: string }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 11 }}>
      <GemMark size={size} color={color} />
      <span
        style={{
          fontFamily: "var(--font-body), sans-serif",
          fontWeight: 700,
          fontSize: size * 0.74,
          letterSpacing: "-0.015em",
          color: "inherit",
        }}
      >
        Account<span style={{ color: accent }}>IQ</span>
      </span>
    </span>
  );
}

/* Harborview & Crane prospect wordmark */
export function HarborviewMark({ color = "var(--sr-ink)" }: { color?: string }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 9, color }}>
      <span className="mono" style={{ fontWeight: 600, letterSpacing: "0.04em", fontSize: 18 }}>
        Harborview &amp; Crane
      </span>
    </span>
  );
}
