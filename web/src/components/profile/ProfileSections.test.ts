import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";

import ContactSection from "./ContactSection.astro";
import EducationSection from "./EducationSection.astro";
import ProfileHero from "./ProfileHero.astro";
import SkillsAchievementsSection from "./SkillsAchievementsSection.astro";

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

describe("profile presentation", () => {
  it("renders confirmed identity and the fallback when identity is absent", async () => {
    const populated = await container.renderToString(ProfileHero, {
      props: {
        eyebrow: "Portfolio",
        fallbackTitle: "Fallback title",
        fallbackSummary: "Fallback summary",
        identity: {
          displayName: "Example Name",
          headline: "Example Headline",
          summary: "Example Summary",
        },
      },
    });
    const empty = await container.renderToString(ProfileHero, {
      props: {
        eyebrow: "Portfolio",
        fallbackTitle: "Fallback title",
        fallbackSummary: "Fallback summary",
      },
    });

    expect(populated).toContain("Example Name");
    expect(populated).toContain("Example Headline");
    expect(populated).toContain("Example Summary");
    expect(empty).toContain("Fallback title");
    expect(empty).toContain("Fallback summary");
  });

  it("renders education or its empty state", async () => {
    const populated = await container.renderToString(EducationSection, {
      props: {
        title: "Education",
        emptyMessage: "No education",
        presentLabel: "Present",
        entries: [
          {
            id: "example-school",
            startedAt: "2024-08",
            school: "Example School",
            degree: "Example Degree",
            field: "Example Field",
          },
        ],
      },
    });
    const empty = await container.renderToString(EducationSection, {
      props: {
        title: "Education",
        emptyMessage: "No education",
        presentLabel: "Present",
        entries: [],
      },
    });

    expect(populated).toContain("Example School");
    expect(populated).toMatch(/2024-08<\/time>\s*–\s*Present/);
    expect(empty).toContain("No education");
  });

  it("omits empty skill or achievement subregions independently", async () => {
    const html = await container.renderToString(SkillsAchievementsSection, {
      props: {
        title: "Skills & achievements",
        skillGroupsTitle: "Skills",
        achievementsTitle: "Achievements",
        emptyMessage: "No skills or achievements",
        skillGroups: [
          { id: "frontend", title: "Frontend", items: ["React", "TypeScript"] },
        ],
        achievements: [],
      },
    });

    expect(html).toContain("Frontend");
    expect(html).toContain("TypeScript");
    expect(html).not.toContain(">Achievements<");
    expect(html).not.toContain("No skills or achievements");
  });

  it("uses safe target behavior for HTTPS and mailto links", async () => {
    const html = await container.renderToString(ContactSection, {
      props: {
        title: "Contact",
        emptyMessage: "No links",
        links: [
          {
            id: "website",
            kind: "website",
            label: "Website",
            url: "https://example.com",
          },
          {
            id: "email",
            kind: "email",
            label: "Email",
            url: "mailto:public@example.com",
          },
        ],
      },
    });

    expect(html).toMatch(/href="https:\/\/example\.com"[^>]*target="_blank"/);
    expect(html).toMatch(/href="https:\/\/example\.com"[^>]*rel="noreferrer"/);
    expect(html).toMatch(/href="mailto:public@example\.com"/);
    expect(html).not.toMatch(
      /href="mailto:public@example\.com"[^>]*target="_blank"/,
    );
  });
});
