import { useState } from "react";
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import { projects, type ProjectCategory } from "../../lib/content";
import { Link } from "../../hooks";
import { spot } from "../../lib/spotlight";
import ProjectArt from "../ProjectArt";
import SectionHead from "./SectionHead";

const FILTERS: ("All" | ProjectCategory)[] = ["All", "Robotics", "Research", "Software", "Design"];

export default function Work() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const list = projects.filter((p) => filter === "All" || p.categories.includes(filter));
  return (
    <section id="projects" className="section">
      <SectionHead index="03" label="Work" title="Things I have built and am building" sub="Highlights across robotics, research, software and design." />
      <div className="filters reveal" role="tablist" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} className={`chip chip_filter ${filter === f ? "is_active" : ""}`} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="project_grid">
        {list.map((p) => {
          const hasPage = p.status !== "Coming soon";
          return (
            <article key={p.id} className={`project_card glass ${hasPage ? "" : "project_next"}`} onPointerMove={spot}>
              <ProjectArt project={p} />
              <div className="project_body">
                <div className="project_meta">
                  <span className="mono">{p.kicker}</span>
                  <span className={`status status_${p.status.replace(/\s/g, "").toLowerCase()}`}>{p.status}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <ul className="chips">
                  {p.tags.map((t) => (
                    <li key={t} className="chip chip_small">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="project_links">
                  {hasPage && (
                    <Link to={`/work/${p.id}`}>
                      Case study <LuArrowRight />
                    </Link>
                  )}
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                      {l.label} <LuArrowUpRight />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
