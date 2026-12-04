import { Fragment, useMemo, type ReactNode } from "react";
import { LuInfo, LuKey, LuTriangleAlert } from "react-icons/lu";
import katex from "katex";
import "katex/dist/katex.min.css";
import hljs from "highlight.js/lib/core";
import python from "highlight.js/lib/languages/python";
import javascript from "highlight.js/lib/languages/javascript";
import typescript from "highlight.js/lib/languages/typescript";
import json from "highlight.js/lib/languages/json";
import cpp from "highlight.js/lib/languages/cpp";
import bash from "highlight.js/lib/languages/bash";
import { slugify } from "../lib/format";
import { asset } from "../lib/content";
import { Link } from "../hooks";

/*
  A small Markdown renderer tuned for research writing.
  Equations use KaTeX and code blocks are colored with highlight.js.
*/

hljs.registerLanguage("python", python);
hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("typescript", typescript);
hljs.registerLanguage("json", json);
hljs.registerLanguage("cpp", cpp);
hljs.registerLanguage("c", cpp);
hljs.registerLanguage("arduino", cpp);
hljs.registerLanguage("bash", bash);

/** Display equation, written in LaTeX between $$ and $$. */
function MathBlock({ tex }: { tex: string }) {
  const html = useMemo(() => katex.renderToString(tex, { displayMode: true, throwOnError: false }), [tex]);
  return <div className="math" role="math" aria-label={tex} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Code block with colors when the language is known. */
function CodeBlock({ lang, code }: { lang: string; code: string }) {
  const html = useMemo(() => {
    const language = lang.toLowerCase();
    return hljs.getLanguage(language) ? hljs.highlight(code, { language }).value : null;
  }, [lang, code]);
  return (
    <figure className="codeblock">
      {lang && <figcaption>{lang}</figcaption>}
      <pre>{html ? <code className="hljs" dangerouslySetInnerHTML={{ __html: html }} /> : <code>{code}</code>}</pre>
    </figure>
  );
}

export type Block =
  | { t: "h"; level: 1 | 2 | 3; text: string; id: string }
  | { t: "p"; text: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "quote"; text: string }
  | { t: "callout"; kind: "NOTE" | "KEY" | "WARN"; title: string; text: string }
  | { t: "code"; lang: string; code: string }
  | { t: "img"; src: string; alt: string; caption?: string }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "math"; text: string }
  | { t: "hr" };

export function parseMarkdown(src: string): Block[] {
  const lines = src.replace(/\r/g, "").split("\n");
  const blocks: Block[] = [];
  let i = 0;
  const isBlank = (l: string) => l.trim() === "";
  const splitRow = (l: string) =>
    l
      .trim()
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((c) => c.trim());

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();
    if (isBlank(line)) {
      i++;
      continue;
    }

    // code fence
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim();
      const body: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) body.push(lines[i++]);
      i++;
      blocks.push({ t: "code", lang, code: body.join("\n") });
      continue;
    }

    // display math
    if (trimmed.startsWith("$$")) {
      let text = trimmed.slice(2);
      if (text.trim().endsWith("$$")) text = text.trim().slice(0, -2);
      else {
        i++;
        while (i < lines.length && !lines[i].includes("$$")) text += " " + lines[i++].trim();
        if (i < lines.length) text += " " + lines[i].replace("$$", "").trim();
      }
      i++;
      blocks.push({ t: "math", text: text.trim() });
      continue;
    }

    // headings
    const h = /^(#{1,3})\s+(.*)$/.exec(trimmed);
    if (h) {
      const level = h[1].length as 1 | 2 | 3;
      blocks.push({ t: "h", level, text: h[2], id: slugify(h[2]) });
      i++;
      continue;
    }

    // horizontal rule
    if (/^(\*\*\*|---|___)$/.test(trimmed)) {
      blocks.push({ t: "hr" });
      i++;
      continue;
    }

    // figure
    const img = /^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/.exec(trimmed);
    if (img) {
      blocks.push({ t: "img", alt: img[1], src: img[2], caption: img[3] });
      i++;
      continue;
    }

    // quotes and callouts
    if (trimmed.startsWith(">")) {
      const body: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) body.push(lines[i++].trim().replace(/^>\s?/, ""));
      const c = /^\[!(NOTE|KEY|WARN)\]\s*(.*)$/.exec(body[0] ?? "");
      if (c) blocks.push({ t: "callout", kind: c[1] as "NOTE" | "KEY" | "WARN", title: c[2], text: body.slice(1).join(" ") });
      else blocks.push({ t: "quote", text: body.join(" ") });
      continue;
    }

    // tables
    if (trimmed.startsWith("|") && i + 1 < lines.length && /^\|?\s*:?-{2,}/.test(lines[i + 1].trim())) {
      const head = splitRow(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) rows.push(splitRow(lines[i++]));
      blocks.push({ t: "table", head, rows });
      continue;
    }

    // lists
    if (/^([*+]|-)\s+/.test(trimmed) || /^\d+[.)]\s+/.test(trimmed)) {
      const ordered = /^\d+[.)]\s+/.test(trimmed);
      const re = ordered ? /^\d+[.)]\s+/ : /^([*+]|-)\s+/;
      const items: string[] = [];
      while (i < lines.length && re.test(lines[i].trim())) items.push(lines[i++].trim().replace(re, ""));
      blocks.push({ t: ordered ? "ol" : "ul", items });
      continue;
    }

    // paragraph
    const para: string[] = [];
    while (
      i < lines.length &&
      !isBlank(lines[i]) &&
      !/^(#{1,3}\s|>|```|\$\$|!\[|\||([*+]|-)\s|\d+[.)]\s)/.test(lines[i].trim())
    )
      para.push(lines[i++].trim());
    if (para.length) blocks.push({ t: "p", text: para.join(" ") });
    else i++;
  }
  return blocks;
}

