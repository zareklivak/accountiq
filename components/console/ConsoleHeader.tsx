"use client";

import { useRouter } from "next/navigation";
import { AccountIQMark } from "@/components/Icons";

export default function ConsoleHeader({ name }: { name: string }) {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <header style={{
      borderBottom: "1px solid var(--ae-line)",
      background: "var(--ae-panel)",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "16px 28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <AccountIQMark color="var(--brand-bright)" accent="var(--brand-bright)"/>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span className="mono" style={{ fontSize: 11, color: "var(--ae-ink-mute)" }}>{name}</span>
          <button
            onClick={handleLogout}
            className="mono"
            style={{ fontSize: 12, color: "var(--ae-ink-mute)", background: "none", border: "none", padding: 0 }}
          >
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
