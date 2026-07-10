"use client";

import { useState, useRef } from "react";
import type { EngagementEvent, Contact, ContentAsset } from "@/lib/types";
import { ASSET_LABELS } from "@/lib/content-labels";
import { formatDwell } from "@/lib/format";

// Hardcoded hex - CSS vars are unreliable as SVG attribute values
const COLORS: Record<string, string> = {
  dana:   "#43BE80",
  marcus: "#DBA13A",
  priya:  "#E5401C",
};

const CONTACT_ORDER = ["dana", "marcus", "priya"] as const;

const W = 760, H = 190;
const PL = 36, PR = 16, PT = 16, PB = 28;
const GRID_Y = [0, 25, 50, 75, 100];
const DAY_MS = 86400000;

function intensityScore(e: EngagementEvent): number {
  if (e.progressPct != null) return e.progressPct;
  if (e.dwellMs != null) return Math.min(96, Math.round((e.dwellMs / 540000) * 100));
  return 50;
}

function engagementDetail(e: EngagementEvent): string {
  if (e.type === "watch" && e.progressPct != null) return `Watched to ${e.progressPct}%`;
  if (e.dwellMs != null) return `${formatDwell(e.dwellMs)} dwell`;
  const v: Record<string, string> = { click: "Opened", view: "Viewed", download: "Downloaded", watch: "Watched" };
  return v[e.type] ?? "Engaged";
}

function fmtEventTime(iso: string): string {
  const d = new Date(iso);
  return (
    d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) +
    " at " +
    d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
  );
}

type TooltipState = { event: EngagementEvent; x: number; y: number };

