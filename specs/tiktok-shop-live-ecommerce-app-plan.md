# TikTok Shop LIVE E-Commerce App Case Study Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish the approved bilingual TikTok Shop LIVE E-Commerce App case study with an App-focused auction narrative, a clearly bounded ownership story, and responsive App + PC product-context figures.

**Architecture:** Reuse the existing Astro work Content Collection, localized static work routes, project cards, detail template, confidentiality notice, and external-link rendering. Add two localized MDX entries and one narrowly scoped prose-gallery CSS contract; do not change schemas, selectors, component props, dependencies, or hydration boundaries.

**Tech Stack:** Astro 7, MDX, TypeScript, CSS, Vitest, Playwright, axe, ReactLynx project content, and existing WebP assets.

## Global Constraints

- Treat `specs/tiktok-shop-live-ecommerce-app-spec.md` as the authoritative source for copy, attribution, image roles, and confidentiality.
- Publish `/work/tiktok-shop-live-ecommerce-app/` and `/en/work/tiktok-shop-live-ecommerce-app/` with `translationKey` and `slug` set to `tiktok-shop-live-ecommerce-app`.
- Use the overall case dates `2025-08` through `2026-06`; identify the featured App auction project as `2026-01` through `2026-03` in body copy only.
- Use `featured: true`, `draft: false`, `confidential: true`, and no `coverImage`.
- Public tags are exactly `ReactLynx`, `TypeScript`, `Zustand`, `React Context`, and `Cross-platform`.
- Link to the official TikTok Shop LIVE Auction article, but do not attribute later-documented Video Receipt, Surprise Set, current eligibility thresholds, or other evolving behavior to the March 2026 project.
- Attribute the App framework extension and sold-item module to the author; do not attribute PC auction delivery, the entire App auction, active-auction state handling, viewer-side bidding, payment processing, or numerical business results.
- Use `tt-live-app-showcase.webp` and `tt-live-manager.webp` only as App + PC product-context illustrations, never as auction screenshots.
- Do not add a cover image, lightbox, image package, client hydration, schema field, selector, route component, dependency, deployment action, or GitHub Action.
- Do not deploy, push, or stage `.DS_Store` or `.superpowers/`.

---

### Task 1: Publish the bilingual LIVE e-commerce case-study content

**Files:**

- Create: `web/src/content/work/tiktok-shop-live-ecommerce-app.zh.mdx`
- Create: `web/src/content/work/tiktok-shop-live-ecommerce-app.en.mdx`
- Modify: `web/src/content/work.test.ts`

**Interfaces:**

- Consumes: existing `workSchema`, `readEntry(slug, locale)`, work Content Collection, localized detail routes, and `/assets/work/tiktok/*.webp` public assets.
- Produces: a localized work pair keyed by `tiktok-shop-live-ecommerce-app` and the `.product-surface-gallery` markup contract used by Task 2.

- [ ] **Step 1: Add the failing source-content tests**

Append this suite to `web/src/content/work.test.ts`:

```ts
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
```

- [ ] **Step 2: Run the focused test and observe RED**

Run:

```bash
pnpm --dir web test src/content/schema.test.ts src/content/work.test.ts
```

Expected: FAIL with `ENOENT` for `tiktok-shop-live-ecommerce-app.zh.mdx` or the equivalent missing-entry error. Do not create production content before observing this failure.

- [ ] **Step 3: Create the Chinese MDX entry**

Create `web/src/content/work/tiktok-shop-live-ecommerce-app.zh.mdx` with this content:

