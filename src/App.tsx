import { useEffect, useState } from "react";
import Cosmos from "./components/Cosmos";
import Intro from "./components/Intro";
import Navbar from "./components/Navbar";
import Robot from "./components/Robot";
import Hero from "./components/home/Hero";
import Story from "./components/home/Story";
import Focus from "./components/home/Focus";
import Work from "./components/home/Work";
import Journey from "./components/home/Journey";
import Interests from "./components/home/Interests";
import WritingPreview from "./components/home/WritingPreview";
import Connect from "./components/home/Connect";
import ProjectPage from "./components/pages/ProjectPage";
import { PostView, WritingPage } from "./components/Writing";
import { Logo } from "./components/Icons";
import { Link, SECTIONS, goSection, scrollToId, useActiveSection, useRoute, useReveal, useTheme, type Route } from "./hooks";
import { findPost, findProject } from "./lib/content";
import { countPage, startAnalytics } from "./lib/analytics";
import { setStargazing, toggleStargazing, useStargazing } from "./lib/stargazing";
import { profile } from "./data/site";

const SITE_TITLE = `${profile.monogram} | ${profile.title}`;

/** Browser tab title for each page. */
function titleFor(route: Route) {
  if (route.name === "writing") return `Writing | ${profile.monogram}`;
  if (route.name === "post") return `${findPost(route.slug)?.title ?? "Writing"} | ${profile.monogram}`;
  if (route.name === "work") return `${findProject(route.id)?.title ?? "Work"} | ${profile.monogram}`;
  if (route.name === "notfound") return `Lost in space | ${profile.monogram}`;
  return SITE_TITLE;
}

/** Which menu item and which Orbi tips match the current page. */
function contextFor(route: Route, activeSection: string) {
  if (route.name === "post") return { nav: "writing", orbi: "post" };
  if (route.name === "writing") return { nav: "writing", orbi: "writingPage" };
  if (route.name === "work") return { nav: "projects", orbi: "work" };
  if (route.name === "notfound") return { nav: "", orbi: "home" };
  return { nav: activeSection, orbi: activeSection };
}

export default function App() {
  const { theme, toggle } = useTheme();
  const route = useRoute();
  const [introDone, setIntroDone] = useState(!profile.intro.enabled);
  const active = useActiveSection(SECTIONS, route.name === "home");
  const stargazing = useStargazing();

  useReveal([route]);
  useEffect(startAnalytics, []);

  // Each page change: tab title, page view count, and scrolling to a section if one was asked for.
  useEffect(() => {
    document.title = titleFor(route);
    countPage();
    if (route.name === "home" && route.section) {
      const t = window.setTimeout(() => scrollToId(route.section!), 80);
      return () => window.clearTimeout(t);
    }
  }, [route]);

  // Press S to go stargazing (ignored while typing), Escape to stop.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest("input, textarea, [contenteditable]");
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.toLowerCase() === "s" && introDone) toggleStargazing();
      if (e.key === "Escape") setStargazing(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [introDone]);

  const context = contextFor(route, active);

  return (
    <>
      <Cosmos theme={theme} stargazing={stargazing} />
      {!introDone && <Intro onDone={() => setIntroDone(true)} />}
      <Navbar theme={theme} onToggleTheme={toggle} active={context.nav} />

      <main id="main">
        {route.name === "home" && (
          <>
            <Hero ready={introDone} />
            <Story />
            <Focus />
            <Work />
            <Journey />
            <Interests />
            <WritingPreview />
            <Connect />
          </>
        )}
        {route.name === "writing" && <WritingPage />}
        {route.name === "post" && <PostView slug={route.slug} />}
        {route.name === "work" && <ProjectPage id={route.id} />}
        {route.name === "notfound" && (
          <section className="section page_top center">
            <h2>This page drifted out of orbit.</h2>
            <Link className="btn btn_ghost" to="/">
              Take me home
            </Link>
          </section>
        )}
      </main>

      {stargazing && (
        <button className="stargaze_exit chip" onClick={() => setStargazing(false)}>
          Stop stargazing
        </button>
      )}

      <footer className="footer">
        <div className="footer_inner">
          <div className="footer_brand">
            <Logo onClick={() => goSection("home")} />
            <p>
              {profile.title}
              <br />
              <span className="mono">{profile.motto}</span>
            </p>
          </div>
        </div>
        <p className="footer_note mono">
          © {new Date().getFullYear()} {profile.monogram} (Yrfavcmd) · Designed and built by me, with a little help from the stars and
          machines.
        </p>
      </footer>

      {introDone && <Robot context={context.orbi} />}
    </>
  );
}
