export type LearningPathDefinition = {
  slug: string;
  title: string;
  summary: string;
  skills: string[];
  progression: string[];
  courseSlugs: string[];
};

export const learningPaths: LearningPathDefinition[] = [];
