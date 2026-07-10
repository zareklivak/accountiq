import type { AssetType } from "./types";

export const ASSET_LABELS: Record<string, string> = {
  "legacy-migration":     "legacy platform migration doc",
  "review-speed":         "AI-assisted review doc",
  "review-demo":          "evidence review demo",
  "security-compliance":  "security & compliance doc",
  "pricing-configurator": "pricing configurator",
};

export const ASSET_SHORT: Record<string, string> = {
  "legacy-migration":     "Migration doc",
  "review-speed":         "Review doc",
  "review-demo":          "Review demo",
  "security-compliance":  "Security doc",
  "pricing-configurator": "Pricing",
};

export const EVENT_VERB: Record<string, string> = {
  click:    "opened the",
  view:     "viewed the",
  watch:    "watched the",
  download: "downloaded the",
};

// For display icons: maps assetId tags to icon type
export function assetIconType(assetId: string): AssetType {
  if (assetId.includes("demo")) return "demo";
  return "doc";
}
