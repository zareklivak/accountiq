import LoginForm, { CredentialHint } from "@/components/LoginForm";
import { AccountIQMark } from "@/components/Icons";

export default function LoginPage() {
  return (
    <main className="linegrid" style={{ background: "var(--ae-bg)", color: "var(--ae-ink)", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ width: "100%", maxWidth: 360 }}>
        {/* AccountIQ wordmark */}
        <div style={{ marginBottom: 40, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <AccountIQMark size={28} color="var(--brand-bright)" accent="var(--brand-bright)"/>
          <p className="mono" style={{ margin: 0, fontSize: 12, color: "var(--ae-ink-mute)", letterSpacing: "0.1em" }}>
            LIVING ACCOUNT DOCUMENT
          </p>
        </div>

        <LoginForm/>
        <CredentialHint/>
      </div>
    </main>
  );
}
