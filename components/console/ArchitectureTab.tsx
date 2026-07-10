import { ArrowIcon } from "@/components/Icons";

function DocSection({ n, title, lead, children }: { n: string; title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <section style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 24, paddingTop: 28, borderTop: "1px solid var(--ae-line)" }}>
      <div style={{ width: 40 }}>
        <span className="mono" style={{ fontSize: 13, color: "var(--brand)", fontWeight: 600 }}>{n}</span>
      </div>
      <div style={{ maxWidth: 720 }}>
        <h3 style={{ margin: "0 0 6px", fontSize: 20, fontWeight: 600, letterSpacing: "-0.015em", color: "var(--ae-ink)" }}>{title}</h3>
        {lead && <p style={{ margin: "0 0 18px", fontSize: 14.5, lineHeight: 1.6, color: "var(--ae-ink-soft)" }}>{lead}</p>}
        {children}
      </div>
    </section>
  );
}

function DataFlow() {
  const nodes = [
    { label: "Sales Room", sub: "prospect click", accent: false },
    { label: "Event store", sub: "KV / in-memory", accent: false },
    { label: "deriveSignal", sub: "rule engine", accent: false },
    { label: "Grounded context", sub: "account snapshot", accent: false },
    { label: "Claude brief", sub: "meeting prep", accent: true },
    { label: "AE Console", sub: "seller view", accent: false },
  ];
  return (
    <div style={{ padding: 20, borderRadius: "var(--r-md)", border: "1px solid var(--ae-line)", background: "var(--ae-bg)" }} className="linegrid">
      <div className="eyebrow mono" style={{ color: "var(--ae-ink-mute)", marginBottom: 16 }}>UNDER THE HOOD - DATA FLOW</div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
        {nodes.map((node, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, flex: "1 1 130px" }}>
            <div style={{
              padding: "12px", borderRadius: "var(--r-sm)", flex: 1,
              border: `1px solid ${node.accent ? "var(--brand-line)" : "var(--ae-line-2)"}`,
              background: node.accent ? "var(--brand-tint)" : "var(--ae-panel-2)",
              textAlign: "center",
            }}>
              <div className="mono" style={{ fontSize: 12, fontWeight: 600, color: node.accent ? "var(--brand)" : "var(--ae-ink)" }}>{node.label}</div>
              <div className="mono" style={{ fontSize: 9.5, color: "var(--ae-ink-mute)", marginTop: 3 }}>{node.sub}</div>
            </div>
            {i < nodes.length - 1 && (
              <span style={{ color: "var(--ae-ink-mute)", flexShrink: 0 }}>
                <ArrowIcon width={20} height={20}/>
              </span>
            )}
          </div>
        ))}
      </div>
      <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px dashed var(--ae-line-2)", display: "flex", alignItems: "center", gap: 10 }}>
        <span className="mono" style={{ fontSize: 11, color: "var(--ae-ink-soft)" }}>FEEDBACK LOOP</span>
        <ArrowIcon width={20} height={20} style={{ color: "var(--ae-ink-mute)" }}/>
        <span className="mono" style={{ fontSize: 11, color: "var(--ae-ink-soft)" }}>each engagement event re-enters deriveSignal and refreshes the signal and the brief</span>
      </div>
    </div>
  );
}

function ModelRow({ entity, shape, home }: { entity: string; shape: string; home: string }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "160px 1fr 190px", gap: 16, padding: "13px 0", borderTop: "1px solid var(--ae-line)", alignItems: "baseline" }}>
      <div className="mono" style={{ fontSize: 13, fontWeight: 600, color: "var(--ae-ink)" }}>{entity}</div>
      <div className="mono" style={{ fontSize: 11.5, color: "var(--ae-ink-mute)", lineHeight: 1.5 }}>{shape}</div>
      <div style={{ fontSize: 12.5, color: "var(--ae-ink-soft)", lineHeight: 1.4 }}>{home}</div>
    </div>
  );
}

