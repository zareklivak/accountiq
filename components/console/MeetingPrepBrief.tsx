"use client";

import { useState } from "react";
import { SparkIcon } from "@/components/Icons";

interface Brief {
  headline: string;
  whatChanged: string;
  talkingPoints: string[];
  risks: string[];
  recommendedNextAction: string;
}

type BriefState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "done"; brief: Brief };

type AnswerState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "done"; answer: string };

const panelStyle: React.CSSProperties = {
  background: "var(--ae-panel)",
  border: "1px solid var(--ae-line)",
  borderRadius: "var(--r-lg)",
  overflow: "hidden",
};

const buttonStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "7px 14px",
  fontSize: 12,
  fontWeight: 600,
  letterSpacing: "0.03em",
  background: "var(--brand)",
  color: "#fff",
  border: "1px solid var(--brand)",
  borderRadius: "var(--r-sm)",
  cursor: "pointer",
  whiteSpace: "nowrap",
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="eyebrow mono"
      style={{ color: "var(--ae-ink-mute)", marginBottom: 8 }}
    >
      {children}
    </div>
  );
}

function BulletList({
  items,
  accent,
}: {
  items: string[];
  accent: string;
}) {
  return (
    <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 7 }}>
      {items.map((item, i) => (
        <li key={i} style={{ display: "flex", gap: 9, alignItems: "flex-start" }}>
          <span
            style={{
              width: 5,
              height: 5,
              borderRadius: "50%",
              background: accent,
              flexShrink: 0,
              marginTop: 7,
            }}
          />
          <span style={{ fontSize: 13, lineHeight: 1.5, color: "var(--ae-ink-soft)" }}>
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function MeetingPrepBrief() {
  const [briefState, setBriefState] = useState<BriefState>({ status: "idle" });
  const [question, setQuestion] = useState("");
  const [answerState, setAnswerState] = useState<AnswerState>({ status: "idle" });

  async function generate() {
    setBriefState({ status: "loading" });
    try {
      const res = await fetch("/api/meeting-prep", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const data = (await res.json()) as { brief?: Brief };
      if (!data.brief) throw new Error("No brief returned");
      setBriefState({ status: "done", brief: data.brief });
    } catch (err) {
      setBriefState({
        status: "error",
        message: err instanceof Error ? err.message : "Something went wrong",
      });
    }
  }

  async function ask() {
    const q = question.trim();
    if (!q) return;
    setAnswerState({ status: "loading" });
    try {
      const res = await fetch("/api/meeting-prep", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const data = (await res.json()) as { answer?: string };
      setAnswerState({ status: "done", answer: data.answer ?? "" });
    } catch (err) {
      setAnswerState({
        status: "error",
        message: err instanceof Error ? err.message : "Something went wrong",
      });
    }
  }

  const brief = briefState.status === "done" ? briefState.brief : null;

  return (
    <section style={panelStyle}>
      {/* Header */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 18px",
          borderBottom: "1px solid var(--ae-line)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <span style={{ color: "var(--brand)", display: "inline-flex" }}>
            <SparkIcon />
          </span>
          <span className="eyebrow mono" style={{ color: "var(--ae-ink-soft)" }}>
            AI meeting-prep brief
          </span>
        </div>
        <button
          onClick={generate}
          disabled={briefState.status === "loading"}
          className="mono focusable"
          style={{
            ...buttonStyle,
            opacity: briefState.status === "loading" ? 0.6 : 1,
            cursor: briefState.status === "loading" ? "default" : "pointer",
          }}
        >
          {briefState.status === "loading" ? "Generating..." : "Generate brief"}
        </button>
      </header>

      <div style={{ padding: "16px 18px", display: "flex", flexDirection: "column", gap: 18 }}>
        {/* Brief body */}
        {briefState.status === "idle" && (
          <p className="mono" style={{ margin: 0, fontSize: 12, color: "var(--ae-ink-mute)", lineHeight: 1.6 }}>
            Generate a grounded pre-meeting brief from the latest engagement signals, call notes,
            and buying-group activity for this account.
          </p>
        )}

        {briefState.status === "error" && (
          <p
            className="mono"
            style={{
              margin: 0,
              fontSize: 12,
              color: "var(--sig-amber)",
              lineHeight: 1.6,
            }}
          >
            Could not generate brief: {briefState.message}
          </p>
        )}

        {brief && (
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div>
              <h3
                style={{
                  margin: "0 0 6px",
                  fontSize: 16,
                  fontWeight: 700,
                  color: "var(--ae-ink)",
                  lineHeight: 1.35,
                }}
              >
                {brief.headline}
              </h3>
            </div>

            <div>
              <SectionLabel>What changed</SectionLabel>
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: "var(--ae-ink-soft)" }}>
                {brief.whatChanged}
              </p>
            </div>

            {brief.talkingPoints.length > 0 && (
              <div>
                <SectionLabel>Talking points</SectionLabel>
                <BulletList items={brief.talkingPoints} accent="var(--sig-green)" />
              </div>
            )}

            {brief.risks.length > 0 && (
              <div>
                <SectionLabel>Risks</SectionLabel>
                <BulletList items={brief.risks} accent="var(--sig-amber)" />
              </div>
            )}

            {/* Recommended next action - highlighted */}
            <div
              style={{
                padding: "13px 15px",
                borderRadius: "var(--r-md)",
                border: "1px solid color-mix(in srgb, var(--brand) 40%, transparent)",
                background: "color-mix(in srgb, var(--brand) 8%, var(--ae-panel-2))",
              }}
            >
              <SectionLabel>Recommended next action</SectionLabel>
              <p style={{ margin: 0, fontSize: 13, fontWeight: 600, lineHeight: 1.5, color: "var(--ae-ink)" }}>
                {brief.recommendedNextAction}
              </p>
            </div>
          </div>
        )}

        {/* Divider */}
        <div style={{ borderTop: "1px solid var(--ae-line)", paddingTop: 16 }}>
          <SectionLabel>Ask about this account</SectionLabel>
          <div style={{ display: "flex", gap: 8 }}>
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") ask();
              }}
              placeholder="e.g. Who gates procurement, and what is their concern?"
              className="focusable"
              style={{
                flex: 1,
                minWidth: 0,
                padding: "8px 12px",
                fontSize: 13,
                color: "var(--ae-ink)",
                background: "var(--ae-panel-2)",
                border: "1px solid var(--ae-line)",
                borderRadius: "var(--r-sm)",
              }}
            />
            <button
              onClick={ask}
              disabled={answerState.status === "loading" || question.trim().length === 0}
              className="mono focusable"
              style={{
                ...buttonStyle,
                background: "transparent",
                color: "var(--brand)",
                border: "1px solid color-mix(in srgb, var(--brand) 45%, transparent)",
                opacity:
                  answerState.status === "loading" || question.trim().length === 0 ? 0.5 : 1,
              }}
            >
              {answerState.status === "loading" ? "Asking..." : "Ask"}
            </button>
          </div>

          {answerState.status === "error" && (
            <p
              className="mono"
              style={{ margin: "10px 0 0", fontSize: 12, color: "var(--sig-amber)", lineHeight: 1.6 }}
            >
              {answerState.message}
            </p>
          )}

          {answerState.status === "done" && (
            <div
              style={{
                marginTop: 10,
                padding: "12px 14px",
                borderRadius: "var(--r-md)",
                border: "1px solid var(--ae-line)",
                background: "var(--ae-panel-2)",
              }}
            >
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: "var(--ae-ink-soft)", whiteSpace: "pre-wrap" }}>
                {answerState.answer}
              </p>
            </div>
          )}
        </div>

        {/* Footnote */}
        <p
          className="mono"
          style={{ margin: 0, fontSize: 11, color: "var(--ae-ink-mute)", lineHeight: 1.55 }}
        >
          Powered by Claude - falls back to a rule-based brief when no API key is set.
        </p>
      </div>
    </section>
  );
}
