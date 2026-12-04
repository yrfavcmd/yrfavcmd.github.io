import { useEffect, useState } from "react";
import { LuCheck, LuScroll } from "react-icons/lu";
import { scrolls } from "../data/site";

const RESET_AFTER_MS = 10_000;

/** A girl reading on a cushion. When the visitor finishes, she looks up and waves. */
function Reader({ done }: { done: boolean }) {
  return (
    <svg viewBox="0 0 240 260" className={`reader ${done ? "reader_done" : ""}`} role="img" aria-label={done ? "A girl looks up from her book and waves" : "A girl sits reading a book"}>
      {/* floor glow and cushion */}
      <ellipse cx="120" cy="244" rx="92" ry="10" className="r_shadow" />
      <rect x="44" y="206" width="152" height="34" rx="17" className="r_cushion" />
      <ellipse cx="120" cy="208" rx="76" ry="13" className="r_cushion_top" />

      {/* long hair behind the body */}
      <g className="r_head">
        <path d="M86 82 Q82 40 120 37 Q158 40 154 82 L160 176 Q148 186 136 168 L104 168 Q92 186 80 176 Z" className="r_hair" />
      </g>

      {/* crossed legs */}
      <path d="M62 204 Q66 184 98 184 L142 184 Q174 184 178 204 Q150 214 120 208 Q90 214 62 204 Z" className="r_legs" />
      <ellipse cx="72" cy="203" rx="11" ry="6" className="r_skin" />
      <ellipse cx="168" cy="203" rx="11" ry="6" className="r_skin" />

      {/* torso and neck */}
      <rect x="114" y="108" width="12" height="20" rx="5" className="r_neck" />
      <path d="M94 130 Q120 118 146 130 L152 190 Q120 198 88 190 Z" className="r_top" />
      <path d="M108 124 Q120 134 132 124" className="r_collar" />

      {/* head */}
      <g className="r_head">
        <ellipse cx="96" cy="86" rx="5" ry="7" className="r_skin" />
        <ellipse cx="144" cy="86" rx="5" ry="7" className="r_skin" />
        <ellipse cx="120" cy="84" rx="27" ry="30" className="r_skin" />
        {/* bangs and front strands */}
        <path d="M92 80 Q92 48 120 50 Q150 48 148 80 Q138 62 122 64 Q104 62 92 80 Z" className="r_hair" />
        <path d="M93 76 Q84 118 94 158 Q104 132 100 96 Z" className="r_hair" />
        <path d="M147 76 Q156 118 146 158 Q136 132 140 96 Z" className="r_hair" />
        <circle cx="104" cy="98" r="5" className="r_blush" />
        <circle cx="136" cy="98" r="5" className="r_blush" />
        {/* reading eyes: looking down */}
        <g className="r_eyes_down">
          <path d="M104 90 Q109 94 114 90" />
          <path d="M126 90 Q131 94 136 90" />
        </g>
        {/* open eyes: looking at the visitor */}
        <g className="r_eyes_up">
          <ellipse cx="109" cy="87" rx="3.4" ry="4.2" />
          <ellipse cx="131" cy="87" rx="3.4" ry="4.2" />
          <circle cx="110.2" cy="85.6" r="1.1" className="r_glint" />
          <circle cx="132.2" cy="85.6" r="1.1" className="r_glint" />
        </g>
        <path d="M115 104 Q120 106 125 104" className="r_mouth r_mouth_calm" />
        <path d="M112 101 Q120 110 128 101" className="r_mouth r_mouth_smile" />
      </g>

      {/* book */}
      <g className="r_book">
        <path d="M80 158 L120 165 L160 158 L162 186 L120 193 L78 186 Z" className="r_cover" />
        <path d="M84 158 L120 164 L120 189 L82 183 Z" className="r_page" />
        <path d="M120 164 L156 158 L158 183 L120 189 Z" className="r_page" />
        <path d="M90 166 L114 170 M90 172 L114 176 M90 178 L110 181 M126 170 L150 166 M126 176 L150 172 M126 181 L146 178" className="r_lines" />
        <path d="M120 164 L156 158 L158 183 L120 189 Z" className="r_page r_flip" />
      </g>

      {/* arms */}
      <path d="M98 136 Q80 158 88 176" className="r_arm" />
      <circle cx="88" cy="178" r="6.5" className="r_skin" />
      <g className="r_arm_read">
        <path d="M142 136 Q160 158 152 176" className="r_arm" />
        <circle cx="152" cy="178" r="6.5" className="r_skin" />
      </g>
      <g className="r_arm_wave">
        <path d="M142 136 Q166 122 170 96" className="r_arm" />
        <circle cx="171" cy="90" r="7.5" className="r_skin" />
      </g>

      {/* drifting sparkles */}
      <circle cx="40" cy="70" r="2" className="r_spark s1" />
      <circle cx="206" cy="54" r="2.4" className="r_spark s2" />
      <circle cx="196" cy="140" r="1.6" className="r_spark s3" />
    </svg>
  );
}

export default function ReadingCorner() {
  const [open, setOpen] = useState<number | null>(null);
  const [read, setRead] = useState<Set<number>>(() => new Set());
  const [finished, setFinished] = useState(false);
  const done = finished || read.size === scrolls.length;

  // After 10 seconds of waving, she goes back to her book and the scrolls roll up again.
  useEffect(() => {
    if (!done) return;
    const timer = window.setTimeout(() => {
      setRead(new Set());
      setFinished(false);
      setOpen(null);
    }, RESET_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [done]);

  const toggle = (i: number) => {
    setOpen((o) => (o === i ? null : i));
    setRead((r) => new Set(r).add(i));
  };

  return (
    <div className="reading reveal">
      <div className="reading_scene glass">
        <div className={`reader_bubble ${done ? "is_on" : ""}`} aria-live="polite">
          {done ? "Thanks for reading with me" : ""}
        </div>
        <Reader done={done} />
        <p className="mono reading_progress">
          {done ? "All caught up" : `${read.size} of ${scrolls.length} scrolls read`}
        </p>
      </div>

      <div className="reading_shelf">
        <p className="mono eyebrow">
          <span>Reading corner</span> / Before you go
        </p>
        <h3 className="reading_title">Unroll a few thoughts</h3>
        <ul className="scrolls">
          {scrolls.map((s, i) => (
            <li key={s.title} className={`scroll ${open === i ? "is_open" : ""} ${read.has(i) ? "is_read" : ""}`}>
              <button className="scroll_head" onClick={() => toggle(i)} aria-expanded={open === i}>
                <span className="scroll_rod" aria-hidden />
                <LuScroll className="scroll_icon" />
                <span className="scroll_name">{s.title}</span>
                {read.has(i) && <LuCheck className="scroll_tick" aria-label="Read" />}
              </button>
              <div className="scroll_body">
                <div>
                  <p>{s.text}</p>
                  <span className="scroll_sign">C.M.D</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
        {!done && (
          <button className="chip reading_done_btn" onClick={() => setFinished(true)}>
            I am done reading
          </button>
        )}
      </div>
    </div>
  );
}
