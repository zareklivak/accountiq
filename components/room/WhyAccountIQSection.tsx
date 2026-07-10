import { salesRoomData } from "@/lib/seed-data";

export function WhyAccountIQSection() {
  return (
    <section style={{ padding: "56px 0" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
        <span className="mono" style={{ fontSize: 11, color: "var(--brand)", letterSpacing: "0.1em" }}>01</span>
        <span className="eyebrow mono" style={{ color: "var(--sr-ink-soft)" }}>
          Why AccountIQ for high-volume review
        </span>
      </div>
      <p style={{
        fontSize: "clamp(22px, 2.6vw, 30px)",
        lineHeight: 1.4,
        letterSpacing: "-0.01em",
        fontWeight: 500,
        maxWidth: 900,
        margin: 0,
        color: "var(--sr-ink)",
      }}>
        {salesRoomData.whyUs}
      </p>
    </section>
  );
}
