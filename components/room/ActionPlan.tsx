import type { ActionItem } from "@/lib/types";

export default function ActionPlan({ items }: { items: ActionItem[] }) {
  const completed = items.filter((i) => i.status === "complete").length;

  const ownerStyle = (ownerType: string) =>
    ownerType === "vendor"
      ? { color: "var(--brand)", border: "1px solid var(--brand-line)", background: "var(--brand-tint)" }
      : { color: "var(--sr-ink-soft)", border: "1px solid var(--sr-line)", background: "var(--sr-surface-2)" };

  return (
    <section style={{ padding: "56px 0" }}>
      <div style={{ display: "grid", gridTemplateColumns: "0.8fr 1.2fr", gap: 48, alignItems: "start" }}>
        {/* Left: sticky description */}
        <div style={{ position: "sticky", top: 100 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
            <span className="mono" style={{ fontSize: 11, color: "var(--brand)", letterSpacing: "0.1em" }}>03</span>
            <span className="eyebrow mono" style={{ color: "var(--sr-ink-soft)" }}>Mutual action plan</span>
          </div>
          <h2 style={{
            fontSize: 30, lineHeight: 1.12, letterSpacing: "-0.02em",
            fontWeight: 600, margin: "0 0 14px", color: "var(--sr-ink)",
          }}>
            The path to a pilot, owned together.
          </h2>
          <p style={{ margin: 0, color: "var(--sr-ink-soft)", fontSize: 15.5, lineHeight: 1.5 }}>
            Four steps to a scoped pilot. Each has a named owner so nothing stalls between teams.
          </p>
          <div style={{
            marginTop: 22, display: "inline-flex", alignItems: "center", gap: 10,
            padding: "10px 14px", border: "1px solid var(--sr-line)",
            borderRadius: "var(--r-sm)", background: "var(--sr-surface)",
          }}>
            <span className="mono" style={{ fontSize: 12, color: "var(--sr-ink-soft)" }}>
              {completed} / {items.length} COMPLETE
            </span>
          </div>
        </div>

        {/* Right: item list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {items.map((item, i) => (
            <div key={item.id} style={{
              display: "grid", gridTemplateColumns: "auto 1fr auto",
              gap: 18, alignItems: "center",
              padding: "20px 22px", background: "var(--sr-surface)",
              border: "1px solid var(--sr-line)", borderRadius: "var(--r-md)",
            }}>
              {/* Step circle */}
              <span style={{
                width: 24, height: 24, borderRadius: "50%",
                border: "1.5px solid var(--sr-line)",
                display: "grid", placeItems: "center", flexShrink: 0,
              }}>
                <span className="mono" style={{ fontSize: 11, color: "var(--sr-ink-mute)" }}>{i + 1}</span>
              </span>

              {/* Task + owner */}
              <div>
                <div style={{ fontSize: 16, fontWeight: 500, color: "var(--sr-ink)", letterSpacing: "-0.005em" }}>
                  {item.text}
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 9, alignItems: "center" }}>
                  <span className="mono" style={{
                    fontSize: 11, padding: "4px 8px",
                    borderRadius: "var(--r-sm)", letterSpacing: "0.03em",
                    ...ownerStyle(item.ownerType),
                  }}>
                    {item.owner.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Status */}
              <span className="mono" style={{
                fontSize: 11, color: "var(--sr-ink-mute)", letterSpacing: "0.06em",
                display: "inline-flex", alignItems: "center", gap: 6,
              }}>
                <span style={{
                  width: 6, height: 6, borderRadius: "50%",
                  background: item.status === "complete" ? "var(--sig-green)" : "var(--sig-amber)",
                }}/>
                {item.status === "complete" ? "DONE" : "PENDING"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
