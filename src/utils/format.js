export const year = (date) => (date ? date.slice(0, 4) : "—");
export const runtime = (min) => (min ? `${Math.floor(min / 60)}h ${min % 60}m` : "");

export function timeAgo(ts) {
  const mins = Math.round((Date.now() - ts) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} minute${mins === 1 ? "" : "s"} ago`;
  const hrs = Math.round(mins / 60);
  return `${hrs} hour${hrs === 1 ? "" : "s"} ago`;
}

// Merge infinite-query pages into one list (TMDB occasionally repeats an item across pages).
export function flattenPages(data) {
  const seen = new Set();
  return (data?.pages ?? []).flatMap((p) => p.results).filter((m) => !seen.has(m.id) && seen.add(m.id));
}

const PALETTE = ["#3D35E8", "#C2321A", "#0F6B5C", "#7A2E8E", "#4A4380", "#B25A00", "#2F5D9E", "#8A2D52"];
export const colorFor = (text = "") => PALETTE[[...text].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % PALETTE.length];
