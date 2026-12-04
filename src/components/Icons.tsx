import { useEffect, useRef, useState } from "react";
import { FaGithub, FaMedium, FaYoutube, FaFacebook, FaInstagram, FaThreads, FaXTwitter, FaLinkedin, FaBehance, FaPinterest } from "react-icons/fa6";
import { LuArrowUpRight, LuCheck, LuChevronDown, LuCopy, LuMail, LuShare2 } from "react-icons/lu";
import type { IconType } from "react-icons";
import { profile, socials, type SocialKey } from "../data/site";
import { asset, settings } from "../lib/content";

export const SOCIAL_ICON: Record<SocialKey, IconType> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  behance: FaBehance,
  pinterest: FaPinterest,
  medium: FaMedium,
  youtube: FaYoutube,
  facebook: FaFacebook,
  instagram: FaInstagram,
  threads: FaThreads,
  x: FaXTwitter,
};

/** Copies the email address and briefly confirms. */
export function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked */
    }
  };
  return { copied, copy };
}

/** Email icon button for the top bar. */
export function EmailIcon() {
  return (
    <a className="icon_btn" href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`} title={profile.email}>
      <LuMail />
    </a>
  );
}

/** Dropdown that holds every social link, so the top bar stays clean. */
export function SocialMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { copied, copy } = useCopy();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={`social_menu ${open ? "is_open" : ""}`} ref={ref}>
      <button className="social_trigger" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)} title="Socials">
        <LuShare2 />
        <span className="social_trigger_label">Socials</span>
        <LuChevronDown className="chev" />
      </button>
      <div className="social_panel" role="menu" aria-hidden={!open}>
        <p className="mono social_panel_label">Find me @{profile.username}</p>
        <ul>
          {socials.map((s) => {
            const Icon = SOCIAL_ICON[s.key];
            return (
              <li key={s.key}>
                <a role="menuitem" href={s.url} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
                  <span className="sp_icon">
                    <Icon />
                  </span>
                  <span className="sp_label">{s.label}</span>
                  <LuArrowUpRight className="sp_arrow" />
                </a>
              </li>
            );
          })}
        </ul>
        <div className="social_panel_email">
          <LuMail />
          <span>{profile.email}</span>
          <button onClick={() => copy(profile.email)} tabIndex={open ? 0 : -1} aria-label="Copy email address">
            {copied ? <LuCheck /> : <LuCopy />}
          </button>
        </div>
      </div>
    </div>
  );
}

/** Plain row of icons, used in the footer and the mobile menu. */
export function SocialRow({ className = "", withEmail = false }: { className?: string; withEmail?: boolean }) {
  return (
    <ul className={`social_row ${className}`}>
      {withEmail && (
        <li>
          <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`} title={profile.email}>
            <LuMail />
          </a>
        </li>
      )}
      {socials.map((s) => {
        const Icon = SOCIAL_ICON[s.key];
        return (
          <li key={s.key}>
            <a href={s.url} target="_blank" rel="noreferrer" aria-label={`${s.label}: @${profile.username}`} title={s.label}>
              <Icon />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** C.M.D logo mark: monogram inside an orbit. */
export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <button className="logo" onClick={onClick} aria-label="C.M.D home">
      <svg viewBox="0 0 44 44" className="logo_orbit" aria-hidden>
        <ellipse cx="22" cy="22" rx="20" ry="8" transform="rotate(-24 22 22)" />
        <circle className="logo_moon" cx="40" cy="15" r="2.4" />
      </svg>
      <span className="logo_text">
        C<i>.</i>M<i>.</i>D
      </span>
    </button>
  );
}

/** Profile photo, with a monogram placeholder until a photo is set in data/site.ts */
export function Avatar({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <div className={`avatar avatar_${size}`}>
      <div className="avatar_ring" aria-hidden>
        <span className="avatar_sat s1" />
        <span className="avatar_sat s2" />
      </div>
      <div className="avatar_inner">
        {settings.photo ? (
          <img src={asset(settings.photo)} alt={profile.fullName} />
        ) : (
          <span className="avatar_mono" aria-label={profile.fullName}>
            CMD
          </span>
        )}
      </div>
    </div>
  );
}
