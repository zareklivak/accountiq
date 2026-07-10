"use client";

import { useState, useRef } from "react";

// ---- Pricing constants -------------------------------------------------------
// Seeded to land at $240k ARR with defaults (matching deal data)

const PLATFORM_BASE  = 120_000;
const SEAT_PRICE     = 12_000;
const SEAT_MIN       = 1;
const SEAT_MAX       = 20;
const SECURITY_PRICE = 36_000;

type Retention = "30" | "90" | "365";
type Support   = "standard" | "priority";

const RETENTION_OPTIONS: { value: Retention; label: string; price: number }[] = [
  { value: "30",  label: "30 days",  price: 0 },
  { value: "90",  label: "90 days",  price: 12_000 },
  { value: "365", label: "365 days", price: 24_000 },
];

const SUPPORT_OPTIONS: { value: Support; label: string; price: number }[] = [
  { value: "standard", label: "Standard", price: 0 },
  { value: "priority", label: "Priority",  price: 24_000 },
];

function fmt(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency", currency: "USD", maximumFractionDigits: 0,
  }).format(n);
}

// ---- Primitives --------------------------------------------------------------

function RowDivider() {
  return <div style={{ height: 1, background: "var(--sr-line)" }} />;
}

function Stepper({
  value, min, max, onChange,
}: {
  value: number; min: number; max: number; onChange: (n: number) => void;
}) {
  const atMin = value <= min;
  const atMax = value >= max;
  const btnBase: React.CSSProperties = {
    width: 34, height: 34, background: "none", border: "none",
    fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center",
    transition: "opacity 0.15s",
  };
  return (
    <div style={{
      display: "inline-flex", alignItems: "center",
      border: "1px solid var(--sr-line)", borderRadius: "var(--r-md)", overflow: "hidden",
    }}>
      <button
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={atMin}
        style={{ ...btnBase, cursor: atMin ? "default" : "pointer", opacity: atMin ? 0.3 : 1, color: "var(--sr-ink)" }}
      >−</button>
      <span className="mono" style={{
        minWidth: 72, textAlign: "center", fontSize: 13, fontWeight: 600, color: "var(--sr-ink)",
        borderLeft: "1px solid var(--sr-line)", borderRight: "1px solid var(--sr-line)",
        lineHeight: "34px", whiteSpace: "nowrap", padding: "0 6px",
      }}>
        {value} {value === 1 ? "seat" : "seats"}
      </span>
      <button
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={atMax}
        style={{ ...btnBase, cursor: atMax ? "default" : "pointer", opacity: atMax ? 0.3 : 1, color: "var(--sr-ink)" }}
      >+</button>
    </div>
  );
}

function SegmentedControl<T extends string>({
  options, value, onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div style={{
      display: "inline-flex",
      border: "1px solid var(--sr-line)", borderRadius: "var(--r-md)", overflow: "hidden",
    }}>
      {options.map((opt, i) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            style={{
              padding: "6px 16px", fontSize: 13, fontWeight: active ? 600 : 400,
              background: active ? "var(--sr-card-dark)" : "transparent",
              color: active ? "#fff" : "var(--sr-ink-mute)",
              border: "none",
              borderLeft: i > 0 ? "1px solid var(--sr-line)" : "none",
              cursor: "pointer",
              transition: "background 0.15s, color 0.15s",
            }}
          >{opt.label}</button>
        );
      })}
    </div>
  );
}

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      onClick={onToggle}
      style={{
        width: 42, height: 24, borderRadius: 12, border: "none", padding: 0,
        background: on
          ? "var(--sig-green)"
          : "color-mix(in srgb, var(--sr-ink) 18%, transparent)",
        cursor: "pointer", position: "relative", flexShrink: 0,
        transition: "background 0.2s",
      }}
    >
      <span style={{
        position: "absolute", top: 4, left: on ? 22 : 4,
        width: 16, height: 16, borderRadius: "50%", background: "#fff",
        boxShadow: "0 1px 3px rgba(0,0,0,0.22)",
        transition: "left 0.2s",
      }}/>
    </button>
  );
}

