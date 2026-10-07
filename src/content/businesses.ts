import type { Business } from "./types";

// NOTE: money and time numbers below are PLACEHOLDERS for testing.
// We will research real numbers for Bangladesh before showing them to users.

export const businesses: Business[] = [
  {
    slug: "social-media-management",
    name: "Social Media Management",
    category: "digital",
    description:
      "Run Facebook and Instagram pages for local businesses: plan posts, design content and grow their audience.",
    startingCapital: 0,
    recommendedCapital: 5000,
    difficulty: "beginner",
    timeToStart: "1–2 weeks",
    timeToFirstCustomer: "3–6 weeks",
    homeBased: true,
    online: true,
    physicalLocationRequired: false,
    studentFriendly: true,
    fullTimePossible: true,
    scalability: "high",
    riskLevel: "low",
    requiredSkills: ["Design", "Marketing", "Writing", "Communication"],
    recommendedResources: ["Smartphone", "Laptop", "Internet"],
    revenueModel: "Monthly fee from each client whose pages you manage",
  },
  {
    slug: "home-bakery",
    name: "Home Bakery",
    category: "food",
    description:
      "Bake cakes, cupcakes and snacks at home and sell them to people nearby through Facebook and word of mouth.",
    startingCapital: 15000,
    recommendedCapital: 40000,
    difficulty: "intermediate",
    timeToStart: "2–4 weeks",
    timeToFirstCustomer: "3–5 weeks",
    homeBased: true,
    online: true,
    physicalLocationRequired: false,
    studentFriendly: true,
    fullTimePossible: true,
    scalability: "medium",
    riskLevel: "medium",
    requiredSkills: ["Baking", "Cooking", "Sales", "Communication"],
    recommendedResources: [
      "Kitchen",
      "Tools/equipment",
      "Smartphone",
      "Internet",
    ],
    revenueModel: "Selling baked goods per order",
  },
];