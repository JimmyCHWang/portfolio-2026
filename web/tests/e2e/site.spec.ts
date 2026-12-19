import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

async function openNavigationIfCollapsed(page: Page) {
  const trigger = page.getByRole("button", { name: "打开导航" });
  if (await trigger.isVisible()) await trigger.click();
}

const publicRoutes = [
  "/",
  "/en/",
  "/work/",
  "/en/work/",
  "/work/vehicle-training-map-editor/",
  "/en/work/vehicle-training-map-editor/",
  "/work/tiktok-shop-agency-platform/",
  "/en/work/tiktok-shop-agency-platform/",
  "/work/tiktok-shop-live-ecommerce-app/",
  "/en/work/tiktok-shop-live-ecommerce-app/",
  "/interests/",
  "/en/interests/",
  "/interests/scoremj/",
  "/en/interests/scoremj/",
  "/interests/mcr-helper/",
  "/en/interests/mcr-helper/",
  "/interests/meow-hunter/",
  "/en/interests/meow-hunter/",
  "/interests/pnku-website/",
  "/en/interests/pnku-website/",
];

for (const route of publicRoutes) {
  test(`${route} has no serious accessibility violations`, async ({ page }) => {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).analyze();
    const violations = results.violations.filter(({ impact }) =>
      ["serious", "critical"].includes(impact ?? ""),
    );

    expect(violations).toEqual([]);
  });
}

test("publishes the JW brand icon in page metadata and the site header", async ({
  page,
}) => {
  await page.goto("/");

  await expect(page.locator('link[rel="icon"]')).toHaveAttribute(
    "href",
    "/favicon.svg",
  );
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute(
    "href",
    "/apple-touch-icon.png",
  );

  const homeLink = page.locator("header").getByRole("link", {
    name: "Jimmy Wang",
  });
  const brandIcon = homeLink.locator('img[src="/favicon.svg"]');
  await expect(brandIcon).toHaveAttribute("width", "28");
  await expect(brandIcon).toHaveAttribute("height", "28");
  await expect(brandIcon).toHaveAttribute("alt", "");
});

test("groups interest projects only on the interest list", async ({ page }) => {
  await page.goto("/interests/");
  await expect(page.locator("main > section section > h2")).toHaveText([
    "麻将",
    "Puzzle Hunt",
  ]);
  await expect(
    page.locator("#interest-category-mahjong").getByRole("article"),
  ).toHaveCount(2);
  const zhPuzzleHuntSection = page.locator("#interest-category-puzzle-hunt");
  await expect(zhPuzzleHuntSection.getByRole("article")).toHaveCount(3);
  await expect(
    zhPuzzleHuntSection.getByRole("article").getByRole("heading"),
  ).toHaveText([
    "Meow Hunter 团队解谜协作平台",
    "PnKU 谜题资料站与 Agent 迁移工作流",
    "Puzzle and Key Universe（PnKU）网站",
  ]);

  await page.goto("/en/interests/");
  await expect(page.locator("main > section section > h2")).toHaveText([
    "Mahjong",
    "Puzzle Hunt",
  ]);
  const enPuzzleHuntSection = page.locator("#interest-category-puzzle-hunt");
  await expect(enPuzzleHuntSection.getByRole("article")).toHaveCount(3);
  await expect(
    enPuzzleHuntSection.getByRole("article").getByRole("heading"),
  ).toHaveText([
    "Meow Hunter Puzzle Hunt Collaboration Platform",
    "PnKU Puzzle Archive and Agent Migration Workflows",
    "Puzzle and Key Universe (PnKU) Website",
  ]);

  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 2, name: "麻将", exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("heading", { level: 2, name: "Puzzle Hunt", exact: true }),
  ).toHaveCount(0);
});

