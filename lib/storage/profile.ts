import { defaultProfile, type LearnerProfile } from "@/types/profile";

const profileKey = "re-profile";

export function getProfile(): LearnerProfile | null {
  if (typeof window === "undefined") return null;
  const saved = window.localStorage.getItem(profileKey);
  if (!saved) return null;

  try {
    return { ...defaultProfile, ...JSON.parse(saved) } as LearnerProfile;
  } catch {
    return null;
  }
}

export function saveProfile(profile: LearnerProfile) {
  window.localStorage.setItem(profileKey, JSON.stringify(profile));
}

