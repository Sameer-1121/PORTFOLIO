export function projectImage(project) {
  if (project.image) return project.image;
  const slug = project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return `/projects/${slug}.svg`;
}