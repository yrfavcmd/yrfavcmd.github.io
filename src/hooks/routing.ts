import { createElement, useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from "react";
import { posts, projects } from "../lib/content";

/*
  Page routing.

  On the live site pages have real addresses: /writing, /writing/nanolog01, /work/nano.
  The preview build sets VITE_ROUTER=hash and uses plain hash names instead
  (#archive, #nanolog01, #worknano), because embedded previews cannot change the path.

  Home sections (Story, Focus, Work...) are not pages: buttons scroll straight to them.
*/

export type Route =
  | { name: "home"; section?: string }
  | { name: "writing" }
  | { name: "post"; slug: string }
  | { name: "work"; id: string }
  | { name: "notfound" };

export const SECTIONS = ["home", "about", "focus", "projects", "journey", "interests", "writing", "contact"];

const HASH_MODE = import.meta.env.VITE_ROUTER === "hash";
const BASE = import.meta.env.BASE_URL.replace(/\/?$/, "/");

/** Reads a path like "/writing/nanolog01" into a route. */
export function parsePath(path: string): Route {
  const parts = path.split("/").filter(Boolean);
  if (parts.length === 0) return { name: "home" };
  if (parts[0] === "writing" && !parts[1]) return { name: "writing" };
  if (parts[0] === "writing" && parts[1]) return { name: "post", slug: decodeURIComponent(parts[1]) };
  if (parts[0] === "work" && parts[1]) return { name: "work", id: decodeURIComponent(parts[1]) };
  if (SECTIONS.includes(parts[0])) return { name: "home", section: parts[0] };
  return { name: "notfound" };
}

/* Hash mode: translate between paths and short hash names. */
function pathToHash(path: string) {
  const route = parsePath(path);
  if (route.name === "writing") return "#archive";
  if (route.name === "post") return `#${route.slug}`;
  if (route.name === "work") return `#work${route.id}`;
  if (route.name === "home" && route.section) return `#${route.section}`;
  return "#home";
}

function hashToPath(hash: string) {
  const h = decodeURIComponent(hash.replace(/^#\/?/, ""));
  if (!h || h === "home") return "/";
  if (h === "archive") return "/writing";
  if (posts.some((p) => p.slug === h)) return `/writing/${h}`;
  const project = projects.find((p) => `work${p.id}` === h);
  if (project) return `/work/${project.id}`;
  if (SECTIONS.includes(h)) return `/${h}`;
  return "/";
}

function currentPath() {
  if (HASH_MODE) return hashToPath(window.location.hash);
  const path = window.location.pathname;
  return "/" + (path.startsWith(BASE) ? path.slice(BASE.length) : path.replace(/^\//, ""));
}

/** The address an internal link should point to. */
export function hrefFor(to: string) {
  return HASH_MODE ? pathToHash(to) : BASE + to.replace(/^\//, "");
}

const NAV_EVENT = "cmd:navigate";

export function navigate(to: string) {
  if (HASH_MODE) {
    window.location.hash = pathToHash(to);
    return;
  }
  window.history.pushState({}, "", hrefFor(to));
  window.dispatchEvent(new Event(NAV_EVENT));
}

export function useRoute() {
  const [route, setRoute] = useState<Route>(() => parsePath(currentPath()));
  useEffect(() => {
    const update = () => {
      const next = parsePath(currentPath());
      setRoute(next);
      if (!(next.name === "home" && next.section)) window.scrollTo({ top: 0 });
    };
    window.addEventListener("popstate", update);
    window.addEventListener("hashchange", update);
    window.addEventListener(NAV_EVENT, update);
    return () => {
      window.removeEventListener("popstate", update);
      window.removeEventListener("hashchange", update);
      window.removeEventListener(NAV_EVENT, update);
    };
  }, []);
  return route;
}

/** An internal link that changes page without reloading. */
export function Link({ to, ...rest }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    rest.onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to);
  };
  return createElement("a", { ...rest, href: hrefFor(to), onClick });
}

export function scrollToId(id: string) {
  if (id === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" });
}

/** Go to a home section: scroll if the home page is showing, otherwise open it first. */
export function goSection(id: string) {
  if (document.getElementById("home")) scrollToId(id);
  else navigate(id === "home" ? "/" : `/${id}`);
}
