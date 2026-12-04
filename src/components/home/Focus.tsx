import { type CSSProperties } from "react";
import { LuBot, LuCircuitBoard, LuCode } from "react-icons/lu";
import { focus } from "../../data/site";
import { spot } from "../../lib/spotlight";
import SectionHead from "./SectionHead";

const FOCUS_ICON = { software: LuCode, embedded: LuCircuitBoard, robotics: LuBot };

export default function Focus() {
  return (
    <section id="focus" className="section">
      <SectionHead index="02" label="Focus" title="Software, Embedded, Robotics" sub="Three disciplines that meet in one mission: build things that work in the real world." />
      <div className="focus_grid">
        {focus.map((f, i) => {
          const Icon = FOCUS_ICON[f.key];
          return (
            <article key={f.key} className={`focus_card glass reveal focus_${f.key}`} onPointerMove={spot} style={{ "--d": `${i * 90}ms` } as CSSProperties}>
              <div className="focus_icon">
                <Icon />
              </div>
              <p className="mono focus_num">0{i + 1}</p>
              <h3>{f.title}</h3>
              <p className="focus_blurb">{f.blurb}</p>
              <ul className="chips">
                {f.skills.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