test("publishes the bilingual PnKU case study", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "Puzzle and Key Universe（PnKU）网站",
    }),
  ).toHaveCount(0);

  await page.goto("/interests/");
  const puzzleHuntSection = page.locator("#interest-category-puzzle-hunt");
  const listCard = puzzleHuntSection.getByRole("article").filter({
    has: page.getByRole("heading", {
      name: "Puzzle and Key Universe（PnKU）网站",
    }),
  });
  await expect(listCard).toBeVisible();
  await expect(
    listCard.getByRole("link", { name: "查看详情" }),
  ).toHaveAttribute("href", "/interests/pnku-website/");

  await page.goto("/interests/pnku-website/");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Puzzle and Key Universe（PnKU）网站",
    }),
  ).toBeVisible();
  await expect(page.getByText("核心贡献者之一").first()).toBeVisible();
  await expect(page.getByText("700+ 支有效参赛队伍")).toBeVisible();
  await expect(page.getByText("约 2,000 名用户")).toBeVisible();
  await expect(page.getByText("三人运维团队")).toBeVisible();
  await expect(page.getByText("一次服务恢复由我直接执行")).toBeVisible();

  const homeImage = page.locator(
    'img[src="/assets/interests/pnku/pnku3-home.webp"]',
  );
  await expect(homeImage).toHaveAttribute("width", "2400");
  await expect(homeImage).toHaveAttribute("height", "1428");
  await expect(homeImage).toHaveAttribute("loading", "lazy");
  await expect(homeImage).toHaveAttribute("alt", "P&KU3（上）活动主页界面");
  await expect(homeImage.locator("..")).toHaveAttribute(
    "href",
    "/assets/interests/pnku/pnku3-home.webp",
  );
  await expect(homeImage.locator("..")).toHaveAttribute("target", "_blank");
  await expect(homeImage.locator("..")).toHaveAttribute("rel", "noreferrer");
  await expect(page.getByText("主题插画著作权：Winfrid")).toBeVisible();

  const puzzleImage = page.locator(
    'img[src="/assets/interests/pnku/pnku3-interactive-puzzle.webp"]',
  );
  await expect(puzzleImage).toHaveAttribute("width", "1634");
  await expect(puzzleImage).toHaveAttribute("height", "1368");
  await expect(puzzleImage).toHaveAttribute("alt", "P&KU3（上）交互题页面界面");
  await expect(page.getByText("题目作者：esc")).toBeVisible();

  const githubLink = page.getByRole("link", { name: "GitHub" });
  await expect(githubLink).toHaveAttribute(
    "href",
    "https://github.com/PKUPC/pnku-website",
  );
  await expect(githubLink).toHaveAttribute("target", "_blank");
  await expect(githubLink).toHaveAttribute("rel", "noreferrer");
  const archiveLink = page.getByRole("link", {
    name: "P&KU3（上）静态站",
  });
  await expect(archiveLink).toHaveAttribute(
    "href",
    "https://pnku3a.pkupuzzle.art/home",
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://portfolio.jimmychwang.com/interests/pnku-website/",
  );

  await openNavigationIfCollapsed(page);
  const languageLink = page
    .getByRole("link", { name: "Switch to English" })
    .first();
  await expect(languageLink).toHaveAttribute(
    "href",
    "/en/interests/pnku-website/",
  );
  await languageLink.click();
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Puzzle and Key Universe (PnKU) Website",
    }),
  ).toBeVisible();
  await expect(page.getByText("more than 700 active teams")).toBeVisible();
  await expect(page.getByText("approximately 2,000 users")).toBeVisible();
  await expect(
    page.getByText("directly executed the recovery procedure"),
  ).toBeVisible();
  await expect(
    page.locator('img[src="/assets/interests/pnku/pnku3-home.webp"]'),
  ).toHaveAttribute("alt", "P&KU3 Part I event homepage");
  await expect(page.getByText("key artwork © Winfrid")).toBeVisible();
  await expect(page.getByText("puzzle author: esc")).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://portfolio.jimmychwang.com/en/interests/pnku-website/",
  );

  await page.goto("/en/");
  await expect(
    page.getByRole("heading", {
      name: "Puzzle and Key Universe (PnKU) Website",
    }),
  ).toHaveCount(0);
});

test("PnKU gallery has no mobile overflow", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/interests/pnku-website/");

  const hasOverflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
  );
  expect(hasOverflow).toBe(false);
});

