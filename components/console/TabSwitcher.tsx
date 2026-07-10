"use client";

import { useState } from "react";

export default function TabSwitcher({
  tabs,
  intelligenceContent,
  architectureContent,
}: {
  tabs: [string, string];
  intelligenceContent: React.ReactNode;
  architectureContent: React.ReactNode;
}) {
  const [active, setActive] = useState(0);

  return (
    <div>
      {/* Tab bar - red underline indicator, matches design */}
      <div style={{ display: "flex", gap: 4, borderBottom: "1px solid var(--ae-line)", marginBottom: 0 }}>
        {tabs.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActive(i)}
            className="focusable"
            style={{
              background: "transparent", border: "none",
              padding: "13px 18px",
              color: active === i ? "var(--ae-ink)" : "var(--ae-ink-mute)",
              fontSize: 13.5, fontWeight: 600, letterSpacing: "0.01em",
              position: "relative",
            }}
          >
            {tab}
            {active === i && (
              <span style={{
                position: "absolute", left: 14, right: 14, bottom: -1,
                height: 2, background: "var(--brand)",
              }}/>
            )}
          </button>
        ))}
      </div>

      <div style={{ paddingTop: 26 }}>
        {active === 0 ? intelligenceContent : architectureContent}
      </div>
    </div>
  );
}
