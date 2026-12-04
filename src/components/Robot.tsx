import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion, goSection } from "../hooks";
import { profile } from "../data/site";
import { orbiFaqs } from "../lib/content";

const NAME = profile.guideName;

/* Remembers whether this browser has visited before, so Orbi can say welcome back. */
function isReturningVisitor() {
  try {
    const seen = localStorage.getItem("cmd-visited") === "yes";
    localStorage.setItem("cmd-visited", "yes");
    return seen;
  } catch {
    return false;
  }
}
const RETURNING = isReturningVisitor();

/** What the guide says, depending on where the visitor is. */
const TIPS: Record<string, { lines: string[]; jump?: { label: string; to: string } }> = {
  home: {
    lines: [
      `Hi there! I am ${NAME}, your guide. Welcome to the universe of C.M.D.`,
      "Scroll down and I will point out the good stuff along the way.",
      "Tip: the sun or moon at the top switches between light and dark.",
    ],
    jump: { label: "Show me the work", to: "projects" },
  },
  about: {
    lines: [
      "Here is the story: Computer Science by study, engineering by self study.",
      "Anambra State roots, with an eye on impact across Africa.",
    ],
    jump: { label: "What does she focus on?", to: "focus" },
  },
  focus: {
    lines: ["Three tracks, one mission. Hover a card and watch it light up.", "Software runs from research and design to security, automation and documentation."],
    jump: { label: "See the work", to: "projects" },
  },
  projects: {
    lines: ["Filter by Robotics, Research, Software or Design using the chips.", "Nano is the one to watch. It is live robotics research!"],
    jump: { label: "Read the research", to: "writing" },
  },
  journey: {
    lines: ["Every milestone on the way. Improve to Impact, one step at a time."],
    jump: { label: "What is she curious about?", to: "interests" },
  },
  interests: {
    lines: [
      "Curious mind alert! Economics, medicine, law, philosophy and more.",
      "Astronomy is the resting side. Tap Go stargazing, or press S anywhere.",
    ],
    jump: { label: "Show me the writing", to: "writing" },
  },
  writing: {
    lines: ["Research logs and blog posts live here. Grab a cup and read.", "Open any card to see the full article layout."],
    jump: { label: "How do I connect?", to: "contact" },
  },
  contact: {
    lines: [
      "Prefer email? Copy the address or hit Send.",
      "Unroll every scroll in the reading corner. Someone there is waiting to say thanks!",
      "Find the socials in the Socials menu at the top.",
    ],
    jump: { label: "Back to the top", to: "home" },
  },
  writingPage: {
    lines: ["Search by title or tag, or filter by type.", "Research posts include an abstract and references."],
    jump: { label: "Take me home", to: "home" },
  },
  work: {
    lines: ["This is the full story behind the project.", "Scroll down for the roadmap, gallery and related research."],
    jump: { label: "All projects", to: "projects" },
  },
  post: {
    lines: ["Enjoy the read! The bar at the top tracks your progress.", "Use the contents panel to jump between sections."],
    jump: { label: "More writing", to: "writing" },
  },
};

