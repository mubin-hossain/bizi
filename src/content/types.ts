export type Category =
  | "digital"
  | "clothing"
  | "food"
  | "education"
  | "agriculture"
  | "bangladesh";

export type Difficulty = "beginner" | "intermediate" | "advanced";

export type Level = "low" | "medium" | "high";

export type Business = {
  slug: string;
  name: string;
  category: Category;
  description: string;

  // Money, in Bangladeshi taka (৳)
  startingCapital: number;
  recommendedCapital: number;

  difficulty: Difficulty;
  timeToStart: string;
  timeToFirstCustomer: string;

  homeBased: boolean;
  online: boolean;
  physicalLocationRequired: boolean;
  studentFriendly: boolean;
  fullTimePossible: boolean;

  scalability: Level;
  riskLevel: Level;

  requiredSkills: string[];
  recommendedResources: string[];
  revenueModel: string;
};