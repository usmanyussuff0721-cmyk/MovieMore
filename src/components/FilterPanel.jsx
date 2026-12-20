import { useEffect, useId, useRef, useState } from "react";
import { useDebounce } from "../hooks/useDebounce.js";
import { useGenres } from "../hooks/useMovies.js";
import { useSearchFilters } from "../hooks/useSearchFilters.js";

const THIS_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: THIS_YEAR - 1949 }, (_, i) => THIS_YEAR - i);
const SORTS = [
  ["popularity.desc", "Popularity"],
  ["vote_average.desc", "Rating"],
  ["primary_release_date.desc", "Newest"],
  ["primary_release_date.asc", "Oldest"],
];

// Same component renders as the desktop sidebar and inside the mobile bottom sheet.
export default function FilterPanel({ variant = "sidebar", onDone }) {
  const uid = useId();
  const { data: genres = [] } = useGenres();
  const { filters, genreIds, update, toggleGenre, clearFilters } = useSearchFilters();

  // Slider: local state for a smooth drag, debounced write to the URL.
  const urlRating = Number(filters.rating) || 0;
  const [rating, setRating] = useState(urlRating);
  const debouncedRating = useDebounce(rating, 300);
  const committed = useRef(urlRating);
  useEffect(() => {
    if (urlRating !== committed.current) {
      committed.current = urlRating;
      setRating(urlRating);
    }
  }, [urlRating]);
  useEffect(() => {
    if (debouncedRating !== committed.current) {
      committed.current = debouncedRating;
      update({ rating: debouncedRating });
    }
  }, [debouncedRating, update]);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-baseline justify-between">
        <h2 className="text-[22px] font-extrabold">Filters</h2>
        <button type="button" onClick={clearFilters} className="text-sm font-bold text-acc">Clear all</button>
      </div>

      <fieldset>
        <legend className="mb-2 font-bold">Genre</legend>
        {variant === "sheet" ? (
          <div className="flex flex-wrap gap-2">
            {genres.map((g) => (
              <button key={g.id} type="button" className="chip h-11" aria-pressed={genreIds.includes(String(g.id))} onClick={() => toggleGenre(g.id)}>
                {g.name}
              </button>
            ))}
          </div>
        ) : (
          <div className="max-h-60 overflow-y-auto">
            {genres.map((g) => (
              <label key={g.id} className="flex h-9 cursor-pointer items-center gap-2.5 text-[15px]">
                <input type="checkbox" className="size-[18px] accent-brand" checked={genreIds.includes(String(g.id))} onChange={() => toggleGenre(g.id)} />
                {g.name}
              </label>
            ))}
          </div>
        )}
      </fieldset>

      <fieldset>
        <legend className="mb-2 font-bold">Release year</legend>
        <div className="flex gap-2">
          {[["from", "From"], ["to", "To"]].map(([key, label]) => (
            <select key={key} aria-label={`${label} year`} className="field flex-1" value={filters[key]} onChange={(e) => update({ [key]: e.target.value })}>
              <option value="">{label}</option>
              {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor={`${uid}-rating`} className="mb-2 flex justify-between font-bold">
          Minimum rating <span className="text-acc">{rating.toFixed(1)}</span>
        </label>
        <input id={`${uid}-rating`} type="range" min="0" max="10" step="0.5" value={rating} onChange={(e) => setRating(Number(e.target.value))} className="w-full accent-brand" />
      </div>

      <div>
        <label htmlFor={`${uid}-sort`} className="mb-2 block font-bold">Sort by</label>
        <select id={`${uid}-sort`} className="field" value={filters.sort} disabled={!!filters.q} onChange={(e) => update({ sort: e.target.value })}>
          {SORTS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
        {filters.q && <p className="mt-1.5 text-xs text-dim">Sorting applies when you aren’t searching by title.</p>}
      </div>

      {onDone && <button type="button" className="btn h-[52px]" onClick={onDone}>Show results</button>}
    </div>
  );
}
