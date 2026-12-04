import { useEffect, useRef } from "react";
import { settings } from "../lib/content";

/*
  Comments under posts, powered by giscus (GitHub Discussions).
  They switch on once the four "comments" values are filled in from the admin Settings page.
  Setup steps are in the README.
*/
export default function Comments({ term }: { term: string }) {
  const box = useRef<HTMLDivElement>(null);
  const { repo, repoId, category, categoryId } = settings.comments;
  const ready = Boolean(repo && repoId && category && categoryId);

  useEffect(() => {
    if (!ready || !box.current) return;
    const theme = document.documentElement.dataset.theme === "light" ? "light" : "dark_dimmed";
    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.async = true;
    script.crossOrigin = "anonymous";
    const attrs: Record<string, string> = {
      "data-repo": repo,
      "data-repo-id": repoId,
      "data-category": category,
      "data-category-id": categoryId,
      "data-mapping": "specific",
      "data-term": term,
      "data-reactions-enabled": "1",
      "data-input-position": "top",
      "data-theme": theme,
      "data-lang": "en",
    };
    Object.entries(attrs).forEach(([k, v]) => script.setAttribute(k, v));
    box.current.replaceChildren(script);
  }, [ready, repo, repoId, category, categoryId, term]);

  if (!ready) return null;
  return (
    <section className="comments">
      <h2>Comments</h2>
      <div ref={box} />
    </section>
  );
}
