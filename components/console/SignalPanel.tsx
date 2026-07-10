import type { DerivedSignal } from "@/lib/types";

function StatTile({ label, value, unit, sub, accent }: { label: string; value: string; unit?: string; sub?: string; accent?: string }) {
  return (
    <div style={{ padding: "16px 18px", border: "1px solid var(--ae-line)", borderRadius: "var(--r-md)", background: "var(--ae-panel-2)", minWidth: 0 }}>
      <div className="eyebrow mono" style={{ color: "var(--ae-ink-mute)", fontSize: 10, marginBottom: 10 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 5 }}>
        <span className="mono" style={{ fontSize: 27, fontWeight: 600, color: accent || "var(--ae-ink)", lineHeight: 1, letterSpacing: "-0.01em" }}>{value}</span>
        {unit && <span className="mono" style={{ fontSize: 13, color: "var(--ae-ink-soft)" }}>{unit}</span>}
      </div>
      {sub && <div className="mono" style={{ fontSize: 11, color: "var(--ae-ink-soft)", marginTop: 8 }}>{sub}</div>}
    </div>
  );
}

export default function SignalPanel({ signal }: { signal: DerivedSignal }) {
  const momentumState = signal.momentum === "heating" ? "green" : signal.momentum === "cooling" ? "amber" : "slate";
  const momentumColor = momentumState === "green" ? "var(--sig-green-soft)" : momentumState === "amber" ? "var(--sig-amber-soft)" : "var(--sig-slate)";

  return (
    <div style={{ background: "var(--ae-panel)", border: "1px solid var(--ae-line)", borderRadius: "var(--r-lg)", overflow: "hidden" }}>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 22px", borderBottom: "1px solid var(--ae-line)" }}>
        <span className="eyebrow mono" style={{ color: "var(--ae-ink-soft)" }}>Signal</span>
        <span className="mono" style={{ fontSize: 11, color: "var(--ae-ink-mute)" }}>LIVE</span>
      </header>
      <div style={{ padding: "22px 22px 8px" }}>
        <div className="eyebrow mono" style={{ color: "var(--ae-ink-mute)", marginBottom: 12 }}>MOMENTUM</div>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 6 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <span style={{
              width: 9, height: 9, borderRadius: "50%", background: momentumColor,
              boxShadow: `0 0 0 3px color-mix(in srgb, ${momentumColor} 22%, transparent)`,
              animation: momentumState !== "slate" ? "pulseDot 2.4s ease-in-out infinite" : "none",
              flex: "none",
            }}/>
            <span className="mono" style={{ color: momentumColor, fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}>
              {signal.momentum.charAt(0).toUpperCase() + signal.momentum.slice(1)}
            </span>
          </span>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, padding: "12px 22px 22px" }}>
        <StatTile label="HEALTH SCORE" value={String(signal.healthScore)} unit="/100" sub={signal.healthScore >= 60 ? "GOOD" : "WATCH"} accent="var(--sig-green-soft)"/>
        <StatTile label="BUYING GROUP" value="1→3" sub="EXPANDED" accent="var(--sig-green-soft)"/>
        <StatTile label="DAYS IN STAGE" value="18" sub="WATCH PACE" accent="var(--sig-amber-soft)"/>
      </div>
    </div>
  );
}
