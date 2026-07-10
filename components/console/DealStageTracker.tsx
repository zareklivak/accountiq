"use client";

import { useState } from "react";
import { PIPELINE_STAGES, type PipelineStage, type StageActionItems, type StageItemStatus } from "@/lib/types";

// ---- Helpers ----------------------------------------------------------------

type StageState = "completed" | "current" | "upcoming";

function getState(stage: PipelineStage, current: PipelineStage): StageState {
  const ci = PIPELINE_STAGES.indexOf(current);
  const si = PIPELINE_STAGES.indexOf(stage);
  if (si < ci) return "completed";
  if (si === ci) return "current";
  return "upcoming";
}

// ---- Icons ------------------------------------------------------------------

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" width="11" height="11" fill="none">
      <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square"/>
    </svg>
  );
}

// ---- Stage node (clickable) -------------------------------------------------

function StageNode({
  stage,
  state,
  selected,
  onClick,
}: {
  stage: PipelineStage;
  state: StageState;
  selected: boolean;
  onClick: () => void;
}) {
  const isCompleted = state === "completed";
  const isCurrent   = state === "current";
  const circleSize  = 22;

  const circleBg =
    isCompleted ? "color-mix(in srgb, var(--sig-green) 18%, transparent)"
    : isCurrent  ? "var(--brand)"
    :              "transparent";

  const circleBorder =
    isCompleted ? "color-mix(in srgb, var(--sig-green) 50%, transparent)"
    : isCurrent  ? "var(--brand)"
    :              "var(--ae-line-2)";

  const circleColor = isCompleted ? "var(--sig-green-soft)" : "#fff";

  return (
    <button
      onClick={onClick}
      style={{
        display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        flexShrink: 0, background: "none", border: "none", padding: 0,
        cursor: "pointer",
        // Selected underline tab indicator
        borderBottom: selected ? "2px solid var(--brand)" : "2px solid transparent",
        paddingBottom: 4,
        transition: "border-color .15s",
      }}
    >
      {/* Circle + pulsing ring */}
      <div style={{ position: "relative", width: circleSize, height: circleSize }}>
        {isCurrent && (
          <span style={{
            position: "absolute", inset: -4, borderRadius: "50%",
            border: "1px solid var(--brand-line)",
            background: "var(--brand-tint)",
            animation: "pulseDot 2.4s ease-in-out infinite",
          }}/>
        )}
        <span style={{
          position: "relative", width: circleSize, height: circleSize,
          borderRadius: "50%", background: circleBg,
          border: `1.5px solid ${circleBorder}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: circleColor, flexShrink: 0,
        }}>
          {isCompleted && <CheckIcon/>}
          {isCurrent && <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#fff" }}/>}
          {!isCompleted && !isCurrent && (
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--ae-line-2)" }}/>
          )}
        </span>
      </div>

      {/* Label */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
        <span className="eyebrow mono" style={{
          fontSize: 10, letterSpacing: "0.12em",
          color: selected ? "var(--ae-ink)"
               : isCompleted ? "var(--ae-ink-mute)"
               : isCurrent   ? "var(--ae-ink)"
               :                "var(--ae-ink-mute)",
          opacity: !isCompleted && !isCurrent ? 0.45 : 1,
        }}>
          {stage.toUpperCase()}
        </span>
        {isCurrent && (
          <span className="mono" style={{ fontSize: 9, letterSpacing: "0.08em", color: "var(--brand)", fontWeight: 600 }}>
            CURRENT
          </span>
        )}
      </div>
    </button>
  );
}

// ---- Connector --------------------------------------------------------------

function Connector({ fromState, toState }: { fromState: StageState; toState: StageState }) {
  const solid = (fromState === "completed" && toState === "completed")
             || (fromState === "completed" && toState === "current");
  return (
    <div style={{ flex: 1, display: "flex", alignItems: "center", paddingBottom: 28, paddingLeft: 4, paddingRight: 4 }}>
      {solid ? (
        <div style={{ flex: 1, height: 1, background: "color-mix(in srgb, var(--sig-green) 40%, transparent)" }}/>
      ) : (
        // CSS dashed line via repeating-linear-gradient (border-top doesn't work on div height:1)
        <div style={{ flex: 1, height: 1, backgroundImage: "repeating-linear-gradient(90deg, var(--ae-line-2) 0, var(--ae-line-2) 6px, transparent 6px, transparent 12px)" }}/>
      )}
    </div>
  );
}

// ---- Status row item --------------------------------------------------------

const STATUS_CONFIG: Record<StageItemStatus, { dot: string; label: string; labelColor: string }> = {
  done:     { dot: "var(--sig-green-soft)", label: "DONE",     labelColor: "var(--sig-green-soft)" },
  pending:  { dot: "var(--sig-amber-soft)", label: "PENDING",  labelColor: "var(--sig-amber-soft)" },
  upcoming: { dot: "var(--ae-ink-mute)",    label: "UPCOMING", labelColor: "var(--ae-ink-mute)" },
};

function StageItemRow({ label, owner, status }: { label: string; owner: string; status: StageItemStatus }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <div style={{
      display: "grid", gridTemplateColumns: "auto 1fr auto auto",
      gap: 14, alignItems: "center",
      padding: "12px 16px",
      borderTop: "1px solid var(--ae-line)",
      opacity: status === "upcoming" ? 0.6 : 1,
    }}>
      {/* Status dot */}
      <span style={{ width: 7, height: 7, borderRadius: "50%", background: cfg.dot, flexShrink: 0 }}/>

      {/* Label */}
      <span style={{ fontSize: 13.5, color: "var(--ae-ink)", lineHeight: 1.4 }}>{label}</span>

      {/* Owner chip */}
      <span className="mono" style={{
        fontSize: 11, padding: "3px 8px", borderRadius: "var(--r-sm)",
        color: "var(--ae-ink-soft)", border: "1px solid var(--ae-line-2)",
        background: "var(--ae-panel-3)", whiteSpace: "nowrap",
      }}>
        {owner}
      </span>

      {/* Status chip */}
      <span className="mono" style={{
        fontSize: 10, padding: "3px 7px", borderRadius: "var(--r-sm)",
        color: cfg.labelColor,
        border: `1px solid color-mix(in srgb, ${cfg.dot} 35%, transparent)`,
        background: `color-mix(in srgb, ${cfg.dot} 10%, transparent)`,
        letterSpacing: "0.06em", whiteSpace: "nowrap",
      }}>
        {cfg.label}
      </span>
    </div>
  );
}

// ---- Main export ------------------------------------------------------------

export default function DealStageTracker({
  currentStage,
  stageActionItems,
}: {
  currentStage: PipelineStage;
  stageActionItems: StageActionItems;
}) {
  const [selected, setSelected] = useState<PipelineStage>(currentStage);
  const states = PIPELINE_STAGES.map((s) => getState(s, currentStage));
  const items = stageActionItems[selected];
  const selectedState = getState(selected, currentStage);

  const doneCount    = items.filter((i) => i.status === "done").length;
  const pendingCount = items.filter((i) => i.status === "pending").length;

  return (
    <div style={{
      background: "var(--ae-panel)",
      border: "1px solid var(--ae-line)",
      borderRadius: "var(--r-lg)",
      overflow: "hidden",
    }}>
      {/* Section label + hint */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 28px 0" }}>
        <span className="eyebrow mono" style={{ fontSize: 10, color: "var(--ae-ink-mute)" }}>Pipeline</span>
        <span className="mono" style={{ fontSize: 10, color: "var(--ae-ink-mute)", letterSpacing: "0.04em" }}>
          Click any stage to see its action items
        </span>
      </div>

      {/* Stage row */}
      <div style={{ padding: "14px 28px 0", display: "flex", alignItems: "flex-start" }}>
        {PIPELINE_STAGES.map((stage, i) => (
          <div key={stage} style={{ display: "flex", alignItems: "flex-start", flex: i < PIPELINE_STAGES.length - 1 ? "1" : "none" }}>
            <StageNode
              stage={stage}
              state={states[i]}
              selected={selected === stage}
              onClick={() => setSelected(stage)}
            />
            {i < PIPELINE_STAGES.length - 1 && (
              <Connector fromState={states[i]} toState={states[i + 1]}/>
            )}
          </div>
        ))}
      </div>

      {/* Action items panel */}
      <div style={{ borderTop: "1px solid var(--ae-line)" }}>
        {/* Panel header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px 0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="eyebrow mono" style={{ fontSize: 10, color: "var(--ae-ink-soft)" }}>
              {selected.toUpperCase()} - ACTION ITEMS
            </span>
            <span className="mono" style={{ fontSize: 11, color: "var(--ae-ink-mute)" }}>
              {items.length}
            </span>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {doneCount > 0 && (
              <span className="mono" style={{ fontSize: 10, padding: "2px 7px", borderRadius: "var(--r-sm)", color: "var(--sig-green-soft)", border: "1px solid color-mix(in srgb, var(--sig-green) 35%, transparent)", background: "color-mix(in srgb, var(--sig-green) 10%, transparent)" }}>
                {doneCount} DONE
              </span>
            )}
            {pendingCount > 0 && (
              <span className="mono" style={{ fontSize: 10, padding: "2px 7px", borderRadius: "var(--r-sm)", color: "var(--sig-amber-soft)", border: "1px solid color-mix(in srgb, var(--sig-amber) 35%, transparent)", background: "color-mix(in srgb, var(--sig-amber) 10%, transparent)" }}>
                {pendingCount} PENDING
              </span>
            )}
            {selectedState === "upcoming" && (
              <span className="mono" style={{ fontSize: 10, padding: "2px 7px", borderRadius: "var(--r-sm)", color: "var(--ae-ink-mute)", border: "1px solid var(--ae-line-2)" }}>
                NOT STARTED
              </span>
            )}
          </div>
        </div>

        {/* Items list */}
        <div>
          {items.map((item) => (
            <StageItemRow key={item.id} label={item.label} owner={item.owner} status={item.status}/>
          ))}
        </div>
      </div>
    </div>
  );
}
