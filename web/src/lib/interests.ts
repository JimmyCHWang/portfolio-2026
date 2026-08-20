import type { CollectionEntry } from "astro:content";

import type { InterestCategory } from "@/content/schema";

export const interestCategoryOrder = [
  "mahjong",
  "puzzle-hunt",
] as const satisfies readonly InterestCategory[];

export interface InterestGroup {
  category: InterestCategory;
  entries: CollectionEntry<"interests">[];
}

export function groupInterestsByCategory(
  entries: readonly CollectionEntry<"interests">[],
): InterestGroup[] {
  return interestCategoryOrder
    .map((category) => ({
      category,
      entries: entries.filter((entry) => entry.data.category === category),
    }))
    .filter((group) => group.entries.length > 0);
}
