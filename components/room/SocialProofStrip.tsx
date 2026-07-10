export default function SocialProofStrip({ logos }: { logos: string[] }) {
  return (
    <section style={{ padding: "52px 0" }}>
      {/* Header rule */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
        <span className="eyebrow mono" style={{ color: "var(--sr-ink-mute)" }}>
          Trusted by leading litigation and eDiscovery teams
        </span>
        <span style={{ flex: 1, height: 1, background: "var(--sr-line)" }}/>
      </div>

      {/* Logo strip */}
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        gap: 24, flexWrap: "wrap",
      }}>
        {logos.map((name) => (
          <span key={name} className="mono" style={{
            fontSize: 17, fontWeight: 600, letterSpacing: "0.08em",
            color: "var(--sr-ink)", opacity: 0.62,
          }}>
            {name}
          </span>
        ))}
      </div>
    </section>
  );
}
