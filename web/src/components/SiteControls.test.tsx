// @vitest-environment jsdom

import "@testing-library/jest-dom/vitest";

import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { SiteControls } from "./SiteControls";

describe("SiteControls", () => {
  afterEach(cleanup);

  beforeEach(() => {
    const values = new Map<string, string>();
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      value: {
        clear: () => values.clear(),
        getItem: (key: string) => values.get(key) ?? null,
        removeItem: (key: string) => values.delete(key),
        setItem: (key: string, value: string) => values.set(key, value),
      },
    });
    document.documentElement.removeAttribute("data-theme");
    window.matchMedia = () =>
      ({
        matches: false,
        addEventListener() {},
        removeEventListener() {},
      }) as unknown as MediaQueryList;
  });

  it("links to the alternate locale", () => {
    render(
      <SiteControls
        locale="zh"
        alternateLocalePath="/en/work/"
        currentPath="/work/"
      />,
    );

    expect(
      screen.getByRole("link", { name: "Switch to English" }),
    ).toHaveAttribute("href", "/en/work/");
  });

  it.each([
    ["zh", "中文简历", "其他语言的简历", "en", "English resume"],
    ["en", "English resume", "Other resume languages", "zh", "中文简历"],
  ] as const)(
    "links directly to the %s resume and lists only the other language",
    async (locale, primary, triggerName, alternate, secondary) => {
      const user = userEvent.setup();
      render(
        <SiteControls
          locale={locale}
          alternateLocalePath={locale === "zh" ? "/en/" : "/"}
          currentPath={locale === "zh" ? "/" : "/en/"}
        />,
      );

      expect(screen.getByRole("link", { name: primary })).toHaveAttribute(
        "href",
        `/assets/resume/resume-${locale}.pdf`,
      );
      expect(screen.queryByText(secondary)).not.toBeInTheDocument();
      const trigger = screen.getByRole("button", { name: triggerName });
      await user.click(trigger);
      expect(screen.getAllByRole("menuitem")).toHaveLength(1);
      expect(screen.getByRole("menuitem", { name: secondary })).toHaveAttribute(
        "href",
        `/assets/resume/resume-${alternate}.pdf`,
      );
      await user.keyboard("{Escape}");
      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
      expect(trigger).toHaveFocus();
    },
  );

  it("links to the localized professional experience section", () => {
    const { rerender } = render(
      <SiteControls locale="zh" alternateLocalePath="/en/" currentPath="/" />,
    );

    expect(
      screen.getAllByRole("link", { name: "职业经历" })[0],
    ).toHaveAttribute("href", "/#experience");

    rerender(
      <SiteControls locale="en" alternateLocalePath="/" currentPath="/en/" />,
    );
    expect(
      screen.getAllByRole("link", { name: "Experience" })[0],
    ).toHaveAttribute("href", "/en/#experience");
  });

  it("stores an explicit theme choice", async () => {
    const user = userEvent.setup();
    render(
      <SiteControls locale="en" alternateLocalePath="/" currentPath="/en/" />,
    );

    await user.click(
      screen.getAllByRole("button", { name: "Change theme" })[0],
    );
    expect(screen.getAllByRole("menuitemradio")).toHaveLength(2);
    expect(screen.getByRole("menuitemradio", { name: "Light" })).toBeChecked();
    await user.click(screen.getByRole("menuitemradio", { name: "Dark" }));

    expect(window.localStorage.getItem("portfolio-theme")).toBe("dark");
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
  });

  it("closes the mobile menu with Escape and restores focus", async () => {
    const user = userEvent.setup();
    render(
      <SiteControls locale="en" alternateLocalePath="/" currentPath="/en/" />,
    );
    const trigger = screen.getByRole("button", { name: "Open navigation" });

    await user.click(trigger);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await user.keyboard("{Escape}");

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
});
