import { NextRequest, NextResponse } from "next/server";
import { unsealData } from "iron-session";
import type { SessionData } from "./lib/types";
import { sessionOptions } from "./lib/session";

async function getSessionRole(req: NextRequest): Promise<string | null> {
  const cookie = req.cookies.get(sessionOptions.cookieName);
  if (!cookie?.value) return null;
  try {
    const session = await unsealData<SessionData>(cookie.value, {
      password: sessionOptions.password,
    });
    return session.role ?? null;
  } catch {
    return null;
  }
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Auth API routes handle their own session logic
  if (pathname.startsWith("/api/auth")) return NextResponse.next();

  const role = await getSessionRole(req);

  // Unauthenticated: let login page through, redirect everything else
  if (!role) {
    if (pathname === "/") return NextResponse.next();
    return NextResponse.redirect(new URL("/", req.url));
  }

  // Customer tries to access AE routes
  if (role === "customer" && pathname.startsWith("/console")) {
    return NextResponse.redirect(new URL("/room", req.url));
  }

  // AE tries to access customer-only routes
  if (role === "ae" && pathname.startsWith("/room")) {
    return NextResponse.redirect(new URL("/console", req.url));
  }

  // Authenticated users hitting login page: redirect to their surface
  if (pathname === "/") {
    return NextResponse.redirect(
      new URL(role === "ae" ? "/console" : "/room", req.url)
    );
  }

  // API route guards
  if (pathname === "/api/events") {
    const method = req.method;
    if (method === "POST" && role !== "customer") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    if (method === "GET" && role !== "ae") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }

  // Meeting-prep is AE-only (brief generation + grounded Q&A)
  if (pathname === "/api/meeting-prep" && role !== "ae") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/room/:path*", "/console/:path*", "/api/events", "/api/meeting-prep"],
};