const pnkuResponsiveViewports = [
  { width: 375, height: 812 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
];

const pnkuInterestListRoutes = ["/interests/", "/en/interests/"];
const pnkuDetailRoutes = [
  "/interests/pnku-website/",
  "/en/interests/pnku-website/",
];

test("localized PnKU interest lists remain within document bounds at responsive widths", async ({
  page,
}) => {
  for (const viewport of pnkuResponsiveViewports) {
    await page.setViewportSize(viewport);

    for (const route of pnkuInterestListRoutes) {
      await page.goto(route);
      const bounds = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));

      expect(bounds.scrollWidth).toBeLessThanOrEqual(bounds.clientWidth);
    }
  }
});

test("localized PnKU details preserve gallery geometry at responsive widths", async ({
  page,
}) => {
  for (const viewport of pnkuResponsiveViewports) {
    await page.setViewportSize(viewport);

    for (const route of pnkuDetailRoutes) {
      await page.goto(route);
      const images = page.locator('img[src^="/assets/interests/pnku/"]');
      await expect(images).toHaveCount(2);

      for (let index = 0; index < 2; index += 1) {
        await images.nth(index).scrollIntoViewIfNeeded();
      }

      const geometry = await images.evaluateAll((nodes) =>
        nodes.map((node) => {
          if (!(node instanceof HTMLImageElement)) {
            throw new Error("PnKU gallery locator must contain only images");
          }

          const image = node.getBoundingClientRect();
          const container = node.closest("figure")?.getBoundingClientRect();

          return {
            naturalWidth: node.naturalWidth,
            naturalHeight: node.naturalHeight,
            renderedWidth: image.width,
            renderedHeight: image.height,
            imageLeft: image.left,
            imageRight: image.right,
            containerLeft: container?.left,
            containerRight: container?.right,
            viewportWidth: window.innerWidth,
          };
        }),
      );
      const documentBounds = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));

      expect(documentBounds.scrollWidth).toBeLessThanOrEqual(
        documentBounds.clientWidth,
      );
      for (const image of geometry) {
        expect(image.naturalWidth).toBeGreaterThan(0);
        expect(image.naturalHeight).toBeGreaterThan(0);
        expect(image.renderedWidth).toBeGreaterThan(0);
        expect(image.renderedHeight).toBeGreaterThan(0);
        expect(image.imageLeft).toBeGreaterThanOrEqual(0);
        expect(image.imageRight).toBeLessThanOrEqual(image.viewportWidth);
        expect(image.containerLeft).toBeDefined();
        expect(image.containerRight).toBeDefined();
        expect(image.imageLeft).toBeGreaterThanOrEqual(image.containerLeft!);
        expect(image.imageRight).toBeLessThanOrEqual(image.containerRight!);
        expect(
          Math.abs(
            image.renderedWidth / image.renderedHeight -
              image.naturalWidth / image.naturalHeight,
          ),
        ).toBeLessThanOrEqual(0.01);
      }
    }
  }
});

test("home pages expose the complete information architecture", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.getByRole("heading", { name: "职业经历" })).toBeVisible();
  await expect(page.getByText("TikTok / 字节跳动")).toBeVisible();
  await expect(page.getByText("前端工程师", { exact: true })).toBeVisible();
  await expect(page.getByText("PCI Energy Solutions")).toBeVisible();
  await expect(page.getByText("KeyBridge Technologies")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "精选职业项目" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "精选个人兴趣" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "学校教育" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "技能", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "成就", exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "联系与外部链接" }),
  ).toBeVisible();

  await openNavigationIfCollapsed(page);
  await page.getByRole("link", { name: "Switch to English" }).first().click();
  await expect(page).toHaveURL(/\/en\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(
    page.getByRole("heading", { name: "Professional experience" }),
  ).toBeVisible();
  await expect(page.getByText("TikTok / ByteDance")).toBeVisible();
  await expect(
    page.getByText("Frontend Engineer", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Skills", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Achievements", exact: true }),
  ).toHaveCount(0);
});

