# AccountIQ - Living Account Document - CLAUDE.md

Single source of truth for build context. Every session reads this first.

---

## What this app is

A Next.js (App Router) + TypeScript + Tailwind app with two role-gated surfaces over one fictional account - a seller-facing account-research / meeting-prep agent.

**Thesis:** Sellers burn hours on manual account research and meeting prep. AccountIQ turns scattered engagement into an instant, trustworthy account picture plus a recommended next step - deterministic signals with a grounded LLM narrative layer on top.

This is a self-directed portfolio project. All data is fictional. Runs fully locally with zero external services; Vercel-ready when the Upstash Redis and Anthropic env vars are set.

---

## Two surfaces - hard wall between them

| Surface | Role | Route | Visual | Shows |
|---|---|---|---|---|
| Prospect Sales Room | customer | `/room` | light, warm-white | hero, resources, action plan, pricing, social proof |
| AE Intelligence Console | ae | `/console` | dark, near-black | signal panel, buying-group map, activity feed, call intelligence, AI meeting-prep brief, grounded Q&A, chart, Architecture tab |

**Coherence rule:** the customer clicks a resource in the Sales Room -> an EngagementEvent is written to the event store -> the AE Console reads it and recomputes a DerivedSignal. Same data, two views. This is the demo's core.

**Hard rule:** the Sales Room never renders AE-only data. No scores, notes, or intelligence visible to the customer. Enforced at middleware + API route level, not just component conditionals (customer cannot reach `/console` or AE-only API routes; AE cannot reach customer-only writes).

---

## Architecture

- Framework: Next.js App Router
- Auth: iron-session - encrypts the session object into an HTTP-only cookie, validates against two hardcoded demo accounts
- Middleware (`middleware.ts`): reads role from session, routes customer -> `/room`, ae -> `/console`, blocks cross-access
- Static data: `lib/seed-data.ts` - Account, Contacts, ContentAssets, CallRecord
- Dynamic data: event store via `lib/kv.ts`; in-memory Map fallback when Redis env vars are absent
- LLM: one server-side Claude call (`lib/anthropic.ts`) generates the AI meeting-prep brief + grounded Q&A; deterministic rule-based fallback when no API key
- Context builder: `lib/account-context.ts` assembles a grounded snapshot the model is allowed to reason from
- Signals: `lib/derive-signal.ts` - deterministic rule engine
- Charts: the engagement chart is a hand-rolled inline SVG (`components/console/EngagementChart.tsx`) - no chart library dependency

---

## Data model

```
Account      { id, company, industry, stage, pipelineStage, dealValue, daysInStage, buyingGroup[] }
Contact      { id, accountId, name, role, scope, engagementScore, lastActivity, isNew }
ContentAsset { id, type, title, url, tags[], industry }
CallRecord   { id, accountId, date, summary, verbatimQuotes[], actionItems[], participants[] }
EngagementEvent { id, accountId, contactId, assetId, type, timestamp, dwellMs?, progressPct?, seeded }
DerivedSignal   { accountId, momentum, healthScore, stakeholderCount, recommendedAction }  // computed from events
```

Static records live in `lib/seed-data.ts`. EngagementEvents live in the event store (key: `events:{accountId}`). DerivedSignal is computed at read time by `deriveSignal(events)`.

---

## Seed account - Harborview & Crane LLP

- Company: Harborview & Crane LLP. AmLaw-200 litigation firm.
- Industry: Legal / Litigation.
- Deal: technical evaluation, pre-pilot. $180k ARR. 18 days in stage.
- accountId string: `harborview`.
- Buying group:
  - Dana Whitfield - Director of Litigation Support. Champion.
  - Marcus Feld - Senior eDiscovery Attorney. Skeptic. Owns the legacy review tooling.
  - Priya Anand - InfoSec & Procurement Lead. NEWLY DETECTED. Gates the deal.
- Pain: first-pass document-review cost/time; migration off a legacy review platform; data security / SOC 2 / privilege / procurement.
- Content set (asset ids): `legacy-migration`, `review-speed`, `review-demo`, `security-compliance`.
- Derived signal for the seeded events: momentum heating; buying group 1 -> 3; recommendedAction = "Send the security brief to Priya and propose pilot scope to Dana."

---

## Session credentials (hardcoded, demo only)

- customer: `dana@harborviewcrane.com` / `harbor2026`
- ae: `ae@accountiq.com` / `accountiq2026`

---

## Event store abstraction

`lib/kv.ts` exports `readEvents(accountId)` and `writeEvent(event)`. When `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` are set, it uses `@upstash/redis`. Otherwise it uses an in-memory Map pre-seeded with the spec's engagement data (`seededEvents`). This lets the app run fully locally with zero external services.

(Note for future sessions: the real implementation is `@upstash/redis` + in-memory fallback. It is NOT `@vercel/kv` - older notes were wrong.)

---

## Where the LLM sits + graceful fallback

`lib/anthropic.ts` (default model `claude-haiku-4-5` - fastest and cheapest tier, ample for grounded summarization over a small context; override with the `ACCOUNTIQ_MODEL` env var, e.g. `claude-sonnet-5` or `claude-opus-4-8`, for a richer brief):
- `hasApiKey()` - true when `ANTHROPIC_API_KEY` is set.
- `generateBrief(context)` - one server-side Claude call producing the meeting-prep brief, grounded strictly in the account context; falls back to `buildFallbackBrief` on missing key or error.
- `answerQuestion(context, question)` - grounded "ask about this account" Q&A; refuses to invent facts outside the context.
- `buildFallbackBrief(context)` - PURE, no-network deterministic brief -> `{ headline, whatChanged, talkingPoints[], risks[], recommendedNextAction }`. Keep it importable and side-effect free.

The LLM is a grounded narrative layer over the deterministic signal, not a black box: it may only reason from the context assembled by `lib/account-context.ts`. Without a key, everything still works via the fallback.

---

## Tests

1. Role-access wall (`__tests__/session.test.ts`): credential validation returns the correct role; wrong password / unknown email return null; roles never cross.
2. DerivedSignal computation (`__tests__/derive-signal.test.ts`): given known event sets, momentum / health / stakeholder count / recommendedAction are correct.
3. Event write/read path (`__tests__/kv.test.ts`): `writeEvent` -> `readEvents` returns the event via the in-memory fallback.
4. Fallback brief (`__tests__/anthropic.test.ts`): `buildFallbackBrief` yields a non-empty recommendedNextAction and at least one talking point with no API key / no network.

Run with `npm test`.

---

## Style constraints

- Hyphens only in copy. No em dashes anywhere.
- All data is fictional - firm, people, quotes, logos, and numbers are invented. No real customer names or confidential information.
- Architecture tab documents the system design decisions, not the deal.
- The engagement chart is hand-rolled inline SVG - no chart library.
- Social proof: logos only, no invented quotes.
