"use client";

import { useState } from "react";
import type { Contact, EngagementEvent } from "@/lib/types";
import { DocIcon, PlayIcon, ShieldIcon } from "@/components/Icons";
import { timeAgo, formatDwell } from "@/lib/format";
import { ASSET_LABELS, EVENT_VERB } from "@/lib/content-labels";

// ---- Org graph layout ------------------------------------------------------
// ViewBox 800 x 320. Dana is the champion at top-center.
// Marcus (engineering chain) hangs below-left via solid edge.
// Priya (cross-functional gate) hangs below-right via dashed edge.

const GRAPH_W = 800;
// Height accounts for: bottom nodes cy=205, r=36, name at +18, role at +34, legend at +56/+70
const GRAPH_H = 320;

type NodeId = "dana" | "marcus" | "priya";

const NODES: Record<NodeId, { cx: number; cy: number; r: number }> = {
  dana:   { cx: 400, cy: 72,  r: 42 },
  marcus: { cx: 185, cy: 205, r: 36 },
  priya:  { cx: 615, cy: 205, r: 36 },
};

// Pre-computed edge endpoints (on circle perimeters, not centers)
const EDGES = [
  {
    x1: 364, y1: 94,   // Dana perimeter toward Marcus
    x2: 216, y2: 186,  // Marcus perimeter toward Dana
    style: "solid" as const,
    label: "LITIGATION SUPPORT",
    midX: 268, midY: 145,
  },
  {
    x1: 436, y1: 94,   // Dana perimeter toward Priya
    x2: 584, y2: 186,  // Priya perimeter toward Dana
    style: "dashed" as const,
    label: "PROCUREMENT GATE",
    midX: 532, midY: 145,
  },
];

// ---- Persona / state config ------------------------------------------------

const PERSONA: Record<NodeId, { label: string; chipColor: string; chipBorder: string; chipBg: string }> = {
  dana:   { label: "CHAMPION",   chipColor: "#43BE80", chipBorder: "rgba(47,165,106,0.5)", chipBg: "rgba(47,165,106,0.14)" },
  marcus: { label: "SKEPTIC",    chipColor: "#DBA13A", chipBorder: "rgba(201,138,36,0.5)", chipBg: "rgba(201,138,36,0.14)" },
  priya:  { label: "GATEKEEPER", chipColor: "#98A0A9", chipBorder: "rgba(255,255,255,0.14)", chipBg: "transparent" },
};

// ---- Stakeholder narrative (computed from live events) ---------------------

function computeRead(contactId: NodeId, events: EngagementEvent[]): string {
  const ev = events.filter((e) => e.contactId === contactId);
  if (contactId === "dana") {
    const demo = ev.find((e) => e.assetId === "review-demo");
    return `Champion driving the evaluation. ${
      demo ? `Watched the review demo to ${demo.progressPct ?? "?"}%` : "Active across multiple sessions"
    } and engaged with ${ev.length} total events - highest intent signal in the buying group.`;
  }
  if (contactId === "marcus") {
    const migration = ev.filter((e) => e.assetId === "legacy-migration");
    const dwell = migration.reduce((s, e) => s + (e.dwellMs ?? 0), 0);
    return `Owns the legacy review tooling and stays skeptical, but now heating. Opened the legacy-migration guide ${migration.length} time${
      migration.length !== 1 ? "s" : ""
    }${dwell > 0 ? ` (${formatDwell(dwell)} total)` : ""} - moving off the legacy review platform is his gate. Prove the migration path and he converts.`;
  }
  if (contactId === "priya") {
    const security = ev.find((e) => e.assetId === "security-compliance");
    if (security) {
      return `Security and procurement gate, newly entered the deal. Viewed the security one-pager${
        security.dwellMs ? ` (${formatDwell(security.dwellMs)} dwell)` : ""
      } - procurement will not sign without her approval. Send the security whitepaper to clear her gate now.`;
    }
    return "Security and procurement gate, newly detected. No engagement yet - send the security one-pager to activate her.";
  }
  return `${ev.length} engagement events on record.`;
}

// ---- SVG node coloring (hex-only - CSS vars unreliable in SVG fill attrs) --

function nodeColors(contactId: NodeId, score: number, selected: boolean) {
  if (selected) return { fill: "#E5401C", stroke: "#E5401C", textFill: "#fff" };
  if (score >= 60) return { fill: "rgba(47,165,106,0.18)", stroke: "rgba(67,190,128,0.55)", textFill: "#E7E9EC" };
  if (score >= 30) return { fill: "rgba(201,138,36,0.18)", stroke: "rgba(219,161,58,0.55)", textFill: "#E7E9EC" };
  return { fill: "rgba(255,255,255,0.05)", stroke: "rgba(255,255,255,0.18)", textFill: "#98A0A9" };
}

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();
}

