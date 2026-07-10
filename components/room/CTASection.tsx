import { AccountIQMark, HarborviewMark } from "@/components/Icons";

export default function CTASection() {
  return (
    <section style={{ padding: "20px 0 80px" }}>
      <div style={{
        position: "relative", overflow: "hidden",
        borderRadius: "var(--r-lg)", background: "var(--sr-card-dark)",
        color: "#fff", padding: "56px 48px",
      }}>
        {/* Hazard stripe top edge */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 10 }} className="hazard"/>

        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 0.6fr", gap: 40, alignItems: "center" }}>
          <div>
            <h2 style={{
              fontSize: "clamp(28px, 3.4vw, 40px)", lineHeight: 1.08,
              letterSpacing: "-0.02em", fontWeight: 600, margin: "0 0 14px",
            }}>
              Ready to start the technical deep-dive?
            </h2>
            <p style={{ margin: 0, fontSize: 17, color: "rgba(255,255,255,0.66)", maxWidth: 480, lineHeight: 1.5 }}>
              Bring a representative matter. We will map a pilot to your high-volume review and litigation workflows.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <button style={{
              width: "100%", padding: "16px 26px", fontSize: 15, fontWeight: 600,
              background: "var(--brand)", color: "#fff",
              border: "1px solid var(--brand)", borderRadius: "var(--r-md)",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 9,
            }}>
              Schedule the deep-dive
              <svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M3 8h9M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square"/></svg>
            </button>
            <button style={{
              width: "100%", padding: "16px 26px", fontSize: 15, fontWeight: 600,
              background: "transparent", color: "#fff",
              border: "1px solid rgba(255,255,255,0.14)", borderRadius: "var(--r-md)",
            }}>
              Message your AccountIQ team
            </button>
          </div>
        </div>
      </div>

      {/* Footer co-brand */}
      <div style={{ marginTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <AccountIQMark color="var(--brand-bright)" accent="var(--brand-bright)"/>
          <span className="mono" style={{ color: "var(--sr-ink-mute)", fontSize: 13 }}>×</span>
          <HarborviewMark/>
        </div>
        <span className="eyebrow mono" style={{ fontSize: 11, color: "var(--sr-ink-mute)" }}>
          LIVING ACCOUNT DOCUMENT - UPDATES IN REAL TIME
        </span>
      </div>
    </section>
  );
}