```mdx
---
locale: zh
translationKey: tiktok-shop-live-ecommerce-app
slug: tiktok-shop-live-ecommerce-app
title: TikTok Shop 直播电商 App
summary: 面向主播与助播团队的跨平台直播电商工具，支持直播商品管理及互动玩法；重点参与 TikTok App 端研发，并在美国市场的直播拍卖项目中负责商品管理框架扩展与已成交拍品体验。
startedAt: "2025-08"
endedAt: "2026-06"
tags:
  - ReactLynx
  - TypeScript
  - Zustand
  - React Context
  - Cross-platform
featured: true
draft: false
organization: TikTok / 字节跳动
role: 前端工程师
confidential: true
links:
  - label: TikTok Shop LIVE Auction
    url: https://seller-us.tiktok.com/university/essay?knowledge_id=8427133325330222
---

## 项目概述

TikTok Shop 的直播电商由主播与助播团队共同运营。开播前，团队会把准备推广的商品加入直播购物袋；直播过程中，主播一边讲解商品，一边使用优惠券、秒杀和拍卖等玩法增强互动并推动成交。

主播和助播团队可以通过 TikTok App 与 PC 端 Live Manager 管理商品和直播流程。以下图片用于说明 App + PC 的整体产品形态，并非拍卖功能截图。

<div class="product-surface-gallery">
  <figure>
    <a
      href="/assets/work/tiktok/tt-live-app-showcase.webp"
      target="_blank"
      rel="noreferrer"
      aria-label="查看 TikTok App LIVE Shop 商品管理界面原图"
    >
      <img
        src="/assets/work/tiktok/tt-live-app-showcase.webp"
        alt="TikTok App 内的 LIVE Shop 商品管理界面"
        loading="lazy"
        decoding="async"
        width="326"
        height="712"
      />
    </a>
    <figcaption>
      TikTok App 内的 LIVE Shop
      商品管理入口，用于说明整体产品形态，并非拍卖界面。
    </figcaption>
  </figure>
  <figure>
    <a
      href="/assets/work/tiktok/tt-live-manager.webp"
      target="_blank"
      rel="noreferrer"
      aria-label="查看 Live Manager Web 端直播控制台原图"
    >
      <img
        src="/assets/work/tiktok/tt-live-manager.webp"
        alt="Live Manager Web 端直播控制台"
        loading="lazy"
        decoding="async"
        width="1280"
        height="720"
      />
    </a>
    <figcaption>
      Live Manager Web 端直播控制台，用于说明 App + PC 产品形态；本文不将 Web
      端拍卖归入个人交付范围。
    </figcaption>
  </figure>
</div>

## 工作范围

我在 2025 年 8 月至 2026 年 6 月参与 TikTok Shop 直播业务前端研发，工作覆盖 App 与 Web，主要投入在 App 端。App 页面使用 ReactLynx、TypeScript、Zustand 和 React Context 构建，同一套 React 风格实现可以服务 iOS 与 Android 的原生渲染界面。

本案例重点介绍 2026 年 1 月至 3 月的 App 直播拍卖项目。我负责 App 端商品管理框架扩展与已成交拍品模块，并与团队协作完成拍卖业务接入。Web 端拍卖由其他成员在 2025 年下半年完成，不属于本案例的个人交付。

## App 直播拍卖

LIVE Auction 在直播中引入实时竞价：主播挂出拍卖商品，观众在看播端出价，最高出价者在拍卖结束后获得商品。项目涉及直播、商家、支付等多个团队，直播团队约有三名前端和三名后端工程师参与。

我负责 App 商品管理入口的框架扩展、三个列表的接入，以及拍卖结束后的商品与订单状态体验。另一名前端工程师负责拍卖商品列表和拍卖过程状态；我们共同接入事件通知机制，并分别处理各自模块所需的业务事件。

## 低风险接入既有模块

既有直播商品管理模块经过多年迭代并承载核心业务，不适合在拍卖项目周期内进行高风险拆分。因此，我们选择在原架构中增量接入三类由用户手动切换的列表：普通商品、拍卖商品和已成交拍品。

三个列表保持相对独立。切换 Tab 时，前端重新请求目标列表，并在当前数据返回前展示明确的 loading 状态，避免旧列表内容与目标业务状态混合。本次交付不将滚动位置、分页缓存或筛选条件保留包装成已实现能力，也不宣称完成了旧模块重构。

## 已成交拍品与状态刷新

已成交拍品列表展示成交价格以及待支付、已支付、已取消等订单状态，帮助主播在直播过程中了解中标观众的履约进展并进行相应互动。

用户切换到已成交拍品 Tab 时，页面会主动请求最新订单数据。用户停留在其他 Tab 时，后端事件会通知前端相关订单状态发生变化；前端收到事件后重新向服务端请求，以查询结果作为最终状态并更新列表。事件只负责提示数据变化，不直接充当最终 UI 数据。

## 结果

App 端拍卖能力于 2026 年 3 月首先在美国市场上线，首阶段重点服务二手奢侈品和收藏卡牌等适合实时竞价的品类。早期业务反馈积极，并为 TikTok Shop LIVE 补充了与同类直播电商平台相对应的竞价交易体验。

具体采用量、成交量与业务指标因保密要求不公开；本文不对未公开指标或竞品表现作进一步推断。
```

