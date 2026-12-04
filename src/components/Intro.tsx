import { useCallback, useEffect, useRef, useState } from "react";
import { profile } from "../data/site";
import { Avatar } from "./Icons";

/** Curtain opening welcome screen. */
export default function Intro({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<"show" | "open">("show");
  const opened = useRef(false);

  const open = useCallback(() => {
    if (opened.current) return;
    opened.current = true;
    setPhase("open");
    window.setTimeout(onDone, 1700);
  }, [onDone]);

  // The curtain stays closed until the visitor clicks the button.
  useEffect(() => {
    document.body.classList.add("locked");
    return () => document.body.classList.remove("locked");
  }, []);

  return (
    <div className={`intro intro_${phase}`} role="dialog" aria-label="Welcome">
      <div className="curtain curtain_left" />
      <div className="curtain curtain_right" />
      <div className="curtain_valance" />

      <div className="intro_stage">
        <p className="mono intro_kicker">
          <span className="dot_live" /> initializing universe
        </p>
        <p className="intro_igbo">
          <span lang="ig">Nnọọ</span>
          <small className="mono">welcome, in Igbo</small>
        </p>
        <h1 className="intro_welcome" aria-label="Welcome">
          {"Welcome".split("").map((c, i) => (
            <span key={i} style={{ animationDelay: `${0.25 + i * 0.07}s` }}>
              {c}
            </span>
          ))}
          <span className="intro_dots" aria-hidden>
            <b>.</b>
            <b>.</b>
            <b>.</b>
          </span>
        </h1>
        <Avatar size="lg" />
        <p className="intro_name">
          I am <strong>{profile.monogram}</strong>
        </p>
        <p className="intro_full mono">{profile.names.join("  ·  ")}</p>
        <button className="btn btn_primary intro_btn" onClick={open} autoFocus>
          Open the curtains
        </button>
      </div>
    </div>
  );
}
