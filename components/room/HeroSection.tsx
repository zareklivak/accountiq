"use client";

import { useState } from "react";
import DemoFrame from "@/components/room/DemoFrame";
import DocModal from "@/components/room/DocModal";

export default function HeroSection({
  headline,
  subhead,
}: {
  headline: string;
  subhead: string;
}) {
  const [demoOpen, setDemoOpen] = useState(false);
  return (
    <section style={{
      padding: "72px 0 64px",
      display: "grid",
      gridTemplateColumns: "1.15fr 0.85fr",
      gap: 56,
      alignItems: "center",
    }}>
      {/* Left: headline + subhead + CTAs */}
      <div>
        {/* Hazard label */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 26 }}>
          <span className="hazard" style={{ width: 54, height: 12, borderRadius: 1 }}/>
          <span className="eyebrow mono" style={{ color: "var(--brand)" }}>
            One review platform across every matter
          </span>
        </div>

        <h1 style={{
          fontSize: "clamp(40px, 5vw, 64px)",
          lineHeight: 1.02,
          letterSpacing: "-0.025em",
          fontWeight: 600,
          margin: "0 0 22px",
          color: "var(--sr-ink)",
        }}>
          {headline}
        </h1>

        <p style={{
          fontSize: 20,
          lineHeight: 1.45,
          color: "var(--sr-ink-soft)",
          maxWidth: 520,
          margin: 0,
        }}>
          {subhead}
        </p>

        <div style={{ display: "flex", gap: 12, marginTop: 34 }}>
          <button style={{
            display: "inline-flex", alignItems: "center", gap: 9,
            padding: "16px 26px", fontSize: 15, fontWeight: 600, letterSpacing: "0.01em",
            background: "var(--brand)", color: "#fff",
            border: "1px solid var(--brand)", borderRadius: "var(--r-md)",
            transition: "transform .12s ease, background .12s ease",
          }}>
            Start the evaluation
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M3 8h9M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square"/></svg>
          </button>
          <button
            onClick={() => setDemoOpen(true)}
            className="focusable"
            style={{
              display: "inline-flex", alignItems: "center", gap: 9,
              padding: "16px 26px", fontSize: 15, fontWeight: 600,
              background: "transparent", color: "var(--sr-ink)",
              border: "1px solid var(--sr-line)", borderRadius: "var(--r-md)",
              transition: "transform .12s ease",
            }}
          >
            <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden><path d="M4 3l9 5-9 5z"/></svg>
            Watch the 4-min demo
          </button>
        </div>
      </div>

      {/* Right: demo thumbnail + stat tiles */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {/* Fake demo video thumbnail - opens the walkthrough */}
        <DemoFrame height={280} showPlay runtime="4:12" onClick={() => setDemoOpen(true)} />

        {/* Stat tiles */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ padding: "16px 18px", border: "1px solid var(--sr-line)", borderRadius: "var(--r-sm)", background: "var(--sr-surface)" }}>
            <div className="mono" style={{ fontSize: 26, fontWeight: 600, letterSpacing: "-0.01em", color: "var(--sr-ink)" }}>10x</div>
            <div className="eyebrow mono" style={{ fontSize: 11, color: "var(--sr-ink-soft)", marginTop: 6 }}>FASTER FIRST-PASS REVIEW</div>
          </div>
          <div style={{ padding: "16px 18px", border: "1px solid var(--sr-line)", borderRadius: "var(--r-sm)", background: "var(--sr-surface)" }}>
            <div className="mono" style={{ fontSize: 26, fontWeight: 600, letterSpacing: "-0.01em", color: "var(--sr-ink)" }}>
              2-3<span style={{ fontSize: 14 }}> weeks</span>
            </div>
            <div className="eyebrow mono" style={{ fontSize: 11, color: "var(--sr-ink-soft)", marginTop: 6 }}>RECLAIMED PER MATTER</div>
          </div>
        </div>
      </div>

      <DocModal assetId={demoOpen ? "review-demo" : null} onClose={() => setDemoOpen(false)}/>
    </section>
  );
}
