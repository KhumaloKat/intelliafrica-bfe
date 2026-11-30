export const courseSlugAliases: Record<string, string> = {};

export function resolveCourseSlug(slug: string) {
  return courseSlugAliases[slug] ?? slug;
}
