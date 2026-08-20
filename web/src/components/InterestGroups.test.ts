import type { CollectionEntry } from "astro:content";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import reactRenderer from "@astrojs/react/server.js";
import { beforeAll, describe, expect, it } from "vitest";

import InterestGroups from "./InterestGroups.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
  container.addServerRenderer({ renderer: reactRenderer });
});

const entry = (
  slug: string,
  category: "mahjong" | "puzzle-hunt",
): CollectionEntry<"interests"> => ({
  id: `${slug}.zh.mdx`,
  collection: "interests",
  data: {
    locale: "zh",
    translationKey: slug,
    slug,
    title: slug,
    summary: `${slug} summary`,
    startedAt: new Date("2023-06"),
    tags: [],
    featured: false,
    draft: false,
    links: [],
    category,
  },
});

describe("interest groups", () => {
  it("renders localized non-empty categories in stable order", async () => {
    const html = await container.renderToString(InterestGroups, {
      props: {
        locale: "zh",
        entries: [
          entry("pnku-website", "puzzle-hunt"),
          entry("scoremj", "mahjong"),
        ],
        emptyMessage: "No interests",
      },
    });

    expect(html.indexOf(">麻将<")).toBeLessThan(html.indexOf(">Puzzle Hunt<"));
    expect(html).toContain('<section id="interest-category-mahjong"');
    expect(html).toContain('<section id="interest-category-puzzle-hunt"');
    expect(html).toContain('id="interest-category-mahjong"');
    expect(html).toContain('id="interest-category-puzzle-hunt"');
    expect(html).toContain("scoremj");
    expect(html).toContain("pnku-website");
  });

  it("renders the existing empty state when all entries are absent", async () => {
    const html = await container.renderToString(InterestGroups, {
      props: {
        locale: "en",
        entries: [],
        emptyMessage: "No interests",
      },
    });

    expect(html).toContain("No interests");
    expect(html).toContain('class="empty-state"');
    expect(html).not.toContain("interest-category-");
  });
});
