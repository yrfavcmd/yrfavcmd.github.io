import { LuBot, LuBrain, LuFlaskConical, LuGamepad2, LuSparkles } from "react-icons/lu";
import { asset, type Project } from "../lib/content";

// The icon shown when a project has no cover image yet.
const ART_ICON = { nano: LuBot, bloom: LuSparkles, ome: LuBrain, cyborg: LuGamepad2, next: LuFlaskConical };

/** Project cover: the uploaded image if there is one, otherwise the orbit art. */
export default function ProjectArt({ project, large = false }: { project: Project; large?: boolean }) {
  const className = `project_art art_${project.art} ${large ? "project_art_large" : ""}`;
  if (project.cover) {
    return (
      <div className={className}>
        <img className="project_cover" src={asset(project.cover)} alt={`${project.title} cover`} loading="lazy" />
      </div>
    );
  }
  const Icon = ART_ICON[project.art] ?? LuFlaskConical;
  return (
    <div className={className} aria-hidden>
      <span className="art_orbit" />
      <span className="art_orbit o2" />
      <Icon className="art_icon" />
      {project.art === "ome" && <span className="art_pattern" />}
    </div>
  );
}
