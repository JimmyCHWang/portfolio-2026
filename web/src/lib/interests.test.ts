import type { CollectionEntry } from "astro:content";
import { describe, expect, it } from "vitest";

import { groupInterestsByCategory, interestCategoryOrder } from "./interests";

const entry = (slug: string, category: "mahjong" | "puzzle-hunt") =>
  ({ data: { slug, category } }) as CollectionEntry<"interests">;

describe("interest grouping", () => {
  it("uses the stable category order and omits empty groups", () => {
    const source = [
      entry("pnku-website", "puzzle-hunt"),
      entry("mcr-helper", "mahjong"),
      entry("scoremj", "mahjong"),
    ];

    expect(interestCategoryOrder).toEqual(["mahjong", "puzzle-hunt"]);
    expect(
      groupInterestsByCategory(source).map(({ category, entries }) => ({
        category,
        slugs: entries.map(({ data }) => data.slug),
      })),
    ).toEqual([
      { category: "mahjong", slugs: ["mcr-helper", "scoremj"] },
      { category: "puzzle-hunt", slugs: ["pnku-website"] },
    ]);
  });

  it("does not mutate the source array", () => {
    const source = [
      entry("pnku-website", "puzzle-hunt"),
      entry("scoremj", "mahjong"),
    ];
    const snapshot = [...source];

    groupInterestsByCategory(source);

    expect(source).toEqual(snapshot);
  });

  it("returns no groups for no entries", () => {
    expect(groupInterestsByCategory([])).toEqual([]);
  });
});
