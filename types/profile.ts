export type Region = "south" | "north" | "central";
export type RelationshipStage = "girlfriend" | "fiancee" | "wife";
export type ExperienceLevel = "beginner" | "some_words";

export type LearnerProfile = {
  relationshipStage: RelationshipStage;
  region: Region;
  motherName: string;
  fatherName: string;
  learnerName: string;
  experienceLevel: ExperienceLevel;
  deadline: string;
  selectedScenarioId?: string;
  completedMission?: boolean;
  lastActiveDate?: string;
  streakCount?: number;
};

export const defaultProfile: LearnerProfile = {
  relationshipStage: "girlfriend",
  region: "south",
  motherName: "Má",
  fatherName: "Ba",
  learnerName: "",
  experienceLevel: "beginner",
  deadline: "Tết",
  selectedScenarioId: "tet-dinner-01",
};