- [ ] **Step 4: Create the English MDX entry**

Create `web/src/content/work/tiktok-shop-live-ecommerce-app.en.mdx` with this content:

```mdx
---
locale: en
translationKey: tiktok-shop-live-ecommerce-app
slug: tiktok-shop-live-ecommerce-app
title: TikTok Shop LIVE E-Commerce App
summary: A cross-platform LIVE e-commerce tool for hosts and their operations teams, supporting product management and interactive selling experiences. Focused primarily on TikTok App development, including the product-management framework and sold-item experience for the US auction launch.
startedAt: "2025-08"
endedAt: "2026-06"
tags:
  - ReactLynx
  - TypeScript
  - Zustand
  - React Context
  - Cross-platform
featured: true
draft: false
organization: TikTok / ByteDance
role: Frontend Engineer
confidential: true
links:
  - label: TikTok Shop LIVE Auction
    url: https://seller-us.tiktok.com/university/essay?knowledge_id=8427133325330222
---

## Project overview

TikTok Shop LIVE e-commerce is operated jointly by hosts and assistants from their operations teams. Before a session, the team adds the products it plans to promote to the LIVE shopping bag. During the broadcast, hosts present products and use interactive mechanics such as coupons, flash sales, and auctions to engage viewers and support sales.

Hosts and their operations teams can manage products and LIVE workflows through TikTok App and the PC-based Live Manager. The images below illustrate the overall App + PC product model rather than the auction feature.

<div class="product-surface-gallery">
  <figure>
    <a
      href="/assets/work/tiktok/tt-live-app-showcase.webp"
      target="_blank"
      rel="noreferrer"
      aria-label="Open the full TikTok App LIVE Shop product-management screenshot"
    >
      <img
        src="/assets/work/tiktok/tt-live-app-showcase.webp"
        alt="LIVE Shop product-management interface inside TikTok App"
        loading="lazy"
        decoding="async"
        width="326"
        height="712"
      />
    </a>
    <figcaption>
      The LIVE Shop product-management entry in TikTok App, shown as overall
      product context rather than an auction interface.
    </figcaption>
  </figure>
  <figure>
    <a
      href="/assets/work/tiktok/tt-live-manager.webp"
      target="_blank"
      rel="noreferrer"
      aria-label="Open the full Live Manager Web control-surface screenshot"
    >
      <img
        src="/assets/work/tiktok/tt-live-manager.webp"
        alt="Live Manager Web control surface"
        loading="lazy"
        decoding="async"
        width="1280"
        height="720"
      />
    </a>
    <figcaption>
      The Live Manager Web control surface, shown to explain the App + PC
      product model; this case study does not attribute the PC auction delivery
      to me.
    </figcaption>
  </figure>
</div>

## Scope and ownership

I worked on the TikTok Shop LIVE frontend from August 2025 through June 2026 across App and Web surfaces, with most of my focus on App development. The App surfaces used ReactLynx, TypeScript, Zustand, and React Context, allowing a React-style implementation to serve native-rendered interfaces on iOS and Android.

This case study focuses on the App LIVE auction project from January through March 2026. I owned the App product-management framework extension and sold-item module, collaborating with the team to integrate the auction experience. The PC auction experience was delivered by other team members in the second half of 2025 and is not part of my personal delivery in this case study.

## App LIVE auction

LIVE Auction introduced real-time bidding to a LIVE session: a host presented an auction product, viewers placed bids from the viewing experience, and the highest bidder received the item when the auction ended. Delivery required coordination across LIVE, seller, payment, and other teams; the LIVE team included approximately three frontend and three backend engineers.

I was responsible for extending the App product-management entry, integrating the three lists, and delivering the post-auction product and order-state experience. Another frontend engineer owned the auction-product list and in-auction states. We jointly integrated the event-notification mechanism and handled the business events needed by our respective modules.

## Low-risk integration with an established module

The existing LIVE product-management module had evolved over several years and supported a business-critical workflow, so a broad refactor was not appropriate within the auction delivery window. We extended the existing architecture incrementally with three manually selected lists: regular products, auction products, and sold auction items.

The lists remained relatively independent. Switching tabs requested the destination list again and showed an explicit loading state until current data arrived, preventing stale content from one list from appearing as the state of another. This delivery does not claim retained scroll positions, pagination caches, or filters, and it does not claim to have completed a legacy-module rewrite.

## Sold items and state refresh

The sold-item list showed the final sale price and order states such as pending payment, paid, and cancelled. This helped hosts understand a winning viewer's fulfillment progress and interact appropriately during the LIVE session.

Switching to the Sold items tab requested current order data. When the user remained on another tab, a backend event notified the frontend that a relevant order state had changed. The frontend then requested the latest server state and updated the list, treating the event as an invalidation signal rather than final UI data.

## Outcome

The App auction capability launched first in the US in March 2026, initially focusing on categories suited to real-time bidding, including pre-owned luxury goods and trading cards. Early business feedback was positive, and the launch added a competitive real-time bidding experience to TikTok Shop LIVE.

Adoption, transaction volume, and other business metrics remain confidential. This case study makes no further claims about undisclosed metrics or competitor performance.
```

