"use client";

import { useEffect, useRef } from "react";
import { MOCK_DOCS } from "@/lib/mock-docs";
import DemoFrame from "@/components/room/DemoFrame";

export default function DocModal({
  assetId,
  onClose,
}: {
  assetId: string | null;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const doc = assetId ? MOCK_DOCS[assetId] : null;
  const open = Boolean(doc);

  // Escape to close + lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!doc) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={doc.title}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        display: "grid",
        placeItems: "start center",
        padding: "clamp(16px, 5vh, 64px) 16px",
        background: "rgba(8,37,43,0.55)",
        backdropFilter: "blur(3px)",
        WebkitBackdropFilter: "blur(3px)",
        overflowY: "auto",
        animation: "flashIn 0.25s ease",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="thin-scroll"
        style={{
          width: "100%",
          maxWidth: 760,
          background: "var(--sr-surface)",
          color: "var(--sr-ink)",
          border: "1px solid var(--sr-line)",
          borderRadius: "var(--r-lg)",
          boxShadow: "0 24px 70px rgba(8,37,43,0.4)",
          overflow: "hidden",
          animation: "slideDown 0.28s ease",
        }}
      >
        {/* Header */}
        <div style={{
          display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16,
          padding: "22px 26px 18px", borderBottom: "1px solid var(--sr-line)",
          background: "var(--sr-surface-2)",
        }}>
          <div style={{ minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <span className="stamp">{doc.eyebrow}</span>
              <span className="mono" style={{ fontSize: 11.5, color: "var(--sr-ink-mute)", letterSpacing: "0.03em" }}>
                {doc.meta}
              </span>
            </div>
            <h2 className="display" style={{
              margin: 0, fontSize: "clamp(22px, 3vw, 28px)", lineHeight: 1.18,
              color: "var(--sr-ink)", fontWeight: 600, maxWidth: 560,
            }}>
              {doc.title}
            </h2>
          </div>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close preview"
            className="focusable"
            style={{
              flexShrink: 0, width: 34, height: 34, display: "grid", placeItems: "center",
              borderRadius: "var(--r-sm)", border: "1px solid var(--sr-line)",
              background: "var(--sr-surface)", color: "var(--sr-ink-soft)",
            }}
          >
            <svg viewBox="0 0 16 16" width="15" height="15" fill="none" aria-hidden>
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: "26px 26px 30px" }}>
          <p style={{ margin: "0 0 24px", fontSize: 17, lineHeight: 1.55, color: "var(--sr-ink-soft)" }}>
            {doc.summary}
          </p>

          {doc.kind === "video" ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <DemoFrame height={300} showPlay runtime="4:12" />
              <div>
                <div className="eyebrow mono" style={{ color: "var(--sr-ink-mute)", marginBottom: 12 }}>
                  In this walkthrough
                </div>
                <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column" }}>
                  {doc.chapters?.map((c) => (
                    <li key={c.time} style={{
                      display: "grid", gridTemplateColumns: "56px 1fr", gap: 14, alignItems: "baseline",
                      padding: "11px 0", borderTop: "1px solid var(--sr-line-soft)",
                    }}>
                      <span className="mono" style={{ fontSize: 12.5, color: "var(--brand)", fontWeight: 600 }}>{c.time}</span>
                      <span style={{ fontSize: 14.5, color: "var(--sr-ink)", lineHeight: 1.45 }}>{c.label}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
              {doc.sections?.map((s) => (
                <section key={s.heading}>
                  <h3 className="display" style={{
                    margin: "0 0 10px", fontSize: 19, fontWeight: 600, color: "var(--sr-ink)", letterSpacing: "-0.005em",
                  }}>
                    {s.heading}
                  </h3>
                  {s.paras?.map((p, i) => (
                    <p key={i} style={{ margin: i === 0 ? 0 : "12px 0 0", fontSize: 15.5, lineHeight: 1.65, color: "var(--sr-ink-soft)" }}>
                      {p}
                    </p>
                  ))}
                  {s.bullets && (
                    <ul style={{ margin: "6px 0 0", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 9 }}>
                      {s.bullets.map((b) => (
                        <li key={b} style={{ display: "grid", gridTemplateColumns: "18px 1fr", gap: 8, fontSize: 15, lineHeight: 1.5, color: "var(--sr-ink-soft)" }}>
                          <svg viewBox="0 0 16 16" width="15" height="15" fill="none" style={{ marginTop: 3, color: "var(--brand)" }} aria-hidden>
                            <path d="M3 8.5l3 3 7-7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          )}
        </div>

        {/* Footer - ties the doc to the account, exhibit-stamp style */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12,
          padding: "16px 26px", borderTop: "1px solid var(--sr-line)", background: "var(--sr-surface-2)",
        }}>
          <span className="mono" style={{ fontSize: 11.5, color: "var(--sr-ink-mute)", letterSpacing: "0.03em" }}>
            Prepared for Harborview &amp; Crane LLP
          </span>
          <button
            onClick={onClose}
            className="focusable"
            style={{
              padding: "9px 18px", fontSize: 13.5, fontWeight: 600,
              background: "var(--brand)", color: "#fff",
              border: "1px solid var(--brand)", borderRadius: "var(--r-sm)",
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