function FailureCard({ mode, guardrail }: { mode: string; guardrail: string }) {
  return (
    <div style={{ padding: 18, borderRadius: "var(--r-md)", border: "1px solid var(--ae-line)", background: "var(--ae-panel-2)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 12 }}>
        <span className="mono" style={{
          fontSize: 11, padding: "5px 8px", borderRadius: "var(--r-sm)",
          color: "var(--sig-amber-soft)",
          border: "1px solid color-mix(in srgb, var(--sig-amber) 45%, transparent)",
          background: "color-mix(in srgb, var(--sig-amber) 14%, transparent)",
        }}>FAILURE MODE</span>
      </div>
      <div style={{ fontSize: 15, fontWeight: 600, color: "var(--ae-ink)", marginBottom: 8 }}>{mode}</div>
      <div style={{ display: "flex", gap: 9, alignItems: "flex-start", paddingTop: 12, borderTop: "1px solid var(--ae-line)" }}>
        <svg viewBox="0 0 16 16" width="15" height="15" fill="none" style={{ color: "var(--sig-green-soft)", marginTop: 1, flexShrink: 0 }}>
          <path d="M8 2l5 2v4c0 3-2.2 5-5 6-2.8-1-5-3-5-6V4z" stroke="currentColor" strokeWidth="1.3"/>
        </svg>
        <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5, color: "var(--ae-ink-soft)" }}>
          <span className="mono" style={{ color: "var(--sig-green-soft)", fontSize: 11, letterSpacing: "0.05em" }}>GUARDRAIL </span>
          {guardrail}
        </p>
      </div>
    </div>
  );
}