const INLINE = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|==[^=]+==|\[[^\]]+\]\([^)\s]+\))/g;

export function Inline({ text }: { text: string }) {
  const parts = text.split(INLINE).filter(Boolean);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**") && p.endsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
        if (p.startsWith("==") && p.endsWith("==")) return <mark key={i}>{p.slice(2, -2)}</mark>;
        if (p.startsWith("`") && p.endsWith("`")) return <code key={i}>{p.slice(1, -1)}</code>;
        if (p.startsWith("*") && p.endsWith("*") && p.length > 2) return <em key={i}>{p.slice(1, -1)}</em>;
        const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(p);
        if (link && link[2].startsWith("/")) {
          return (
            <Link key={i} to={link[2]}>
              {link[1]}
            </Link>
          );
        }
        if (link) {
          const external = /^https?:/.test(link[2]);
          return (
            <a key={i} href={link[2]} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
              {link[1]}
            </a>
          );
        }
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}

const CALLOUT_ICON: Record<string, ReactNode> = { NOTE: <LuInfo />, KEY: <LuKey />, WARN: <LuTriangleAlert /> };

export function Markdown({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose">
      {blocks.map((b, i) => {
        switch (b.t) {
          case "h": {
            const Tag = (b.level === 1 ? "h2" : b.level === 2 ? "h2" : "h3") as "h2" | "h3";
            return (
              <Tag key={i} id={b.id}>
                <Inline text={b.text} />
              </Tag>
            );
          }
          case "p":
            return (
              <p key={i}>
                <Inline text={b.text} />
              </p>
            );
          case "ul":
          case "ol": {
            const Tag = b.t;
            return (
              <Tag key={i}>
                {b.items.map((it, j) => (
                  <li key={j}>
                    <Inline text={it} />
                  </li>
                ))}
              </Tag>
            );
          }
          case "quote":
            return (
              <blockquote key={i}>
                <Inline text={b.text} />
              </blockquote>
            );
          case "callout":
            return (
              <aside key={i} className={`callout callout_${b.kind.toLowerCase()}`}>
                <div className="callout_title">
                  {CALLOUT_ICON[b.kind]}
                  <span>{b.title || b.kind}</span>
                </div>
                {b.text && (
                  <p>
                    <Inline text={b.text} />
                  </p>
                )}
              </aside>
            );
          case "code":
            return <CodeBlock key={i} lang={b.lang} code={b.code} />;
          case "img":
            return (
              <figure key={i} className="figure">
                <img src={asset(b.src)} alt={b.alt} loading="lazy" />
                {b.caption && <figcaption>{b.caption}</figcaption>}
              </figure>
            );
          case "table":
            return (
              <div key={i} className="table_wrap">
                <table>
                  <thead>
                    <tr>
                      {b.head.map((c, j) => (
                        <th key={j}>
                          <Inline text={c} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j}>
                        {r.map((c, k) => (
                          <td key={k}>
                            <Inline text={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "math":
            return <MathBlock key={i} tex={b.text} />;
          case "hr":
            return <hr key={i} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
