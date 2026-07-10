"use client";

import { useState, useEffect, useRef } from "react";
import { SparkIcon } from "@/components/Icons";

const ACTIONS = [
  {
    rank: "01",
    title: "Send the security whitepaper and propose pilot scope",
    why: "Priya just entered the deal and viewed the security and compliance one-pager",
    steps: [
      "Drafting cover email to Priya Anand (InfoSec & Procurement)...",
      "Attaching security whitepaper and compliance one-pager...",
      "Proposing 30-day pilot scope with success criteria...",
    ],
    done: "Drafted and ready for your review - not sent",
  },
  {
    rank: "02",
    title: "Book the technical deep-dive with the review team",
    why: "Marcus is heating on the legacy migration doc",
    steps: [
      "Scanning Marcus Feld calendar for open slots this week...",
      "Cross-referencing Dana Whitfield availability...",
      "Drafting invite with technical agenda and AccountIQ sandbox...",
    ],
    done: "Calendar invite drafted, pending your approval",
  },
  {
    rank: "03",
    title: "Share pilot success criteria with the buying group",
    why: "Deal is at Evaluation, 18 days in stage - pilot criteria unset",
    steps: [
      "Pulling Evaluation stage context and engagement history...",
      "Generating success criteria for high-volume document review workload...",
      "Drafting group summary for Dana, Marcus, and Priya...",
    ],
    done: "Success criteria doc ready, pending your approval",
  },
] as const;

const STEP_DELAY_MS = 1300;

type RunState =
  | { status: "idle" }
  | { status: "running"; completedSteps: number }
  | { status: "done" };

