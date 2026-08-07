import { describe, expect, it } from "vitest";

import type { LocalizedProfile } from "@/data/profile/selectors";
import { getHomeDescription } from "./home";

const emptyProfile: LocalizedProfile = {
  identity: undefined,
  experience: [],
  education: [],
  skillGroups: [],
  achievements: [],
  links: [],
};

describe("getHomeDescription", () => {
  it("uses the localized identity summary when present", () => {
    expect(
      getHomeDescription(
        {
          ...emptyProfile,
          identity: {
            displayName: "Example Name",
            headline: "Example Headline",
            summary: "Confirmed public summary",
          },
        },
        "Fallback summary",
      ),
    ).toBe("Confirmed public summary");
  });

  it("uses the existing localized fallback for an empty profile", () => {
    expect(getHomeDescription(emptyProfile, "Fallback summary")).toBe(
      "Fallback summary",
    );
  });
});