export default function ArchitectureTab() {
  return (
    <div style={{ padding: "30px 0 64px", maxWidth: 940 }}>
      {/* Header */}
      <div style={{ marginBottom: 26 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="hazard" style={{ width: 54, height: 12, borderRadius: 1 }}/>
          <span className="eyebrow mono" style={{ color: "var(--brand)" }}>Design notes</span>
        </div>
        <h2 style={{ fontSize: 28, fontWeight: 600, letterSpacing: "-0.02em", margin: "16px 0 0", color: "var(--ae-ink)" }}>
          AccountIQ, under the hood
        </h2>
        <p style={{ margin: "10px 0 0", fontSize: 15, lineHeight: 1.6, color: "var(--ae-ink-soft)", maxWidth: 720 }}>
          The design decisions behind this project - how the two surfaces stay in sync, how signals are computed, where the LLM sits, and what is fictional. This is the engineering scope, not a description of any single account.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <DocSection n="01" title="What this is"
          lead="One account record, two synchronized surfaces. The Sales Room is the prospect-facing microsite a champion forwards internally. The AE Console is the seller-facing intelligence view over the same account. The core loop: a prospect opens a resource in the Sales Room, an engagement event is written, and the Console recomputes the signal and the meeting-prep brief from it. The LLM sits at the end of that loop as a grounded narrative layer - it explains the signal, it does not invent it.">
          <DataFlow/>
        </DocSection>

        <DocSection n="02" title="Data model"
          lead="Static records seed the repo. Engagement events live in the event store. The derived signal is computed at read time - never persisted, never stale.">
          <div>
            <ModelRow entity="Account" shape="company, stage, ARR, buyingGroup[]" home="Static - lib/seed-data.ts"/>
            <ModelRow entity="Contact" shape="name, role, scope, engagementScore, isNew" home="Static - lib/seed-data.ts"/>
            <ModelRow entity="ContentAsset" shape="type, title, tags[], industry" home="Static - lib/seed-data.ts"/>
            <ModelRow entity="CallRecord" shape="summary, verbatimQuotes[], actionItems[]" home="Static - lib/seed-data.ts"/>
            <ModelRow entity="EngagementEvent" shape="contactId, assetId, type, dwellMs, progressPct" home="Event store - lib/kv.ts"/>
            <ModelRow entity="DerivedSignal" shape="momentum, healthScore, stakeholderCount, recommendedAction" home="Computed - lib/derive-signal.ts"/>
          </div>
          <p style={{ margin: "16px 0 0", fontSize: 13.5, lineHeight: 1.6, color: "var(--ae-ink-soft)" }}>
            The event store (lib/kv.ts) uses @upstash/redis when Redis env vars are present, otherwise an in-memory Map pre-seeded with the demo engagement history - so the app runs fully locally with zero external services.
          </p>
        </DocSection>

        <DocSection n="03" title="How the signal is computed"
          lead="deriveSignal (lib/derive-signal.ts) is a deterministic, explainable rule engine, not a model. Momentum is heating when there is recent activity or a demo watched past 70 percent. Health is a base score plus bounded credit for stakeholder breadth and engagement depth. Stakeholder count is the distinct set of engaged contacts. The recommended action is a small decision tree over those facts - for example, a newly detected security stakeholder who viewed the compliance doc triggers send-the-security-brief. Rules are auditable and testable; a seller can always see why the number moved.">
        </DocSection>

        <DocSection n="04" title="Where the LLM sits"
          lead="One server-side Claude call (lib/anthropic.ts, default model claude-haiku-4-5 for speed and cost, overridable via ACCOUNTIQ_MODEL) turns that structured signal into a seller-ready meeting-prep brief and answers grounded questions about the account. lib/account-context.ts assembles a compact snapshot - account facts, buying group, call quotes, recent events, and the derived signal - and the model is instructed to reason only from it. If ANTHROPIC_API_KEY is unset, or any call errors, both the brief and the Q&A fall back to a deterministic, rule-based response so the demo always works. The LLM is a narrative layer over explainable signals, never the source of truth.">
        </DocSection>

        <DocSection n="05" title="Failure modes and guardrails"
          lead="Three ways an account-intelligence agent can be wrong, each with a guardrail that fails safe.">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
            <FailureCard mode="LLM invents a fact" guardrail="The model reasons only from the assembled account context and is told to say it lacks a detail rather than guess. No key or an error routes to the deterministic fallback brief - never fabricated content."/>
            <FailureCard mode="Prospect sees internal data" guardrail="Scores, notes, briefs, and Q&A are AE-only. The prospect / AE wall is enforced in middleware.ts and at the API-route level, not just with component conditionals - the customer cannot reach /console or the AE-only routes."/>
            <FailureCard mode="Real or confidential data leaks in" guardrail="Every record - firm, people, quotes, logos, and numbers - is invented seed data. No real customer names or confidential information are used anywhere in the app."/>
          </div>
        </DocSection>

        <DocSection n="06" title="This build versus production">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {[
              { label: "THIS BUILD", items: [
                "One seeded account; real logins; the live click-to-signal loop.",
                "Static call intelligence and content library.",
                "One grounded Claude call with a deterministic fallback.",
              ]},
              { label: "PRODUCTION", items: [
                "Wire inputs to a CRM, a call-recording / transcript source, and a tagged content library.",
                "LLM extraction of pains and objections from live transcripts.",
                "New-stakeholder and momentum alerts pushed to the seller.",
              ]},
            ].map(({ label, items }) => (
              <div key={label} style={{ padding: 20, borderRadius: "var(--r-md)", border: "1px solid var(--ae-line)", background: "var(--ae-panel-2)" }}>
                <span className="mono" style={{
                  display: "inline-flex", marginBottom: 14,
                  fontSize: 11, padding: "5px 8px", borderRadius: "var(--r-sm)",
                  color: "var(--sig-green-soft)",
                  border: "1px solid color-mix(in srgb, var(--sig-green) 45%, transparent)",
                  background: "color-mix(in srgb, var(--sig-green) 14%, transparent)",
                }}>
                  {label}
                </span>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.7, color: "var(--ae-ink-soft)" }}>
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p style={{ margin: "18px 0 0", fontSize: 13.5, lineHeight: 1.6, color: "var(--ae-ink-soft)" }}>
            Assumption: in production the inputs above exist and are permissioned. Here they are stubbed with fictional seed data so the full loop runs locally with no external services and no confidential information.
          </p>
        </DocSection>
      </div>
    </div>
  );
}
