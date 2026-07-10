"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import type { EngagementEvent, Contact } from "@/lib/types";
import { timeAgo } from "@/lib/format";
import { ASSET_LABELS, EVENT_VERB } from "@/lib/content-labels";

function tagForEvent(event: EngagementEvent): { label: string; variant: "green" | "amber" | "slate" } {
  if (event.progressPct && event.progressPct >= 70) return { label: "HIGH INTENT", variant: "green" };
  if (event.dwellMs && event.dwellMs >= 300000) return { label: "LONG DWELL", variant: "amber" };
  if (!event.seeded) return { label: "LIVE", variant: "green" };
  return { label: "ENGAGED", variant: "slate" };
}

const CHIP_STYLES = {
  green: { color: "var(--sig-green-soft)", border: "color-mix(in srgb, var(--sig-green) 45%, transparent)", bg: "color-mix(in srgb, var(--sig-green) 14%, transparent)" },
  amber: { color: "var(--sig-amber-soft)", border: "color-mix(in srgb, var(--sig-amber) 45%, transparent)", bg: "color-mix(in srgb, var(--sig-amber) 14%, transparent)" },
  red:   { color: "var(--brand)", border: "var(--brand-line)", bg: "var(--brand-tint)" },
  slate: { color: "var(--ae-ink-soft)", border: "var(--ae-line-2)", bg: "transparent" },
};

function Chip({ variant, children }: { variant: keyof typeof CHIP_STYLES; children: React.ReactNode }) {
  const s = CHIP_STYLES[variant];
  return (
    <span className="mono" style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      fontSize: 11, lineHeight: 1, letterSpacing: "0.04em",
      padding: "5px 8px", borderRadius: "var(--r-sm)",
      color: s.color, background: s.bg, border: `1px solid ${s.border}`,
    }}>
      {children}
    </span>
  );
}

function ActivityItem({
  event,
  contact,
  isFresh,
}: {
  event: EngagementEvent;
  contact: Contact | undefined;
  isFresh: boolean;
}) {
  const tag = tagForEvent(event);
  const stateColor = tag.variant === "green" ? "var(--sig-green-soft)" : tag.variant === "amber" ? "var(--sig-amber-soft)" : "var(--sig-slate)";
  const verb = EVENT_VERB[event.type] ?? "interacted with the";
  const assetLabel = ASSET_LABELS[event.assetId] ?? event.assetId;

  return (
    <div
      className={isFresh ? "animate-fresh" : ""}
      style={{
        display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 14, alignItems: "start",
        padding: "14px 16px", borderRadius: "var(--r-sm)",
        border: "1px solid var(--ae-line)", background: "var(--ae-panel-2)",
        position: "relative",
      }}
    >
      <span style={{
        width: 8, height: 8, borderRadius: "50%", background: stateColor, marginTop: 6, flexShrink: 0,
        boxShadow: `0 0 0 3px color-mix(in srgb, ${stateColor} 20%, transparent)`,
      }}/>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 13.5, color: "var(--ae-ink)", lineHeight: 1.4 }}>
          <span style={{ fontWeight: 600 }}>{contact?.name ?? event.contactId}</span>{" "}
          <span style={{ color: "var(--ae-ink-soft)" }}>{verb} {assetLabel}</span>
        </div>
        <div style={{ display: "flex", gap: 7, marginTop: 8, flexWrap: "wrap", alignItems: "center" }}>
          <Chip variant={tag.variant}>{tag.label}</Chip>
          {isFresh && <Chip variant="red">NEW</Chip>}
        </div>
      </div>
      <span className="mono" style={{ fontSize: 11, color: "var(--ae-ink-mute)", whiteSpace: "nowrap", marginTop: 2 }}>
        {timeAgo(event.timestamp)}
      </span>
    </div>
  );
}