function ActionRow({ action }: { action: (typeof ACTIONS)[number] }) {
  const [run, setRun] = useState<RunState>({ status: "idle" });
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  function clearTimers() {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }

  useEffect(() => () => { clearTimers(); }, []);

  function launch() {
    if (run.status !== "idle") return;
    clearTimers();
    setRun({ status: "running", completedSteps: 0 });

    action.steps.forEach((_, i) => {
      const t = setTimeout(() => {
        setRun((prev) =>
          prev.status === "running"
            ? { status: "running", completedSteps: i + 1 }
            : prev
        );
      }, STEP_DELAY_MS * (i + 1));
      timersRef.current.push(t);
    });

    const doneTimer = setTimeout(() => {
      setRun({ status: "done" });
    }, STEP_DELAY_MS * (action.steps.length + 1));
    timersRef.current.push(doneTimer);
  }

  function reset() {
    clearTimers();
    setRun({ status: "idle" });
  }

  const isIdle = run.status === "idle";
  const isRunning = run.status === "running";
  const isDone = run.status === "done";

  return (
    <div
      style={{
        padding: "14px 16px",
        borderRadius: "var(--r-md)",
        border: `1px solid ${
          isDone
            ? "color-mix(in srgb, var(--sig-green) 32%, transparent)"
            : isRunning
            ? "color-mix(in srgb, var(--brand) 28%, transparent)"
            : "var(--ae-line)"
        }`,
        background: isDone
          ? "color-mix(in srgb, var(--sig-green) 5%, var(--ae-panel-2))"
          : isRunning
          ? "color-mix(in srgb, var(--brand) 4%, var(--ae-panel-2))"
          : "var(--ae-panel-2)",
        transition: "border-color 0.3s ease, background 0.3s ease",
      }}
    >
      {/* Row header */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12, justifyContent: "space-between" }}>
        <div style={{ display: "flex", gap: 11, alignItems: "flex-start", flex: 1, minWidth: 0 }}>
          <span
            className="mono"
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.06em",
              flexShrink: 0,
              marginTop: 2,
              color: action.rank === "01" ? "var(--brand)" : "var(--ae-ink-mute)",
            }}
          >
            {action.rank}
          </span>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--ae-ink)", lineHeight: 1.35, marginBottom: 5 }}>
              {action.title}
            </div>
            <div className="mono" style={{ fontSize: 11, color: "var(--ae-ink-mute)", lineHeight: 1.4 }}>
              <span style={{ color: "var(--sig-amber-soft)", marginRight: 5 }}>↳</span>
              {action.why}
            </div>
          </div>
        </div>

        {/* CTA */}
        {isIdle && (
          <button
            onClick={launch}
            className="mono focusable"
            style={{
              flexShrink: 0,
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              padding: "5px 11px",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.04em",
              background: "var(--brand)",
              color: "#fff",
              border: "1px solid var(--brand)",
              borderRadius: "var(--r-sm)",
              whiteSpace: "nowrap",
            }}
          >
            Launch agent
            <svg viewBox="0 0 12 12" width="10" height="10" fill="none">
              <path d="M2 6h7M6.5 2.5l3.5 3.5-3.5 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="square" />
            </svg>
          </button>
        )}

        {isRunning && (
          <span
            className="mono"
            style={{
              flexShrink: 0,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "5px 11px",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.04em",
              color: "var(--brand)",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "var(--brand)",
                animation: "pulseDot 1s ease-in-out infinite",
                display: "inline-block",
                flexShrink: 0,
              }}
            />
            Running
          </span>
        )}

        {isDone && (
          <button
            onClick={reset}
            className="mono focusable"
            style={{
              flexShrink: 0,
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              padding: "5px 11px",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.04em",
              color: "var(--sig-green-soft)",
              background: "transparent",
              border: "1px solid color-mix(in srgb, var(--sig-green) 32%, transparent)",
              borderRadius: "var(--r-sm)",
            }}
          >
            <svg viewBox="0 0 12 12" width="10" height="10" fill="none">
              <path d="M2 6.5l2.5 2.5 5.5-5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
            </svg>
            Done
          </button>
        )}
      </div>

      {/* Step log */}
      {(isRunning || isDone) && (
        <div
          style={{
            marginTop: 12,
            paddingTop: 12,
            borderTop: "1px solid var(--ae-line)",
            display: "flex",
            flexDirection: "column",
            gap: 7,
          }}
        >
          {action.steps.map((step, i) => {
            const completed =
              isDone || (run.status === "running" && i < run.completedSteps);
            const active =
              run.status === "running" && i === run.completedSteps - 1;
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    flexShrink: 0,
                    background: completed ? "var(--sig-green-soft)" : "var(--ae-ink-mute)",
                    boxShadow: active
                      ? "0 0 0 3px color-mix(in srgb, var(--sig-green) 22%, transparent)"
                      : "none",
                    transition: "background 0.3s ease, box-shadow 0.3s ease",
                  }}
                />
                <span
                  className="mono"
                  style={{
                    fontSize: 11,
                    lineHeight: 1.4,
                    color: completed ? "var(--ae-ink-soft)" : "var(--ae-ink-mute)",
                    transition: "color 0.3s ease",
                  }}
                >
                  {step}
                </span>
              </div>
            );
          })}

          {isDone && (
            <div style={{ marginTop: 4, display: "flex", alignItems: "center", gap: 8 }}>
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "var(--sig-green-soft)",
                  flexShrink: 0,
                }}
              />
              <span
                className="mono"
                style={{ fontSize: 11, fontWeight: 600, color: "var(--sig-green-soft)" }}
              >
                {action.done}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function AgentQueue() {
  return (
    <section
      style={{
        background: "var(--ae-panel)",
        border: "1px solid var(--ae-line)",
        borderRadius: "var(--r-lg)",
        overflow: "hidden",
      }}
    >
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
            Agentic queue
          </span>
        </div>
      </header>

      {/* Disclaimer */}
      <div
        style={{
          padding: "9px 18px",
          borderBottom: "1px solid var(--ae-line)",
          background: "color-mix(in srgb, var(--brand) 3%, transparent)",
        }}
      >
        <p
          className="mono"
          style={{ margin: 0, fontSize: 11, color: "var(--ae-ink-mute)", lineHeight: 1.55 }}
        >
          In production these actions execute via agentic infrastructure on your approval.
          This demo is fully local - no real calls are made.
        </p>
      </div>

      {/* Actions */}
      <div style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: 9 }}>
        {ACTIONS.map((action) => (
          <ActionRow key={action.rank} action={action} />
        ))}
      </div>
    </section>
  );
}
