// Unit test for the deterministic, no-network fallback brief.
// This runs with NO ANTHROPIC_API_KEY set, so it must never touch the network.
// buildFallbackBrief is a pure function over the grounded account context.

import { buildFallbackBrief } from "@/lib/anthropic";
import { buildAccountContext } from "@/lib/account-context";

describe("buildFallbackBrief (no API key, no network)", () => {
  beforeAll(() => {
    delete process.env.ANTHROPIC_API_KEY;
  });

  it("produces a grounded brief from the real seeded account context", async () => {
    const context = await buildAccountContext();
    const brief = buildFallbackBrief(context);

    expect(typeof brief.recommendedNextAction).toBe("string");
    expect(brief.recommendedNextAction.trim().length).toBeGreaterThan(0);

    expect(Array.isArray(brief.talkingPoints)).toBe(true);
    expect(brief.talkingPoints.length).toBeGreaterThanOrEqual(1);

    expect(typeof brief.headline).toBe("string");
    expect(brief.headline.trim().length).toBeGreaterThan(0);
    expect(Array.isArray(brief.risks)).toBe(true);
  });

  it("works on a minimal hand-built context with no seed dependency", () => {
    const brief = buildFallbackBrief({
      account: {
        company: "Harborview & Crane LLP",
        industry: "Legal / Litigation",
        stage: "technical evaluation",
        pipelineStage: "pre-pilot",
        dealValue: 180000,
        daysInStage: 18,
      },
      buyingGroup: [
        {
          id: "dana",
          name: "Dana Whitfield",
          role: "Director of Litigation Support",
          engagementScore: 85,
          isNew: false,
        },
        {
          id: "priya",
          name: "Priya Anand",
          role: "InfoSec & Procurement Lead",
          engagementScore: 30,
          isNew: true,
        },
      ],
      call: { summary: "Evaluation kickoff call.", quotes: [] },
      recentEvents: [],
      signal: {
        accountId: "harborview",
        momentum: "heating",
        healthScore: 72,
        stakeholderCount: 3,
        recommendedAction:
          "Send the security brief to Priya and propose pilot scope to Dana.",
      },
    });

    expect(brief.recommendedNextAction.trim().length).toBeGreaterThan(0);
    expect(brief.talkingPoints.length).toBeGreaterThanOrEqual(1);
  });
});
