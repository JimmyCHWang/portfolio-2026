import { readFile } from "node:fs/promises";

import { parseFrontmatter } from "astro/markdown";
import { describe, expect, it } from "vitest";

import { workSchema } from "@/content/schema";

const translationKey = "vehicle-training-map-editor";
const entryUrl = (locale: "zh" | "en") =>
  new URL(`./work/vehicle-training-map-editor.${locale}.mdx`, import.meta.url);

async function readEntry(locale: "zh" | "en") {
  const source = await readFile(entryUrl(locale), "utf8");
  const { content, frontmatter } = parseFrontmatter(source);

  return {
    content,
    data: workSchema.parse(frontmatter),
  };
}

describe("vehicle training map editor content", () => {
  it("publishes the approved bilingual confidential case study", async () => {
    const [zh, en] = await Promise.all([readEntry("zh"), readEntry("en")]);
    const byLocale = { zh: zh.data, en: en.data };

    expect(byLocale.zh).toMatchObject({
      locale: "zh",
      slug: "vehicle-training-map-editor",
      title: "车辆培训场景地图编辑器",
      organization: "KeyBridge Technologies",
      role: "独立前端开发",
      featured: true,
      draft: false,
      confidential: true,
      tags: [
        "Vue",
        "Quasar",
        "SVG",
        "Viewport-based Rendering",
        "Interactive Editor",
      ],
      links: [],
    });
    expect(byLocale.en).toMatchObject({
      locale: "en",
      slug: "vehicle-training-map-editor",
      title: "Vehicle Training Map Editor",
      organization: "KeyBridge Technologies",
      role: "Sole Frontend Engineer",
      featured: true,
      draft: false,
      confidential: true,
      links: [],
    });
    expect(byLocale.zh).not.toHaveProperty("coverImage");
    expect(byLocale.en).not.toHaveProperty("coverImage");
    expect(byLocale.zh.startedAt.toISOString().slice(0, 7)).toBe("2024-03");
    expect(byLocale.zh.endedAt?.toISOString().slice(0, 7)).toBe("2024-05");
    expect(zh.content).toContain("1,000 × 1,000");
    expect(en.content).toContain("1,000 × 1,000");
  });

  it("pairs the localized source entries without mixing their content", async () => {
    const [zh, en] = await Promise.all([readEntry("zh"), readEntry("en")]);

    expect(zh.data.translationKey).toBe(translationKey);
    expect(en.data.translationKey).toBe(translationKey);
    expect(zh.data.slug).toBe(en.data.slug);
    expect(zh.data.locale).toBe("zh");
    expect(en.data.locale).toBe("en");
    expect(zh.content).toContain("## 项目概述");
    expect(zh.content).not.toContain("## Project overview");
    expect(en.content).toContain("## Project overview");
    expect(en.content).not.toContain("## 项目概述");
  });
});
