import { readFile } from "node:fs/promises";

import { parseFrontmatter } from "astro/markdown";
import { describe, expect, it } from "vitest";

import { interestSchema } from "@/content/schema";

const entryUrl = (slug: string, locale: "zh" | "en") =>
  new URL(`./interests/${slug}.${locale}.mdx`, import.meta.url);

async function readEntry(slug: string, locale: "zh" | "en") {
  const source = await readFile(entryUrl(slug, locale), "utf8");
  const { content, frontmatter } = parseFrontmatter(source);

  return {
    content,
    data: interestSchema.parse(frontmatter),
  };
}

describe("ScoreMJ content", () => {
  it("publishes the approved bilingual community scoring case study", async () => {
    const [zh, en] = await Promise.all([
      readEntry("scoremj", "zh"),
      readEntry("scoremj", "en"),
    ]);

    expect(zh.data).toMatchObject({
      locale: "zh",
      translationKey: "scoremj",
      slug: "scoremj",
      title: "ScoreMJ 麻将社区计分平台",
      startedAt: new Date("2025-03"),
      category: "mahjong",
      featured: true,
      draft: false,
      tags: [
        "RedwoodJS",
        "React",
        "GraphQL",
        "Material UI",
        "AWS",
        "Full-stack",
      ],
      links: [
        { label: "ScoreMJ", url: "https://scoremj.com/" },
        {
          label: "Pro Ama Finals 参考视频",
          url: "https://youtu.be/LMl0-_ZEqK0?si=eg3sqKzpHqg1Q78J&t=14235",
        },
      ],
    });
    expect(en.data).toMatchObject({
      locale: "en",
      translationKey: "scoremj",
      slug: "scoremj",
      title: "ScoreMJ Community Scoring Platform",
      startedAt: new Date("2025-03"),
      category: "mahjong",
      featured: true,
      draft: false,
      tags: zh.data.tags,
      links: [
        { label: "ScoreMJ", url: "https://scoremj.com/" },
        {
          label: "Pro Ama Finals broadcast",
          url: "https://youtu.be/LMl0-_ZEqK0?si=eg3sqKzpHqg1Q78J&t=14235",
        },
      ],
    });

    expect(zh.content).toContain("第三 Contributor");
    expect(zh.content).toContain("SwitchStream");
    expect(zh.content).toContain("StreamModerate");
    expect(zh.content).toContain("每两秒");
    expect(zh.content).toContain("3 家");
    expect(zh.content).toContain("Pro Ama Finals");
    expect(zh.content).toContain("在中国大陆可能无法直接访问");
    expect(en.content).toContain("third contributor");
    expect(en.content).toContain("every two seconds");
    expect(en.content).toContain("Pro Ama Finals");
    expect(en.content).not.toContain("mainland China");

    for (const entry of [zh, en]) {
      expect(entry.content).toContain(
        "/assets/interests/scoremj/scoremj-site.webp",
      );
      expect(entry.content).toContain(
        "/assets/interests/scoremj/scoremj-pro-ama-finals.webp",
      );
      expect(entry.content).not.toMatch(/\.(?:png|jpe?g)/i);
    }
  });
});

