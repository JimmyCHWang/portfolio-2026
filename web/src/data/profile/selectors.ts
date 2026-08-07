import type { Locale } from "@/lib/i18n";

import { profileSource } from "./profile";
import {
  profileSchema,
  type ProfileSource,
  type ValidatedProfile,
} from "./schema";

type Identity = NonNullable<ValidatedProfile["identity"]>[Locale];
type ExperienceSource = ValidatedProfile["experience"][number];
type EducationSource = ValidatedProfile["education"][number];
type SkillGroupSource = ValidatedProfile["skillGroups"][number];
type AchievementSource = ValidatedProfile["achievements"][number];

export type LocalizedExperience = Omit<ExperienceSource, "zh" | "en"> &
  ExperienceSource[Locale];
export type LocalizedEducation = Omit<EducationSource, "zh" | "en"> &
  EducationSource[Locale];
export type LocalizedSkillGroup = Omit<SkillGroupSource, "zh" | "en"> &
  SkillGroupSource[Locale];
export type LocalizedAchievement = Omit<AchievementSource, "zh" | "en"> &
  AchievementSource[Locale];

export interface LocalizedProfile {
  identity: Identity | undefined;
  experience: LocalizedExperience[];
  education: LocalizedEducation[];
  skillGroups: LocalizedSkillGroup[];
  achievements: LocalizedAchievement[];
  links: ValidatedProfile["links"];
}

function localizedEntry<T extends { zh: object; en: object }>(
  entry: T,
  locale: Locale,
) {
  const { zh, en, ...shared } = entry;
  return { ...shared, ...(locale === "zh" ? zh : en) };
}

export function localizeProfile(
  source: ProfileSource,
  locale: Locale,
): LocalizedProfile {
  const profile = profileSchema.parse(source);
  const experience = profile.experience
    .map((entry) => localizedEntry(entry, locale) as LocalizedExperience)
    .toSorted((left, right) => {
      const leftEnd = left.endedAt ?? "9999-12";
      const rightEnd = right.endedAt ?? "9999-12";
      return (
        rightEnd.localeCompare(leftEnd) ||
        right.startedAt.localeCompare(left.startedAt)
      );
    });
  const education = profile.education
    .map((entry) => localizedEntry(entry, locale) as LocalizedEducation)
    .toSorted((left, right) => {
      const leftEnd = left.endedAt ?? "9999-12";
      const rightEnd = right.endedAt ?? "9999-12";
      return (
        rightEnd.localeCompare(leftEnd) ||
        right.startedAt.localeCompare(left.startedAt)
      );
    });
  const achievements = profile.achievements
    .map((entry, index) => ({
      entry: localizedEntry(entry, locale) as LocalizedAchievement,
      index,
    }))
    .toSorted((left, right) => {
      if (left.entry.date && right.entry.date) {
        return right.entry.date.localeCompare(left.entry.date);
      }
      if (left.entry.date) return -1;
      if (right.entry.date) return 1;
      return left.index - right.index;
    })
    .map(({ entry }) => entry);

  return {
    identity: profile.identity?.[locale],
    experience,
    education,
    skillGroups: profile.skillGroups.map(
      (entry) => localizedEntry(entry, locale) as LocalizedSkillGroup,
    ),
    achievements,
    links: [...profile.links],
  };
}

export function getProfile(locale: Locale): LocalizedProfile {
  return localizeProfile(profileSource, locale);
}
