export type ContactScope = "internal" | "external";

export const PIPELINE_STAGES = [
  "Prospecting",
  "Discovery",
  "Evaluation",
  "Pilot",
  "Closed Won",
] as const;

export type PipelineStage = (typeof PIPELINE_STAGES)[number];

export type StageItemStatus = "done" | "pending" | "upcoming";

export interface StageActionItem {
  id: string;
  label: string;
  owner: string;
  status: StageItemStatus;
}

export type StageActionItems = Record<PipelineStage, StageActionItem[]>;

export interface Account {
  id: string;
  company: string;
  industry: string;
  stage: string;
  pipelineStage: PipelineStage;
  dealValue: number;
  daysInStage: number;
  buyingGroup: string[];
}

export interface Contact {
  id: string;
  accountId: string;
  name: string;
  role: string;
  scope: ContactScope;
  engagementScore: number;
  lastActivity: string; // ISO date string
  isNew?: boolean;
}

export type AssetType = "doc" | "demo" | "case_study" | "pricing";

export interface ContentAsset {
  id: string;
  type: AssetType;
  title: string;
  url: string;
  tags: string[];
  industry: string;
  description: string;
}

export interface VerbatimQuote {
  text: string;
  timestamp: string;
  speaker: string;
}

export interface ActionItem {
  id: string;
  text: string;
  owner: string;
  ownerType: "vendor" | "prospect";
  status: "pending" | "complete";
}

export interface CallRecord {
  id: string;
  accountId: string;
  date: string; // ISO date string
  summary: string;
  verbatimQuotes: VerbatimQuote[];
  actionItems: ActionItem[];
  participants: string[];
}

export type EventType = "view" | "click" | "watch" | "download";

export interface EngagementEvent {
  id: string;
  accountId: string;
  contactId: string;
  assetId: string;
  type: EventType;
  timestamp: string; // ISO date string
  dwellMs?: number;
  progressPct?: number;
  seeded: boolean; // true = pre-seeded history, false = live click
}

export type Momentum = "heating" | "cooling" | "stable";

export interface DerivedSignal {
  accountId: string;
  momentum: Momentum;
  healthScore: number;
  stakeholderCount: number;
  recommendedAction: string;
}

export type UserRole = "customer" | "ae";

export interface SessionData {
  role: UserRole;
  email: string;
  name: string;
}
