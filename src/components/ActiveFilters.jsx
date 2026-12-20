import { useGenres } from "../hooks/useMovies.js";
import { useSearchFilters } from "../hooks/useSearchFilters.js";

export default function ActiveFilters() {
  const { filters, genreIds, update, toggleGenre } = useSearchFilters();
  const { data: genres = [] } = useGenres();

  const chips = genreIds.map((id) => ({
    key: `g${id}`,
    label: genres.find((g) => String(g.id) === id)?.name ?? id,
    remove: () => toggleGenre(id),
  }));
  if (filters.from || filters.to) chips.push({ key: "years", label: `${filters.from || "…"}–${filters.to || "…"}`, remove: () => update({ from: "", to: "" }) });
  if (filters.rating) chips.push({ key: "rating", label: `Rating ${filters.rating}+`, remove: () => update({ rating: "" }) });
  if (!chips.length) return null;

  return (
    <ul className="my-4 flex gap-2 overflow-x-auto pb-1">
      {chips.map((c) => (
        <li key={c.key} className="shrink-0">
          <span className="inline-flex h-9 items-center gap-2 rounded-full bg-ink pl-3.5 pr-1.5 text-sm text-bg">
            {c.label}
            <button type="button" aria-label={`Remove filter ${c.label}`} onClick={c.remove} className="grid size-[26px] place-items-center rounded-full bg-line text-ink">✕</button>
          </span>
        </li>
      ))}
    </ul>
  );
}
