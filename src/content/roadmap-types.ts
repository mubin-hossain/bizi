import type { Difficulty } from "./types";

export type Resource = {
  label: string;
  url?: string;
};

export type Task = {
  id: string;
  title: string;
  objective: string;
  description: string;
  estimatedTime: string;
  difficulty: Difficulty;
  instructions: string[];
  prerequisites?: string[]; // ids of tasks that should be done first
  resources?: Resource[];
  tools?: string[];
  expectedOutput: string;
  commonMistakes: string[];
  tips?: string[];
};

export type Stage = {
  id: string;
  title: string;
  summary: string;
  tasks: Task[];
};

export type Roadmap = {
  businessSlug: string; // matches the slug in businesses.ts
  stages: Stage[];
};