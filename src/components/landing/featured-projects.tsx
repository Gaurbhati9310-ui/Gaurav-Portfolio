import { ProjectsGrid } from "@/components/projects-grid";
import { projects } from "@/config/projects";

export function FeaturedProjects() {
  const featured = projects.filter(
    (p) => p.slug === "vitalsense" || p.slug === "entreskill-hub",
  );

  return <ProjectsGrid items={featured} showViewAll />;
}
