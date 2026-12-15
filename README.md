# AccountIQ

An instant, trustworthy account picture and recommended next step for sellers - a two-surface account-research and meeting-prep app built on Next.js.

> **Self-directed full-stack project.** All data is fictional (see [Assumptions & Data](#assumptions--data)). It runs locally with zero external services and is Vercel-ready (set the Upstash Redis and Anthropic env vars to deploy).

> **Why the commit history is short:** this was developed in a private repo and published here as a clean snapshot, with company names and data replaced by fictional stand-ins. The working history stayed private.

---

## Screenshots

**AE Intelligence Console** (`/console`) - the seller's side: pipeline, action items, live signal, and the AI meeting-prep brief with grounded Q&A.

![AE Intelligence Console](docs/console.png)

**Prospect Sales Room** (`/room`) - the customer's side: the microsite a champion forwards internally. Clicking a resource here writes an engagement event that the console picks up live.

![Prospect Sales Room](docs/sales-room.png)

<details>
<summary><strong>Login</strong> - two demo accounts, one per surface</summary>

![Login](docs/login.png)

</details>

---

## Quick start

```bash
npm install
npm run dev
# open http://localhost:3000
```

Log in with either demo account:

| Role | Email | Password |
|---|---|---|
| Customer (Sales Room) | `dana@harborviewcrane.com` | `harbor2026` |
| Seller (AE Console) | `ae@accountiq.com` | `accountiq2026` |

The AI meeting-prep brief works out of the box with a **rule-based fallback**. To enable live Claude briefs, copy `.env.local.example` to `.env.local` and add an `ANTHROPIC_API_KEY`. Run the tests with `npm test`.

---

## The problem it solves

Sellers burn hours before every meeting stitching together a picture of an account: who is in the buying group, what they have engaged with, what changed since last time, and what to do next. That research is manual, inconsistent, and stale the moment it is written.

AccountIQ collapses that work. Prospect engagement flows into one live account record, deterministic rules turn it into an explainable signal (momentum, health, stakeholders, recommended action), and a single grounded LLM call narrates it into a meeting-prep brief plus a "ask about this account" Q&A. The seller opens the console and gets a trustworthy account picture and a clear next step in seconds.

---

## Design decisions

- **Two surfaces, one account, a hard wall.** A customer-facing Sales Room (`/room`, light) and an internal AE Intelligence Console (`/console`, dark) read the same data but show different things. The prospect never sees scores, notes, or intelligence. The wall is enforced at `middleware.ts` and at the API-route level, not just with component conditionals.
- **Deterministic signals, LLM as a narrative layer - not a black box.** `lib/derive-signal.ts` computes momentum / health / stakeholder count / recommended action with transparent, testable rules. The LLM sits on top to explain that signal in prose. It is not the source of truth, and it may only reason from a grounded context snapshot.
- **One server-side Claude call, grounded and optional.** `lib/anthropic.ts` makes a single call (default model `claude-haiku-4-5` - the fastest, cheapest tier, and plenty for grounded summarization; set `ACCOUNTIQ_MODEL` to `claude-sonnet-5` or `claude-opus-4-8` for a richer brief) using only the context assembled by `lib/account-context.ts`. When `ANTHROPIC_API_KEY` is absent it degrades gracefully to a deterministic rule-based fallback (`buildFallbackBrief`), so the whole app works with no API key.
- **In-memory event store, zero external services.** `lib/kv.ts` uses `@upstash/redis` when Redis env vars are set, otherwise an in-memory Map pre-seeded with the demo's engagement data. `npm install` and `npm run dev` is all you need.

---

## Architecture

**Stack:** Next.js (App Router) + TypeScript + Tailwind; auth via iron-session (2 hardcoded demo accounts); events via `@upstash/redis` with an in-memory fallback; a hand-rolled inline SVG engagement chart (no chart library); one server-side Claude call.

**Data model:**

```
Account         { id, company, industry, stage, pipelineStage, dealValue, daysInStage, buyingGroup[] }
Contact         { id, accountId, name, role, scope, engagementScore, lastActivity, isNew }
ContentAsset    { id, type, title, url, tags[], industry }
CallRecord      { id, accountId, date, summary, verbatimQuotes[], actionItems[], participants[] }
EngagementEvent { id, accountId, contactId, assetId, type, timestamp, dwellMs?, progressPct?, seeded }
DerivedSignal   { accountId, momentum, healthScore, stakeholderCount, recommendedAction }  // computed
```

**The coherence loop:** customer clicks a resource in the Sales Room -> an `EngagementEvent` is written to the event store -> the AE Console reads the events and recomputes a `DerivedSignal`. Same data, two views.

**Where the LLM sits:** `lib/account-context.ts` builds a grounded snapshot from seed data + events. `lib/anthropic.ts` feeds that (and only that) to Claude to produce the meeting-prep brief and grounded Q&A, with `buildFallbackBrief` as the no-network fallback. The LLM never invents names, numbers, or facts outside the context.

**Production design (not built here):** the seed data stands in for a live pipeline. Every recorded call refreshes the account automatically:

```
Call recorder (e.g. Grain) -> recording_added webhook -> backend
   pull recording: AI summary, action items, participants + CRM ids, transcript
   -> map call to account via the CRM company id (no custom entity resolution)
   -> LLM extracts verbatim pain phrases, use case, objections
   -> match against a tagged content library -> regenerate the Sales Room
   -> Sales Room emits engagement -> AE Console + Slack alert
```

The hard dependency is a tagged content library, not the call recorder - any recorder that exposes transcripts, participants, and a CRM link works.

**Industry-agnostic by design:** the engine knows nothing about legal. The same app was first built over a defense / aerospace deal (an observability vendor selling to an autonomous-UAS startup, with a flight-test lead as the skeptic and a security lead as the late-arriving stakeholder). Swapping the vertical is a change to `lib/seed-data.ts` only - the signal rules, the wall between surfaces, and the brief are untouched.

---

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 and log in with either credential set:

| Role | Surface | Email | Password |
|---|---|---|---|
| Customer | Sales Room (`/room`) | `dana@harborviewcrane.com` | `harbor2026` |
| AE | Console (`/console`) | `ae@accountiq.com` | `accountiq2026` |

**Optional live Claude brief:** set `ANTHROPIC_API_KEY` in `.env.local` to enable the live meeting-prep brief and Q&A. Without it you get the deterministic rule-based fallback, and everything still works.

**Tests:**

```bash
npm test
```

Covers the role-access wall, DerivedSignal computation, the event write/read path, and the no-network fallback brief.

---

## Assumptions & Data

**All data in this app is fictional.** The firm (Harborview & Crane LLP), the people (Dana Whitfield, Marcus Feld, Priya Anand), the quotes, the logos, and every number are invented. **No real customer names or confidential information are used anywhere in this repository.**

Key assumptions - in a production system, the stubbed inputs would be wired to real sources:

- **Engagement events** are seeded and generated by clicks in the Sales Room. In production these would come from a CRM and a content-tracking / marketing-automation layer.
- **The call record** (summary + verbatim quotes) is static seed data. In production it would come from a call-recording / transcript source.
- **Content assets** are a fixed set. In production these would come from a tagged content library.
- **The event store** is in-memory for local runs. In production it would be Redis (or another shared store) so state survives across sessions and users. Setting `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` switches it to Upstash Redis, which is what a Vercel deployment would use.
