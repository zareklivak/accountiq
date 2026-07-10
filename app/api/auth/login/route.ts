import { NextRequest, NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import type { SessionData } from "@/lib/types";
import { sessionOptions, validateCredentials } from "@/lib/session";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { email, password } = body as { email: string; password: string };

  const user = validateCredentials(email, password);
  if (!user) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
  session.role = user.role;
  session.email = user.email;
  session.name = user.name;
  await session.save();

  return NextResponse.json({ role: user.role, name: user.name });
}
