import type { SessionOptions } from "iron-session";
import type { SessionData } from "./types";

export const sessionOptions: SessionOptions = {
  password:
    process.env.SESSION_SECRET || "accountiq-demo-fallback-secret-32chars",
  cookieName: "accountiq-session",
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    maxAge: 60 * 60 * 24, // 24 hours - enough for a demo day
    sameSite: "lax",
  },
};

// Two fixed demo accounts. No signup flow.
const ACCOUNTS: Record<string, { password: string } & SessionData> = {
  "dana@harborviewcrane.com": {
    password: "harbor2026",
    role: "customer",
    email: "dana@harborviewcrane.com",
    name: "Dana Whitfield",
  },
  "ae@accountiq.com": {
    password: "accountiq2026",
    role: "ae",
    email: "ae@accountiq.com",
    name: "AE - AccountIQ",
  },
};

export function validateCredentials(
  email: string,
  password: string
): SessionData | null {
  const account = ACCOUNTS[email.toLowerCase()];
  if (!account || account.password !== password) return null;
  return { role: account.role, email: account.email, name: account.name };
}
