import { describe, expect, it } from "vitest";

import { normalizeTheme, resolveTheme } from "./theme";

describe("normalizeTheme", () => {
  it("accepts supported values and rejects stale storage values", () => {
    expect(normalizeTheme("dark")).toBe("dark");
    expect(normalizeTheme("sepia")).toBe("system");
    expect(normalizeTheme(null)).toBe("system");
  });
});

describe("resolveTheme", () => {
  it("resolves system preference without changing explicit themes", () => {
    expect(resolveTheme("system", true)).toBe("dark");
    expect(resolveTheme("system", false)).toBe("light");
    expect(resolveTheme("light", true)).toBe("light");
  });
});
