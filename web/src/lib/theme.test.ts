import { describe, expect, it } from "vitest";

import { parseTheme } from "./theme";

describe("parseTheme", () => {
  it("accepts only light and dark, treating the old system option as unset", () => {
    expect(parseTheme("light")).toBe("light");
    expect(parseTheme("dark")).toBe("dark");
    expect(parseTheme("system")).toBeUndefined();
    expect(parseTheme("sepia")).toBeUndefined();
    expect(parseTheme(null)).toBeUndefined();
  });
});
