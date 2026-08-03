import { describe, expect, it } from "vitest";

import { interestSchema, workSchema } from "./schema";

const baseEntry = {
  locale: "zh",
  translationKey: "sample",
  slug: "sample",
  title: "Sample",
  summary: "Summary",
  startedAt: new Date("2026-01-01"),
};

describe("project schemas", () => {
  it("defaults new entries to draft and non-featured", () => {
    const entry = interestSchema.parse(baseEntry);

    expect(entry.draft).toBe(true);
    expect(entry.featured).toBe(false);
    expect(entry.tags).toEqual([]);
  });

  it("allows confidential work without organization metadata", () => {
    expect(
      workSchema.parse({
        ...baseEntry,
        confidential: true,
      }),
    ).toMatchObject({ confidential: true });
  });

  it("rejects unsupported locales", () => {
    expect(() =>
      interestSchema.parse({ ...baseEntry, locale: "fr" }),
    ).toThrow();
  });
});
