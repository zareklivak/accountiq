import { NextRequest, NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import type { SessionData } from "@/lib/types";
import { sessionOptions } from "@/lib/session";
import { buildAccountContext } from "@/lib/account-context";
import { generateBrief, answerQuestion } from "@/lib/anthropic";

// POST: AE-only. Empty body -> meeting-prep brief. { question } -> grounded answer.
export async function POST(req: NextRequest) {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
  if (session.role !== "ae") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let question: string | undefined;
  try {
    const body = (await req.json()) as { question?: unknown };
    if (typeof body?.question === "string") question = body.question;
  } catch {
    // No body or invalid JSON - treat as a brief request.
  }

  const context = await buildAccountContext();

  if (typeof question === "string" && question.trim().length > 0) {
    const answer = await answerQuestion(context, question.trim());
    return NextResponse.json({ answer });
  }

  const brief = await generateBrief(context);
  return NextResponse.json({ brief });
}
