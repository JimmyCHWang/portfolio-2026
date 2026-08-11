import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const publicRoutes = [
  "/",
  "/en/",
  "/work/",
  "/en/work/",
  "/work/vehicle-training-map-editor/",
  "/en/work/vehicle-training-map-editor/",
  "/work/tiktok-shop-agency-platform/",
  "/en/work/tiktok-shop-agency-platform/",
  "/interests/",
  "/en/interests/",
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
  await expect(page.getByRole("heading", { name: "技能与成就" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "联系与外部链接" }),
  ).toBeVisible();

  if ((page.viewportSize()?.width ?? 1024) < 1024) {
    await page.getByRole("button", { name: "打开导航" }).click();
  }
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
  expect(sectionOrder).toEqual([null, "experience", "work-title"]);

  const isMobile = (page.viewportSize()?.width ?? 1024) < 1024;
  if (isMobile) {
    await page.getByRole("button", { name: "打开导航" }).click();
  }
  await page.getByRole("link", { name: "职业经历" }).first().click();
  await expect(page).toHaveURL(/\/#experience$/);
  await expect(page.locator("#experience")).toBeInViewport();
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

  if ((page.viewportSize()?.width ?? 1024) < 1024) {
    await page.getByRole("button", { name: "打开导航" }).click();
  }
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

  if ((page.viewportSize()?.width ?? 1024) < 1024) {
    await page.getByRole("button", { name: "打开导航" }).click();
  }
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

test("theme choice persists across navigation", async ({ page }) => {
  await page.goto("/en/");
  await page.getByRole("button", { name: "Change theme" }).click();
  await page.getByRole("menuitemradio", { name: "Dark" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.goto("/en/work/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("both localized resumes are downloadable from either language", async ({
  page,
  request,
}) => {
  for (const route of ["/", "/en/"]) {
    await page.goto(route);
    const resumeLinks = page.locator('a[href^="/assets/resume/"]');
    await expect(
      resumeLinks.filter({ hasText: "中文简历" }).first(),
    ).toHaveAttribute("href", "/assets/resume/resume-zh.pdf");
    await expect(
      resumeLinks.filter({ hasText: "English resume" }).first(),
    ).toHaveAttribute("href", "/assets/resume/resume-en.pdf");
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
  expect(sitemap).not.toContain("portfolio-2026.pages.dev");

  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain(
    "https://portfolio.jimmychwang.com/sitemap-index.xml",
  );
});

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
