// Mock, customer-facing preview content for the Sales Room resource cards.
// All fictional. Legal / eDiscovery sales collateral for AccountIQ.
// The `meta` reading/watch time is customer-safe (no tracking exposed) but is
// sized to match the dwell the AE sees in the console - a 6-minute dwell reads
// as a "6 min read". Hyphens only, no em dashes.

export interface DocSection {
  heading: string;
  paras?: string[];
  bullets?: string[];
}

export interface MockDoc {
  kind: "doc" | "video";
  eyebrow: string;
  title: string;
  meta: string; // "6 min read" or "4:12 - 4 min watch"
  summary: string;
  sections?: DocSection[];
  chapters?: { time: string; label: string }[];
}

export const MOCK_DOCS: Record<string, MockDoc> = {
  "legacy-migration": {
    kind: "doc",
    eyebrow: "Migration guide",
    title: "Migrating off your legacy review platform without freezing active matters",
    meta: "6 min read",
    summary:
      "How to move live matters onto AccountIQ without pausing review or losing a single coding decision.",
    sections: [
      {
        heading: "Why a hard cutover fails",
        paras: [
          "Most firms stay on a legacy review platform long past its usefulness for one reason: the matters in flight cannot stop. Deadlines do not move because the tooling is being replaced, and a hard cutover risks freezing review teams mid-matter, stranding privilege calls, and orphaning the coding work already paid for.",
          "The result is a platform nobody wants to own and nobody can leave. AccountIQ is built to remove that trap - you migrate in parallel, not all at once.",
        ],
      },
      {
        heading: "Run old and new side by side",
        paras: [
          "AccountIQ indexes your existing collection in place and mirrors your current coding decisions, so reviewers keep working while the migration runs underneath them. There is no downtime and no re-review. When a matter is ready to move, it moves - the rest keep running on the legacy system until you decide otherwise.",
        ],
      },
      {
        heading: "What carries over, and how it stays defensible",
        bullets: [
          "Document families and metadata are preserved intact.",
          "Existing tags, coding, and issue codes are carried forward, not reset.",
          "Privilege designations are locked and logged on transfer.",
          "A full audit log records every action for chain of custody.",
          "Bates ranges and production numbering are maintained end to end.",
        ],
      },
      {
        heading: "A staged 30-day plan",
        paras: [
          "Week 1: index the collection and validate counts against the legacy system. Week 2: run one representative matter as a pilot and confirm coding parity with your team. Weeks 3-4: move review teams matter by matter, then decommission the legacy platform once the last active matter has cut over.",
          "Nothing is deleted from the source until you have signed off on the mirrored record. If a number does not reconcile, the migration pauses at that document rather than proceeding on a guess.",
        ],
      },
    ],
  },

  "review-speed": {
    kind: "doc",
    eyebrow: "Review speed",
    title: "Cutting first-pass review time with AI-assisted coding and TAR",
    meta: "4 min read",
    summary:
      "Move first-pass review from weeks to days, and let reviewers confirm the machine rather than start cold.",
    sections: [
      {
        heading: "Where the weeks go",
        paras: [
          "On a large matter, first-pass review is almost entirely linear: a reviewer opens a document, reads it, codes it, and moves to the next. At a per-document rate across two or three million documents, that is where the two-to-three-week gap before anyone sees the key evidence comes from - and where the outside-counsel cost concentrates.",
        ],
      },
      {
        heading: "AI-assisted coding and TAR",
        paras: [
          "Technology-assisted review learns from your team's early coding and continuously reprioritizes the queue so responsive documents surface first. Reviewers spend their hours confirming and refining high-signal calls instead of reading everything in collection order. The model keeps learning as they work, so the queue gets sharper by the hour.",
        ],
      },
      {
        heading: "What your team sees",
        bullets: [
          "A responsive-first review queue, not a collection-order list.",
          "Near-duplicate and email-thread suppression, so nobody reads the same content twice.",
          "Suggested tags with a confidence signal the reviewer can accept or override.",
          "One-click QC sampling to spot-check the model's calls.",
        ],
      },
      {
        heading: "Defensible by design",
        paras: [
          "Every run reports recall and precision, and sampling is statistically defensible so the methodology holds up if it is challenged. The point is not to replace the reviewer's judgment - it is to spend that judgment where it changes the outcome.",
        ],
      },
    ],
  },

  "security-compliance": {
    kind: "doc",
    eyebrow: "Security & compliance",
    title: "Data security, SOC 2, and defensible chain of custody for eDiscovery",
    meta: "5 min read",
    summary:
      "How AccountIQ handles client data, privilege, and chain of custody for regulated and sensitive matters.",
    sections: [
      {
        heading: "Client data, isolated",
        paras: [
          "Each client's data sits in a dedicated, logically isolated tenant, encrypted at rest and in transit. Data residency is configurable by region, so a matter that must stay in a specific jurisdiction stays there. Nothing is co-mingled across clients.",
        ],
      },
      {
        heading: "Privilege protection",
        paras: [
          "Privilege designations are first-class: they are logged, versioned, and carried through every workflow, including productions. Redaction is native and reviewable, and inadvertent-production clawback is supported so a mistake is recoverable rather than final.",
        ],
      },
      {
        heading: "Defensible chain of custody",
        paras: [
          "Every action against a document - ingestion, coding, redaction, production - is written to an immutable audit trail with the actor and timestamp. Hash verification confirms integrity from collection through export, and Bates integrity is preserved so the record you produce is the record you can defend.",
        ],
      },
      {
        heading: "Certifications and controls",
        bullets: [
          "SOC 2 Type II, reviewed annually.",
          "AES-256 encryption at rest, TLS 1.3 in transit.",
          "SSO and SAML with role-based access control.",
          "Configurable retention and legal-hold policies.",
          "Data Processing Agreement available on request.",
        ],
      },
    ],
  },

  "review-demo": {
    kind: "video",
    eyebrow: "Demo",
    title: "Surfacing key evidence across 2M documents in minutes",
    meta: "4:12 - 4 min watch",
    summary:
      "A walkthrough of AccountIQ finding the responsive thread in a 2.1M-document matter against a three-week deadline.",
    chapters: [
      { time: "0:00", label: "The matter: 2.1M documents, a three-week deadline" },
      { time: "0:48", label: "Building the prioritized review queue" },
      { time: "1:55", label: "Finding the responsive email thread" },
      { time: "3:04", label: "QC sampling and validation metrics" },
      { time: "3:40", label: "Export with a clean privilege log" },
    ],
  },
};
