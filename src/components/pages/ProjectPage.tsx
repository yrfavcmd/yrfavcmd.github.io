import { useEffect, useMemo, useRef } from "react";
import { LuArrowLeft, LuArrowRight, LuArrowUpRight, LuCheck, LuCircle, LuLoader } from "react-icons/lu";
import { asset, findProject, posts, projects } from "../../lib/content";
import { Link } from "../../hooks";
import ProjectArt from "../ProjectArt";
import { Markdown, parseMarkdown } from "../Markdown";
import { PostCard } from "../Writing";

/* Spinnable 3D model (a .glb file from Fusion 360, SolidWorks or Blender), loaded only when a project has one. */
const MODEL_VIEWER = "https://cdn.jsdelivr.net/npm/@google/model-viewer@4.0.0/dist/model-viewer.min.js";

function ModelViewer({ src, title }: { src: string; title: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!document.querySelector(`script[src="${MODEL_VIEWER}"]`)) {
      const script = document.createElement("script");
      script.type = "module";
      script.src = MODEL_VIEWER;
      document.head.appendChild(script);
    }
    const viewer = document.createElement("model-viewer");
    viewer.setAttribute("src", asset(src));
    viewer.setAttribute("alt", `3D model of ${title}`);
    viewer.setAttribute("camera-controls", "");
    viewer.setAttribute("auto-rotate", "");
    viewer.setAttribute("shadow-intensity", "1");
    box.current?.replaceChildren(viewer);
  }, [src, title]);
  return (
    <section className="case_block">
      <h2>3D model</h2>
      <p className="mono case_hint">Drag to spin, scroll or pinch to zoom.</p>
      <div className="model_box glass" ref={box} />
    </section>
  );
}

const STATUS_ICON: Record<string, typeof LuCheck> = { Done: LuCheck, "In progress": LuLoader, Planned: LuCircle };

/* A project's case study at /work/:id */
export default function ProjectPage({ id }: { id: string }) {
  const project = findProject(id);
  const blocks = useMemo(() => (project ? parseMarkdown(project.content) : []), [project]);

  if (!project) {
    return (
      <section className="section page_top center">
        <h2>That project drifted out of orbit.</h2>
        <Link className="btn btn_ghost" to="/projects">
          Back to my work
        </Link>
      </section>
    );
  }

  const related = posts.filter((p) => p.project === project.id);
  const listed = projects.filter((p) => p.status !== "Coming soon");
  const next = listed[(listed.findIndex((p) => p.id === project.id) + 1) % listed.length];

  return (
    <article className="case page_top">
      <header className="case_head">
        <Link to="/projects" className="back_link mono">
          <LuArrowLeft /> All work
        </Link>
        <p className="mono eyebrow">
          <span>{project.kicker}</span> / {project.categories.join(", ")}
        </p>
        <h1>{project.title}</h1>
        <p className="case_summary">{project.summary}</p>
        <div className="case_meta">
          <span className={`status status_${project.status.replace(/\s/g, "").toLowerCase()}`}>{project.status}</span>
          {project.year && <span className="mono">{project.year}</span>}
          {project.tools.map((t) => (
            <span key={t} className="chip chip_small">
              {t}
            </span>
          ))}
        </div>
        {project.links.length > 0 && (
          <div className="project_links">
            {project.links.map((l) => (
              <a key={l.href} className="btn btn_ghost" href={l.href} target="_blank" rel="noreferrer">
                {l.label} <LuArrowUpRight />
              </a>
            ))}
          </div>
        )}
      </header>

      <div className="case_cover glass">
        <ProjectArt project={project} large />
      </div>

      <div className="case_body">
        <Markdown blocks={blocks} />

        {project.roadmap.length > 0 && (
          <section className="case_block">
            <h2>Roadmap</h2>
            <ol className="roadmap">
              {project.roadmap.map((step) => {
                const Icon = STATUS_ICON[step.status] ?? LuCircle;
                return (
                  <li key={step.phase} className={`roadmap_step step_${step.status.replace(/\s/g, "").toLowerCase()}`}>
                    <span className="roadmap_dot">
                      <Icon />
                    </span>
                    <span className="roadmap_phase">{step.phase}</span>
                    <span className="mono roadmap_status">{step.status}</span>
                  </li>
                );
              })}
            </ol>
          </section>
        )}

        {project.model && <ModelViewer src={project.model} title={project.title} />}

        {project.gallery.length > 0 && (
          <section className="case_block">
            <h2>Gallery</h2>
            <div className="gallery">
              {project.gallery.map((src) => (
                <a key={src} href={asset(src)} target="_blank" rel="noreferrer" className="gallery_item">
                  <img src={asset(src)} alt={`${project.title} image`} loading="lazy" />
                </a>
              ))}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="case_block">
            <h2>Research and writing</h2>
            <div className="post_grid case_posts">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      {next && next.id !== project.id && (
        <Link to={`/work/${next.id}`} className="case_next glass">
          <span className="mono">Next project</span>
          <span className="case_next_title">
            {next.title} <LuArrowRight />
          </span>
        </Link>
      )}
    </article>
  );
}
