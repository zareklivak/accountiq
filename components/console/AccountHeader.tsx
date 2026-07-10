import type { Account } from "@/lib/types";

function fmt(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
}

export default function AccountHeader({ account }: { account: Account }) {
  return (
    <header style={{ padding: "26px 0 22px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 24, flexWrap: "wrap" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        {/* Harborview icon */}
        <span style={{
          width: 42, height: 42, borderRadius: "var(--r-sm)",
          background: "var(--ae-panel-2)", border: "1px solid var(--ae-line-2)",
          display: "grid", placeItems: "center", color: "var(--ae-ink)", flexShrink: 0,
        }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M12 3 L21 19 L3 19 Z" stroke="currentColor" strokeWidth="1.6"/>
            <path d="M8 19 L12 11 L16 19" stroke="currentColor" strokeWidth="1.6"/>
          </svg>
        </span>
        <div>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 600, letterSpacing: "-0.02em", color: "var(--ae-ink)" }}>
            {account.company}
          </h1>
          <div className="mono" style={{ fontSize: 12, color: "var(--ae-ink-soft)", marginTop: 3 }}>
            {account.industry} - {account.stage}
          </div>
        </div>
      </div>

      {/* KPI chips */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {[
          { label: "STAGE", value: account.stage },
          { label: "ARR", value: fmt(account.dealValue), accent: "var(--sig-green-soft)" },
          { label: "DAYS IN STAGE", value: String(account.daysInStage) },
        ].map(({ label, value, accent }) => (
          <div key={label} style={{ padding: "10px 16px", border: "1px solid var(--ae-line)", borderRadius: "var(--r-sm)", background: "var(--ae-panel-2)" }}>
            <div className="eyebrow mono" style={{ fontSize: 9.5, color: "var(--ae-ink-mute)", marginBottom: 6 }}>{label}</div>
            <div className="mono" style={{ fontSize: 14, fontWeight: 600, color: accent || "var(--ae-ink)" }}>{value}</div>
          </div>
        ))}
      </div>
    </header>
  );
}
