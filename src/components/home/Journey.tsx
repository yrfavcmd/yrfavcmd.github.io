import { type CSSProperties } from "react";
import { journey } from "../../lib/content";
import SectionHead from "./SectionHead";

/* Milestones over time, edited from the admin page (Journey). Newest first. */
export default function Journey() {
  if (journey.length === 0) return null;
  return (
    <section id="journey" className="section">
      <SectionHead index="04" label="Journey" title="Improving, one step at a time" sub="Milestones, builds and lessons along the way." />
      <ol className="journey">
        {journey.map((item, i) => (
          <li key={`${item.when}${item.title}`} className="journey_item reveal" style={{ "--d": `${i * 80}ms` } as CSSProperties}>
            <span className="journey_when mono">{item.when}</span>
            <span className="journey_dot" aria-hidden />
            <div className="journey_card glass">
              <h3>{item.title}</h3>
              {item.text && <p>{item.text}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
