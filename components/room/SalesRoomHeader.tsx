"use client";

import { useRouter } from "next/navigation";
import { AccountIQMark, HarborviewMark } from "@/components/Icons";

export default function SalesRoomHeader({ name }: { name: string }) {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <header style={{
      borderBottom: "1px solid var(--sr-line)",
      background: "color-mix(in srgb, var(--sr-bg) 70%, white)",
      backdropFilter: "blur(8px)",
      position: "sticky",
      top: 0,
      zIndex: 5,
    }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "16px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Co-brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <AccountIQMark/>
          <span className="mono" style={{ color: "var(--sr-ink-mute)", fontSize: 13 }}>×</span>
          <HarborviewMark/>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <span className="eyebrow mono" style={{ fontSize: 11.5, color: "var(--sr-ink-soft)", letterSpacing: "0.04em" }}>
            PREPARED FOR LITIGATION SUPPORT
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span className="mono" style={{ fontSize: 11, color: "var(--sr-ink-mute)" }}>{name}</span>
            <button
              onClick={handleLogout}
              className="mono"
              style={{ fontSize: 12, color: "var(--sr-ink-mute)", background: "none", border: "none", padding: 0 }}
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