- [ ] **Step 5: Run the focused source tests and observe GREEN**

Run:

```bash
pnpm --dir web test src/content/schema.test.ts src/content/work.test.ts
```

Expected: all tests in both files pass.

- [ ] **Step 6: Format and commit the content slice**

Run:

```bash
pnpm --dir web exec prettier --write src/content/work.test.ts src/content/work/tiktok-shop-live-ecommerce-app.zh.mdx src/content/work/tiktok-shop-live-ecommerce-app.en.mdx
pnpm --dir web test src/content/schema.test.ts src/content/work.test.ts
git diff --check
git add web/src/content/work.test.ts web/src/content/work/tiktok-shop-live-ecommerce-app.zh.mdx web/src/content/work/tiktok-shop-live-ecommerce-app.en.mdx
git commit -m "Add TikTok Shop LIVE app case study content"
```

Expected: formatting and focused tests pass, the diff has no whitespace errors, and the commit contains only the two MDX files plus `work.test.ts`.

---

### Task 2: Add the responsive product-context gallery and browser coverage

**Files:**

- Modify: `web/src/styles/global.css`
- Modify: `web/tests/e2e/site.spec.ts`

**Interfaces:**

- Consumes: the `.product-surface-gallery` markup and two localized work routes produced by Task 1.
- Produces: a one-column mobile/two-column desktop gallery contract inside `.prose-content`, plus publication, accessibility, localization, SEO, and overflow regression coverage.

- [ ] **Step 1: Add new routes and the failing browser test**

Add both routes to `publicRoutes` in `web/tests/e2e/site.spec.ts`:

```ts
"/work/tiktok-shop-live-ecommerce-app/",
"/en/work/tiktok-shop-live-ecommerce-app/",
```

Add a publication test following the existing TikTok agency test. It must verify:

```ts
test("publishes the bilingual TikTok Shop LIVE e-commerce App case study", async ({
  page,
}) => {
  await page.goto("/");
  const zhCard = page.getByRole("article").filter({
    has: page.getByRole("heading", { name: "TikTok Shop 直播电商 App" }),
  });
  await expect(zhCard).toBeVisible();
  await expect(zhCard.getByRole("link", { name: "查看详情" })).toHaveAttribute(
    "href",
    "/work/tiktok-shop-live-ecommerce-app/",
  );

  await page.goto("/work/");
  await expect(
    page.getByRole("article").filter({
      has: page.getByRole("heading", { name: "TikTok Shop 直播电商 App" }),
    }),
  ).toBeVisible();

  await page.goto("/en/");
  await expect(
    page.getByRole("article").filter({
      has: page.getByRole("heading", {
        name: "TikTok Shop LIVE E-Commerce App",
      }),
    }),
  ).toBeVisible();

  await page.goto("/en/work/");
  await expect(
    page.getByRole("article").filter({
      has: page.getByRole("heading", {
        name: "TikTok Shop LIVE E-Commerce App",
      }),
    }),
  ).toBeVisible();

  await page.goto("/work/tiktok-shop-live-ecommerce-app/");
  await expect(
    page.getByRole("heading", { level: 1, name: "TikTok Shop 直播电商 App" }),
  ).toBeVisible();
  await expect(page.getByText("部分信息因保密要求已省略")).toBeVisible();
  await expect(page.getByText("普通商品、拍卖商品和已成交拍品")).toBeVisible();
  await expect(page.getByText("Web 端拍卖由其他成员")).toBeVisible();

  const gallery = page.locator(".product-surface-gallery");
  await expect(gallery).toBeVisible();
  await page.setViewportSize({ width: 1024, height: 900 });
  await expect
    .poll(() => gallery.evaluate((node) => getComputedStyle(node).display))
    .toBe("grid");
  await expect
    .poll(() =>
      gallery.evaluate(
        (node) => getComputedStyle(node).gridTemplateColumns.split(" ").length,
      ),
    )
    .toBe(2);

  const appImage = gallery.locator(
    'img[src="/assets/work/tiktok/tt-live-app-showcase.webp"]',
  );
  await expect(appImage).toHaveAttribute("width", "326");
  await expect(appImage).toHaveAttribute("height", "712");
  await expect(appImage).toHaveAttribute("loading", "lazy");
  await expect(appImage).toHaveAttribute(
    "alt",
    "TikTok App 内的 LIVE Shop 商品管理界面",
  );
  await expect(appImage.locator("..")).toHaveAttribute(
    "href",
    "/assets/work/tiktok/tt-live-app-showcase.webp",
  );
  await expect(appImage.locator("..")).toHaveAttribute("target", "_blank");
  await expect(appImage.locator("..")).toHaveAttribute("rel", "noreferrer");
  const webImage = gallery.locator(
    'img[src="/assets/work/tiktok/tt-live-manager.webp"]',
  );
  await expect(webImage).toHaveAttribute("width", "1280");
  await expect(webImage).toHaveAttribute("height", "720");
  await expect(webImage).toHaveAttribute(
    "alt",
    "Live Manager Web 端直播控制台",
  );
  await expect(webImage.locator("..")).toHaveAttribute(
    "href",
    "/assets/work/tiktok/tt-live-manager.webp",
  );
  await expect(webImage.locator("..")).toHaveAttribute("target", "_blank");
  await expect(webImage.locator("..")).toHaveAttribute("rel", "noreferrer");
  await expect(gallery.getByText("并非拍卖界面")).toBeVisible();
  await expect(
    gallery.getByText("不将 Web 端拍卖归入个人交付范围"),
  ).toBeVisible();

  const officialLink = page.getByRole("link", {
    name: "TikTok Shop LIVE Auction",
  });
  await expect(officialLink).toHaveAttribute(
    "href",
    "https://seller-us.tiktok.com/university/essay?knowledge_id=8427133325330222",
  );
  await expect(officialLink).toHaveAttribute("target", "_blank");
  await expect(officialLink).toHaveAttribute("rel", "noreferrer");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://portfolio.jimmychwang.com/work/tiktok-shop-live-ecommerce-app/",
  );

  if ((page.viewportSize()?.width ?? 1024) < 1024) {
    await page.getByRole("button", { name: "打开导航" }).click();
  }
  const languageLink = page
    .getByRole("link", { name: "Switch to English" })
    .first();
  await expect(languageLink).toHaveAttribute(
    "href",
    "/en/work/tiktok-shop-live-ecommerce-app/",
  );
  await languageLink.click();
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "TikTok Shop LIVE E-Commerce App",
    }),
  ).toBeVisible();
  await expect(
    page.getByText("Some details are omitted for confidentiality"),
  ).toBeVisible();
  await expect(
    page.getByText(
      "The PC auction experience was delivered by other team members",
    ),
  ).toBeVisible();
  await expect(
    page.locator('img[src="/assets/work/tiktok/tt-live-app-showcase.webp"]'),
  ).toHaveAttribute(
    "alt",
    "LIVE Shop product-management interface inside TikTok App",
  );
  await expect(
    page.getByText(
      "shown as overall product context rather than an auction interface",
    ),
  ).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://portfolio.jimmychwang.com/en/work/tiktok-shop-live-ecommerce-app/",
  );
});
```

Add a separate mobile layout and overflow test:

```ts
test("LIVE e-commerce product gallery stacks without mobile overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/work/tiktok-shop-live-ecommerce-app/");
  const gallery = page.locator(".product-surface-gallery");
  await expect
    .poll(() =>
      gallery.evaluate(
        (node) => getComputedStyle(node).gridTemplateColumns.split(" ").length,
      ),
    )
    .toBe(1);
  const hasOverflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
  );
  expect(hasOverflow).toBe(false);
});
```

- [ ] **Step 2: Build and run the focused browser test to observe RED**