test("professional experience follows the hero and supports anchor navigation", async ({
  page,
}) => {
  await page.goto("/");

  const sectionOrder = await page
    .locator("#main-content > section")
    .evaluateAll((sections) =>
      sections
        .slice(0, 3)
        .map(
          (section) => section.id || section.getAttribute("aria-labelledby"),
        ),
    );
  expect(sectionOrder).toEqual([null, "experience", "work"]);

  await openNavigationIfCollapsed(page);
  await page.getByRole("link", { name: "职业经历" }).first().click();
  await expect(page).toHaveURL(/\/#experience$/);
  await expect(page.locator("#experience")).toBeInViewport();
});

test("home hero offers localized work and resume actions", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("link", { name: "查看精选项目", exact: true }),
  ).toHaveAttribute("href", "/#work");
  await expect(
    page.getByRole("link", { name: "下载简历", exact: true }),
  ).toHaveAttribute("href", "/assets/resume/resume-zh.pdf");
  await expect(
    page.getByRole("link", { name: "下载简历", exact: true }),
  ).toHaveAttribute("download", "");
  const primaryActionContrast = await page
    .getByRole("link", { name: "查看精选项目", exact: true })
    .evaluate((element) => {
      const style = getComputedStyle(element);
      const parseRgb = (value: string) => {
        const channels = value
          .match(/[\d.]+/g)
          ?.slice(0, 3)
          .map(Number);
        if (!channels || channels.length !== 3) {
          throw new Error(`Expected an RGB color, received: ${value}`);
        }
        return channels.map((channel) => {
          const normalized = channel / 255;
          return normalized <= 0.04045
            ? normalized / 12.92
            : ((normalized + 0.055) / 1.055) ** 2.4;
        });
      };

      const luminance = (value: string) => {
        const [red, green, blue] = parseRgb(value);
        return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
      };

      const foreground = luminance(style.color);
      const background = luminance(style.backgroundColor);
      const lighter = Math.max(foreground, background);
      const darker = Math.min(foreground, background);
      return (lighter + 0.05) / (darker + 0.05);
    });
  expect(primaryActionContrast).toBeGreaterThanOrEqual(4.5);

  await page.goto("/en/");
  await expect(
    page.getByRole("link", { name: "View selected work", exact: true }),
  ).toHaveAttribute("href", "/en/#work");
  await expect(
    page.getByRole("link", { name: "Download resume", exact: true }),
  ).toHaveAttribute("href", "/assets/resume/resume-en.pdf");
  await expect(
    page.getByRole("link", { name: "Download resume", exact: true }),
  ).toHaveAttribute("download", "");
});

test("publishes the bilingual vehicle training map editor case study", async ({
  page,
}) => {
  await page.goto("/");
  const zhCard = page.getByRole("article").filter({
    has: page.getByRole("heading", { name: "车辆培训场景地图编辑器" }),
  });
  await expect(zhCard).toBeVisible();
  await expect(zhCard.getByRole("link", { name: "查看详情" })).toHaveAttribute(
    "href",
    "/work/vehicle-training-map-editor/",
  );

  await page.goto("/work/");
  const zhListCard = page.getByRole("article").filter({
    has: page.getByRole("heading", { name: "车辆培训场景地图编辑器" }),
  });
  await zhListCard.getByRole("link", { name: "查看详情" }).click();
  await expect(page).toHaveURL(/\/work\/vehicle-training-map-editor\/$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "车辆培训场景地图编辑器" }),
  ).toBeVisible();
  await expect(page.getByText("KeyBridge Technologies")).toBeVisible();
  await expect(page.getByText("独立前端开发")).toBeVisible();
  await expect(page.getByText("部分信息因保密要求已省略")).toBeVisible();
  await expect(page.getByText("1,000 × 1,000")).toBeVisible();
  await expect(page.locator("article img")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "外部链接" })).toHaveCount(0);

  await openNavigationIfCollapsed(page);
  await expect(
    page.getByRole("link", { name: "Switch to English" }).first(),
  ).toHaveAttribute("href", "/en/work/vehicle-training-map-editor/");
  await page.getByRole("link", { name: "Switch to English" }).first().click();
  await expect(page).toHaveURL(/\/en\/work\/vehicle-training-map-editor\/$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Vehicle Training Map Editor",
    }),
  ).toBeVisible();
  await expect(
    page.getByText("Sole Frontend Engineer", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Some details are omitted for confidentiality"),
  ).toBeVisible();
});

