import { NextRequest, NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { nanoid } from "nanoid";
import type { SessionData, EngagementEvent } from "@/lib/types";
import { sessionOptions } from "@/lib/session";
import { writeEvent, readEvents } from "@/lib/kv";

// POST: customer clicks a resource - write an EngagementEvent
export async function POST(req: NextRequest) {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
  if (session.role !== "customer") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const { assetId, type, dwellMs, progressPct } = body as Partial<EngagementEvent>;

  if (!assetId || !type) {
    return NextResponse.json({ error: "assetId and type required" }, { status: 400 });
  }

  const event: EngagementEvent = {
    id: nanoid(),
    accountId: "harborview",
    contactId: "dana", // customer session is always Dana in this demo
    assetId,
    type,
    timestamp: new Date().toISOString(),
    dwellMs,
    progressPct,
    seeded: false, // live click - will get NEW treatment in console
  };

  await writeEvent(event);
  return NextResponse.json({ ok: true, eventId: event.id });
}

// GET: AE Console polls for latest events and derived signal
export async function GET() {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
  if (session.role !== "ae") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const events = await readEvents("harborview");
  return NextResponse.json({ events });
}