Run:

```bash
pnpm build:web
pnpm --dir web exec playwright test tests/e2e/site.spec.ts --grep "LIVE e-commerce"
```

Expected: the build generates 13 pages, but the publication test fails because `.product-surface-gallery` still computes to `display: block` or does not expose two desktop columns. The mobile test may also fail before the gallery CSS exists.

- [ ] **Step 3: Add the minimal responsive gallery CSS**

Add this block after the existing `.prose-content :where(figcaption)` rule in `web/src/styles/global.css`:

```css
.prose-content :where(.product-surface-gallery) {
  display: grid;
  gap: 1.5rem;
  align-items: start;
  margin: 2.5rem 0;
}

.prose-content :where(.product-surface-gallery figure) {
  min-width: 0;
  margin: 0;
}
```

Extend the existing `@media (min-width: 48rem)` block:

```css
.prose-content :where(.product-surface-gallery) {
  grid-template-columns: minmax(0, 0.55fr) minmax(0, 1.45fr);
}
```

The base grid has one implicit column on mobile; the media query adds two proportional columns for the portrait App image and landscape Web image. Do not add fixed widths or horizontal scrolling.

- [ ] **Step 4: Run the focused browser test and observe GREEN**

Run:

```bash
pnpm build:web
pnpm --dir web exec playwright test tests/e2e/site.spec.ts --grep "LIVE e-commerce"
```

Expected: the build reports 13 pages and all focused tests pass in both configured browser projects.

- [ ] **Step 5: Format and commit the browser slice**

Run:

```bash
pnpm --dir web exec prettier --write src/styles/global.css tests/e2e/site.spec.ts
pnpm build:web
pnpm --dir web exec playwright test tests/e2e/site.spec.ts --grep "LIVE e-commerce"
git diff --check
git add web/src/styles/global.css web/tests/e2e/site.spec.ts
git commit -m "Render LIVE e-commerce product context gallery"
```

Expected: focused browser tests pass and the commit contains only `global.css` and `site.spec.ts`.

---

### Task 3: Run complete local verification and audit the finished branch

**Files:**

- Verify only; no planned production-file changes.

**Interfaces:**

- Consumes: both commits from Tasks 1 and 2 and the existing root verification pipeline.
- Produces: fresh evidence that content, assets, accessibility, responsive behavior, resumes, static generation, and repository hygiene pass together.

- [ ] **Step 1: Run focused source verification**

Run:

```bash
pnpm --dir web test src/content/schema.test.ts src/content/work.test.ts src/content/assets.test.ts
```

Expected: all focused schema, work-content, and TikTok WebP asset tests pass.

- [ ] **Step 2: Run the complete repository verification**

Ensure Docker is running because `pnpm verify` builds both XeLaTeX resumes. Do not terminate any user-owned process on port 4321; Playwright's configured web server must either reuse an eligible server or start safely.

Run:

```bash
pnpm verify
```

Expected:

- Prettier and ESLint pass.
- Script and Vitest suites pass.
- Astro reports zero errors.
- Both localized resume PDFs build and validate.
- Astro builds 13 static pages.
- Full Playwright, responsive, SEO, localization, resume-download, and axe coverage pass, apart from any existing project-configured skip.

- [ ] **Step 3: Audit the diff, assets, and commit boundaries**

Run:

```bash
git diff --check
find web/public/assets/work/tiktok -maxdepth 1 -type f -print | sort
find web/public/assets/work/tiktok -maxdepth 1 -type f -name '*.png' -print
! rg -n 'Video Receipt|Surprise Set|GMV|\.png' web/src/content/work/tiktok-shop-live-ecommerce-app.*.mdx
git status --short
git log -3 --oneline
```

Expected:

- `git diff --check` exits successfully.
- The TikTok directory still contains exactly the four approved WebP files and no PNG.
- The new MDX entries contain none of the prohibited later features, numerical-metric terms, or PNG references, so the negated `rg` check succeeds with no matches.
- The worktree is clean.
- The latest commits are `Add TikTok Shop LIVE app case study content` and `Render LIVE e-commerce product context gallery`, preceded by the implementation-plan commit.

- [ ] **Step 4: Hand off without deployment**

Report the two localized routes, the 13-page build result, focused/full test results, exact commit hashes, and clean worktree status. Do not deploy, push, create a PR, or modify Cloudflare configuration.
