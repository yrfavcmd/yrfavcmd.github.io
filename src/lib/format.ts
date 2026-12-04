/** "2026-12-03" becomes "3 December 2026". */
export function formatDate(date: string) {
  const [y, m, d] = date.split(/[-/]/).map(Number);
  return new Date(y, (m || 1) - 1, d || 1).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export function readTime(text: string) {
  const words = text.trim().split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .trim()
    .replace(/\s+/g, "_");
}