// ---- Asset icon for timeline -----------------------------------------------

function AssetIcon({ assetId }: { assetId: string }) {
  const cls = { color: "var(--brand)", flexShrink: 0 };
  if (assetId.includes("demo"))     return <PlayIcon style={cls}/>;
  if (assetId.includes("security")) return <ShieldIcon style={cls}/>;
  return <DocIcon style={cls}/>;
}

// ---- Engagement timeline (per-stakeholder) ---------------------------------

function EngagementTimeline({ events }: { events: EngagementEvent[] }) {
  const sorted = [...events].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  if (sorted.length === 0) {
    return (
      <p className="mono" style={{ margin: 0, fontSize: 12, color: "var(--ae-ink-mute)", padding: "12px 0" }}>
        No engagement events yet.
      </p>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {sorted.map((ev) => {
        const verb  = EVENT_VERB[ev.type] ?? "interacted with the";
        const label = ASSET_LABELS[ev.assetId] ?? ev.assetId;
        return (
          <div key={ev.id} style={{
            display: "grid",
            gridTemplateColumns: "auto auto 1fr auto",
            gap: 10,
            alignItems: "center",
            padding: "10px 12px",
            borderRadius: "var(--r-sm)",
            background: ev.seeded ? "var(--ae-panel-2)" : "color-mix(in srgb, var(--sig-green) 8%, var(--ae-panel-2))",
            border: ev.seeded ? "1px solid var(--ae-line)" : "1px solid color-mix(in srgb, var(--sig-green) 30%, transparent)",
          }}>
            <AssetIcon assetId={ev.assetId}/>
            <span style={{ fontSize: 13, color: "var(--ae-ink)", lineHeight: 1.3 }}>
              <span style={{ color: "var(--ae-ink-soft)", marginRight: 4 }}>{verb}</span>
              {label}
            </span>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "flex-end" }}>
              {ev.progressPct !== undefined && (
                <span className="mono" style={{ fontSize: 10, padding: "2px 6px", borderRadius: "var(--r-sm)", color: "var(--sig-green-soft)", background: "color-mix(in srgb, var(--sig-green) 12%, transparent)", border: "1px solid color-mix(in srgb, var(--sig-green) 30%, transparent)" }}>
                  {ev.progressPct}%
                </span>
              )}
              {ev.dwellMs !== undefined && (
                <span className="mono" style={{ fontSize: 10, padding: "2px 6px", borderRadius: "var(--r-sm)", color: "var(--ae-ink-mute)", background: "var(--ae-panel-3)", border: "1px solid var(--ae-line)" }}>
                  {formatDwell(ev.dwellMs)} dwell
                </span>
              )}
              {!ev.seeded && (
                <span className="mono" style={{ fontSize: 10, padding: "2px 6px", borderRadius: "var(--r-sm)", color: "var(--brand)", background: "var(--brand-tint)", border: "1px solid var(--brand-line)" }}>
                  LIVE
                </span>
              )}
            </div>
            <span className="mono" style={{ fontSize: 11, color: "var(--ae-ink-mute)", whiteSpace: "nowrap" }}>
              {timeAgo(ev.timestamp)}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// ---- Expanded detail panel -------------------------------------------------

function DetailPanel({
  contact,
  events,
  onClose,
}: {
  contact: Contact;
  events: EngagementEvent[];
  onClose: () => void;
}) {
  const id = contact.id as NodeId;
  const persona = PERSONA[id];
  const read = computeRead(id, events);
  const contactEvents = events.filter((e) => e.contactId === contact.id);
  const score = contact.engagementScore;
  const stateColor = score >= 60 ? "var(--sig-green-soft)" : score >= 30 ? "var(--sig-amber-soft)" : "var(--sig-slate)";

  return (
    <div
      key={contact.id}
      className="animate-fresh"
      style={{
        borderTop: "1px solid var(--ae-line)",
        padding: "18px 22px",
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* Avatar circle */}
          <span style={{
            width: 40, height: 40, borderRadius: "50%", flexShrink: 0,
            background: "var(--ae-panel-3)", border: "1px solid var(--ae-line-2)",
            display: "grid", placeItems: "center",
            fontFamily: "var(--font-geist-mono, monospace)", fontSize: 14, fontWeight: 600,
            color: "var(--ae-ink-soft)",
          }}>
            {initials(contact.name)}
          </span>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: "var(--ae-ink)" }}>{contact.name}</div>
            <div style={{ fontSize: 12.5, color: "var(--ae-ink-soft)" }}>{contact.role}</div>
          </div>
          {/* Persona chip */}
          <span className="mono" style={{
            fontSize: 11, padding: "4px 8px", borderRadius: "var(--r-sm)",
            color: persona.chipColor, background: persona.chipBg, border: `1px solid ${persona.chipBorder}`,
          }}>
            {persona.label}
          </span>
          {contact.isNew && (
            <span className="mono" style={{
              fontSize: 9.5, padding: "4px 7px", borderRadius: "var(--r-sm)",
              color: "#fff", background: "var(--brand)", fontWeight: 600,
            }}>
              NEWLY DETECTED
            </span>
          )}
        </div>
        <button
          onClick={onClose}
          className="mono"
          style={{ fontSize: 11, color: "var(--ae-ink-mute)", background: "none", border: "1px solid var(--ae-line)", borderRadius: "var(--r-sm)", padding: "3px 8px" }}
        >
          Close
        </button>
      </div>

      {/* Engagement score bar */}
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <span className="eyebrow mono" style={{ color: "var(--ae-ink-mute)", fontSize: 10 }}>ENGAGEMENT SCORE</span>
          <span className="mono" style={{ fontSize: 12, color: stateColor, fontWeight: 600 }}>
            {score}<span style={{ color: "var(--ae-ink-mute)" }}>/100</span>
          </span>
        </div>
        <div style={{ height: 5, borderRadius: 99, background: "var(--ae-panel-3)", overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${score}%`, background: stateColor, borderRadius: 99, transition: "width .6s ease" }}/>
        </div>
      </div>

      {/* Narrative read */}
      <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: "var(--ae-ink-soft)", borderLeft: "2px solid var(--brand)", paddingLeft: 12 }}>
        {read}
      </p>

      {/* Timeline */}
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <span className="eyebrow mono" style={{ color: "var(--ae-ink-mute)", fontSize: 10 }}>
            ENGAGEMENT TIMELINE
          </span>
          <span className="mono" style={{ fontSize: 10, color: "var(--ae-ink-mute)" }}>
            {contactEvents.length} events
          </span>
        </div>
        <EngagementTimeline events={contactEvents}/>
      </div>
    </div>
  );
}

// ---- Main export -----------------------------------------------------------

export default function BuyingGroupMap({
  contacts,
  events,
}: {
  contacts: Contact[];
  events: EngagementEvent[];
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const newCount = contacts.filter((c) => c.isNew).length;
  const selectedContact = selected ? contacts.find((c) => c.id === selected) ?? null : null;

  function toggle(id: string) {
    setSelected((prev) => (prev === id ? null : id));
  }

  return (
    <section style={{
      background: "var(--ae-panel)",
      border: "1px solid var(--ae-line)",
      borderRadius: "var(--r-lg)",
      overflow: "hidden",
    }}>
      {/* Panel header */}
      <header style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "16px 22px", borderBottom: "1px solid var(--ae-line)",
      }}>
        <span className="eyebrow mono" style={{ color: "var(--ae-ink-soft)" }}>Buying-group map</span>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {newCount > 0 && (
            <span className="mono" style={{
              fontSize: 11, padding: "4px 8px", borderRadius: "var(--r-sm)",
              color: "var(--brand)", background: "var(--brand-tint)", border: "1px solid var(--brand-line)",
            }}>
              {newCount} NEWLY DETECTED
            </span>
          )}
          <span className="mono" style={{ fontSize: 11, color: "var(--ae-ink-mute)" }}>
            Click a node to expand
          </span>
        </div>
      </header>

      {/* SVG org graph */}
      <div style={{ padding: "8px 22px 0" }}>
        <svg
          viewBox={`0 0 ${GRAPH_W} ${GRAPH_H}`}
          width="100%"
          style={{ display: "block", overflow: "visible" }}
        >
          {/* ---- Edges ---- */}
          {EDGES.map((edge) => (
            <g key={edge.label}>
              {edge.style === "solid" ? (
                <line
                  x1={edge.x1} y1={edge.y1} x2={edge.x2} y2={edge.y2}
                  stroke="rgba(47,165,106,0.35)" strokeWidth={1.5}
                />
              ) : (
                <line
                  x1={edge.x1} y1={edge.y1} x2={edge.x2} y2={edge.y2}
                  stroke="rgba(201,138,36,0.35)" strokeWidth={1.5}
                  strokeDasharray="6 4"
                />
              )}
              <text
                x={edge.midX} y={edge.midY}
                textAnchor="middle"
                fill="#5C646E"
                fontSize={9}
                fontFamily="'Geist Mono', ui-monospace, monospace"
                letterSpacing="0.1em"
              >
                {edge.label}
              </text>
            </g>
          ))}

          {/* ---- Nodes ---- */}
          {contacts.map((contact) => {
            const id  = contact.id as NodeId;
            const pos = NODES[id];
            if (!pos) return null;
            const isSelected = selected === id;
            const col = nodeColors(id, contact.engagementScore, isSelected);
            const ini = initials(contact.name);

            return (
              <g
                key={id}
                onClick={() => toggle(id)}
                style={{ cursor: "pointer" }}
              >
                {/* Selection glow ring */}
                {isSelected && (
                  <circle
                    cx={pos.cx} cy={pos.cy} r={pos.r + 12}
                    fill="#E5401C" opacity={0.12}
                    stroke="#E5401C" strokeWidth={1} strokeOpacity={0.4}
                  />
                )}

                {/* Hover ring (visible for all via subtle pulse on current/selected) */}
                {contact.engagementScore >= 60 && !isSelected && (
                  <circle
                    cx={pos.cx} cy={pos.cy} r={pos.r + 7}
                    fill="rgba(47,165,106,0.06)"
                    stroke="rgba(67,190,128,0.2)" strokeWidth={1}
                  />
                )}

                {/* Main circle */}
                <circle
                  cx={pos.cx} cy={pos.cy} r={pos.r}
                  fill={col.fill}
                  stroke={col.stroke}
                  strokeWidth={isSelected ? 2 : 1.5}
                />

                {/* Initials */}
                <text
                  x={pos.cx} y={pos.cy + 5}
                  textAnchor="middle"
                  fill={col.textFill}
                  fontSize={id === "dana" ? 17 : 14}
                  fontWeight={600}
                  fontFamily="'Geist Mono', ui-monospace, monospace"
                >
                  {ini}
                </text>

                {/* Name */}
                <text
                  x={pos.cx} y={pos.cy + pos.r + 18}
                  textAnchor="middle"
                  fill={isSelected ? "#E5401C" : "#E7E9EC"}
                  fontSize={12}
                  fontWeight={isSelected ? 600 : 400}
                  fontFamily="'Geist', Helvetica, sans-serif"
                >
                  {contact.name}
                </text>

                {/* Role */}
                <text
                  x={pos.cx} y={pos.cy + pos.r + 32}
                  textAnchor="middle"
                  fill="#5C646E"
                  fontSize={10}
                  fontFamily="'Geist', Helvetica, sans-serif"
                >
                  {contact.role.length > 32 ? contact.role.slice(0, 30) + "..." : contact.role}
                </text>

                {/* NEWLY DETECTED badge (Priya) */}
                {contact.isNew && (
                  <g>
                    <circle
                      cx={pos.cx + pos.r - 6}
                      cy={pos.cy - pos.r + 6}
                      r={11}
                      fill="#E5401C"
                      stroke="#0B0C0E"
                      strokeWidth={2}
                    />
                    <text
                      x={pos.cx + pos.r - 6}
                      y={pos.cy - pos.r + 10}
                      textAnchor="middle"
                      fill="#fff"
                      fontSize={8}
                      fontWeight={700}
                      fontFamily="'Geist Mono', ui-monospace, monospace"
                    >
                      NEW
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* ---- Legend (bottom-right, below role labels which end at y≈275) ---- */}
          <g>
            <line x1={610} y1={293} x2={638} y2={293} stroke="rgba(47,165,106,0.5)" strokeWidth={1.5}/>
            <text x={644} y={297} fill="#5C646E" fontSize={9} fontFamily="'Geist Mono', ui-monospace, monospace">
              Reports to
            </text>
            <line x1={610} y1={308} x2={638} y2={308} stroke="rgba(201,138,36,0.5)" strokeWidth={1.5} strokeDasharray="5 3"/>
            <text x={644} y={312} fill="#5C646E" fontSize={9} fontFamily="'Geist Mono', ui-monospace, monospace">
              Procurement gate
            </text>
          </g>
        </svg>
      </div>

      {/* Expanded detail panel */}
      {selectedContact && (
        <DetailPanel
          contact={selectedContact}
          events={events}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}