export default function ActivityFeed({
  initialEvents,
  contacts,
}: {
  initialEvents: EngagementEvent[];
  contacts: Contact[];
}) {
  const [events, setEvents] = useState<EngagementEvent[]>(initialEvents);
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());
  const [refreshing, setRefreshing] = useState(false);
  // Track IDs present at initial load - anything not in this set is "fresh"
  const seededIds = useRef<Set<string>>(
    new Set(initialEvents.filter((e) => e.seeded).map((e) => e.id))
  );
  const knownIds = useRef<Set<string>>(new Set(initialEvents.map((e) => e.id)));

  const fetchEvents = useCallback(async (manual = false) => {
    if (manual) setRefreshing(true);
    try {
      const res = await fetch("/api/events");
      if (res.ok) {
        const data = await res.json();
        // Update known IDs set
        (data.events as EngagementEvent[]).forEach((e) => knownIds.current.add(e.id));
        setEvents(data.events);
        setLastRefresh(new Date());
      }
    } finally {
      if (manual) setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const id = setInterval(() => fetchEvents(), 5000);
    return () => clearInterval(id);
  }, [fetchEvents]);

  const contactMap = new Map(contacts.map((c) => [c.id, c]));

  // Live = not seeded, sorted newest first
  const liveEvents = events
    .filter((e) => !seededIds.current.has(e.id))
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const historyEvents = events
    .filter((e) => seededIds.current.has(e.id))
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const allDisplayed = [...liveEvents, ...historyEvents];

  return (
    <section style={{ background: "var(--ae-panel)", border: "1px solid var(--ae-line)", borderRadius: "var(--r-lg)", overflow: "hidden" }}>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 22px", borderBottom: "1px solid var(--ae-line)" }}>
        <span className="eyebrow mono" style={{ color: "var(--ae-ink-soft)" }}>Activity feed</span>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span className="mono" style={{ fontSize: 11, color: "var(--ae-ink-mute)" }}>
            {allDisplayed.length} EVENTS
          </span>
          <button
            onClick={() => fetchEvents(true)}
            disabled={refreshing}
            className="mono focusable"
            style={{
              fontSize: 11, color: "var(--ae-ink-mute)", background: "none",
              border: "1px solid var(--ae-line)", borderRadius: "var(--r-sm)",
              padding: "4px 9px", opacity: refreshing ? 0.4 : 1,
            }}
          >
            {refreshing ? "..." : "Refresh"}
          </button>
        </div>
      </header>

      <div style={{ padding: 22 }}>
        {/* Live section */}
        {liveEvents.length > 0 && (
          <div style={{ marginBottom: 12 }}>
            <div className="eyebrow mono" style={{ color: "var(--sig-green-soft)", fontSize: 10, marginBottom: 10 }}>
              LIVE - {liveEvents.length} NEW
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {liveEvents.map((e) => (
                <ActivityItem key={e.id} event={e} contact={contactMap.get(e.contactId)} isFresh={true}/>
              ))}
            </div>
          </div>
        )}

        {/* History section */}
        {historyEvents.length > 0 && (
          <div>
            {liveEvents.length > 0 && (
              <div className="eyebrow mono" style={{ color: "var(--ae-ink-mute)", fontSize: 10, marginBottom: 10 }}>HISTORY</div>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 420, overflowY: "auto" }} className="thin-scroll">
              {historyEvents.map((e) => (
                <ActivityItem key={e.id} event={e} contact={contactMap.get(e.contactId)} isFresh={false}/>
              ))}
            </div>
          </div>
        )}

        {/* Live indicator */}
        <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid var(--ae-line)", display: "flex", alignItems: "center", gap: 9 }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--sig-green-soft)", animation: "pulseDot 2s infinite", flexShrink: 0 }}/>
          <span className="mono" style={{ fontSize: 11, color: "var(--ae-ink-soft)" }}>
            LIVE - resource opens in the Sales Room stream in here
          </span>
          <span className="mono" style={{ fontSize: 11, color: "var(--ae-ink-mute)", marginLeft: "auto" }}>
            {lastRefresh.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
          </span>
        </div>
      </div>
    </section>
  );
}