export default function EngagementChart({
  events,
  contacts,
}: {
  events: EngagementEvent[];
  contacts: Contact[];
  assets: ContentAsset[];
}) {
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const hasLiveEvent = events.some((e) => !e.seeded);
  const contactMap = new Map(contacts.map((c) => [c.id, c]));

  // Chart geometry: 7-day window ending today
  const todayStart = (() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  })();
  const xMin = todayStart - 6 * DAY_MS;
  const xMax = todayStart + DAY_MS;
  const plotW = W - PL - PR;
  const plotH = H - PT - PB;

  function toX(ts: number) { return PL + ((ts - xMin) / (xMax - xMin)) * plotW; }
  function toY(val: number) { return PT + (1 - val / 100) * plotH; }

  // X-axis ticks: one per day, 7 total
  const dayTicks = Array.from({ length: 7 }, (_, i) => {
    const ts = xMin + i * DAY_MS;
    const label = i === 6
      ? "Today"
      : new Date(ts + DAY_MS / 2).toLocaleDateString("en-US", { month: "short", day: "numeric" });
    return { x: toX(ts), label };
  });

  // Points to render (filtered by hidden set)
  const visiblePoints = events
    .filter((e) => !hidden.has(e.contactId))
    .map((e) => ({
      event: e,
      cx: toX(new Date(e.timestamp).getTime()),
      cy: toY(intensityScore(e)),
    }));

  // Per-stakeholder polylines (only drawn if 2+ points exist for that contact)
  const polylines = CONTACT_ORDER
    .filter((cid) => !hidden.has(cid))
    .map((cid) => ({
      cid,
      pts: visiblePoints
        .filter((p) => p.event.contactId === cid)
        .sort((a, b) => a.cx - b.cx),
    }))
    .filter((l) => l.pts.length >= 2);

  // Tooltip positioning
  function handleDotEnter(e: React.MouseEvent, event: EngagementEvent) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setTooltip({ event, x: e.clientX - rect.left, y: e.clientY - rect.top });
  }
  function handleMouseMove(e: React.MouseEvent) {
    if (!tooltip) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setTooltip((prev) => prev ? { ...prev, x: e.clientX - rect.left, y: e.clientY - rect.top } : null);
  }

  const TOOLTIP_W = 214;
  const containerW = containerRef.current?.offsetWidth ?? 760;
  const tipX = tooltip
    ? (tooltip.x > containerW * 0.62 ? tooltip.x - TOOLTIP_W - 12 : tooltip.x + 14)
    : 0;
  const tipY = tooltip ? Math.max(6, tooltip.y - 58) : 0;

  const hoveredId = tooltip?.event.id;

  return (
    <section
      style={{
        background: "var(--ae-panel)",
        border: "1px solid var(--ae-line)",
        borderRadius: "var(--r-lg)",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 22px",
          borderBottom: "1px solid var(--ae-line)",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <span className="eyebrow mono" style={{ color: "var(--ae-ink-soft)" }}>
          Content engagement over time
        </span>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* Stakeholder toggles */}
          <div style={{ display: "flex", gap: 6 }}>
            {CONTACT_ORDER.map((cid) => {
              const contact = contactMap.get(cid);
              const off = hidden.has(cid);
              const color = COLORS[cid];
              return (
                <button
                  key={cid}
                  onClick={() =>
                    setHidden((prev) => {
                      const next = new Set(prev);
                      off ? next.delete(cid) : next.add(cid);
                      return next;
                    })
                  }
                  className="mono focusable"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "3px 9px",
                    fontSize: 11,
                    background: "transparent",
                    border: `1px solid ${off ? "var(--ae-line)" : color + "55"}`,
                    borderRadius: "var(--r-sm)",
                    color: off ? "var(--ae-ink-mute)" : "var(--ae-ink-soft)",
                    opacity: off ? 0.45 : 1,
                    transition: "opacity 0.2s, border-color 0.2s, color 0.2s",
                  }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: off ? "#5C646E" : color,
                      flexShrink: 0,
                      transition: "background 0.2s",
                    }}
                  />
                  {contact?.name.split(" ")[0] ?? cid}
                </button>
              );
            })}
          </div>

          {/* Heating trend indicator */}
          <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "var(--sig-green-soft)",
                flexShrink: 0,
                animation: hasLiveEvent ? "pulseDot 2.4s ease-in-out infinite" : "none",
              }}
            />
            <span
              className="mono"
              style={{
                color: "var(--sig-green-soft)",
                fontSize: 11,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                fontWeight: 600,
              }}
            >
              Heating trend
            </span>
          </span>
        </div>
      </header>

      {/* Chart */}
      <div
        ref={containerRef}
        style={{ padding: 22, position: "relative" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTooltip(null)}
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          style={{ display: "block", overflow: "visible" }}
        >
          {/* Y gridlines + labels */}
          {GRID_Y.map((g) => (
            <g key={g}>
              <line
                x1={PL} x2={W - PR}
                y1={toY(g)} y2={toY(g)}
                stroke="rgba(255,255,255,0.055)"
                strokeWidth="1"
              />
              <text
                x={PL - 6}
                y={toY(g) + 3.5}
                fill="#5C646E"
                fontSize={9}
                fontFamily="var(--font-geist-mono,monospace)"
                textAnchor="end"
              >
                {g}
              </text>
            </g>
          ))}

          {/* X axis ticks + labels */}
          {dayTicks.map(({ x, label }, i) => (
            <g key={i}>
              <line
                x1={x} x2={x}
                y1={H - PB + 2} y2={H - PB + 5}
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="1"
              />
              <text
                x={x}
                y={H - 8}
                fill="#5C646E"
                fontSize={9}
                fontFamily="var(--font-geist-mono,monospace)"
                textAnchor="middle"
              >
                {label}
              </text>
            </g>
          ))}

          {/* Per-stakeholder connecting lines */}
          {polylines.map(({ cid, pts }) => (
            <polyline
              key={cid}
              points={pts.map((p) => `${p.cx},${p.cy}`).join(" ")}
              fill="none"
              stroke={COLORS[cid]}
              strokeWidth="1.5"
              strokeOpacity="0.45"
              strokeLinejoin="round"
            />
          ))}

          {/* Visible dots */}
          {visiblePoints.map(({ event: e, cx, cy }) => {
            const color = COLORS[e.contactId] ?? "#5C646E";
            const hovered = hoveredId === e.id;
            return (
              <circle
                key={e.id}
                cx={cx}
                cy={cy}
                r={hovered ? 5.5 : 3.5}
                fill={hovered ? color : "#131519"}
                stroke={color}
                strokeWidth={hovered ? 0 : 1.8}
                style={{ transition: "r 0.12s ease, fill 0.12s ease" }}
              />
            );
          })}

          {/* Hit targets - drawn last so they sit on top */}
          {visiblePoints.map(({ event: e, cx, cy }) => (
            <circle
              key={`hit-${e.id}`}
              cx={cx}
              cy={cy}
              r={13}
              fill="transparent"
              style={{ cursor: "crosshair" }}
              onMouseEnter={(ev) => handleDotEnter(ev, e)}
              onMouseLeave={() => setTooltip(null)}
            />
          ))}
        </svg>

        {/* Tooltip */}
        {tooltip && (() => {
          const contact = contactMap.get(tooltip.event.contactId);
          if (!contact) return null;
          const asset = ASSET_LABELS[tooltip.event.assetId] ?? tooltip.event.assetId;
          const color = COLORS[tooltip.event.contactId] ?? "#5C646E";
          return (
            <div
              style={{
                position: "absolute",
                left: tipX,
                top: tipY,
                width: TOOLTIP_W,
                background: "var(--ae-panel-3)",
                border: "1px solid var(--ae-line-2)",
                borderRadius: "var(--r-md)",
                padding: "10px 12px",
                pointerEvents: "none",
                zIndex: 20,
                boxShadow: "var(--shadow-ae)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 5 }}>
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: color,
                    flexShrink: 0,
                  }}
                />
                <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--ae-ink)" }}>
                  {contact.name}
                </span>
              </div>
              <div className="mono" style={{ fontSize: 10, color: "var(--ae-ink-mute)", marginBottom: 8 }}>
                {contact.role}
              </div>
              <div style={{ height: 1, background: "var(--ae-line)", marginBottom: 8 }} />
              <div style={{ fontSize: 12, color: "var(--ae-ink)", lineHeight: 1.4, marginBottom: 5 }}>
                {asset}
              </div>
              <div className="mono" style={{ fontSize: 11, color: "var(--ae-ink-soft)", marginBottom: 3 }}>
                {engagementDetail(tooltip.event)}
              </div>
              <div className="mono" style={{ fontSize: 10, color: "var(--ae-ink-mute)" }}>
                {fmtEventTime(tooltip.event.timestamp)}
              </div>
            </div>
          );
        })()}
      </div>
    </section>
  );
}