test("vehicle training map editor detail page has no mobile overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/work/vehicle-training-map-editor/");

  const hasOverflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
  );
  expect(hasOverflow).toBe(false);
});

test("publishes the bilingual TikTok Shop agency platform case study", async ({
  page,
}) => {
  await page.goto("/");
  const zhCard = page.getByRole("article").filter({
    has: page.getByRole("heading", {
      name: "TikTok Shop 机构业务管理平台",
    }),
  });
  await expect(zhCard).toBeVisible();
  await expect(zhCard.getByRole("link", { name: "查看详情" })).toHaveAttribute(
    "href",
    "/work/tiktok-shop-agency-platform/",
  );

  await page.goto("/work/");
  const zhListCard = page.getByRole("article").filter({
    has: page.getByRole("heading", {
      name: "TikTok Shop 机构业务管理平台",
    }),
  });
  await zhListCard.getByRole("link", { name: "查看详情" }).click();
  await expect(page).toHaveURL(/\/work\/tiktok-shop-agency-platform\/$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "TikTok Shop 机构业务管理平台",
    }),
  ).toBeVisible();
  await expect(page.getByText("TikTok / 字节跳动")).toBeVisible();
  await expect(page.getByText("前端工程师", { exact: true })).toBeVisible();
  await expect(page.getByText("部分信息因保密要求已省略")).toBeVisible();
  await expect(page.getByText("约 *** 家机构")).toBeVisible();
  await expect(page.getByText("约 ***** 条达人线索")).toBeVisible();

  const liveCommissionImage = page.locator(
    'img[src="/assets/work/tiktok/tt-agency-live-commission.webp"]',
  );
  await expect(liveCommissionImage).toBeVisible();
  await expect(liveCommissionImage).toHaveAttribute("loading", "lazy");
  await expect(liveCommissionImage).toHaveAttribute("width", "1280");
  await expect(liveCommissionImage).toHaveAttribute("height", "889");
  await expect(
    page.locator(
      'img[src="/assets/work/tiktok/tt-agency-lead-management.webp"]',
    ),
  ).toBeVisible();
  await expect(page.locator('article img[src$=".png"]')).toHaveCount(0);
  await expect(
    page.getByText("LIVE Commission：按短视频、商品橱窗和直播区分佣金协议。"),
  ).toBeVisible();

  for (const label of [
    "CAP Agency LIVE Commission (US)",
    "Creator Lead Management (US)",
  ]) {
    const link = page.getByRole("link", { name: label });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noreferrer");
  }

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://portfolio.jimmychwang.com/work/tiktok-shop-agency-platform/",
  );

  await openNavigationIfCollapsed(page);
  const languageLink = page
    .getByRole("link", { name: "Switch to English" })
    .first();
  await expect(languageLink).toHaveAttribute(
    "href",
    "/en/work/tiktok-shop-agency-platform/",
  );
  await languageLink.click();
  await expect(page).toHaveURL(/\/en\/work\/tiktok-shop-agency-platform\/$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "TikTok Shop Agency Management Platform",
    }),
  ).toBeVisible();
  await expect(page.getByText("TikTok / ByteDance")).toBeVisible();
  await expect(
    page.getByText("Frontend Engineer", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Some details are omitted for confidentiality"),
  ).toBeVisible();
  await expect(page.getByText("approximately *** agencies")).toBeVisible();
});

