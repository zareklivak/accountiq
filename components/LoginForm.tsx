"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowIcon } from "@/components/Icons";

function CopyChip({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  function copy() {
    navigator.clipboard.writeText(value).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }
  return (
    <button
      onClick={copy}
      className="mono focusable"
      style={{
        padding: "2px 8px", fontSize: 11, borderRadius: "var(--r-sm)",
        background: copied ? "color-mix(in srgb, var(--sig-green) 14%, transparent)" : "var(--ae-panel-3)",
        border: `1px solid ${copied ? "color-mix(in srgb, var(--sig-green) 35%, transparent)" : "var(--ae-line-2)"}`,
        color: copied ? "var(--sig-green-soft)" : "var(--ae-ink-soft)",
        cursor: "pointer", transition: "all 0.15s", fontFamily: "inherit",
      }}
    >
      {copied ? "✓ copied" : value}
    </button>
  );
}

export function CredentialHint() {
  const accounts = [
    { role: "Customer", email: "dana@harborviewcrane.com", password: "harbor2026" },
    { role: "AE",       email: "ae@accountiq.com",         password: "accountiq2026" },
  ];
  return (
    <div style={{
      marginTop: 32, padding: 16,
      border: "1px solid var(--ae-line)", borderRadius: "var(--r-md)",
      background: "var(--ae-panel-2)",
    }}>
      <p className="eyebrow mono" style={{ margin: "0 0 10px", color: "var(--ae-ink-mute)", fontSize: 10 }}>
        DEMO ACCOUNTS
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {accounts.map((a) => (
          <div key={a.role} style={{ display: "flex", alignItems: "center", gap: 7, flexWrap: "wrap" }}>
            <span className="mono" style={{ fontSize: 11, color: "var(--ae-ink-mute)", minWidth: 54 }}>{a.role}</span>
            <CopyChip value={a.email}/>
            <CopyChip value={a.password}/>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    setLoading(false);
    if (!res.ok) { setError("Invalid email or password."); return; }

    const { role } = await res.json();
    router.push(role === "ae" ? "/console" : "/room");
  }

  const inputStyle = {
    width: "100%", borderRadius: "var(--r-md)",
    border: "1px solid var(--ae-line-2)", background: "var(--ae-panel-2)",
    padding: "12px 14px", fontSize: 13.5, color: "var(--ae-ink)",
    fontFamily: "var(--font-geist-mono, monospace)",
    outline: "none", transition: "border-color .15s",
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div>
        <label className="eyebrow mono" style={{ display: "block", fontSize: 10, color: "var(--ae-ink-mute)", marginBottom: 8 }}>
          EMAIL
        </label>
        <input
          type="email" autoComplete="email" required
          value={email} onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          style={{ ...inputStyle }}
          onFocus={(e) => (e.target.style.borderColor = "var(--brand)")}
          onBlur={(e) => (e.target.style.borderColor = "var(--ae-line-2)")}
        />
      </div>

      <div>
        <label className="eyebrow mono" style={{ display: "block", fontSize: 10, color: "var(--ae-ink-mute)", marginBottom: 8 }}>
          PASSWORD
        </label>
        <input
          type="password" autoComplete="current-password" required
          value={password} onChange={(e) => setPassword(e.target.value)}
          placeholder="password"
          style={{ ...inputStyle }}
          onFocus={(e) => (e.target.style.borderColor = "var(--brand)")}
          onBlur={(e) => (e.target.style.borderColor = "var(--ae-line-2)")}
        />
      </div>

      {error && (
        <p className="mono" style={{ margin: 0, fontSize: 12, color: "var(--brand)" }}>{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="focusable"
        style={{
          display: "flex", alignItems: "center", justifyContent: "center", gap: 9,
          width: "100%", padding: "13px 20px", fontSize: 13.5, fontWeight: 600,
          background: loading ? "var(--brand-press)" : "var(--brand)",
          color: "#fff", border: "1px solid var(--brand)",
          borderRadius: "var(--r-md)", transition: "background .12s",
          opacity: loading ? 0.8 : 1,
        }}
      >
        {loading ? "Signing in..." : "Sign in"}
        {!loading && <ArrowIcon/>}
      </button>
    </form>
  );
}
