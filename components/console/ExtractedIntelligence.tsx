import type { VerbatimQuote } from "@/lib/types";
import { DotIcon } from "@/components/Icons";

type IntelType = "pain" | "goal" | "risk";

function categorize(text: string): { type: IntelType; label: string } {
  const t = text.toLowerCase();
  if (t.includes("security") || t.includes("procurement") || t.includes("privilege") || t.includes("sign"))
    return { type: "risk", label: "RISK GATE" };
  if (t.includes("weeks") || t.includes("first-pass"))
    return { type: "pain", label: "PAIN" };
  return { type: "goal", label: "GOAL" };
}

const CHIP_STYLES: Record<IntelType, { color: string; border: string; bg: string }> = {
  pain: { color: "var(--sig-amber-soft)", border: "color-mix(in srgb, var(--sig-amber) 45%, transparent)", bg: "color-mix(in srgb, var(--sig-amber) 14%, transparent)" },
  goal: { color: "var(--sig-green-soft)", border: "color-mix(in srgb, var(--sig-green) 45%, transparent)", bg: "color-mix(in srgb, var(--sig-green) 14%, transparent)" },
  risk: { color: "var(--ae-ink-soft)", border: "var(--ae-line-2)", bg: "transparent" },
};

export default function ExtractedIntelligence({ quotes }: { quotes: VerbatimQuote[] }) {
  return (
    <section style={{ background: "var(--ae-panel)", border: "1px solid var(--ae-line)", borderRadius: "var(--r-lg)", overflow: "hidden" }}>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 22px", borderBottom: "1px solid var(--ae-line)" }}>
        <span className="eyebrow mono" style={{ color: "var(--ae-ink-soft)" }}>Extracted intelligence</span>
        <span className="mono" style={{ fontSize: 11, color: "var(--ae-ink-mute)" }}>FROM DISCOVERY CALL</span>
      </header>
      <div style={{ padding: 22, display: "flex", flexDirection: "column", gap: 12 }}>
        {quotes.map((quote, i) => {
          const { type, label } = categorize(quote.text);
          const chip = CHIP_STYLES[type];
          return (
            <div key={i} style={{ padding: 18, borderRadius: "var(--r-md)", border: "1px solid var(--ae-line)", background: "var(--ae-panel-2)", display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                <span className="mono" style={{
                  display: "inline-flex", alignItems: "center",
                  fontSize: 11, padding: "5px 8px", borderRadius: "var(--r-sm)",
                  color: chip.color, background: chip.bg, border: `1px solid ${chip.border}`,
                }}>
                  {label}
                </span>
                <span className="mono" style={{ fontSize: 11, color: "var(--ae-ink-soft)" }}>{quote.speaker}</span>
              </div>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.5, color: "var(--ae-ink)", letterSpacing: "-0.005em" }}>
                &ldquo;{quote.text}&rdquo;
              </p>
              <div>
                <span className="mono" style={{
                  display: "inline-flex", alignItems: "center", gap: 6,
                  fontSize: 11, padding: "5px 8px", borderRadius: "var(--r-sm)",
                  color: "var(--ae-ink-soft)", background: "rgba(255,255,255,0.06)", border: "none",
                }}>
                  <DotIcon width={9} height={9} style={{ color: "var(--brand)" }}/>
                  SOURCE {quote.timestamp}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