test("TikTok Shop agency platform detail page has no mobile overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/work/tiktok-shop-agency-platform/");

  const hasOverflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
  );
  expect(hasOverflow).toBe(false);
});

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
    page.getByRole("heading", {
      level: 1,
      name: "TikTok Shop 直播电商 App",
    }),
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
  await expect(
    gallery.getByText("TikTok App 内的 LIVE Shop 商品管理入口。"),
  ).toBeVisible();
  await expect(
    gallery.getByText("Live Manager Web 端直播控制台。"),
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

  await openNavigationIfCollapsed(page);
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

test("publishes the bilingual ScoreMJ case study", async ({ page }) => {
  await page.goto("/");
  const homeCard = page.getByRole("article").filter({
    has: page.getByRole("heading", { name: "ScoreMJ 麻将社区计分平台" }),
  });
  await expect(homeCard).toBeVisible();
  await expect(
    homeCard.getByRole("link", { name: "查看详情" }),
  ).toHaveAttribute("href", "/interests/scoremj/");

  await page.goto("/interests/scoremj/");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "ScoreMJ 麻将社区计分平台",
    }),
  ).toBeVisible();
  await expect(page.getByText("第三 Contributor")).toBeVisible();
  await expect(page.getByText("3 家美国立直麻将俱乐部")).toBeVisible();
  await expect(page.getByText("至少需要两名直播人员")).toBeVisible();
  await expect(page.getByText("在中国大陆可能无法直接访问")).toBeVisible();

  const gallery = page.locator(".interest-gallery");
  await expect(gallery).toBeVisible();
  await expect(
    gallery.locator('img[src="/assets/interests/scoremj/scoremj-site.webp"]'),
  ).toHaveAttribute("width", "580");
  await expect(
    gallery.locator(
      'img[src="/assets/interests/scoremj/scoremj-pro-ama-finals.webp"]',
    ),
  ).toHaveAttribute("height", "1144");
  await expect(page.locator('article img[src$=".png"]')).toHaveCount(0);
  await expect(page.locator('article img[src$=".jpg"]')).toHaveCount(0);

  const videoLink = page.getByRole("link", {
    name: "Pro Ama Finals 参考视频",
  });
  await expect(videoLink).toHaveAttribute(
    "href",
    "https://youtu.be/LMl0-_ZEqK0?si=eg3sqKzpHqg1Q78J&t=14235",
  );
  await expect(videoLink).toHaveAttribute("target", "_blank");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://portfolio.jimmychwang.com/interests/scoremj/",
  );

  await openNavigationIfCollapsed(page);
  const languageLink = page
    .getByRole("link", { name: "Switch to English" })
    .first();
  await expect(languageLink).toHaveAttribute("href", "/en/interests/scoremj/");
  await languageLink.click();
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "ScoreMJ Community Scoring Platform",
    }),
  ).toBeVisible();
  await expect(page.getByText("third contributor")).toBeVisible();
  await expect(page.getByText("mainland China")).toHaveCount(0);
});

test("publishes the bilingual MCR Helper case study", async ({ page }) => {
  await page.goto("/interests/");
  const listCard = page.getByRole("article").filter({
    has: page.getByRole("heading", { name: "国标小助手 Web 版" }),
  });
  await expect(listCard).toBeVisible();
  await expect(
    listCard.getByRole("link", { name: "查看详情" }),
  ).toHaveAttribute("href", "/interests/mcr-helper/");

  await page.goto("/interests/mcr-helper/");
  await expect(
    page.getByRole("heading", { level: 1, name: "国标小助手 Web 版" }),
  ).toBeVisible();
  await expect(page.getByText("非开源 Alpha 测试")).toBeVisible();
  await expect(page.getByText("约 20 名玩家")).toBeVisible();
  await expect(page.getByText("MIT License")).toBeVisible();

  const gallery = page.locator(".interest-gallery");
  await expect(
    gallery.locator(
      'img[src="/assets/interests/mcr-helper/mcr-game-record.webp"]',
    ),
  ).toHaveAttribute("height", "2219");
  await expect(
    gallery.locator(
      'img[src="/assets/interests/mcr-helper/mcr-calculator.webp"]',
    ),
  ).toHaveAttribute("width", "1884");
  await expect(page.getByText(/Victor|Kai|Xu|Robert/)).toHaveCount(0);

  await expect(
    page.getByRole("link", { name: "国标小助手 Alpha" }),
  ).toHaveAttribute("href", "https://mcr-helper.jimmychwang.com/");
  await expect(
    page.getByRole("link", { name: "Jeff Wang 的原始开源项目" }),
  ).toHaveAttribute(
    "href",
    "https://github.com/summerinsects/ChineseOfficialMahjongHelper",
  );

  await openNavigationIfCollapsed(page);
  const languageLink = page
    .getByRole("link", { name: "Switch to English" })
    .first();
  await expect(languageLink).toHaveAttribute(
    "href",
    "/en/interests/mcr-helper/",
  );
  await languageLink.click();
  await expect(
    page.getByRole("heading", { level: 1, name: "MCR Helper" }),
  ).toBeVisible();
  await expect(page.getByText("closed-source Alpha testing")).toBeVisible();
});

