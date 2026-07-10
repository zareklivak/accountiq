import type {
  Account,
  Contact,
  ContentAsset,
  CallRecord,
  EngagementEvent,
  StageActionItems,
} from "./types";

export const harborviewAccount: Account = {
  id: "harborview",
  company: "Harborview & Crane LLP",
  industry: "Legal / Litigation",
  stage: "Technical Evaluation",
  pipelineStage: "Evaluation",
  dealValue: 180000,
  daysInStage: 18,
  buyingGroup: ["dana", "marcus", "priya"],
};

export const contacts: Contact[] = [
  {
    id: "dana",
    accountId: "harborview",
    name: "Dana Whitfield",
    role: "Director of Litigation Support",
    scope: "external",
    engagementScore: 82,
    lastActivity: "2026-05-30T14:23:00Z",
    isNew: false,
  },
  {
    id: "marcus",
    accountId: "harborview",
    name: "Marcus Feld",
    role: "Senior eDiscovery Attorney",
    scope: "external",
    engagementScore: 61,
    lastActivity: "2026-05-29T09:15:00Z",
    isNew: false,
  },
  {
    id: "priya",
    accountId: "harborview",
    name: "Priya Anand",
    role: "InfoSec & Procurement Lead",
    scope: "external",
    engagementScore: 34,
    lastActivity: "2026-05-30T11:45:00Z",
    isNew: true,
  },
];

export const contentAssets: ContentAsset[] = [
  {
    id: "legacy-migration",
    type: "doc",
    title:
      "Migrating off your legacy review platform without freezing active matters",
    url: "#",
    tags: ["migration", "review-platform", "cutover"],
    industry: "legal",
    description:
      "A practical migration path for moving active matters off an aging review platform without interrupting deadlines or breaking the chain of custody.",
  },
  {
    id: "review-speed",
    type: "doc",
    title: "Cutting first-pass review time with AI-assisted coding and TAR",
    url: "#",
    tags: ["review", "tar", "ai-assisted"],
    industry: "legal",
    description:
      "How AI-assisted coding and technology-assisted review shrink first-pass document review from weeks to days on high-volume matters.",
  },
  {
    id: "review-demo",
    type: "demo",
    title: "Live: surfacing key evidence across 2M documents in minutes",
    url: "#",
    tags: ["demo", "evidence", "review"],
    industry: "legal",
    description:
      "Live walkthrough: running a search-and-review pass across a 2M-document collection and surfacing the key evidence in minutes, not weeks.",
  },
  {
    id: "security-compliance",
    type: "doc",
    title:
      "Data security, SOC 2, and defensible chain of custody for ediscovery",
    url: "#",
    tags: ["security", "soc2", "chain-of-custody"],
    industry: "legal",
    description:
      "How client data, privilege, and defensible chain of custody are protected, with SOC 2 controls and data-handling practices built for ediscovery.",
  },
];

export const callRecord: CallRecord = {
  id: "call-001",
  accountId: "harborview",
  date: "2026-05-27T15:00:00Z",
  summary:
    "Discovery call with the Harborview & Crane litigation-support team. Key themes: first-pass review is taking two to three weeks per matter; the legacy review platform plus a large contract-reviewer pool has no clear long-term owner; client-data security and privilege are a hard gate for procurement. Dana is the champion; Marcus is skeptical but engaged on the migration question; Priya entered late and flagged the security review as her gate.",
  verbatimQuotes: [
    {
      text: "We're spending two, maybe three weeks on first-pass review before anyone even sees the key documents.",
      timestamp: "00:04:12",
      speaker: "Dana Whitfield",
    },
    {
      text: "Our legacy review platform plus a room full of contract reviewers that nobody really wants to keep paying for.",
      timestamp: "00:06:48",
      speaker: "Marcus Feld",
    },
    {
      text: "We need review that's built for the volume, not bolted on after the fact.",
      timestamp: "00:11:30",
      speaker: "Dana Whitfield",
    },
    {
      text: "Client data and privilege - if the security story isn't airtight, procurement will not sign.",
      timestamp: "00:24:40",
      speaker: "Dana Whitfield",
    },
  ],
  actionItems: [
    {
      id: "ai-1",
      text: "Share the migration and cutover plan for moving off the legacy review platform",
      owner: "AccountIQ",
      ownerType: "vendor",
      status: "pending",
    },
    {
      id: "ai-2",
      text: "Provide a sample matter profile and document-set volume for scoping",
      owner: "Marcus Feld",
      ownerType: "prospect",
      status: "pending",
    },
    {
      id: "ai-3",
      text: "Schedule the technical deep-dive with the litigation-support team",
      owner: "Dana Whitfield",
      ownerType: "prospect",
      status: "pending",
    },
    {
      id: "ai-4",
      text: "Run the security and data-handling review, including SOC 2 and DPA",
      owner: "Priya Anand",
      ownerType: "prospect",
      status: "pending",
    },
  ],
  participants: ["dana", "marcus", "priya"],
};

// Pre-seeded engagement history. Timestamps are relative to "now" so the events
// always land inside the console's rolling 7-day engagement chart window,
// whenever the demo is run. Each stakeholder gets 2+ points so the trend lines
// draw, and the intensities climb over time to tell the "heating" story.
// Live clicks (seeded: false) land on top of this history.
const NOW = Date.now();
const HOUR_MS = 3600000;
const DAY_MS = 86400000;
const ago = (days: number, hours = 0): string =>
  new Date(NOW - days * DAY_MS - hours * HOUR_MS).toISOString();

