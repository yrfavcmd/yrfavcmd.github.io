import { LuArrowRight, LuDownload, LuSparkles } from "react-icons/lu";
import { hero, profile } from "../../data/site";
import { asset, settings } from "../../lib/content";
import { goSection, useScramble } from "../../hooks";
import { Avatar } from "../Icons";

export default function Hero({ ready }: { ready: boolean }) {
  const name = useScramble(profile.monogram, ready, 60);
  return (
    <section id="home" className="hero">
      <div className="hero_grid">
        <div className="hero_text">
          <p className="mono hero_greet reveal">{hero.greeting}</p>
          <h1 className="hero_name" aria-label={profile.monogram}>
            {name || " "}
          </h1>
          <p className="hero_full reveal">
            {profile.names.map((n, i) => (
              <span key={n}>
                <b>{n[0]}</b>
                {n.slice(1)}
                {i < profile.names.length - 1 && <i> · </i>}
              </span>
            ))}
          </p>
          <p className="hero_title reveal">
            Computer Science <span className="tilde">~</span> Engineering
          </p>
          <p className="hero_line reveal">{hero.line}</p>
          <div className="hero_cta reveal">
            <button className="btn btn_primary" onClick={() => goSection("projects")}>
              Explore my work <LuArrowRight />
            </button>
            <button className="btn btn_ghost" onClick={() => goSection("writing")}>
              Read my writing
            </button>
            {settings.cv && (
              <a className="btn btn_ghost" href={asset(settings.cv)} target="_blank" rel="noreferrer">
                <LuDownload /> CV
              </a>
            )}
          </div>
          <p className="mono hero_status reveal">
            <span className="dot_live" /> {settings.status}
            <span className="caret" />
          </p>
        </div>
        <div className="hero_visual reveal">
          <Avatar />
          <div className="motto_badge">
            <LuSparkles />
            <span>{profile.motto}</span>
          </div>
        </div>
      </div>
      <div className="ticker" aria-hidden>
        <div className="ticker_track">
          {[...hero.ticker, ...hero.ticker].map((t, i) => (
            <span key={i}>
              {t} <i>✦</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
