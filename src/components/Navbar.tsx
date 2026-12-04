import { useEffect, useState } from "react";
import { LuBookOpen, LuFolderOpen, LuHouse, LuMenu, LuMoon, LuSun, LuUser, LuX } from "react-icons/lu";
import { goSection, type Theme } from "../hooks";
import { profile } from "../data/site";
import { EmailIcon, Logo, SocialMenu, SocialRow } from "./Icons";

/** Top bar keeps it short; the logo takes visitors home. */
export const NAV = [
  { id: "about", label: "My Story" },
  { id: "focus", label: "Focus" },
  { id: "projects", label: "Work" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Connect" },
];

/** The mobile menu sheet lists every section. */
const SHEET = [
  { id: "home", label: "Home" },
  { id: "about", label: "My Story" },
  { id: "focus", label: "Focus" },
  { id: "projects", label: "Work" },
  { id: "journey", label: "Journey" },
  { id: "interests", label: "Interests" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Connect" },
];

const DOCK = [
  { id: "home", label: "Home", Icon: LuHouse },
  { id: "projects", label: "Work", Icon: LuFolderOpen },
  { id: "writing", label: "Writing", Icon: LuBookOpen },
  { id: "about", label: "Story", Icon: LuUser },
];

type Props = { theme: Theme; onToggleTheme: () => void; active: string };

export function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  return (
    <button
      className={`theme_toggle theme_${theme}`}
      onClick={onToggle}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      title={theme === "dark" ? "Light mode" : "Dark mode"}
    >
      <span className="theme_track">
        <LuSun className="ti ti_sun" />
        <LuMoon className="ti ti_moon" />
        <span className="theme_knob" />
      </span>
    </button>
  );
}

export default function Navbar({ theme, onToggleTheme, active }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [sheet, setSheet] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("sheet_open", sheet);
  }, [sheet]);

  const go = (id: string) => {
    setSheet(false);
    goSection(id);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? "navbar_scrolled" : ""}`}>
        <div className="navbar_inner">
          <Logo onClick={() => go("home")} />

          <nav className="nav_links" aria-label="Main">
            {NAV.map((n) => (
              <button key={n.id} className={`nav_link ${active === n.id ? "is_active" : ""}`} onClick={() => go(n.id)}>
                {n.label}
              </button>
            ))}
          </nav>

          <div className="navbar_right">
            <EmailIcon />
            <SocialMenu />
            <span className="nav_divider" aria-hidden />
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
        </div>
      </header>

      {/* Mobile floating dock */}
      <nav className="dock" aria-label="Quick navigation">
        {DOCK.map(({ id, label, Icon }) => (
          <button key={id} className={`dock_item ${active === id ? "is_active" : ""}`} onClick={() => go(id)} aria-label={label}>
            <Icon />
            <span>{label}</span>
          </button>
        ))}
        <button className={`dock_item ${sheet ? "is_active" : ""}`} onClick={() => setSheet((s) => !s)} aria-label="Menu" aria-expanded={sheet}>
          {sheet ? <LuX /> : <LuMenu />}
          <span>Menu</span>
        </button>
      </nav>

      {/* Mobile sheet */}
      <div className={`sheet_scrim ${sheet ? "is_open" : ""}`} onClick={() => setSheet(false)} />
      <div className={`sheet ${sheet ? "is_open" : ""}`} aria-hidden={!sheet}>
        <div className="sheet_grip" />
        <p className="mono sheet_label">Navigate</p>
        <div className="sheet_links">
          {SHEET.map((n, i) => (
            <button key={n.id} className={`sheet_link ${active === n.id ? "is_active" : ""}`} onClick={() => go(n.id)}>
              <span className="mono">0{i + 1}</span>
              {n.label}
            </button>
          ))}
        </div>
        <p className="mono sheet_label">Find me @{profile.username}</p>
        <SocialRow className="sheet_socials" withEmail />
      </div>
    </>
  );
}
