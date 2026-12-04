import { type CSSProperties } from "react";
import { LuLightbulb, LuTelescope } from "react-icons/lu";
import { toggleStargazing, useStargazing } from "../../lib/stargazing";
import { interests } from "../../data/site";
import { spot } from "../../lib/spotlight";
import SectionHead from "./SectionHead";

export default function Interests() {
  const stargazing = useStargazing();
  return (
    <section id="interests" className="section">
      <SectionHead index="05" label="Interests" title={interests.heading} sub={interests.intro} />
      <div className="interest_orbit reveal">
        <div className="interest_core">
          <span className="mono">CS ~ ENG</span>
        </div>
        <ul className="interest_cloud">
          {interests.fields.map((f, i) => (
            <li key={f} style={{ "--i": i } as CSSProperties} className="interest_pill">
              {f}
            </li>
          ))}
        </ul>
      </div>
      <div className="interest_cards">
        <div className="glass interest_card reveal" onPointerMove={spot}>
          <LuLightbulb />
          <h3>Problem solving</h3>
          <p>{interests.problemSolving}</p>
        </div>
        <div className="glass interest_card interest_astro reveal" onPointerMove={spot}>
          <LuTelescope />
          <h3>Astronomy</h3>
          <p>{interests.astronomy}</p>
          <button className="chip chip_accent stargaze_btn" onClick={toggleStargazing}>
            {stargazing ? "Stop stargazing" : "Go stargazing"}
          </button>
        </div>
      </div>
    </section>
  );
}