export const seededEvents: EngagementEvent[] = [
  // Dana Whitfield (champion) - climbing engagement, finishing the review demo at 90%.
  { id: "seed-1", accountId: "harborview", contactId: "dana", assetId: "legacy-migration", type: "view", timestamp: ago(5, 2), dwellMs: 120000, seeded: true },
  { id: "seed-2", accountId: "harborview", contactId: "dana", assetId: "review-speed", type: "view", timestamp: ago(4, 5), dwellMs: 240000, seeded: true },
  { id: "seed-3", accountId: "harborview", contactId: "dana", assetId: "security-compliance", type: "view", timestamp: ago(2, 3), dwellMs: 300000, seeded: true },
  { id: "seed-4", accountId: "harborview", contactId: "dana", assetId: "review-demo", type: "watch", timestamp: ago(0, 4), progressPct: 90, seeded: true },
  // Marcus Feld (skeptic) - twice on the legacy-migration doc, warming.
  { id: "seed-5", accountId: "harborview", contactId: "marcus", assetId: "legacy-migration", type: "view", timestamp: ago(5, 6), dwellMs: 240000, seeded: true },
  { id: "seed-6", accountId: "harborview", contactId: "marcus", assetId: "legacy-migration", type: "view", timestamp: ago(1, 8), dwellMs: 360000, seeded: true },
  // Priya Anand (newly detected) - enters late on the security-compliance doc, ramping.
  { id: "seed-7", accountId: "harborview", contactId: "priya", assetId: "security-compliance", type: "view", timestamp: ago(1, 3), dwellMs: 180000, seeded: true },
  { id: "seed-8", accountId: "harborview", contactId: "priya", assetId: "security-compliance", type: "view", timestamp: ago(0, 2), dwellMs: 360000, seeded: true },
];

// Customer-safe data: what the Sales Room is allowed to show.
// Never includes engagement scores, AE notes, or signal data.
export const salesRoomData = {
  account: {
    company: harborviewAccount.company,
    industry: harborviewAccount.industry,
  },
  headline: "Stop losing weeks to first-pass document review.",
  subhead:
    "AI-assisted review built for high-volume litigation - defensible, fast, and secure.",
  whyUs:
    "Harborview & Crane's largest matters bury the key documents under millions of pages, and throwing more contract reviewers at each case only adds cost and risk. AccountIQ uses AI-assisted coding and technology-assisted review to surface the decisive evidence in days instead of weeks, so your attorneys spend their time on judgment, not triage. Client data, privilege, and a defensible chain of custody are built into the platform, not bolted on after the fact.",
  contentAssets,
  actionItems: callRecord.actionItems,
  socialProof: {
    logos: [
      "Brannan & Wells LLP",
      "Ostrander Legal Group",
      "Meridian Counsel",
      "Calloway Trial Partners",
      "Northgate Litigation",
    ],
  },
  pricing: {
    label: "Pre-Pilot Pricing",
    description:
      "Scoped for your evaluation phase. Full platform access, dedicated onboarding, and migration support for your first matters.",
    cta: "Request pilot scope",
  },
};

// Stage action items: keyed by pipeline stage, used by the deal-stage tracker.
// Past stages are all done, current stage has real mixed-status items, future stages are upcoming.
export const stageActionItems: StageActionItems = {
  Prospecting: [
    { id: "pro-1", label: "Initial outreach and qualification call", owner: "AccountIQ", status: "done" },
    { id: "pro-2", label: "Confirm budget holder and executive sponsor", owner: "AccountIQ", status: "done" },
    { id: "pro-3", label: "Book discovery session with litigation-support lead", owner: "AccountIQ", status: "done" },
  ],
  Discovery: [
    { id: "dis-1", label: "Completed discovery call with the litigation-support team", owner: "AccountIQ", status: "done" },
    { id: "dis-2", label: "Mapped buying group and confirmed decision process", owner: "AccountIQ", status: "done" },
    { id: "dis-3", label: "Documented legacy-platform pain, security gate, and first-pass review delay", owner: "AccountIQ", status: "done" },
  ],
  Evaluation: [
    { id: "eval-1", label: "Share the migration and cutover plan off the legacy review platform", owner: "AccountIQ", status: "pending" },
    { id: "eval-2", label: "Provide a sample matter profile and document-set volume", owner: "Marcus Feld", status: "pending" },
    { id: "eval-3", label: "Schedule the technical deep-dive with the litigation-support team", owner: "Dana Whitfield", status: "pending" },
    { id: "eval-4", label: "Run the security and data-handling review, SOC 2 and DPA", owner: "Priya Anand", status: "pending" },
  ],
  Pilot: [
    { id: "pil-1", label: "Define pilot success criteria and acceptance measures", owner: "Dana Whitfield + AccountIQ", status: "upcoming" },
    { id: "pil-2", label: "Provision trial workspace with a sample document set", owner: "AccountIQ", status: "upcoming" },
    { id: "pil-3", label: "Complete data-handling sign-off for pilot matter data", owner: "Priya Anand", status: "upcoming" },
  ],
  "Closed Won": [
    { id: "cw-1", label: "Finalize MSA and order form with legal", owner: "Legal", status: "upcoming" },
    { id: "cw-2", label: "Onboarding kickoff and 30-day implementation plan", owner: "AccountIQ", status: "upcoming" },
    { id: "cw-3", label: "Production matter ingestion and go-live sign-off", owner: "AccountIQ + Harborview", status: "upcoming" },
  ],
};
