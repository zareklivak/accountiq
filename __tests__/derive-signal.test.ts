import { deriveSignal } from "@/lib/derive-signal";
import type { EngagementEvent } from "@/lib/types";

function makeEvent(overrides: Partial<EngagementEvent> = {}): EngagementEvent {
  return {
    id: "test-id",
    accountId: "harborview",
    contactId: "dana",
    assetId: "some-asset",
    type: "view",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
    seeded: true,
    ...overrides,
  };
}

describe("deriveSignal", () => {
  it("returns heating momentum when an event has progressPct > 70", () => {
    const events = [makeEvent({ progressPct: 90 })];
    const signal = deriveSignal(events);
    expect(signal.momentum).toBe("heating");
  });

  it("returns heating momentum when an event is within 2 hours", () => {
    const events = [
      makeEvent({ timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString() }),
    ];
    const signal = deriveSignal(events);
    expect(signal.momentum).toBe("heating");
  });

  it("returns stable momentum when all events are old and low progress", () => {
    const events = [makeEvent({ progressPct: 10 })];
    const signal = deriveSignal(events);
    expect(signal.momentum).toBe("stable");
  });

  it("counts unique stakeholders correctly", () => {
    const events = [
      makeEvent({ contactId: "dana" }),
      makeEvent({ contactId: "marcus" }),
      makeEvent({ contactId: "dana" }),
    ];
    const signal = deriveSignal(events);
    expect(signal.stakeholderCount).toBe(2);
  });

  it("recommends sending the security brief when Priya viewed the security-compliance doc", () => {
    const events = [
      makeEvent({ contactId: "priya", assetId: "security-compliance" }),
    ];
    const signal = deriveSignal(events);
    expect(signal.recommendedAction).toBe(
      "Send the security brief to Priya and propose pilot scope to Dana."
    );
  });

  it("does NOT recommend the security brief if it was already sent", () => {
    const events = [
      makeEvent({ contactId: "priya", assetId: "security-compliance" }),
      makeEvent({ contactId: "dana", assetId: "security-brief" }),
    ];
    const signal = deriveSignal(events);
    expect(signal.recommendedAction).not.toContain("Send the security brief");
  });

  it("health score increases with more stakeholders", () => {
    const oneStakeholder = [makeEvent({ contactId: "dana" })];
    const threeStakeholders = [
      makeEvent({ contactId: "dana" }),
      makeEvent({ contactId: "marcus" }),
      makeEvent({ contactId: "priya" }),
    ];
    const s1 = deriveSignal(oneStakeholder).healthScore;
    const s3 = deriveSignal(threeStakeholders).healthScore;
    expect(s3).toBeGreaterThan(s1);
  });
});