describe("MCR Helper content", () => {
  it("publishes the approved bilingual Alpha case study with attribution", async () => {
    const [zh, en] = await Promise.all([
      readEntry("mcr-helper", "zh"),
      readEntry("mcr-helper", "en"),
    ]);

    expect(zh.data).toMatchObject({
      locale: "zh",
      translationKey: "mcr-helper",
      slug: "mcr-helper",
      title: "国标小助手 Web 版",
      startedAt: new Date("2026-04"),
      category: "mahjong",
      featured: true,
      draft: false,
      tags: [
        "React",
        "JavaScript",
        "Ant Design",
        "Zustand",
        "TanStack Router",
        "Cloudflare Workers",
      ],
      links: [
        {
          label: "国标小助手 Alpha",
          url: "https://mcr-helper.jimmychwang.com/",
        },
        {
          label: "Jeff Wang 的原始开源项目",
          url: "https://github.com/summerinsects/ChineseOfficialMahjongHelper",
        },
      ],
    });
    expect(en.data).toMatchObject({
      locale: "en",
      translationKey: "mcr-helper",
      slug: "mcr-helper",
      title: "MCR Helper",
      startedAt: new Date("2026-04"),
      category: "mahjong",
      featured: true,
      draft: false,
      tags: zh.data.tags,
      links: [
        {
          label: "MCR Helper Alpha",
          url: "https://mcr-helper.jimmychwang.com/",
        },
        {
          label: "Jeff Wang's original open-source project",
          url: "https://github.com/summerinsects/ChineseOfficialMahjongHelper",
        },
      ],
    });

    expect(zh.content).toContain("MIT License");
    expect(zh.content).toContain("非开源");
    expect(zh.content).toContain("Alpha");
    expect(zh.content).toContain("约 20 名");
    expect(zh.content).toContain("LocalStorage");
    expect(en.content).toContain("MIT License");
    expect(en.content).toContain("closed-source");
    expect(en.content).toMatch(/approximately 20/i);

    for (const entry of [zh, en]) {
      expect(entry.content).toContain(
        "/assets/interests/mcr-helper/mcr-game-record.webp",
      );
      expect(entry.content).toContain(
        "/assets/interests/mcr-helper/mcr-calculator.webp",
      );
      expect(entry.content).not.toMatch(/\.(?:png|jpe?g)/i);
      expect(entry.content).not.toMatch(/Victor|Kai|Xu|Robert/);
    }
  });
});

describe("PnKU content", () => {
  it("publishes the approved bilingual Puzzle Hunt case study", async () => {
    const [zh, en] = await Promise.all([
      readEntry("pnku-website", "zh"),
      readEntry("pnku-website", "en"),
    ]);

    expect(zh.data).toMatchObject({
      locale: "zh",
      translationKey: "pnku-website",
      slug: "pnku-website",
      title: "Puzzle and Key Universe（PnKU）网站",
      summary:
        "面向 Puzzle Hunt 活动的开源平台；作为核心贡献者之一，参与平台功能、活动定制开发与线上运维。",
      startedAt: new Date("2023-06"),
      category: "puzzle-hunt",
      tags: [
        "React",
        "TypeScript",
        "Python",
        "Ant Design",
        "Puzzle Hunt",
        "Operations",
      ],
      featured: false,
      draft: false,
      links: [
        {
          label: "GitHub",
          url: "https://github.com/PKUPC/pnku-website",
        },
        {
          label: "P&KU3（上）静态站",
          url: "https://pnku3a.pkupuzzle.art/home",
        },
      ],
    });
    expect(en.data).toMatchObject({
      locale: "en",
      translationKey: "pnku-website",
      slug: "pnku-website",
      title: "Puzzle and Key Universe (PnKU) Website",
      summary:
        "An open-source platform for Puzzle Hunt events; contributed as a core collaborator across platform features, event-specific development, and production operations.",
      startedAt: new Date("2023-06"),
      category: "puzzle-hunt",
      tags: zh.data.tags,
      featured: false,
      draft: false,
      links: [
        {
          label: "GitHub",
          url: "https://github.com/PKUPC/pnku-website",
        },
        {
          label: "P&KU3 Part I archive",
          url: "https://pnku3a.pkupuzzle.art/home",
        },
      ],
    });

    expect(zh.content).toContain("核心贡献者之一");
    expect(zh.content).toContain("站内信、工单和提示系统");
    expect(zh.content).toContain("Python `adhoc`");
    expect(zh.content).toContain("700+");
    expect(zh.content).toContain("约 2,000 名用户");
    expect(zh.content).toContain("三人运维团队");
    expect(zh.content).toContain("至少 10 分钟");
    expect(en.content).toContain("core contributor");
    expect(en.content).toContain(
      "in-site messaging, support tickets, and hints",
    );
    expect(en.content).toContain("approximately 2,000 users");

    for (const entry of [zh, en]) {
      expect(entry.content).toContain("/assets/interests/pnku/pnku3-home.webp");
      expect(entry.content).toContain(
        "/assets/interests/pnku/pnku3-interactive-puzzle.webp",
      );
      expect(entry.content).not.toMatch(/\.(?:png|jpe?g)/i);
      expect(entry.content).toContain("Winfrid");
      expect(entry.content).toContain("esc");
      expect(entry.data).not.toHaveProperty("coverImage");
    }
  });
});
