import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";

import ContactSection from "./ContactSection.astro";
import EducationSection from "./EducationSection.astro";
import ExperienceSection from "./ExperienceSection.astro";
import ProfileHero from "./ProfileHero.astro";
import SkillsSection from "./SkillsSection.astro";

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

  it("renders localized work and resume calls to action", async () => {
    const html = await container.renderToString(ProfileHero, {
      props: {
        eyebrow: "Portfolio",
        fallbackTitle: "Fallback title",
        fallbackSummary: "Fallback summary",
        workAction: {
          href: "/#work",
          label: "View selected work",
        },
        resumeAction: {
          href: "/assets/resume/resume-en.pdf",
          label: "Download resume",
        },
      },
    });

    expect(html).toMatch(/<a[^>]*href="\/#work"[^>]*>/);
    expect(html).toContain("View selected work");
    expect(html).toMatch(
      /<a[^>]*href="\/assets\/resume\/resume-en\.pdf"[^>]*download(?:="")?[^>]*>/,
    );
    expect(html).toContain("Download resume");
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

  it("renders professional experience or its empty state", async () => {
    const populated = await container.renderToString(ExperienceSection, {
      props: {
        title: "Professional experience",
        emptyMessage: "No experience",
        presentLabel: "Present",
        entries: [
          {
            id: "example-company",
            startedAt: "2024-08",
            organization: "Example Company",
            role: "Example Role",
            summary: "Example responsibilities",
          },
        ],
      },
    });
    const empty = await container.renderToString(ExperienceSection, {
      props: {
        title: "Professional experience",
        emptyMessage: "No experience",
        presentLabel: "Present",
        entries: [],
      },
    });

    expect(populated).toContain("Example Company");
    expect(populated).toContain("Example Role");
    expect(populated).toContain("Example responsibilities");
    expect(populated).toMatch(/2024-08<\/time>\s*–\s*Present/);
    expect(empty).toContain("No experience");
  });

  it("links only an experience organization with safe target behavior", async () => {
    const html = await container.renderToString(ExperienceSection, {
      props: {
        title: "Professional experience",
        emptyMessage: "No experience",
        presentLabel: "Present",
        entries: [
          {
            id: "example-company",
            startedAt: "2022-06",
            endedAt: "2024-05",
            url: "https://example.com",
            organization: "Example Company",
            role: "Example Role",
            summary: "Example responsibilities",
          },
        ],
      },
    });

    expect(html).toMatch(
      /<a[^>]*href="https:\/\/example\.com"[^>]*target="_blank"[^>]*rel="noreferrer"[^>]*>\s*Example Company\s*<\/a>/,
    );
    expect(html).not.toMatch(/<a[^>]*>[^<]*Example Role[^<]*<\/a>/);
    expect(html).not.toMatch(/<a[^>]*>[^<]*Example responsibilities[^<]*<\/a>/);
  });

  it("renders skill groups without an achievement subregion", async () => {
    const html = await container.renderToString(SkillsSection, {
      props: {
        title: "Skills",
        emptyMessage: "No skills",
        skillGroups: [
          { id: "frontend", title: "Frontend", items: ["React", "TypeScript"] },
        ],
      },
    });

    expect(html).toContain("Frontend");
    expect(html).toContain("TypeScript");
    expect(html).not.toContain(">Achievements<");
    expect(html).not.toContain("No skills");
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
