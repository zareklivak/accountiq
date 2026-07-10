// A faux "document-review" UI poster - the fake screenshot behind the demo.
// Presentational only. Reused as the hero thumbnail and the video-modal poster.

function Line({ w, dim = false, accent }: { w: number | string; dim?: boolean; accent?: string }) {
  return (
    <div
      style={{
        height: 6,
        width: typeof w === "number" ? `${w}%` : w,
        borderRadius: 3,
        background: accent
          ? accent
          : dim
          ? "rgba(234,242,241,0.16)"
          : "rgba(234,242,241,0.34)",
      }}
    />
  );
}

export default function DemoFrame({
  height = 280,
  showPlay = true,
  runtime = "4:12",
  onClick,
}: {
  height?: number;
  showPlay?: boolean;
  runtime?: string;
  onClick?: () => void;
}) {
  const clickable = typeof onClick === "function";
  const Tag = clickable ? "button" : "div";

  return (
    <Tag
      onClick={onClick}
      className={clickable ? "focusable" : undefined}
      aria-label={clickable ? "Play the AccountIQ product demo" : undefined}
      style={{
        position: "relative",
        display: "block",
        width: "100%",
        height,
        padding: 0,
        border: "1px solid rgba(12,43,49,0.14)",
        borderRadius: "var(--r-md)",
        overflow: "hidden",
        background: "var(--sr-card-dark)",
        cursor: clickable ? "pointer" : "default",
        textAlign: "left",
      }}
    >
      {/* Window chrome */}
      <div style={{ display: "flex", alignItems: "center", gap: 7, padding: "11px 14px", borderBottom: "1px solid rgba(234,242,241,0.08)" }}>
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: "rgba(234,242,241,0.22)" }} />
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: "rgba(234,242,241,0.22)" }} />
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: "rgba(234,242,241,0.22)" }} />
        <span className="mono" style={{ marginLeft: 8, fontSize: 10.5, color: "rgba(234,242,241,0.42)", letterSpacing: "0.04em" }}>
          Matter 24-CV-0912 - Review
        </span>
      </div>

      {/* Body: doc list + document pane */}
      <div style={{ display: "grid", gridTemplateColumns: "34% 1fr", gap: 0, height: "calc(100% - 43px)" }}>
        {/* Doc list */}
        <div style={{ borderRight: "1px solid rgba(234,242,241,0.08)", padding: "12px 12px", display: "flex", flexDirection: "column", gap: 11 }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} style={{
              display: "flex", flexDirection: "column", gap: 5,
              padding: "8px 9px", borderRadius: 4,
              background: i === 1 ? "rgba(42,166,191,0.16)" : "transparent",
              border: i === 1 ? "1px solid rgba(42,166,191,0.4)" : "1px solid transparent",
            }}>
              <Line w={i === 1 ? 78 : 62} dim={i !== 1} accent={i === 1 ? "rgba(234,242,241,0.6)" : undefined} />
              <Line w={44} dim />
            </div>
          ))}
        </div>

        {/* Document pane */}
        <div style={{ padding: "16px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
            <Line w={52} />
            <span className="mono" style={{ fontSize: 9.5, padding: "3px 7px", borderRadius: 3, color: "#46C08A", border: "1px solid rgba(70,192,138,0.4)", background: "rgba(70,192,138,0.12)" }}>
              RESPONSIVE
            </span>
          </div>
          <Line w={92} dim />
          <Line w={88} dim />
          {/* highlighted responsive passage */}
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <Line w="60%" accent="rgba(42,166,191,0.55)" />
            <Line w="26%" dim />
          </div>
          <Line w={84} dim />
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <Line w="30%" dim />
            <Line w="46%" accent="rgba(42,166,191,0.55)" />
          </div>
          <Line w={70} dim />
        </div>
      </div>

      {/* Play overlay + runtime */}
      {showPlay && (
        <>
          <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
            <span style={{
              display: "grid", placeItems: "center",
              width: 62, height: 62, borderRadius: "50%",
              background: "var(--brand)",
              boxShadow: "0 8px 28px rgba(0,0,0,0.4)",
            }}>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="#fff" aria-hidden style={{ marginLeft: 3 }}>
                <path d="M7 5l12 7-12 7z" />
              </svg>
            </span>
          </div>
          <span className="mono" style={{
            position: "absolute", bottom: 12, right: 12,
            fontSize: 11, fontWeight: 600, padding: "3px 8px", borderRadius: 3,
            color: "#EAF2F1", background: "rgba(8,37,43,0.72)", border: "1px solid rgba(234,242,241,0.16)",
          }}>
            {runtime}
          </span>
          <span className="mono" style={{
            position: "absolute", top: 12, right: 12,
            fontSize: 10, fontWeight: 600, letterSpacing: "0.13em", padding: "3px 8px", borderRadius: 3,
            color: "#2AA6BF", background: "rgba(42,166,191,0.14)", border: "1px solid rgba(42,166,191,0.4)",
          }}>
            DEMO
          </span>
        </>
      )}
    </Tag>
  );
}
