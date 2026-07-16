import type { Region } from "@/types/profile";

export const dialects: Record<Region, { label: string; parentNames: string; toneCount: number }> = {
  south: { label: "Southern", parentNames: "Má & Ba", toneCount: 5 },
  north: { label: "Northern", parentNames: "Mẹ & Bố", toneCount: 6 },
  central: { label: "Central", parentNames: "Mạ & Ba", toneCount: 6 },
};

