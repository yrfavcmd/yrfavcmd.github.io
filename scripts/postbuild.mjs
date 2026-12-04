/*
  Runs after "vite build".
  1. Gives every page its own HTML file with the right title, description and link preview,
     so shared links look good and search engines can read each post.
  2. Writes feed.xml (RSS), sitemap.xml, robots.txt and 404.html.
*/
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const content = path.join(root, "src", "content");
const settings = JSON.parse(fs.readFileSync(path.join(content, "settings.json"), "utf8"));
const site = settings.siteUrl.replace(/\/$/, "");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

const escape = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function readFolder(folder) {
  const dir = path.join(content, folder);
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(dir, f), "utf8");
      const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(raw);
      return { file: f.replace(/\.md$/, ""), ...(match ? YAML.parse(match[1]) : {}) };
    });
}

const posts = readFolder("posts")
  .filter((p) => p.draft !== true)
  .map((p) => ({ ...p, slug: p.slug || p.file, date: String(p.date).slice(0, 10) }))
  .sort((a, b) => b.date.localeCompare(a.date));
const projects = readFolder("projects")
  .map((p) => ({ ...p, id: p.id || p.file }))
  .filter((p) => p.status !== "Coming soon");

const asset = (p) => (!p ? `${site}/og.png` : /^https?:/.test(p) ? p : `${site}/${String(p).replace(/^\.?\//, "")}`);

/** Copies index.html with this page's title, description and preview image. */
function writePage(route, { title, description, image, type = "website" }) {
  const url = `${site}/${route}`.replace(/\/$/, "");
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${escape(description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${escape(title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${escape(description)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${escape(url)}`)
    .replace(/(<meta property="og:image" content=")[^"]*/, `$1${escape(image)}`)
    .replace(/(<meta property="og:type" content=")[^"]*/, `$1${type}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${escape(url)}`);
  const dir = path.join(dist, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  return url;
}

const urls = [site];
writePage("", { title: "C.M.D | Computer Science ~ Engineering", description: "C.M.D (Chidinma Miracle Deborah). Software, embedded systems and robotics. Improve to Impact.", image: asset() });

for (const section of ["about", "focus", "projects", "journey", "interests", "contact"]) {
  writePage(section, { title: "C.M.D | Computer Science ~ Engineering", description: "Software, embedded systems and robotics. Improve to Impact.", image: asset() });
}
urls.push(writePage("writing", { title: "Writing | C.M.D", description: "Research logs, blog posts and notes by C.M.D.", image: asset() }));
for (const p of posts) {
  urls.push(writePage(`writing/${p.slug}`, { title: `${p.title} | C.M.D`, description: p.summary ?? "", image: asset(p.cover), type: "article" }));
}
for (const p of projects) {
  urls.push(writePage(`work/${p.id}`, { title: `${p.title} | C.M.D`, description: p.summary ?? "", image: asset(p.cover) }));
}
fs.writeFileSync(path.join(dist, "404.html"), template);

const rssItems = posts
  .map(
    (p) => `    <item>
      <title>${escape(p.title)}</title>
      <link>${site}/writing/${p.slug}</link>
      <guid>${site}/writing/${p.slug}</guid>
      <pubDate>${new Date(p.date + "T09:00:00Z").toUTCString()}</pubDate>
      <description>${escape(p.summary ?? "")}</description>
    </item>`
  )
  .join("\n");
fs.writeFileSync(
  path.join(dist, "feed.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>C.M.D: Research and Writing</title>
    <link>${site}/writing</link>
    <description>Research logs, blog posts and notes by C.M.D (Chidinma Miracle Deborah).</description>
    <language>en</language>
${rssItems}
  </channel>
</rss>
`
);
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}
</urlset>
`
);
fs.writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nDisallow: /admin/\nSitemap: ${site}/sitemap.xml\n`);
console.log(`Pages ready: ${posts.length} posts, ${projects.length} projects, feed and sitemap written.`);
