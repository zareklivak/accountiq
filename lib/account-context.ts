import { harborviewAccount, contacts, callRecord } from "@/lib/seed-data";
import { readEvents } from "@/lib/kv";
import { deriveSignal } from "@/lib/derive-signal";
import type {
  DerivedSignal,
  EngagementEvent,
  VerbatimQuote,
} from "@/lib/types";

// A grounded, plain-data snapshot of the account. Everything the model is
// allowed to reason from lives here - no outside knowledge, no invention.

export interface ContextContact {
  id: string;
  name: string;
  role: string;
  engagementScore: number;
  isNew: boolean;
}

export interface ContextEvent {
  contactId: string;
  assetId: string;
  type: EngagementEvent["type"];
  progressPct?: number;
  seeded: boolean;
}

export interface AccountContext {
  account: {
    company: string;
    industry: string;
    stage: string;
    pipelineStage: string;
    dealValue: number;
    daysInStage: number;
  };
  buyingGroup: ContextContact[];
  call: {
    summary: string;
    quotes: VerbatimQuote[];
  };
  recentEvents: ContextEvent[];
  signal: DerivedSignal;
}

export async function buildAccountContext(): Promise<AccountContext> {
  const events = await readEvents("harborview");
  const signal = deriveSignal(events);

  return {
    account: {
      company: harborviewAccount.company,
      industry: harborviewAccount.industry,
      stage: harborviewAccount.stage,
      pipelineStage: harborviewAccount.pipelineStage,
      dealValue: harborviewAccount.dealValue,
      daysInStage: harborviewAccount.daysInStage,
    },
    buyingGroup: contacts.map((c) => ({
      id: c.id,
      name: c.name,
      role: c.role,
      engagementScore: c.engagementScore,
      isNew: Boolean(c.isNew),
    })),
    call: {
      summary: callRecord.summary,
      quotes: callRecord.verbatimQuotes,
    },
    recentEvents: events.map((e) => ({
      contactId: e.contactId,
      assetId: e.assetId,
      type: e.type,
      progressPct: e.progressPct,
      seeded: e.seeded,
    })),
    signal,
  };
}

// Compact plain-text rendering of the context for the model prompt.
export function formatContextForPrompt(context: AccountContext): string {
  const { account, buyingGroup, call, recentEvents, signal } = context;

  const lines: string[] = [];

  lines.push("ACCOUNT");
  lines.push(
    `Company: ${account.company} (${account.industry})`
  );
  lines.push(
    `Deal stage: ${account.stage} - pipeline ${account.pipelineStage}, ${account.daysInStage} days in stage`
  );
  lines.push(`Deal value: $${account.dealValue.toLocaleString("en-US")} ARR`);
  lines.push("");

  lines.push("BUYING GROUP");
  for (const c of buyingGroup) {
    const flag = c.isNew ? " [NEWLY DETECTED]" : "";
    lines.push(
      `- ${c.name}, ${c.role} - engagement ${c.engagementScore}/100${flag}`
    );
  }
  lines.push("");

  lines.push("DERIVED SIGNAL");
  lines.push(`Momentum: ${signal.momentum}`);
  lines.push(`Health score: ${signal.healthScore}/100`);
  lines.push(`Stakeholders engaged: ${signal.stakeholderCount}`);
  lines.push(`Recommended action: ${signal.recommendedAction}`);
  lines.push("");

  lines.push("LAST CALL SUMMARY");
  lines.push(call.summary);
  lines.push("");

  if (call.quotes.length > 0) {
    lines.push("VERBATIM QUOTES");
    for (const q of call.quotes) {
      lines.push(`- ${q.speaker} (${q.timestamp}): "${q.text}"`);
    }
    lines.push("");
  }

  if (recentEvents.length > 0) {
    lines.push("RECENT ENGAGEMENT EVENTS");
    for (const e of recentEvents) {
      const progress =
        e.progressPct !== undefined ? ` - ${e.progressPct}% progress` : "";
      const live = e.seeded ? "" : " [LIVE]";
      lines.push(
        `- ${e.contactId} ${e.type} ${e.assetId}${progress}${live}`
      );
    }
    lines.push("");
  }

  return lines.join("\n").trim();
}
