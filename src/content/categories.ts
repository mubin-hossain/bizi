import type { Category } from "./types";

export const categoryLabels: Record<Category, string> = {
  digital: "Digital",
  clothing: "Clothing",
  food: "Food",
  education: "Education",
  agriculture: "Agriculture",
  bangladesh: "Bangladesh-specific",
};

// The order the category tabs appear in
export const categoryOrder: Category[] = [
  "digital",
  "clothing",
  "food",
  "education",
  "agriculture",
  "bangladesh",
];