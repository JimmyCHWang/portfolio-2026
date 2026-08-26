import { describe, expect, it } from "vitest";

import {
  getAlternateLocalePath,
  getLocaleFromUrl,
  getLocalizedPath,
  getMessages,
} from "./i18n";

describe("getLocaleFromUrl", () => {
  it("recognizes only the complete English path segment", () => {
    expect(getLocaleFromUrl(new URL("https://example.test/en/work/"))).toBe(
      "en",
    );
    expect(getLocaleFromUrl(new URL("https://example.test/english/"))).toBe(
      "zh",
    );
  });
});

describe("getLocalizedPath", () => {
  it("adds or removes the English prefix and normalizes trailing slashes", () => {
    expect(getLocalizedPath("en", "/work")).toBe("/en/work/");
    expect(getLocalizedPath("zh", "/en/work/")).toBe("/work/");
    expect(getLocalizedPath("zh", "/")).toBe("/");
  });
});

describe("getAlternateLocalePath", () => {
  const entries = [
    { collection: "work", locale: "zh", translationKey: "case", slug: "anli" },
    {
      collection: "work",
      locale: "en",
      translationKey: "case",
      slug: "case-study",
    },
  ] as const;

  it("uses the translated project slug when it exists", () => {
    expect(getAlternateLocalePath("/work/anli/", "en", entries)).toBe(
      "/en/work/case-study/",
    );
  });

  it("falls back to the target locale listing when the translation is missing", () => {
    expect(
      getAlternateLocalePath("/work/anli/", "en", entries.slice(0, 1)),
    ).toBe("/en/work/");
  });
});

describe("getMessages", () => {
  it("returns locale-specific navigation copy", () => {
    expect(getMessages("zh").navigation.work).toBe("职业项目");
    expect(getMessages("en").navigation.work).toBe("Work");
    expect(getMessages("zh").navigation.experience).toBe("职业经历");
    expect(getMessages("en").navigation.experience).toBe(
      "Professional experience",
    );
    expect(getMessages("zh").empty.experience).toBe("职业经历将在后续补充。");
    expect(getMessages("en").empty.experience).toBe(
      "Professional experience will be added later.",
    );
    expect(getMessages("zh").navigation.skills).toBe("技能");
    expect(getMessages("en").navigation.skills).toBe("Skills");
    expect(getMessages("zh").home.skills).toBe("技能");
    expect(getMessages("en").home.skills).toBe("Skills");
    expect(getMessages("zh").empty.skills).toBe("技能将在后续补充。");
    expect(getMessages("en").empty.skills).toBe("Skills will be added later.");
    expect(getMessages("zh").actions.viewFeaturedWork).toBe("查看精选项目");
    expect(getMessages("en").actions.viewFeaturedWork).toBe(
      "View selected work",
    );
    expect(getMessages("zh").actions.downloadResume).toBe("下载简历");
    expect(getMessages("en").actions.downloadResume).toBe("Download resume");
    expect(getMessages("zh").siteName).toBe("Jimmy Wang");
    expect(getMessages("en").siteName).toBe("Jimmy Wang");
    expect(getMessages("zh").footer).toBe("前端产品工程师");
    expect(getMessages("en").footer).toBe("Frontend Product Engineer");
    expect(getMessages("zh").pages.interestCategories).toEqual({
      mahjong: "麻将",
      "puzzle-hunt": "Puzzle Hunt",
    });
    expect(getMessages("en").pages.interestCategories).toEqual({
      mahjong: "Mahjong",
      "puzzle-hunt": "Puzzle Hunt",
    });
  });
});
