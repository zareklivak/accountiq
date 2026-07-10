// Tests the in-memory KV path (no KV env vars set in test environment).
// The KV env vars are not set, so this always exercises the in-memory fallback.

import type { EngagementEvent } from "@/lib/types";

// Must import after ensuring env vars are not set
beforeAll(() => {
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
});

// Re-import kv after clearing env (jest module cache is cleared between test files)
async function getKv() {
  return import("@/lib/kv");
}

function makeLiveEvent(overrides: Partial<EngagementEvent> = {}): EngagementEvent {
  return {
    id: `test-${Date.now()}-${Math.random()}`,
    accountId: "harborview",
    contactId: "dana",
    assetId: "legacy-migration",
    type: "click",
    timestamp: new Date().toISOString(),
    seeded: false,
    ...overrides,
  };
}

describe("KV in-memory fallback", () => {
  it("readEvents returns the seeded events by default", async () => {
    const { readEvents } = await getKv();
    const events = await readEvents("harborview");
    expect(events.length).toBeGreaterThan(0);
    expect(events.every((e) => e.accountId === "harborview")).toBe(true);
  });

  it("writeEvent followed by readEvents returns the written event", async () => {
    const { writeEvent, readEvents } = await getKv();
    const event = makeLiveEvent({ id: "unique-test-write-event" });
    await writeEvent(event);
    const events = await readEvents("harborview");
    const found = events.find((e) => e.id === "unique-test-write-event");
    expect(found).toBeDefined();
    expect(found?.seeded).toBe(false);
  });

  it("written event has seeded=false", async () => {
    const { writeEvent, readEvents } = await getKv();
    const event = makeLiveEvent({ id: "seeded-flag-test" });
    await writeEvent(event);
    const events = await readEvents("harborview");
    const found = events.find((e) => e.id === "seeded-flag-test");
    expect(found?.seeded).toBe(false);
  });
});