// ---- Main -------------------------------------------------------------------

export default function PricingModule() {
  const [seats,     setSeats]     = useState(5);
  const [retention, setRetention] = useState<Retention>("365");
  const [security,  setSecurity]  = useState(true);
  const [support,   setSupport]   = useState<Support>("standard");
  const firedRef = useRef(false);

  // Fire once on first interaction so AE console can see pricing engagement
  function track() {
    if (firedRef.current) return;
    firedRef.current = true;
    fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ assetId: "pricing-configurator", type: "view" }),
    }).catch(() => {});
  }

  function handleSeats(n: number)     { track(); setSeats(n); }
  function handleRetention(v: string) { track(); setRetention(v as Retention); }
  function handleSecurity()           { track(); setSecurity((p) => !p); }
  function handleSupport(v: string)   { track(); setSupport(v as Support); }

  const retentionPrice = RETENTION_OPTIONS.find((o) => o.value === retention)?.price ?? 0;
  const supportPrice   = SUPPORT_OPTIONS.find((o) => o.value === support)?.price ?? 0;
  const total = PLATFORM_BASE + seats * SEAT_PRICE + retentionPrice + (security ? SECURITY_PRICE : 0) + supportPrice;

  return (
    <section style={{ padding: "56px 0" }}>
      {/* Section eyebrow */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <span className="mono" style={{ fontSize: 11, color: "var(--brand)", letterSpacing: "0.1em" }}>04</span>
        <span className="eyebrow mono" style={{ color: "var(--sr-ink-soft)" }}>Pricing</span>
      </div>

      {/* Heading */}
      <div style={{ marginBottom: 28, maxWidth: 560 }}>
        <h2 style={{ margin: "0 0 8px", fontSize: 24, fontWeight: 600, color: "var(--sr-ink)", letterSpacing: "-0.02em", lineHeight: 1.2 }}>
          Pre-pilot estimate
        </h2>
        <p style={{ margin: 0, fontSize: 14.5, color: "var(--sr-ink-soft)", lineHeight: 1.6 }}>
          Scoped for your evaluation phase. Adjust below to match your program - the total updates as you go.
        </p>
      </div>

      {/* Configurator card */}
      <div style={{
        background: "var(--sr-surface)",
        border: "1px solid var(--sr-line)",
        borderRadius: "var(--r-lg)",
        overflow: "hidden",
        maxWidth: 680,
      }}>

        {/* Platform base (fixed) */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px" }}>
          <div>
            <div style={{ fontSize: 14.5, fontWeight: 600, color: "var(--sr-ink)", marginBottom: 3 }}>Platform base</div>
            <div style={{ fontSize: 12.5, color: "var(--sr-ink-mute)" }}>Processing, review workspace, and analytics</div>
          </div>
          <span className="mono" style={{ fontSize: 14, fontWeight: 600, color: "var(--sr-ink)", whiteSpace: "nowrap", marginLeft: 24 }}>
            {fmt(PLATFORM_BASE)} / yr
          </span>
        </div>

        <RowDivider/>

        {/* Reviewer seats */}
        <div style={{ padding: "20px 24px" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 14.5, fontWeight: 600, color: "var(--sr-ink)", marginBottom: 3 }}>Reviewer seats</div>
              <div style={{ fontSize: 12.5, color: "var(--sr-ink-mute)" }}>{fmt(SEAT_PRICE)} per seat / yr</div>
            </div>
            <span className="mono" style={{ fontSize: 14, fontWeight: 600, color: "var(--sr-ink)", whiteSpace: "nowrap", marginLeft: 24 }}>
              {fmt(seats * SEAT_PRICE)} / yr
            </span>
          </div>
          <Stepper value={seats} min={SEAT_MIN} max={SEAT_MAX} onChange={handleSeats}/>
        </div>

        <RowDivider/>

        {/* Data retention */}
        <div style={{ padding: "20px 24px" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 14.5, fontWeight: 600, color: "var(--sr-ink)", marginBottom: 3 }}>Matter data retention</div>
              <div style={{ fontSize: 12.5, color: "var(--sr-ink-mute)" }}>Matter data retained and instantly searchable</div>
            </div>
            <span className="mono" style={{ fontSize: 14, fontWeight: 600, color: "var(--sr-ink)", whiteSpace: "nowrap", marginLeft: 24 }}>
              {retentionPrice === 0 ? "Included" : `${fmt(retentionPrice)} / yr`}
            </span>
          </div>
          <SegmentedControl options={RETENTION_OPTIONS} value={retention} onChange={handleRetention}/>
        </div>

        <RowDivider/>

        {/* SOC 2 / dedicated tenant */}
        <div style={{ padding: "20px 24px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14.5, fontWeight: 600, color: "var(--sr-ink)", marginBottom: 3 }}>
                SOC 2 / dedicated tenant
              </div>
              <div style={{ fontSize: 12.5, color: "var(--sr-ink-mute)", lineHeight: 1.45 }}>
                {security
                  ? "Dedicated single-tenant environment, SOC 2 Type II reporting - pre-enabled"
                  : "Not included - required for firms with strict data-isolation requirements"}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginLeft: 24, flexShrink: 0 }}>
              <span className="mono" style={{
                fontSize: 14, fontWeight: 600, whiteSpace: "nowrap",
                color: security ? "var(--sr-ink)" : "var(--sr-ink-mute)",
              }}>
                {security ? `${fmt(SECURITY_PRICE)} / yr` : "-"}
              </span>
              <Toggle on={security} onToggle={handleSecurity}/>
            </div>
          </div>
        </div>

        <RowDivider/>

        {/* Support tier */}
        <div style={{ padding: "20px 24px" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 14.5, fontWeight: 600, color: "var(--sr-ink)", marginBottom: 3 }}>Support tier</div>
              <div style={{ fontSize: 12.5, color: "var(--sr-ink-mute)" }}>
                {support === "priority"
                  ? "Dedicated Slack channel, 2-hour response SLA, named CSM"
                  : "Email support, next-business-day SLA"}
              </div>
            </div>
            <span className="mono" style={{ fontSize: 14, fontWeight: 600, color: "var(--sr-ink)", whiteSpace: "nowrap", marginLeft: 24 }}>
              {supportPrice === 0 ? "Included" : `+${fmt(supportPrice)} / yr`}
            </span>
          </div>
          <SegmentedControl options={SUPPORT_OPTIONS} value={support} onChange={handleSupport}/>
        </div>

        <RowDivider/>

        {/* Total */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "22px 24px",
          background: "var(--sr-surface-2)",
        }}>
          <div>
            <div className="eyebrow mono" style={{ fontSize: 10, color: "var(--sr-ink-mute)", marginBottom: 5 }}>
              Estimated annual investment
            </div>
            <div style={{ fontSize: 13, color: "var(--sr-ink-soft)" }}>
              Pilot pricing confirmed during technical deep-dive
            </div>
          </div>
          <div style={{ textAlign: "right", marginLeft: 24, flexShrink: 0 }}>
            <span className="mono" style={{ fontSize: 28, fontWeight: 700, color: "var(--sr-ink)", letterSpacing: "-0.02em" }}>
              {fmt(total)}
            </span>
            <span style={{ fontSize: 14, color: "var(--sr-ink-mute)", marginLeft: 6 }}>/yr</span>
          </div>
        </div>
      </div>

      {/* Footnote */}
      <p style={{ margin: "14px 0 0", fontSize: 12.5, color: "var(--sr-ink-mute)", maxWidth: 680 }}>
        List prices. Volume discounts and multi-program pricing are discussed during pilot scoping.
      </p>
    </section>
  );
}
