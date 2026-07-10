import type { EngagementEvent } from "./types";
import { seededEvents } from "./seed-data";

// In-memory fallback: used when Upstash env vars are absent (local dev without Redis provisioned).
// Pre-seeded with spec engagement data so the console is never empty.
const memoryStore: EngagementEvent[] = [...seededEvents];

function isRedisConfigured(): boolean {
  return Boolean(
    process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
  );
}

const KV_KEY = "events:harborview";

export async function writeEvent(event: EngagementEvent): Promise<void> {
  if (isRedisConfigured()) {
    const { Redis } = await import("@upstash/redis");
    const redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL!,
      token: process.env.UPSTASH_REDIS_REST_TOKEN!,
    });
    await redis.rpush(KV_KEY, JSON.stringify(event));
  } else {
    memoryStore.push(event);
  }
}

export async function readEvents(accountId: string): Promise<EngagementEvent[]> {
  if (isRedisConfigured()) {
    const { Redis } = await import("@upstash/redis");
    const redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL!,
      token: process.env.UPSTASH_REDIS_REST_TOKEN!,
    });
    const raw = await redis.lrange<string>(KV_KEY, 0, -1);
    if (!raw || raw.length === 0) {
      // Redis is empty (first deploy) - return seeded data so console is not blank
      return seededEvents;
    }
    return raw.map((item) =>
      typeof item === "string" ? JSON.parse(item) : item
    ) as EngagementEvent[];
  } else {
    return memoryStore.filter((e) => e.accountId === accountId);
  }
}
