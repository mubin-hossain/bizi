import type { Roadmap } from "../roadmap-types";
import { socialMediaManagement } from "./social-media-management";

// To add a new roadmap: create its file, import it above, add it to this list.
const roadmaps: Roadmap[] = [socialMediaManagement];

export function getRoadmap(slug: string): Roadmap | undefined {
  return roadmaps.find((roadmap) => roadmap.businessSlug === slug);
}

export function getAllRoadmaps(): Roadmap[] {
  return roadmaps;
}