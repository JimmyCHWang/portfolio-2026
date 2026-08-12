import { readFile } from "node:fs/promises";

import { parseFrontmatter } from "astro/markdown";
import { describe, expect, it } from "vitest";

import { workSchema } from "@/content/schema";

const entryUrl = (slug: string, locale: "zh" | "en") =>
  new URL(`./work/${slug}.${locale}.mdx`, import.meta.url);

async function readEntry(slug: string, locale: "zh" | "en") {
  const source = await readFile(entryUrl(slug, locale), "utf8");
  const { content, frontmatter } = parseFrontmatter(source);

  return {
    content,
    data: workSchema.parse(frontmatter),
  };
}

describe("vehicle training map editor content", () => {
  it("publishes the approved bilingual confidential case study", async () => {
    const [zh, en] = await Promise.all([
      readEntry("vehicle-training-map-editor", "zh"),
      readEntry("vehicle-training-map-editor", "en"),
    ]);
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
    const translationKey = "vehicle-training-map-editor";
    const [zh, en] = await Promise.all([
      readEntry(translationKey, "zh"),
      readEntry(translationKey, "en"),
    ]);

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

describe("TikTok Shop agency platform content", () => {
  it("publishes the approved bilingual confidential case study", async () => {
    const [zh, en] = await Promise.all([
      readEntry("tiktok-shop-agency-platform", "zh"),
      readEntry("tiktok-shop-agency-platform", "en"),
    ]);

    expect(zh.data).toMatchObject({
      locale: "zh",
      translationKey: "tiktok-shop-agency-platform",
      slug: "tiktok-shop-agency-platform",
      title: "TikTok Shop 机构业务管理平台",
      summary:
        "面向 TikTok Shop 电商机构的 Web 管理平台，覆盖直播佣金协议、达人线索管理及多地区业务规则。",
      organization: "TikTok / 字节跳动",
      role: "前端工程师",
      tags: [
        "React",
        "TypeScript",
        "React Context",
        "Arco Design",
        "Regional Architecture",
      ],
      featured: true,
      draft: false,
      confidential: true,
      links: [
        {
          label: "CAP Agency LIVE Commission (US)",
          url: "https://partner.tiktokshop.com/docv2/page/6797b00f23ae4b030c8df132",
        },
        {
          label: "Creator Lead Management (US)",
          url: "https://partner.tiktokshop.com/docv2/page/67eb982ea15973047e1d633e",
        },
      ],
    });
    expect(en.data).toMatchObject({
      locale: "en",
      translationKey: "tiktok-shop-agency-platform",
      slug: "tiktok-shop-agency-platform",
      title: "TikTok Shop Agency Management Platform",
      summary:
        "A web management platform for TikTok Shop agencies, covering LIVE commission agreements, creator lead management, and region-specific business rules.",
      organization: "TikTok / ByteDance",
      role: "Frontend Engineer",
      tags: [
        "React",
        "TypeScript",
        "React Context",
        "Arco Design",
        "Regional Architecture",
      ],
      featured: true,
      draft: false,
      confidential: true,
      links: zh.data.links,
    });
    expect(zh.data.startedAt.toISOString().slice(0, 7)).toBe("2024-11");
    expect(zh.data.endedAt?.toISOString().slice(0, 7)).toBe("2025-08");
    expect(zh.data).not.toHaveProperty("coverImage");
    expect(en.data).not.toHaveProperty("coverImage");
  });

  it("keeps localized copy separate and references only approved WebP assets", async () => {
    const [zh, en] = await Promise.all([
      readEntry("tiktok-shop-agency-platform", "zh"),
      readEntry("tiktok-shop-agency-platform", "en"),
    ]);

    expect(zh.content).toContain("## LIVE Commission");
    expect(zh.content).toContain("## Creator Lead Management");
    expect(zh.content).toContain("## 地区化业务规则");
    expect(zh.content).not.toContain("## Region-aware business rules");
    expect(en.content).toContain("## LIVE Commission");
    expect(en.content).toContain("## Creator Lead Management");
    expect(en.content).toContain("## Region-aware business rules");
    expect(en.content).not.toContain("## 地区化业务规则");

    for (const entry of [zh, en]) {
      expect(entry.content).toContain(
        "/assets/work/tiktok/tt-agency-live-commission.webp",
      );
      expect(entry.content).toContain(
        "/assets/work/tiktok/tt-agency-lead-management.webp",
      );
      expect(entry.content).not.toContain(".png");
      expect(entry.content).toContain("\\*\\*\\*");
      expect(entry.content).toContain("\\*\\*%");
    }
  });
});

describe("TikTok Shop LIVE e-commerce App content", () => {
  it("publishes the approved bilingual confidential case study", async () => {
    const [zh, en] = await Promise.all([
      readEntry("tiktok-shop-live-ecommerce-app", "zh"),
      readEntry("tiktok-shop-live-ecommerce-app", "en"),
    ]);

    expect(zh.data).toMatchObject({
      locale: "zh",
      translationKey: "tiktok-shop-live-ecommerce-app",
      slug: "tiktok-shop-live-ecommerce-app",
      title: "TikTok Shop 直播电商 App",
      summary:
        "面向主播与助播团队的跨平台直播电商工具，支持直播商品管理及互动玩法；重点参与 TikTok App 端研发，并在美国市场的直播拍卖项目中负责商品管理框架扩展与已成交拍品体验。",
      organization: "TikTok / 字节跳动",
      role: "前端工程师",
      tags: [
        "ReactLynx",
        "TypeScript",
        "Zustand",
        "React Context",
        "Cross-platform",
      ],
      featured: true,
      draft: false,
      confidential: true,
      links: [
        {
          label: "TikTok Shop LIVE Auction",
          url: "https://seller-us.tiktok.com/university/essay?knowledge_id=8427133325330222",
        },
      ],
    });
    expect(en.data).toMatchObject({
      locale: "en",
      translationKey: "tiktok-shop-live-ecommerce-app",
      slug: "tiktok-shop-live-ecommerce-app",
      title: "TikTok Shop LIVE E-Commerce App",
      summary:
        "A cross-platform LIVE e-commerce tool for hosts and their operations teams, supporting product management and interactive selling experiences. Focused primarily on TikTok App development, including the product-management framework and sold-item experience for the US auction launch.",
      organization: "TikTok / ByteDance",
      role: "Frontend Engineer",
      tags: zh.data.tags,
      featured: true,
      draft: false,
      confidential: true,
      links: zh.data.links,
    });
    expect(zh.data.startedAt.toISOString().slice(0, 7)).toBe("2025-08");
    expect(zh.data.endedAt?.toISOString().slice(0, 7)).toBe("2026-06");
    expect(zh.data).not.toHaveProperty("coverImage");
    expect(en.data).not.toHaveProperty("coverImage");
  });

  it("keeps copy localized and preserves ownership and image boundaries", async () => {
    const [zh, en] = await Promise.all([
      readEntry("tiktok-shop-live-ecommerce-app", "zh"),
      readEntry("tiktok-shop-live-ecommerce-app", "en"),
    ]);

    expect(zh.content).toContain("## 项目概述");
    expect(zh.content).toContain("## App 直播拍卖");
    expect(zh.content).toContain("## 已成交拍品与状态刷新");
    expect(zh.content).not.toContain("## Project overview");
    expect(en.content).toContain("## Project overview");
    expect(en.content).toContain("## App LIVE auction");
    expect(en.content).toContain("## Sold items and state refresh");
    expect(en.content).not.toContain("## 项目概述");

    for (const entry of [zh, en]) {
      expect(entry.content).toContain('class="product-surface-gallery"');
      expect(entry.content).toContain(
        "/assets/work/tiktok/tt-live-app-showcase.webp",
      );
      expect(entry.content).toContain(
        "/assets/work/tiktok/tt-live-manager.webp",
      );
      expect(entry.content).toContain("2026");
      expect(entry.content).toContain("Zustand");
      expect(entry.content).not.toContain("Video Receipt");
      expect(entry.content).not.toContain("Surprise Set");
      expect(entry.content).not.toContain("GMV");
      expect(entry.content).not.toContain(".png");
      expect(entry.content.indexOf("product-surface-gallery")).toBeLessThan(
        entry.content.indexOf(
          entry.data.locale === "zh"
            ? "## App 直播拍卖"
            : "## App LIVE auction",
        ),
      );
      expect(entry.content.match(/tt-live-app-showcase\.webp/g)).toHaveLength(
        2,
      );
      expect(entry.content.match(/tt-live-manager\.webp/g)).toHaveLength(2);
    }

    expect(zh.content).toContain("Web 端拍卖由其他成员完成");
    expect(en.content).toContain(
      "The PC auction experience was delivered by other team members",
    );
  });
});