for (const slug of ["scoremj", "mcr-helper"]) {
  test(`${slug} gallery stacks without mobile overflow`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`/interests/${slug}/`);

    const gallery = page.locator(".interest-gallery");
    await expect
      .poll(() =>
        gallery.evaluate(
          (node) =>
            getComputedStyle(node).gridTemplateColumns.split(" ").length,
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
}

test("project sections are distinct and longer case studies expose a contents list", async ({
  page,
}) => {
  await page.goto("/interests/pnku-puzzle-archive/");
  const prose = page.locator(".prose-content");
  await expect(prose.getByRole("heading", { name: "项目背景" })).toHaveCSS(
    "font-weight",
    "650",
  );
  const textSizes = await prose.evaluate((body) => ({
    heading: parseFloat(getComputedStyle(body.querySelector("h2")!).fontSize),
    paragraph: parseFloat(getComputedStyle(body.querySelector("p")!).fontSize),
  }));
  expect(textSizes.heading).toBeGreaterThan(textSizes.paragraph);
  await expect(page.getByRole("navigation", { name: "本页目录" })).toHaveCount(
    0,
  );

  await page.goto("/en/work/tiktok-shop-live-ecommerce-app/");
  const contents = page.getByRole("navigation", { name: "On this page" });
  await expect(contents.getByRole("link")).toHaveCount(5);
  await contents.getByText("More sections").click();
  await expect(contents.getByRole("link")).toHaveCount(6);
  await contents.getByRole("link", { name: "Outcome" }).click();
  await expect(page).toHaveURL(/#outcome$/);
  await expect(page.getByRole("heading", { name: "Outcome" })).toBeInViewport();
});

test("first visit saves the system preference and later changes are explicit", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/en/");
  const root = page.locator("html");
  await expect(root).toHaveAttribute("data-theme", "dark");
  expect(
    await page.evaluate(() => localStorage.getItem("portfolio-theme")),
  ).toBe("dark");
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/en/work/");
  await expect(root).toHaveAttribute("data-theme", "dark");

  await page.getByRole("button", { name: "Change theme" }).click();
  await expect(page.getByRole("menuitemradio")).toHaveCount(2);
  await page.getByRole("menuitemradio", { name: "Light" }).click();
  await page.emulateMedia({ colorScheme: "dark" });
  await page.reload();
  await expect(root).toHaveAttribute("data-theme", "light");
});

test("legacy system mode is initialized as a concrete theme", async ({
  page,
}) => {
  await page.goto("/en/");
  await page.evaluate(() => localStorage.setItem("portfolio-theme", "system"));
  await page.emulateMedia({ colorScheme: "dark" });
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(
    await page.evaluate(() => localStorage.getItem("portfolio-theme")),
  ).toBe("dark");
});

test("both localized resumes are downloadable from either language", async ({
  page,
  request,
}) => {
  for (const [route, primary, alternate, label, otherLabel] of [
    ["/", "zh", "en", "中文简历", "English resume"],
    ["/en/", "en", "zh", "English resume", "中文简历"],
  ]) {
    await page.goto(route);
    const drawer = page.getByRole("button", {
      name: /打开导航|Open navigation/,
    });
    if (await drawer.isVisible()) await drawer.click();
    await expect(
      page.getByRole("link", { name: label, exact: true }),
    ).toHaveAttribute("href", `/assets/resume/resume-${primary}.pdf`);
    const trigger = page.getByRole("button", {
      name: /其他语言的简历|Other resume languages/,
    });
    await trigger.click();
    await expect(page.getByRole("menuitem")).toHaveCount(1);
    await expect(
      page.getByRole("menuitem", { name: otherLabel }),
    ).toHaveAttribute("href", `/assets/resume/resume-${alternate}.pdf`);
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
  }

  for (const filename of ["resume-zh.pdf", "resume-en.pdf"]) {
    const response = await request.get(`/assets/resume/${filename}`);
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toContain("application/pdf");
  }
});

test("SEO metadata consistently uses the production domain", async ({
  page,
  request,
}) => {
  await page.goto("/en/work/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://portfolio.jimmychwang.com/en/work/",
  );
  await expect(
    page.locator('link[rel="alternate"][hreflang="zh-CN"]'),
  ).toHaveAttribute("href", "https://portfolio.jimmychwang.com/work/");

  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  expect(sitemap).toContain("https://portfolio.jimmychwang.com/en/work/");
  expect(sitemap).not.toContain("portfolio-jcarlson-2026.pages.dev");

  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain(
    "https://portfolio.jimmychwang.com/sitemap-index.xml",
  );
});

for (const route of ["/", "/en/"]) {
  test(`${route} keeps the header on one line and moves trailing links into a menu`, async ({
    page,
  }) => {
    await page.goto(route);
    const header = page.getByRole("banner");
    const nav = header.getByRole("navigation");
    for (const [width, count] of [
      [1440, 10],
      [1240, 10],
      [1024, 10],
      [900, 7],
      [768, 7],
    ]) {
      await page.setViewportSize({ width, height: 800 });
      await expect(nav).toBeVisible();
      const links = header.getByRole("link");
      await expect(links).toHaveCount(count);
      const aligned = await links.evaluateAll((items) =>
        items.every((item) => {
          const range = document.createRange();
          range.selectNodeContents(item);
          const rect = range.getBoundingClientRect();
          const brand = items[0].getBoundingClientRect();
          return (
            rect.top >= brand.top &&
            rect.bottom <= brand.bottom &&
            rect.left >= 0 &&
            rect.right <= document.documentElement.clientWidth
          );
        }),
      );
      expect(aligned).toBe(true);
      const more = header.getByRole("button", { name: /更多链接|More links/ });
      if (width >= 1024) {
        await expect(more).toBeHidden();
        continue;
      }
      await more.click();
      const dropdown = page.getByRole("menu");
      await expect(dropdown.getByRole("menuitem")).toHaveCount(3);
      await expect(
        dropdown.getByRole("menuitem", { name: /学校教育|Education/ }),
      ).toHaveAttribute("href", `${route}#education`);
      await page.keyboard.press("Escape");
      await expect(more).toBeFocused();
    }
    await page.setViewportSize({ width: 390, height: 600 });
    await expect(nav).toBeHidden();
    await header
      .getByRole("button", { name: /打开导航|Open navigation/ })
      .click();
    const menu = page.getByRole("dialog");
    await expect(menu.getByRole("navigation")).toBeVisible();
    await expect(
      menu.getByRole("link", {
        name: route === "/" ? "中文简历" : "English resume",
      }),
    ).toBeVisible();
    await menu.getByRole("link", { name: /职业经历|Experience/ }).click();
    await expect(menu).toBeHidden();
    await expect(page.locator("#experience-title")).toBeInViewport();
  });
}

test("mobile navigation is keyboard accessible", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile");
  await page.goto("/en/");
  const trigger = page.getByRole("button", { name: "Open navigation" });

  await trigger.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(trigger).toBeFocused();
});

for (const viewport of [
  { width: 375, height: 812 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
]) {
  test(`home has no horizontal overflow at ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const hasOverflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth,
    );
    expect(hasOverflow).toBe(false);
  });
}

test("unknown routes render the localized 404 shell", async ({ page }) => {
  const response = await page.goto("/missing-page/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "页面未找到" })).toBeVisible();
});
