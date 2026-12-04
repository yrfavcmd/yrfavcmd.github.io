import YAML from "yaml";
import settingsFile from "../content/settings.json";
import journeyFile from "../content/journey.json";
import orbiFile from "../content/orbi.json";

/*
  Loads everything in src/content.
  Posts and projects are Markdown files with a settings block at the top (frontmatter).
  The private admin page writes these same files, so nothing here needs editing by hand.
*/

export type PostType = "Research" | "Blog" | "Notes";

export type Post = {
  slug: string;
  title: string;
  type: PostType;
  date: string;
  summary: string;
  tags: string[];
  abstract?: string;
  authors?: string[];
  references?: string[];
  mediumUrl?: string;
  doi?: string;
  series?: string;
  seriesOrder?: number;
  project?: string;
  cover?: string;
  draft?: boolean;
  content: string;
};

export type ProjectCategory = "Robotics" | "Research" | "Software" | "Design";
export type ProjectStatus = "In progress" | "Built" | "Designed" | "Live" | "Coming soon";
export type ProjectArt = "nano" | "bloom" | "ome" | "cyborg" | "next";

export type Project = {
  id: string;
  title: string;
  kicker: string;
  status: ProjectStatus;
  categories: ProjectCategory[];
  summary: string;
  tags: string[];
  art: ProjectArt;
  order: number;
  cover?: string;
  gallery: string[];
  tools: string[];
  year?: string;
  model?: string;
  links: { label: string; href: string }[];
  roadmap: { phase: string; status: string }[];
  content: string;
};

/** Splits a Markdown file into its settings block and its body. */
export function readFrontmatter(raw: string): { data: Record<string, unknown>; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!match) return { data: {}, body: raw };
  return { data: (YAML.parse(match[1]) as Record<string, unknown>) ?? {}, body: match[2] };
}

const list = <T,>(value: unknown): T[] => (Array.isArray(value) ? (value as T[]) : []);
const text = (value: unknown) => (value == null ? "" : String(value));
const fileName = (path: string) => path.split("/").pop()!.replace(/\.md$/, "");

const postFiles = import.meta.glob("../content/posts/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
const projectFiles = import.meta.glob("../content/projects/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export const posts: Post[] = Object.entries(postFiles)
  .map(([path, raw]) => {
    const { data, body } = readFrontmatter(raw);
    return {
      ...data,
      slug: text(data.slug) || fileName(path),
      title: text(data.title),
      type: (text(data.type) || "Blog") as PostType,
      date: text(data.date).slice(0, 10),
      summary: text(data.summary),
      tags: list<string>(data.tags).map(String),
      references: list<string>(data.references).map(String),
      authors: list<string>(data.authors).map(String),
      seriesOrder: data.seriesOrder == null ? undefined : Number(data.seriesOrder),
      draft: data.draft === true,
      content: body,
    } as Post;
  })
  .filter((p) => !p.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

export const projects: Project[] = Object.entries(projectFiles)
  .map(([path, raw]) => {
    const { data, body } = readFrontmatter(raw);
    return {
      ...data,
      id: text(data.id) || fileName(path),
      title: text(data.title),
      kicker: text(data.kicker),
      status: (text(data.status) || "Built") as ProjectStatus,
      categories: list<ProjectCategory>(data.categories),
      summary: text(data.summary),
      tags: list<string>(data.tags).map(String),
      art: (text(data.art) || "next") as ProjectArt,
      order: Number(data.order ?? 99),
      gallery: list<string>(data.gallery).filter(Boolean),
      tools: list<string>(data.tools).map(String),
      links: list<{ label: string; href: string }>(data.links),
      roadmap: list<{ phase: string; status: string }>(data.roadmap),
      content: body,
    } as Project;
  })
  .sort((a, b) => a.order - b.order);

export type Settings = typeof settingsFile;
export const settings: Settings = settingsFile;
export const journey = journeyFile.items;
export const orbiFaqs = orbiFile.faqs;

/** Turns an uploaded file path like "uploads/photo.jpg" into a working link on any page. */
export function asset(path?: string) {
  if (!path) return "";
  if (/^(https?:|data:)/.test(path)) return path;
  return import.meta.env.BASE_URL + path.replace(/^\.?\//, "");
}

export const findPost = (slug: string) => posts.find((p) => p.slug === slug);
export const findProject = (id: string) => projects.find((p) => p.id === id);