export default function Robot({ context }: { context: string }) {
  const tip = TIPS[context] ?? TIPS.home;
  // Bubble starts open on larger screens; on phones Orbi waits to be tapped.
  const [open, setOpen] = useState(() => window.innerWidth > 760);
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [eye, setEye] = useState({ x: 0, y: 0 });
  const [wave, setWave] = useState(false);
  const [hop, setHop] = useState(false);
  const botRef = useRef<HTMLButtonElement>(null);
  const [asking, setAsking] = useState(false);
  const [answer, setAnswer] = useState<string | null>(null);
  const welcome = RETURNING && context === "home" && idx === 0 ? "Welcome back! Good to see you again. Curious what is new in the writing?" : null;
  const message = answer ?? welcome ?? tip.lines[idx % tip.lines.length];

  useEffect(() => {
    setIdx(0);
    setAsking(false);
    setAnswer(null);
    setWave(true);
    const t = window.setTimeout(() => setWave(false), 1200);
    return () => window.clearTimeout(t);
  }, [context]);

  // typing effect
  useEffect(() => {
    if (!open) return;
    if (prefersReducedMotion()) {
      setTyped(message);
      return;
    }
    setTyped("");
    let n = 0;
    const id = window.setInterval(() => {
      n++;
      setTyped(message.slice(0, n));
      if (n >= message.length) window.clearInterval(id);
    }, 22);
    return () => window.clearInterval(id);
  }, [message, open]);

  // eyes follow the pointer
  useEffect(() => {
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = botRef.current?.getBoundingClientRect();
        if (!r) return;
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 260);
        setEye({ x: (dx / d) * 4.5 * k, y: (dy / d) * 3.5 * k });
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const next = () => {
    setAnswer(null);
    setIdx((i) => i + 1);
  };

  const ask = (i: number) => {
    setAsking(false);
    setAnswer(orbiFaqs[i].answer);
  };

  // Orbi hops, then glides the page to the chosen section.
  const jump = (to: string) => {
    setHop(true);
    window.setTimeout(() => setHop(false), 700);
    goSection(to);
  };

  return (
    <div className={`robot ${wave ? "robot_wave" : ""} ${hop ? "robot_hop" : ""}`}>
      {open && (
        <div className="robot_bubble" role="status" aria-live="polite">
          <span className="robot_name mono">{NAME} · guide</span>
          {asking ? (
            <p>What would you like to know?</p>
          ) : (
            <p>
              {typed}
              <span className="caret" />
            </p>
          )}
          {asking ? (
            <div className="robot_actions robot_faq">
              {orbiFaqs.map((f, i) => (
                <button key={f.question} className="chip" onClick={() => ask(i)}>
                  {f.question}
                </button>
              ))}
              <button className="chip chip_ghost" onClick={() => setAsking(false)}>
                Back
              </button>
            </div>
          ) : (
            <div className="robot_actions">
              {answer ? (
                <button className="chip chip_accent" onClick={() => setAsking(true)}>
                  Ask another
                </button>
              ) : (
                tip.jump && (
                  <button className="chip chip_accent" onClick={() => jump(tip.jump!.to)}>
                    {tip.jump.label}
                  </button>
                )
              )}
              {orbiFaqs.length > 0 && !answer && (
                <button className="chip" onClick={() => setAsking(true)}>
                  Ask {NAME}
                </button>
              )}
              {(tip.lines.length > 1 || answer) && (
                <button className="chip" onClick={next}>
                  {answer ? "Back to tips" : "Next tip"}
                </button>
              )}
              <button className="chip chip_ghost" onClick={() => setOpen(false)}>
                Hide
              </button>
            </div>
          )}
        </div>
      )}
      <button
        ref={botRef}
        className="robot_bot"
        aria-label={open ? `Next tip from ${NAME}` : `Talk to ${NAME}, your guide`}
        onClick={() => (open ? next() : setOpen(true))}
      >
        <svg viewBox="0 0 120 150" aria-hidden>
          <defs>
            <radialGradient id="botHead" cx="35%" cy="30%" r="80%">
              <stop offset="0" stopColor="var(--bot_hi)" />
              <stop offset="1" stopColor="var(--bot_body)" />
            </radialGradient>
          </defs>
          {/* antenna */}
          <line x1="60" y1="8" x2="60" y2="26" className="bot_line" />
          <circle cx="60" cy="8" r="5" className="bot_beacon" />
          {/* arms */}
          <ellipse cx="24" cy="112" rx="7" ry="12" className="bot_arm bot_arm_l" />
          <ellipse cx="96" cy="112" rx="7" ry="12" className="bot_arm bot_arm_r" />
          {/* body */}
          <rect x="34" y="94" width="52" height="34" rx="14" fill="url(#botHead)" className="bot_shell" />
          <circle cx="60" cy="111" r="5" className="bot_core" />
          {/* head */}
          <rect x="12" y="24" width="96" height="70" rx="30" fill="url(#botHead)" className="bot_shell" />
          <rect x="24" y="38" width="72" height="42" rx="20" className="bot_visor" />
          <g transform={`translate(${eye.x} ${eye.y})`}>
            <ellipse cx="46" cy="59" rx="7" ry="9" className="bot_eye" />
            <ellipse cx="74" cy="59" rx="7" ry="9" className="bot_eye" />
          </g>
          <path d="M52 72 Q60 77 68 72" className="bot_smile" />
          {/* thruster */}
          <ellipse cx="60" cy="140" rx="16" ry="4" className="bot_thrust" />
        </svg>
        {!open && <span className="robot_ping" />}
      </button>
    </div>
  );
}
