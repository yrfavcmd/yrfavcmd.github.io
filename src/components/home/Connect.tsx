import { LuArrowUpRight, LuCheck, LuCopy, LuDownload, LuMail } from "react-icons/lu";
import { profile } from "../../data/site";
import { asset, settings } from "../../lib/content";
import { spot } from "../../lib/spotlight";
import { useCopy } from "../Icons";
import ReadingCorner from "../ReadingCorner";
import SectionHead from "./SectionHead";

export default function Connect() {
  const { copied, copy } = useCopy();
  return (
    <section id="contact" className="section contact">
      <SectionHead index="07" label="Connect" title="Let us build something that matters" sub={`Email is the quickest way to reach me. Everywhere else, I am @${profile.username}.`} />
      <div className="email_card glass reveal" onPointerMove={spot}>
        <div className="email_icon">
          <LuMail />
        </div>
        <div className="email_text">
          <p className="mono">Email me</p>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        <div className="email_actions">
          <button className="btn btn_ghost" onClick={() => copy(profile.email)}>
            {copied ? <LuCheck /> : <LuCopy />} {copied ? "Copied" : "Copy"}
          </button>
          <a className="btn btn_primary" href={`mailto:${profile.email}`}>
            Send <LuArrowUpRight />
          </a>
          {settings.cv && (
            <a className="btn btn_ghost" href={asset(settings.cv)} target="_blank" rel="noreferrer">
              <LuDownload /> CV
            </a>
          )}
        </div>
      </div>
      <ReadingCorner />
    </section>
  );
}
