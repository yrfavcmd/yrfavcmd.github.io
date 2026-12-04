import { about } from "../../data/site";
import { spot } from "../../lib/spotlight";
import SectionHead from "./SectionHead";

export default function Story() {
  return (
    <section id="about" className="section">
      <SectionHead index="01" label="My Story" title={about.heading} />
      <div className="about_grid">
        <div className="about_story reveal">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <dl className="about_facts reveal">
          {about.facts.map((f) => (
            <div key={f.label} className="fact glass" onPointerMove={spot}>
              <dt className="mono">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <blockquote className="motto reveal">
        <p className="mono eyebrow">My motto</p>
        <p className="motto_words">
          Improve <span>to</span> Impact
        </p>
        <p className="motto_note">{about.mottoNote}</p>
      </blockquote>
    </section>
  );
}
