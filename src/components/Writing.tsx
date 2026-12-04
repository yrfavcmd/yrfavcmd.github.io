import { useEffect, useMemo, useState } from "react";
import { FaMedium } from "react-icons/fa6";
import {
  LuArrowLeft,
  LuArrowRight,
  LuArrowUpRight,
  LuCalendar,
  LuCheck,
  LuClock,
  LuCopy,
  LuLink,
  LuQuote,
  LuRss,
  LuSearch,
} from "react-icons/lu";
import { findProject, posts, settings, type Post, type PostType } from "../lib/content";
import { profile, socials } from "../data/site";
import { formatDate, readTime } from "../lib/format";
import { Link, useReveal } from "../hooks";
import { useCopy } from "./Icons";
import { Markdown, parseMarkdown } from "./Markdown";
import Comments from "./Comments";

/* Card used on the home page, the archive and under each article */
export function PostCard({ post }: { post: Post }) {
  return (
    <Link to={`/writing/${post.slug}`} className={`post_card glass reveal type_${post.type.toLowerCase()}`}>
      <div className="post_card_top">
        <span className="type_chip">{post.type}</span>
        <span className="mono post_date">{formatDate(post.date)}</span>
      </div>
      <h3>{post.title}</h3>
      <p>{post.summary}</p>
      <div className="post_card_foot">
        <span className="mono">
          <LuClock /> {readTime(post.content)}
        </span>
        <span className="post_read">
          Read <LuArrowRight />
        </span>
      </div>
    </Link>
  );
}

/* Ways for readers to hear about new posts */
function FollowBox() {
  const medium = socials.find((s) => s.key === "medium");
  return (
    <aside className="follow glass">
      <div>
        <p className="mono eyebrow">
          <span>Follow along</span>
        </p>
        <p className="follow_text">New research logs and posts land here first. Follow by RSS, on Medium, or just say hello by email.</p>
      </div>
      <div className="follow_actions">
        <a className="btn btn_ghost" href={`${import.meta.env.BASE_URL}feed.xml`}>
          <LuRss /> RSS
        </a>
        {medium && (
          <a className="btn btn_ghost" href={medium.url} target="_blank" rel="noreferrer">
            <FaMedium /> Medium
          </a>
        )}
        <a className="btn btn_primary" href={`mailto:${profile.email}`}>
          Email me
        </a>
      </div>
    </aside>
  );
}

const TYPES: ("All" | PostType)[] = ["All", "Research", "Blog", "Notes"];

