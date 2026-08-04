import type { LocalizedProfile } from "@/data/profile/selectors";

export function getHomeDescription(
  profile: LocalizedProfile,
  fallback: string,
): string {
  return profile.identity?.summary ?? fallback;
}
