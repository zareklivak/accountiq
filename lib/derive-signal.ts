import type { EngagementEvent, DerivedSignal, Momentum } from "./types";

const TWO_HOURS_MS = 2 * 60 * 60 * 1000;

export function deriveSignal(events: EngagementEvent[]): DerivedSignal {
  const now = Date.now();

  const uniqueContacts = new Set(events.map((e) => e.contactId));
  const stakeholderCount = uniqueContacts.size;

  // Momentum: heating if any activity in last 2h or any watch progress > 70%
  const recentActivity = events.some(
    (e) => now - new Date(e.timestamp).getTime() < TWO_HOURS_MS
  );
  const highEngagement = events.some(
    (e) => e.progressPct !== undefined && e.progressPct > 70
  );
  const momentum: Momentum =
    recentActivity || highEngagement ? "heating" : "stable";

  // Health score: base 40 + up to 30 for stakeholder breadth + up to 30 for engagement depth
  const stakeholderBonus = Math.min(stakeholderCount * 10, 30);
  const engagementBonus = Math.min(
    events.filter((e) => (e.dwellMs ?? 0) > 60000 || (e.progressPct ?? 0) > 50)
      .length * 5,
    30
  );
  const healthScore = Math.min(40 + stakeholderBonus + engagementBonus, 100);

  // Recommended action: check if security-sensitive content was viewed and no follow-up
  const priyaViewedSecurity = events.some(
    (e) => e.contactId === "priya" && e.assetId === "security-compliance"
  );
  const securityBriefSent = events.some(
    (e) => e.assetId === "security-brief"
  );

  let recommendedAction: string;
  if (priyaViewedSecurity && !securityBriefSent) {
    recommendedAction =
      "Send the security brief to Priya and propose pilot scope to Dana.";
  } else if (stakeholderCount >= 3) {
    recommendedAction =
      "Full buying group engaged - propose pilot scope and schedule the technical deep-dive.";
  } else if (momentum === "heating") {
    recommendedAction =
      "Momentum is building - follow up with Marcus on the legacy-platform migration path.";
  } else {
    recommendedAction =
      "Nudge Dana with a check-in and share the review-speed case study.";
  }

  return {
    accountId: "harborview",
    momentum,
    healthScore,
    stakeholderCount,
    recommendedAction,
  };
}