/* The writing archive at /writing */
export function WritingPage() {
  const [type, setType] = useState<(typeof TYPES)[number]>("All");
  const [query, setQuery] = useState("");
  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter(
      (p) =>
        (type === "All" || p.type === type) &&
        (!q || p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q)))
    );
  }, [type, query]);
  useReveal([list]);

  return (
    <section className="section page_top">
      <header className="section_head">
        <p className="mono eyebrow">
          <span>Archive</span> / Writing
        </p>
        <h2>Research, blogs and notes</h2>
        <p className="section_sub">Everything I have written, from formal research logs to quick notes.</p>
      </header>
      <div className="writing_tools">
        <label className="search glass">
          <LuSearch />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search titles and tags" aria-label="Search writing" />
        </label>
        <div className="filters">
          {TYPES.map((t) => (
            <button key={t} className={`chip chip_filter ${type === t ? "is_active" : ""}`} onClick={() => setType(t)}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="post_grid">
        {list.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>
      {list.length === 0 && <p className="empty mono">Nothing found. Try another search.</p>}
      <FollowBox />
    </section>
  );
}

/* Citation formats for research posts */
function citations(post: Post) {
  const year = post.date.slice(0, 4);
  const url = `${settings.siteUrl.replace(/\/$/, "")}/writing/${post.slug}`;
  const author = post.authors?.[0] ?? `${profile.monogram} (${profile.fullName})`;
  const doi = post.doi ? ` https://doi.org/${post.doi}` : "";
  return {
    APA: `${author}. (${year}). ${post.title}. ${profile.monogram} Research.${doi || ` ${url}`}`,
    BibTeX: [
      `@misc{cmd${year}${post.slug},`,
      `  author = {${profile.fullName}},`,
      `  title = {${post.title}},`,
      `  year = {${year}},`,
      post.doi ? `  doi = {${post.doi}},` : `  howpublished = {\\url{${url}}},`,
      `}`,
    ].join("\n"),
  };
}

function CiteBox({ post }: { post: Post }) {
  const formats = citations(post);
  const [format, setFormat] = useState<keyof typeof formats>("APA");
  const { copied, copy } = useCopy();
  return (
    <section className="cite">
      <div className="cite_head">
        <p className="mono">
          <LuQuote /> Cite this
        </p>
        <div className="filters">
          {(Object.keys(formats) as (keyof typeof formats)[]).map((f) => (
            <button key={f} className={`chip chip_small chip_filter ${format === f ? "is_active" : ""}`} onClick={() => setFormat(f)}>
              {f}
            </button>
          ))}
        </div>
      </div>
      <pre className="cite_text">{formats[format]}</pre>
      <button className="chip" onClick={() => copy(formats[format])}>
        {copied ? <LuCheck /> : <LuCopy />} {copied ? "Copied" : "Copy citation"}
      </button>
    </section>
  );
}

/* Previous and next posts in the same series, like Nano Logs */
function SeriesNav({ post }: { post: Post }) {
  if (!post.series) return null;
  const series = posts.filter((p) => p.series === post.series).sort((a, b) => (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0));
  const i = series.findIndex((p) => p.slug === post.slug);
  const prev = series[i - 1];
  const next = series[i + 1];
  return (
    <nav className="series" aria-label={post.series}>
      <p className="mono">
        {post.series} · part {i + 1} of {series.length}
      </p>
      <div className="series_links">
        {prev ? (
          <Link to={`/writing/${prev.slug}`} className="series_link">
            <LuArrowLeft /> {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/writing/${next.slug}`} className="series_link series_next">
            {next.title} <LuArrowRight />
          </Link>
        ) : (
          <span className="mono series_soon">Next part coming soon</span>
        )}
      </div>
    </nav>
  );
}

/* A single article at /writing/:slug */
export function PostView({ slug }: { slug: string }) {
  const post = posts.find((p) => p.slug === slug);
  const blocks = useMemo(() => (post ? parseMarkdown(post.content) : []), [post]);
  const toc = blocks.filter((b): b is Extract<typeof b, { t: "h" }> => b.t === "h" && b.level >= 2);
  const [progress, setProgress] = useState(0);
  const [current, setCurrent] = useState("");
  const { copied, copy } = useCopy();

  useEffect(() => {
    const onScroll = () => {
      const page = document.documentElement;
      const max = page.scrollHeight - page.clientHeight;
      setProgress(max > 0 ? Math.min(1, page.scrollTop / max) : 0);
      let active = "";
      for (const t of toc) {
        const el = document.getElementById(t.id);
        if (el && el.getBoundingClientRect().top < 140) active = t.id;
      }
      setCurrent(active);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [toc]);

  if (!post) {
    return (
      <section className="section page_top center">
        <h2>That page drifted out of orbit.</h2>
        <Link className="btn btn_ghost" to="/writing">
          Back to writing
        </Link>
      </section>
    );
  }

  const project = post.project ? findProject(post.project) : undefined;
  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <div className="read_progress" style={{ transform: `scaleX(${progress})` }} />
      <article className={`article page_top type_${post.type.toLowerCase()}`}>
        <header className="article_head">
          <Link to="/writing" className="back_link mono">
            <LuArrowLeft /> All writing
          </Link>
          <span className="type_chip">{post.type}</span>
          <h1>{post.title}</h1>
          <p className="article_summary">{post.summary}</p>
          <div className="article_meta mono">
            <span>
              <LuCalendar /> {formatDate(post.date)}
            </span>
            <span>
              <LuClock /> {readTime(post.content)}
            </span>
            <span>By {post.authors?.length ? post.authors.join(", ") : profile.monogram}</span>
            {post.doi && (
              <a href={`https://doi.org/${post.doi}`} target="_blank" rel="noreferrer">
                DOI {post.doi}
              </a>
            )}
          </div>
          <ul className="chips">
            {post.tags.map((t) => (
              <li key={t} className="chip chip_small">
                #{t}
              </li>
            ))}
          </ul>
          {project && (
            <Link to={`/work/${project.id}`} className="chip chip_accent">
              Part of the {project.title} project <LuArrowRight />
            </Link>
          )}
        </header>

        <div className="article_layout">
          {toc.length > 1 && (
            <aside className="toc">
              <p className="mono">Contents</p>
              <ol>
                {toc.map((t) => (
                  <li key={t.id} className={`toc_l${t.level} ${current === t.id ? "is_active" : ""}`}>
                    <button onClick={() => document.getElementById(t.id)?.scrollIntoView({ behavior: "smooth", block: "start" })}>{t.text}</button>
                  </li>
                ))}
              </ol>
            </aside>
          )}

          <div className="article_body">
            {post.abstract && (
              <section className="abstract">
                <p className="mono">Abstract</p>
                <p>{post.abstract}</p>
              </section>
            )}
            <Markdown blocks={blocks} />
            {post.mediumUrl && (
              <a className="btn btn_ghost medium_btn" href={post.mediumUrl} target="_blank" rel="noreferrer">
                <FaMedium /> Also on Medium <LuArrowUpRight />
              </a>
            )}
            {post.references && post.references.length > 0 && (
              <section className="references">
                <h2>References</h2>
                <ol>
                  {post.references.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ol>
              </section>
            )}
            <SeriesNav post={post} />
            {post.type === "Research" && <CiteBox post={post} />}
            <footer className="article_foot">
              <div>
                <p className="mono">Written by</p>
                <p className="article_sign">
                  {profile.monogram} <span>· {profile.motto}</span>
                </p>
              </div>
              <button className="btn btn_ghost" onClick={() => copy(window.location.href)}>
                {copied ? <LuCheck /> : <LuLink />} {copied ? "Link copied" : "Copy link"}
              </button>
            </footer>
            <Comments term={post.slug} />
          </div>
        </div>

        {others.length > 0 && (
          <section className="more_reads">
            <p className="mono eyebrow">Keep reading</p>
            <div className="post_grid">
              {others.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
