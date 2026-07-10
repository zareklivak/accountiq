"use client";

import { useState } from "react";
import type { ContentAsset, AssetType } from "@/lib/types";
import { DocIcon, PlayIcon, ShieldIcon, ArrowIcon, CheckIcon } from "@/components/Icons";
import DocModal from "@/components/room/DocModal";

type IconComponent = React.ComponentType<React.SVGProps<SVGSVGElement>>;

const KIND_META: Record<string, { Icon: IconComponent; label: string }> = {
  doc:        { Icon: DocIcon,    label: "DOC" },
  demo:       { Icon: PlayIcon,   label: "DEMO" },
  case_study: { Icon: DocIcon,    label: "CASE STUDY" },
  pricing:    { Icon: DocIcon,    label: "PRICING" },
  compliance: { Icon: ShieldIcon, label: "ONE-PAGER" },
};

function getKindMeta(type: AssetType, tags: string[]) {
  if (tags.includes("security") || tags.includes("compliance")) {
    return { Icon: ShieldIcon, label: "ONE-PAGER" };
  }
  return KIND_META[type] ?? KIND_META.doc;
}

function ResourceCard({ asset, onOpen }: { asset: ContentAsset; onOpen: () => void }) {
  const [hovered, setHovered] = useState(false);
  const [opened, setOpened] = useState(false);
  const [loading, setLoading] = useState(false);
  const { Icon, label } = getKindMeta(asset.type, asset.tags);

  async function handleClick() {
    // Open the preview immediately; log the engagement event in the background.
    onOpen();
    setOpened(true);
    if (loading) return;
    setLoading(true);
    try {
      await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assetId: asset.id, type: "click" }),
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      className="focusable"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleClick}
      style={{
        textAlign: "left",
        display: "flex",
        flexDirection: "column",
        gap: 18,
        background: "var(--sr-surface)",
        border: `1px solid ${hovered ? "var(--brand-line)" : "var(--sr-line)"}`,
        borderRadius: "var(--r-md)",
        padding: 22,
        height: "100%",
        boxShadow: hovered ? "var(--shadow-sr)" : "0 1px 2px rgba(26,23,20,0.04)",
        transform: hovered ? "translateY(-2px)" : "none",
        transition: "transform .15s ease, box-shadow .15s ease, border-color .15s",
        position: "relative",
      }}
    >
      {/* Icon + type chip */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{
          display: "inline-flex", alignItems: "center", justifyContent: "center",
          width: 34, height: 34, borderRadius: "var(--r-sm)",
          background: "var(--sr-surface-2)", border: "1px solid var(--sr-line)",
          color: "var(--brand)",
        }}>
          <Icon/>
        </span>
        <span className="eyebrow mono" style={{
          fontSize: 11, padding: "5px 8px", borderRadius: "var(--r-sm)",
          color: "var(--sr-ink-mute)", background: "rgba(26,23,20,0.06)", border: "none",
        }}>
          {label}
        </span>
      </div>

      {/* Title */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ fontSize: 18, lineHeight: 1.25, fontWeight: 600, color: "var(--sr-ink)", letterSpacing: "-0.01em" }}>
          {asset.title}
        </div>
      </div>

      {/* Open / logged footer */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span className="mono" style={{
          fontSize: 11.5, color: hovered ? "var(--brand)" : "var(--sr-ink-soft)",
          letterSpacing: "0.04em", display: "inline-flex", alignItems: "center", gap: 7,
          transition: "color .15s",
        }}>
          {opened ? "OPENED" : loading ? "OPENING..." : "OPEN"}
          <ArrowIcon width={14} height={14}/>
        </span>
        {opened && (
          <span className="mono" style={{
            display: "inline-flex", alignItems: "center", gap: 5,
            color: "var(--sig-green-soft)", fontSize: 11,
          }}>
            <CheckIcon width={13} height={13}/> LOGGED
          </span>
        )}
      </div>
    </button>
  );
}

export default function ResourceCards({ assets }: { assets: ContentAsset[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  return (
    <section style={{ padding: "56px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 26 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <span className="mono" style={{ fontSize: 11, color: "var(--brand)", letterSpacing: "0.1em" }}>02</span>
            <span className="eyebrow mono" style={{ color: "var(--sr-ink-soft)" }}>
              Curated for your evaluation
            </span>
          </div>
          <p style={{ margin: 0, color: "var(--sr-ink-soft)", fontSize: 15, maxWidth: 460 }}>
            Selected for high-volume litigation and review programs. Open any resource - your team can pick up where it left off.
          </p>
        </div>
        <span className="eyebrow mono" style={{ fontSize: 11.5, color: "var(--sr-ink-mute)" }}>
          {assets.length} RESOURCES
        </span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {assets.map((asset) => (
          <ResourceCard key={asset.id} asset={asset} onOpen={() => setActiveId(asset.id)}/>
        ))}
      </div>
      <DocModal assetId={activeId} onClose={() => setActiveId(null)}/>
    </section>
  );
}
