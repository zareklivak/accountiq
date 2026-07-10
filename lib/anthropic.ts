import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import type { AccountContext } from "@/lib/account-context";
import { formatContextForPrompt } from "@/lib/account-context";

// Haiku 4.5 by default: fastest and cheapest tier ($1/$5 per M tokens), plenty
// capable for grounded summarization + Q&A over a small context. Override with
// ACCOUNTIQ_MODEL (e.g. claude-sonnet-5 or claude-opus-4-8) for a richer brief.
const MODEL = process.env.ACCOUNTIQ_MODEL || "claude-haiku-4-5";

export interface Brief {
  headline: string;
  whatChanged: string;
  talkingPoints: string[];
  risks: string[];
  recommendedNextAction: string;
}

export function hasApiKey(): boolean {
  return !!process.env.ANTHROPIC_API_KEY;
}

// PURE, no-network deterministic fallback. Also unit-tested elsewhere - keep importable.
export function buildFallbackBrief(context: AccountContext): Brief {
  const { account, buyingGroup, call, signal } = context;

  const champion = buyingGroup.find((c) => c.engagementScore >= 70);
  const skeptic = buyingGroup
    .slice()
    .sort((a, b) => a.engagementScore - b.engagementScore)
    .find((c) => !c.isNew);
  const newContact = buyingGroup.find((c) => c.isNew);

  const momentumWord =
    signal.momentum === "heating"
      ? "heating up"
      : signal.momentum === "cooling"
      ? "cooling off"
      : "holding steady";

  const headline = `${account.company}: deal is ${momentumWord} at ${account.stage}`;

  const whatChangedParts: string[] = [];
  whatChangedParts.push(
    `Health score is ${signal.healthScore}/100 with ${signal.stakeholderCount} stakeholder${
      signal.stakeholderCount === 1 ? "" : "s"
    } engaged.`
  );
  if (newContact) {
    whatChangedParts.push(
      `${newContact.name} (${newContact.role}) has newly entered the buying group.`
    );
  }
  const whatChanged = whatChangedParts.join(" ");

  const talkingPoints: string[] = [];
  if (champion) {
    talkingPoints.push(
      `Lean on ${champion.name} (${champion.role}) as the internal champion driving this forward.`
    );
  }
  for (const q of call.quotes.slice(0, 2)) {
    talkingPoints.push(`${q.speaker} said: "${q.text}"`);
  }
  if (talkingPoints.length === 0) {
    talkingPoints.push(
      `Reground the conversation on the value ${account.company} expects from the evaluation.`
    );
  }

  const risks: string[] = [];
  if (skeptic && (!champion || skeptic.id !== champion.id)) {
    risks.push(
      `${skeptic.name} (${skeptic.role}) is the least engaged voice - address their objections directly.`
    );
  }
  if (newContact) {
    risks.push(
      `${newContact.name} controls a procurement or security gate and could stall the deal if unaddressed.`
    );
  }
  if (account.daysInStage >= 14) {
    risks.push(
      `Deal has been ${account.daysInStage} days in ${account.stage} - stalling risk is rising.`
    );
  }
  if (risks.length === 0) {
    risks.push("No blocking risks detected from current signals.");
  }

  return {
    headline,
    whatChanged,
    talkingPoints,
    risks,
    recommendedNextAction: signal.recommendedAction,
  };
}

const BRIEF_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: [
    "headline",
    "whatChanged",
    "talkingPoints",
    "risks",
    "recommendedNextAction",
  ],
  properties: {
    headline: { type: "string" },
    whatChanged: { type: "string" },
    talkingPoints: { type: "array", items: { type: "string" } },
    risks: { type: "array", items: { type: "string" } },
    recommendedNextAction: { type: "string" },
  },
} as const;

function firstTextBlock(message: Anthropic.Message): string {
  for (const block of message.content) {
    if (block.type === "text") return block.text;
  }
  return "";
}

export async function generateBrief(context: AccountContext): Promise<Brief> {
  if (!hasApiKey()) return buildFallbackBrief(context);

  try {
    const client = new Anthropic();
    const contextText = formatContextForPrompt(context);

    const message = await client.messages.create({
      model: MODEL,
      max_tokens: 1024,
      system:
        "You are a sales-intelligence assistant preparing an account executive for a meeting. " +
        "Use ONLY the account context provided by the user. Do not invent names, numbers, or facts " +
        "that are not present in the context. Write in plain, direct language using hyphens only - " +
        "never em dashes. Return a concise, actionable meeting-prep brief.",
      messages: [
        {
          role: "user",
          content:
            "Account context:\n\n" +
            contextText +
            "\n\nProduce a meeting-prep brief grounded strictly in the context above.",
        },
      ],
      // Structured JSON output, validated against the brief schema.
      output_config: {
        format: { type: "json_schema", schema: BRIEF_SCHEMA },
      },
    } as Anthropic.MessageCreateParamsNonStreaming);

    const text = firstTextBlock(message);
    const parsed = JSON.parse(text) as Brief;
    return {
      headline: parsed.headline,
      whatChanged: parsed.whatChanged,
      talkingPoints: Array.isArray(parsed.talkingPoints)
        ? parsed.talkingPoints
        : [],
      risks: Array.isArray(parsed.risks) ? parsed.risks : [],
      recommendedNextAction: parsed.recommendedNextAction,
    };
  } catch (err) {
    console.error("[meeting-prep] generateBrief failed, using fallback:", err);
    return buildFallbackBrief(context);
  }
}

export async function answerQuestion(
  context: AccountContext,
  question: string
): Promise<string> {
  if (!hasApiKey()) {
    return "Live Q&A is not configured. Set ANTHROPIC_API_KEY to enable grounded answers from Claude.";
  }

  try {
    const client = new Anthropic();
    const contextText = formatContextForPrompt(context);

    const message = await client.messages.create({
      model: MODEL,
      max_tokens: 1024,
      system:
        "You answer questions for an account executive using ONLY the account context provided. " +
        "If the answer is not in the context, say you do not have that detail - do not guess or " +
        "invent names, numbers, or facts. Be concise and direct. Use hyphens only, never em dashes.\n\n" +
        "Account context:\n" +
        contextText,
      messages: [{ role: "user", content: question }],
    });

    const text = firstTextBlock(message);
    return text.trim() || "I do not have that detail in the account context.";
  } catch (err) {
    console.error("[meeting-prep] answerQuestion failed:", err);
    return "Live Q&A is temporarily unavailable. Please try again in a moment.";
  }
}
